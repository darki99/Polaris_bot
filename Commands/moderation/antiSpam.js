const recentMessages = new Map();

module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.author.bot) return;

        const userId = message.author.id;
        const now = Date.now();
        const timeWindow = 5000; // 5 segundos
        const messageLimit = 5; // Limitar a 5 mensajes en 5 segundos

        if (!recentMessages.has(userId)) {
            recentMessages.set(userId, []);
        }

        const userMessages = recentMessages.get(userId);
        userMessages.push(now);

        // Eliminar mensajes antiguos fuera del tiempo de ventana
        while (userMessages[0] < now - timeWindow) {
            userMessages.shift();
        }

        if (userMessages.length > messageLimit) {
            message.delete(); // Elimina el mensaje de spam
            message.reply('¡No hagas spam! Has enviado demasiados mensajes en un corto periodo de tiempo.');
        }

        recentMessages.set(userId, userMessages);
    });
};
