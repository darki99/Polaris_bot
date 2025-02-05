module.exports = (client) => {
    client.on('guildMemberAdd', async (member) => {
        const auditLogs = await member.guild.fetchAuditLogs({ limit: 1 });
        const logEntry = auditLogs.entries.first();

        if (!logEntry) return;

        const inviter = logEntry.executor;
        const inviterId = inviter.id;
        const inviterTag = inviter.tag;

        // Formatear el mensaje con los IDs
        const joinMessage = `${member.user.tag} (ID: ${member.id}) joined the polaris server, they were invited by @${inviterTag} (ID: ${inviterId}).`;

        const logChannelId = '1326997274013732944'; // Reemplaza esto con el ID real de tu canal de logs
        const logChannel = member.guild.channels.cache.get(logChannelId);

        if (logChannel) {
            logChannel.send(joinMessage);
        } else {
            console.error('Canal de logs no encontrado.');
        }
    });

    // Cuando un miembro abandona el servidor
    client.on('guildMemberRemove', async (member) => {
        const auditLogs = await member.guild.fetchAuditLogs({ limit: 1 });
        const logEntry = auditLogs.entries.first();

        if (!logEntry) return;

        const inviter = logEntry.executor;
        const inviterId = inviter.id;
        const inviterTag = inviter.tag;

        const leftMessage = `${member.user.tag} (ID: ${member.id}) left the polaris server, they were invited by @${inviterTag} (ID: ${inviterId}).`;

        // Canal de logs por ID
        const logChannelId = '1326997274013732944';
        const logChannel = member.guild.channels.cache.get(logChannelId);

        if (logChannel) {
            logChannel.send(leftMessage);
        } else {
            console.error('Canal de logs no encontrado.');
        }
    });
};
