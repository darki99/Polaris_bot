module.exports = (client) => {
    const inviteTracker = new Map(); // Para almacenar las invitaciones de los usuarios

    // Monitorear cuando un miembro se une al servidor
    client.on('guildMemberAdd', async (member) => {
        const guild = member.guild;

        // Obtener los registros de auditoría (recuperar las invitaciones)
        const auditLogs = await guild.fetchAuditLogs({ type: 'INVITE_CREATE', limit: 5 });
        const invites = auditLogs.entries;

        // Revisa si se trata de un raid
        const now = Date.now();
        const threshold = 10000; // 10 segundos de monitoreo
        const maxInvites = 5; // Número máximo de invitaciones por persona en el periodo

        // Filtra las invitaciones que fueron creadas en los últimos 10 segundos
        const recentInvites = invites.filter(log => now - log.createdTimestamp < threshold);

        // Verifica si hay más de 5 invitaciones dentro del intervalo
        if (recentInvites.length >= maxInvites) {
            // Aquí se puede agregar lógica para manejar el raid (ej. banear, kickear, etc.)
            const inviter = recentInvites[0].executor; // Persona que invitó

            // Enviar mensaje de advertencia al canal de logs
            const logChannel = guild.channels.cache.get('1325691992776376432');
            if (logChannel) {
                logChannel.send(`🚨 ¡Posible RAID detectado! Más de ${maxInvites} usuarios fueron invitados en menos de ${threshold / 1000} segundos.`);
            }

            // Podrías banear a la persona que está invitando masivamente
            await inviter.ban({ reason: 'Raid de invitaciones detectado' });
            console.log(`Usuario ${inviter.tag} baneado por invitaciones masivas.`);
        }

        // Aquí también podrías verificar el tipo de usuario que se unió, si se detecta que son bots, eliminarlos.
    });
};
