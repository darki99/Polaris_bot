const { ActionRowBuilder, ButtonBuilder, EmbedBuilder } = require('discord.js');
const { logTicketClosure } = require('./logTicketClosure');

module.exports = {
    createTicket: async (interaction) => {
        const { guild, user } = interaction;

        try {
            const ticketCategoryId = '1324184110335529054';
            const ticketCategory = guild.channels.cache.get(ticketCategoryId);

            if (!ticketCategory || ticketCategory.type !== 4) {
                return await interaction.reply({
                    content: 'No se encontró la categoría de tickets. Verifica que la ID sea correcta.',
                    flags: 64,
                });
            }

            const supportRoleId = '1321357829780672612';
            const ticketChannel = await guild.channels.create({
                name: `ticket-${user.username}`,
                type: 0,
                parent: ticketCategoryId,
                topic: `Opened By: ${user.id}`,
                permissionOverwrites: [
                    {
                        id: guild.id,
                        deny: ['ViewChannel'],
                    },
                    {
                        id: user.id,
                        allow: ['ViewChannel', 'SendMessages'],
                    },
                    {
                        id: supportRoleId,
                        allow: ['ViewChannel'],
                    },
                ],
            });
            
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

            const embed = new EmbedBuilder()
                .setColor(0x0099ff)
                .setTitle('¡Ticket abierto!')
                .setDescription(`${user.username}. El equipo de soporte estará contigo en breve, sé paciente. ¡Gracias!`)
                .addFields(
                    { 
                        name: '🇪🇸 | ESP', 
                        value: '» Bienvenido a nuestro sistema de soporte, en unos momentos un staff estará contigo para atenderte se paciente.', 
                        inline: true 
                    },
                    { 
                        name: '🇺🇸 | EN', 
                        value: '» Welcome to our support system, in a few moments a staff member will be with you to assist you be patient.', 
                        inline: true 
                    }
                );

            await ticketChannel.send({
                embeds: [embed],
                components: [row],
            });

            await interaction.deferReply(); // Defer the reply
            await interaction.editReply({
                content: `¡Tu ticket ha sido creado! Puedes verlo aquí: ${ticketChannel}`,
                flags: 64,
            });
        } catch (error) {
            console.error('Error al crear el ticket:', error);
            await interaction.reply({
                content: 'Hubo un error al intentar crear tu ticket. Por favor, inténtalo de nuevo más tarde.',
                flags: 64,
            });
        }
    },

    closeTicket: async (interaction) => {
        const ticketChannel = interaction.channel;
        if (!ticketChannel.name.startsWith('ticket-')) {
            return await interaction.reply({
                content: 'Este comando solo funciona en canales de tickets.',
                flags: 64,
            });
        }

        try {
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

            // Solicitar al usuario la razón del cierre del ticket
            await ticketChannel.send({
                content: '¿Por qué estás cerrando este ticket?',
                components: [row],
            });

            await interaction.deferReply(); // Defer the reply
            await interaction.editReply({
                content: 'Por favor, selecciona una opción para cerrar el ticket.',
                flags: 64,
            });
        } catch (error) {
            console.error('Error al cerrar el ticket:', error);
            await interaction.followUp({
                content: 'Hubo un error al intentar cerrar este ticket. Por favor, contacta a un administrador.',
                flags: 64,
            });
        }
    },

    closeTicketNoReason: async (interaction) => {
        const ticketChannel = interaction.channel;
        if (!ticketChannel.name.startsWith('ticket-')) {
            return await interaction.reply({
                content: 'Este comando solo funciona en canales de tickets.',
                flags: 64,
            });
        }

        try {
            if (ticketChannel) {
                await ticketChannel.delete();
                await interaction.reply({
                    content: 'El ticket ha sido cerrado sin razón.',
                    flags: 64,
                });
                logTicketClosure(interaction, 'Cerrado sin razón');
            } else {
                await interaction.reply({
                    content: 'El canal de ticket ya no existe.',
                    flags: 64,
                });
            }
        } catch (error) {
            console.error('Error al cerrar el ticket sin razón:', error);
            await interaction.reply({
                content: 'Hubo un error al intentar cerrar este ticket. Por favor, contacta a un administrador.',
                flags: 64,
            });
        }
    },
};
