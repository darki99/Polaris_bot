const { createTicket, closeTicket } = require('./ticketUtils');
const { logTicketClosure } = require('./logTicketClosure');
const { EmbedBuilder } = require('discord.js');

module.exports = (client) => {
    client.on('interactionCreate', async (interaction) => {
        if (!interaction.isButton()) return;

        const { customId } = interaction;

        if (customId === 'create_ticket') {
            await createTicket(interaction);
        } else if (customId === 'close_ticket_reason') {
            await handleCloseTicket(interaction);
        } else if (customId === 'close_ticket_no_reason') {
            await handleCloseTicketNoReason(interaction);
        } else if (customId === 'reclaim_ticket') {
            await handleReclaimTicket(interaction);
        }
    });
};

const handleCloseTicket = async (interaction) => {
    const { user, channel: ticketChannel } = interaction;

    const topic = ticketChannel.topic;
    const openedById = topic?.split(': ')[1];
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
        } else {
            await interaction.followUp({ content: 'No se pudo encontrar el canal de transcripciones.' });
        }

        await message.channel.delete();
        collector.stop();
    });

    collector.on('end', (collected, reason) => {
        if (reason === 'time') {
            interaction.followUp({ content: 'No se proporcionó ninguna razón a tiempo.' });
        }
    });
};

const handleCloseTicketNoReason = async (interaction) => {
    const { user, channel: ticketChannel } = interaction;
    const topic = ticketChannel.topic;
    const openedById = topic?.split(': ')[1];
    const openedByMention = openedById ? `<@${openedById}>` : 'Unknown';

    const openTime = ticketChannel.createdAt?.toLocaleString() || 'Unknown';
    const closedAt = new Date().toLocaleString();
    const closedBy = `<@${user.id}>`;
    const claimedBy = `<@${user.id}>`;

    const embed = new EmbedBuilder()
        .setColor(0x0099ff)
        .setTitle('Ticket Closed Without Reason')
        .addFields(
            { name: ':id: Ticket ID', value: `${ticketChannel.name}`, inline: true },
            { name: '✅ Opened By', value: `${openedByMention}`, inline: true },
            { name: '❌ Closed By', value: `${closedBy}`, inline: true },
            { name: '🗳️ Open Time', value: `${openTime}`, inline: true },
            { name: '📤 Claimed By', value: `${claimedBy}`, inline: true },
            { name: 'Closed At', value: `${closedAt}`, inline: true }
        )
        .setTimestamp()
        .setFooter({ text: 'Ticket Closure Information' });

    const transcriptsChannel = await interaction.guild.channels.fetch('1324184108636700693');

    if (transcriptsChannel) {
        await transcriptsChannel.send({ embeds: [embed] });
    } else {
        await interaction.followUp({ content: 'No se pudo encontrar el canal de transcripciones.' });
    }

    await ticketChannel.delete();
};

const handleReclaimTicket = async (interaction) => {
    const { user, channel: ticketChannel } = interaction;

    try {
        if (!ticketChannel.name.startsWith('ticket-')) {
            return await interaction.reply({
                content: 'Este comando solo funciona en canales de tickets.',
                ephemeral: true,
            });
        }

        const embed = new EmbedBuilder()
            .setColor(0x00ff00)
            .setTitle('Ticket Reclamado')
            .addFields(
                { name: 'Ticket Name', value: `${ticketChannel.name}`, inline: true },
                { name: 'Reclamado Por', value: `<@${user.id}>`, inline: true }
            )
            .setTimestamp()
            .setFooter({ text: 'Ticket Claim Information' });

        await ticketChannel.send({ embeds: [embed] });

        const logChannel = interaction.guild.channels.cache.find(
            (ch) => ch.name === 'ticket-logs'
        );

        if (logChannel) {
            await logChannel.send({ embeds: [embed] });
        }
        
        await interaction.reply({
            content: 'El ticket ha sido reclamado y se ha registrado esta acción.',
            ephemeral: true,
        });
    } catch (error) {
        console.error('Error al reclamar el ticket:', error);
        await interaction.reply({
            content: 'Hubo un error al intentar reclamar este ticket.',
            ephemeral: true,
        });
    }
};
