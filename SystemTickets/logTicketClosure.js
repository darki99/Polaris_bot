module.exports = {
    logTicketClosure: async (interaction, reason, action) => {
        const { guild, channel } = interaction;
        const transcriptChannelId = '1324184108636700693'; // ID del canal transcript
        const transcriptChannel = guild.channels.cache.get(transcriptChannelId);

        if (!transcriptChannel) {
            console.error('Canal de transcript no encontrado');
            return;
        }

        const embed = {
            color: 0xFF0000,
            title: 'Ticket Cerrado',
            description: `**Ticket:** ${channel.name}\n**Razón:** ${reason || 'No proporcionada'}\n**Acción:** ${action}`,
            timestamp: new Date(),
            footer: {
                text: `Cerrado por: ${interaction.user.tag}`,
            },
        };

        await transcriptChannel.send({ embeds: [embed] });
    },
};
