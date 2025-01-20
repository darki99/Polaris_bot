module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.author.bot || !message.content.startsWith('&all')) return;

        // Asegúrate de que el mensaje es enviado por un administrador o que tenga permisos
        if (!message.member.permissions.has('ADMINISTRATOR')) {
            return message.reply('No tienes permisos para enviar mensajes directos a todos los miembros.');
        }

        const args = message.content.slice(7).trim();
        if (!args) return message.reply('Por favor, ingresa el mensaje que deseas enviar a todos los miembros.');

        const dmMessage = args.trim();
        const members = message.guild.members.cache;

        let successCount = 0;
        let failureCount = 0;
        let failedUsers = [];

        // Itera sobre todos los miembros del servidor
        for (const member of members.values()) {
            // Verifica que el miembro no sea un bot
            if (!member.user.bot) {
                try {
                    await member.send(dmMessage); // Intentar enviar el mensaje directo
                    successCount++; // Incrementar si el mensaje fue exitoso
                } catch (error) {
                    // Si no se pudo enviar el mensaje, logueamos el error
                    console.error(`No se pudo enviar el DM a ${member.user.tag}: ${error.message}`);
                    failedUsers.push(member.user.tag); // Almacenar usuario fallido
                    failureCount++; // Incrementar en caso de error
                }
            }
        }

        // Enviar un mensaje de confirmación al canal donde se ejecutó el comando
        message.reply(`Se intentaron enviar mensajes directos a todos los miembros. Éxito: ${successCount}, Fallos: ${failureCount}. Usuarios que no recibieron el mensaje: ${failedUsers.join(', ')}`);
    });
};
