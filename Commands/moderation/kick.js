module.exports = (message, args, isModerator) => {
    if (!isModerator) return message.reply('No tienes permiso para usar este comando. Solo personal administrativo esta autorizado.');
    const member = message.mentions.members.first();
    const reason = args.slice(1).join(' ') || 'Sin razón especificada';
    if (!member) return message.reply('Por favor, menciona a un usuario para expulsar.');

    member.kick(reason)
        .then(() => message.channel.send(`${member.user.tag} ha sido expulsado. Razón: ${reason}`))
        .catch(() => message.reply('No pude expulsar al usuario.'));
};
