// inviteTracker.js
module.exports = (client) => {
    // Cuando un miembro se une al servidor
    client.on('guildMemberAdd', async (member) => {
        // Obtener los registros de auditoría de la invitación sin usar action_type
        const auditLogs = await member.guild.fetchAuditLogs({ limit: 1 }); // Obtener el último registro de auditoría
        const logEntry = auditLogs.entries.first();

        if (!logEntry) return;

        // Verificar si el miembro fue invitado por alguien
        const inviter = logEntry.executor;
        const inviterId = inviter.id;  // ID del usuario que invitó
        const inviterTag = inviter.tag;  // Nombre del usuario que invitó (para referencia)

        // Formatear el mensaje con los IDs
        const joinMessage = `${member.user.tag} (ID: ${member.id}) joined the polaris server, they were invited by @${inviterTag} (ID: ${inviterId}).`;

        // Canal de logs por ID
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
        // Obtener los registros de auditoría de la salida del miembro
        const auditLogs = await member.guild.fetchAuditLogs({ limit: 1 }); // Obtener el último registro de auditoría
        const logEntry = auditLogs.entries.first();

        if (!logEntry) return;

        // Verificar si el miembro fue invitado por alguien
        const inviter = logEntry.executor;
        const inviterId = inviter.id;  // ID del usuario que invitó
        const inviterTag = inviter.tag;  // Nombre del usuario que invitó (para referencia)

        // Formatear el mensaje con los IDs
        const leftMessage = `${member.user.tag} (ID: ${member.id}) left the polaris server, they were invited by @${inviterTag} (ID: ${inviterId}).`;

        // Canal de logs por ID
        const logChannelId = '1326997274013732944'; // Reemplaza esto con el ID real de tu canal de logs
        const logChannel = member.guild.channels.cache.get(logChannelId);

        if (logChannel) {
            logChannel.send(leftMessage);
        } else {
            console.error('Canal de logs no encontrado.');
        }
    });
};
