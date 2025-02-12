const { ActionRowBuilder, ButtonBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { logTicketClosure } = require('./logTicketClosure');

module.exports = {
    createTicket: async (interaction, selectedOption) => {
        const { guild, user } = interaction;

        try {
            const ticketCategoryId = '1324184110335529054'; // ID de la categoría de tickets
            const supportRoleId = '1324184106975625267'; // ID del rol de soporte
            const serverIcon = guild.iconURL({ dynamic: true, size: 1024 }) || ''; // Logo del servidor

            // Verificar si la categoría de tickets existe
            const ticketCategory = guild.channels.cache.get(ticketCategoryId);
            if (!ticketCategory || ticketCategory.type !== 4) {
                console.error("❌ No se encontró la categoría de tickets o la ID es incorrecta.");
                return interaction.reply({ 
                    content: 'No se encontró la categoría de tickets. Verifica la ID.', 
                    ephemeral: true 
                });
            }

            // Asegurar que la interacción no haya sido respondida antes
            if (!interaction.deferred && !interaction.replied) {
                await interaction.deferReply({ ephemeral: true });
            }

            // Crear el canal del ticket
            const ticketChannel = await guild.channels.create({
                name: `ticket-${user.username}`,
                type: 0, // Canal de texto
                parent: ticketCategoryId,
                topic: `Opened By: ${user.id}`,
                permissionOverwrites: [
                    { id: guild.id, deny: ['ViewChannel'] },
                    { id: user.id, allow: ['ViewChannel', 'SendMessages'] },
                    { id: supportRoleId, allow: ['ViewChannel'] },
                ],
            });

            // Botones de gestión del ticket
            const row = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId('close_ticket_reason')
                        .setLabel('Cerrar con razón')
                        .setStyle('Danger'),
                    new ButtonBuilder()
                        .setCustomId('close_ticket_no_reason')
                        .setLabel('Cerrar')
                        .setStyle('Secondary'),
                    new ButtonBuilder()
                        .setCustomId('reclaim_ticket')
                        .setLabel('Reclamar')
                        .setStyle('Primary')
                );

            // Embed del ticket mejorado
            const embed = new EmbedBuilder()
                .setColor(0xff5733) // Color llamativo
                .setTitle('🎟️ ¡Ticket Creado Exitosamente!')
                .setThumbnail(serverIcon) // Usa el icono del servidor dinámicamente
                .setDescription(`👤 **Usuario:** ${user}\n📌 **Solicitud:** ${selectedOption}\n👥 **Soporte:** <@&${supportRoleId}>`)
                .setFooter({ 
                    text: `📌 Sistema de Soporte - ${guild.name}`, 
                    iconURL: serverIcon
                })
                .setTimestamp();

            // Verificar si el canal existe antes de enviar el mensaje
            if (!ticketChannel) {
                console.error("❌ Error: El canal del ticket no se creó correctamente.");
                return interaction.followUp({
                    content: '❌ Hubo un error al crear el ticket. Inténtalo de nuevo.',
                    ephemeral: true
                });
            }

            // Enviar mensaje en el canal con etiqueta al rol de soporte
            await ticketChannel.send({
                embeds: [embed],
                components: [row],
            });

            // Editar la respuesta diferida
            if (interaction.deferred) {
                await interaction.editReply({
                    content: `✅ ¡Tu ticket ha sido creado! Puedes verlo aquí: ${ticketChannel}`,
                });
            }

        } catch (error) {
            console.error('❌ Error al crear el ticket:', error);

            // Evitar el error InteractionAlreadyReplied
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({
                    content: '❌ Hubo un error al crear tu ticket. Inténtalo más tarde.',
                    ephemeral: true,
                });
            } else {
                await interaction.followUp({
                    content: '❌ Hubo un error al crear tu ticket. Inténtalo más tarde.',
                    ephemeral: true,
                });
            }
        }
    },

    handleReclaimTicket: async (interaction) => {
        const { channel, user, guild } = interaction;
        const supportRoleId = '1324184106975625267'; // ID del rol de soporte

        if (!channel) {
            return interaction.reply({
                content: '❌ No se pudo encontrar el canal del ticket.',
                ephemeral: true
            });
        }

        // Obtener el usuario que abrió el ticket desde el topic
        const topic = channel.topic;
        const openedById = topic?.split(': ')[1]; // Extrae el ID del usuario que abrió el ticket

        if (!openedById) {
            console.error("❌ No se pudo determinar el usuario que abrió el ticket.");
            return interaction.reply({
                content: '❌ No se pudo determinar el usuario que abrió este ticket.',
                ephemeral: true
            });
        }

        // Verificar si ya ha sido reclamado por otro soporte
        if (channel.topic.includes('Reclamado por:')) {
            return interaction.reply({
                content: '❌ Este ticket ya ha sido reclamado por otro soporte.',
                ephemeral: true
            });
        }

        // Modificar los permisos del canal para restringir el acceso
        await channel.permissionOverwrites.set([
            { id: guild.roles.everyone, deny: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
            { id: openedById, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
            { id: user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] }
        ]);

        // Actualizar el topic del canal para registrar quién lo reclamó
        await channel.setTopic(`${channel.topic} | Reclamado por: ${user.id}`);

        // Embed de notificación
        const embed = new EmbedBuilder()
            .setColor(0x00ff00)
            .setTitle('🎟️ Ticket Reclamado')
            .setDescription(`👤 **Reclamado por:** ${user}\n\n📌 **Este ticket ahora está siendo atendido.**`)
            .setTimestamp();

        await interaction.reply({
            content: `<@&${supportRoleId}> El ticket ha sido reclamado por ${user}.`,
            embeds: [embed]
        });
    },

    handleCloseTicket: async (interaction) => {
        const { channel, user } = interaction;
        const logChannelId = '1324184108636700693'; // Canal de logs

        // Embed de solicitud de calificación
        const ratingEmbed = new EmbedBuilder()
            .setColor(0xFFD700)
            .setTitle('🌟 Califica tu experiencia')
            .setDescription('Por favor, califica el soporte recibido con una reacción de ⭐ (1 a 5 estrellas).')
            .setFooter({ text: '¡Tu opinión nos ayuda a mejorar!' })
            .setTimestamp();

        // Enviar embed de calificación
        const ratingMessage = await channel.send({ embeds: [ratingEmbed] });

        // Agregar reacciones de estrellas
        for (let i = 1; i <= 5; i++) {
            await ratingMessage.react('⭐');
        }

        // Cerrar el ticket después de un tiempo
        setTimeout(async () => {
            await channel.delete();
            logTicketClosure(user, channel, logChannelId);
        }, 30000); // 30 segundos para recibir calificación
    }
};
