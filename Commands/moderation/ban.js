module.exports = (message, args, isModerator) => {
    if (!isModerator) return message.reply('No tienes permiso para usar este comando. Solo personal administrativo esta autorizado.');
    const member = message.mentions.members.first();
    const reason = args.slice(1).join(' ') || 'Sin razón especificada';
    if (!member) return message.reply('Por favor, menciona a un usuario para banear.');

    member.ban({ reason })
        .then(() => message.channel.send(`${member.user.tag} ha sido baneado. Razón: ${reason}`))
        .catch(() => message.reply('No pude banear al usuario.'));
};
