const { createTicket, closeTicket, handleReclaimTicket } = require('./ticketUtils');
const { logTicketClosure } = require('./logTicketClosure');
const { sendRatingRequest, handleRating } = require('./startickets');
const { EmbedBuilder } = require('discord.js');

module.exports = (client) => {
    client.on('interactionCreate', async (interaction) => {
        if (interaction.isButton()) {
            const { customId } = interaction;
            if (customId.startsWith('rate_')) {
                await handleRating(interaction);
            }

            if (customId === 'create_ticket') {
                await createTicket(interaction, '📌 Ticket');
            } else if (customId === 'close_ticket_reason') {
                await handleCloseTicket(interaction);
            } else if (customId === 'close_ticket_no_reason') {
                await handleCloseTicketNoReason(interaction);
            } else if (customId === 'reclaim_ticket') {
                await handleReclaimTicket(interaction);
            }
        } 
        
        // 📌 Manejo del menú desplegable para abrir tickets según la opción elegida
        else if (interaction.isStringSelectMenu()) {
            if (interaction.customId === 'ticket_select') {
                const selectedOption = interaction.values[0]; // Captura la opción seleccionada
                await handleTicketSelection(interaction, selectedOption);
            }
        }

        // 📌 Capturar la calificación del usuario
        else if (interaction.isButton() && interaction.customId.startsWith('rate_')) {
            await handleRating(interaction);
        }
    });
};

// 📌 Función para manejar la opción del usuario y abrir un ticket con el tipo correspondiente
const handleTicketSelection = async (interaction, selectedOption) => {
    const options = {
        soporte_general: '🛠 Asistencia General',
        reporte_tecnico: '🔧 Soporte Técnico',
        gestion_compras: '💰 Gestión de Compras',
        solicitud_sorteo: '🔔 Reclamo de premios',
        reporte_conducta: '🚨 Reporte de Conducta',
        reporte_errores: '🐞 Reporte de Errores',
        apelacion_sancion: '⚖ Apelaciones de Sanción',
        staff_apply: '🎖 Solicitudes de Rango',
    };

    const ticketType = options[selectedOption] || '📌 Ticket';

    await interaction.deferReply({ ephemeral: true });

    await createTicket(interaction, ticketType); // Llamamos a la función para crear el ticket con la opción elegida
};

// 📌 Función para cerrar el ticket con razón
const handleCloseTicket = async (interaction) => {
    const { user, channel: ticketChannel } = interaction;
    const topic = ticketChannel.topic;
    
    // Extraer solo el ID del usuario que abrió el ticket
    const openedById = topic?.match(/\d{17,19}/)?.[0]; 
    const openedByMention = openedById ? `<@${openedById}>` : 'Unknown';

    const openTime = ticketChannel.createdAt?.toLocaleString() || 'Unknown';
    const closedAt = new Date().toLocaleString();
    const closedBy = `<@${user.id}>`;
    const claimedBy = `<@${user.id}>`;

    await interaction.reply({
        content: 'Por favor, escribe la razón para cerrar este ticket.',
        ephemeral: true,
    });

    const filter = (message) => message.author.id === interaction.user.id;
    const collector = ticketChannel.createMessageCollector({ filter, time: 60000 });

    collector.on('collect', async (message) => {
        const reason = message.content || 'No reason specified';

        const embed = new EmbedBuilder()
            .setColor(0x0099ff)
            .setTitle('Ticket Closed')
            .addFields(
                { name: ':id: Ticket ID', value: `${ticketChannel.name}`, inline: true },
                { name: '✅ Opened By', value: `${openedByMention}`, inline: true },
                { name: '❌ Closed By', value: `${closedBy}`, inline: true },
                { name: '🗳️ Open Time', value: `${openTime}`, inline: true },
                { name: '📤 Claimed By', value: `${claimedBy}`, inline: true },
                { name: '📫 Reason', value: `${reason}`, inline: true },
                { name: 'Closed At', value: `${closedAt}`, inline: true }
            )
            .setTimestamp()
            .setFooter({ text: 'Ticket Closure Information' });

        const transcriptsChannel = await interaction.guild.channels.fetch('1324184108636700693');

        if (transcriptsChannel) {
            await transcriptsChannel.send({ embeds: [embed] });
        }

        // 📩 Enviar solicitud de calificación al usuario que ABRIÓ el ticket
        if (openedById) {
            const openedByUser = await interaction.client.users.fetch(openedById).catch(() => null);
            if (openedByUser) {
                await sendRatingRequest(openedByUser, ticketChannel);
            }
        }

        await message.channel.delete();
        collector.stop();
    });
};


// 📌 Función para cerrar el ticket sin razón
const handleCloseTicketNoReason = async (interaction) => {
    const { user, channel: ticketChannel } = interaction;
    const topic = ticketChannel.topic;
    const openedById = topic?.split(': ')[1];

    const embed = new EmbedBuilder()
        .setColor(0x0099ff)
        .setTitle('Ticket Closed Without Reason')
        .setTimestamp()
        .setFooter({ text: 'Ticket Closure Information' });

    const transcriptsChannel = await interaction.guild.channels.fetch('1324184108636700693');

    if (transcriptsChannel) {
        await transcriptsChannel.send({ embeds: [embed] });
    }

    // 📩 Enviar solicitud de calificación al usuario que ABRIÓ el ticket
    if (openedById) {
        const openedByUser = await interaction.client.users.fetch(openedById).catch(() => null);
        if (openedByUser) {
            await sendRatingRequest(openedByUser, ticketChannel);
        }
    }

    await ticketChannel.delete();
};


