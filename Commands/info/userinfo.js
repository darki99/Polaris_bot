module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.author.bot || !message.content.startsWith('&userinfo')) return;

        const user = message.mentions.users.first() || message.author;
        const member = message.guild.members.cache.get(user.id);

        message.reply(`POLARIS SABE TU INFORMACION: 
        **Nombre:** ${user.username} 
        **ID:** ${user.id} 
        **Etiqueta:** ${user.tag} 
        **Fecha de unión:** ${member.joinedAt}`);
    });
};
