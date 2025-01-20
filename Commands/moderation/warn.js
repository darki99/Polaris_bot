const logWarning = require('./logWarning');

module.exports = async (message, args, isModerator, client) => {
    if (!isModerator) return message.reply('No tienes permiso para usar este comando. Solo personal administrativo esta autorizado.');

    const member = message.mentions.members.first();
    const reason = args.slice(1).join(' ') || 'Sin razón especificada';
    if (!member) return message.reply('Por favor, menciona a un usuario para advertir.');

    // Notificar al usuario advertido
    try {
        await member.user.send(`MENSAJE AUTOMATICO: Has sido advertido en ${message.guild.name}. Razón: ${reason}, por favor no responder a este mensaje.`);
    } catch (error) {
        console.error(`No se pudo enviar un DM a ${member.user.tag}.`, error);
    }

    // Notificar en un canal específico por ID
    const logChannelId = '1325691992776376432';
    const logChannel = message.guild.channels.cache.get(logChannelId);
    if (logChannel && logChannel.isTextBased()) {
        logChannel.send(`Advertencia: ${member.user.tag} ha recibido una advertencia por comportamiento inapropiado en el servidor Polaris por las siguiente razon: ${reason}`);
    } else {
        console.error('El canal especificado no se encontró o no es un canal de texto.');
    }

    message.channel.send(`El usuario ${member.user.tag} ha sido advertido. Razón: ${reason}`);
    logWarning(message.guild, member.user.id, client);
};
