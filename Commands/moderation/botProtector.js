const { Events } = require("discord.js");

module.exports = (client) => {
    client.on(Events.GuildMemberAdd, async (member) => {
        if (member.user.bot) { 
            const auditLogs = await member.guild.fetchAuditLogs({ type: 28, limit: 1 }); // 28 = BOT_ADD
            const logEntry = auditLogs.entries.first();
            if (!logEntry) return;

            const { executor, target } = logEntry;

            const allowedBots = [
                "1325655548099690558",  
                "155149108183695360",  
                "720351927581278219",
                "294882584201003009",
                "1339679837295738950"   
            ];

            const logChannelId = "1325691992776376432";
            const logChannel = member.guild.channels.cache.get(logChannelId);
            const ownerId = member.guild.ownerId;

            if (!allowedBots.includes(target.id)) {
                await member.kick("Bot externo no autorizado detectado.");

                let alertMessage = `⚠️ **Bot no autorizado expulsado**\n**Bot:** ${target.tag} (${target.id})\n**Agregado por:** ${executor.tag} (${executor.id})\n`;

                if (executor.id !== ownerId) {
                    await member.guild.members.ban(executor.id, { reason: "Intentó agregar un bot no autorizado." });
                    alertMessage += `🔨 **El usuario ha sido baneado permanentemente.**`;
                } else {
                    alertMessage += `⚠️ **El usuario NO fue baneado porque es el dueño del servidor.**`;
                }

                if (logChannel) {
                    logChannel.send(alertMessage);
                } else {
                    console.warn("⚠️ Canal de logs no encontrado. Asegúrate de configurar el ID correcto.");
                }

                if (executor.id !== ownerId) {
                    const user = await member.guild.members.fetch(executor.id);
                    if (user) {
                        user.send(`🚫 Has sido baneado del servidor por intentar agregar un bot no autorizado.`);
                    }
                }
            }
        }
    });
};
