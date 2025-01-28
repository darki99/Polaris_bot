module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.author.bot || !message.content.startsWith('&serverinfo')) return;

        const server = message.guild;

        /// Verificación para asegurar que `server.owner` está disponible
        const serverOwner = server.owner ? server.owner.user.tag : 'No disponible';

        message.reply(`INFORMACION SOBRE POLARIS:
        **Nombre del servidor:** ${server.name}
        **Miembros:** ${server.memberCount}
        **Fecha de creación:** ${server.createdAt.toDateString()}
        **Dueño:** ${serverOwner}`);
    });
};
