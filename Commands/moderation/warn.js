const logWarning = require('./logWarning');

module.exports = (message, args, isModerator) => {
    if (!isModerator) return message.reply('No tienes permisos para advertir miembros.');
    const member = message.mentions.members.first();
    const reason = args.slice(1).join(' ') || 'Sin razón especificada';
    if (!member) return message.reply('Por favor, menciona a un usuario para advertir.');

    message.channel.send(`${member.user.tag} ha sido advertido. Razón: ${reason}`);
    logWarning(message.guild.id, member.user.id);
};
