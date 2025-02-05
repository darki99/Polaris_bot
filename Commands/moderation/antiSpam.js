const recentMessages = new Map();
const cooldown = new Map();

module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.author.bot) return;

        const userId = message.author.id;
        const now = Date.now();
        const timeWindow = 5000;
        const messageLimit = 5;
        const cooldownTime = 10000;

        // Verificar si el usuario está en el cooldown para respuestas
        if (cooldown.has(userId)) {
            const lastReply = cooldown.get(userId);
            if (now - lastReply < cooldownTime) {
                return;
            }
        }

        if (!recentMessages.has(userId)) {
            recentMessages.set(userId, []);
        }

        const userMessages = recentMessages.get(userId);
        userMessages.push(now);

        // Eliminar mensajes antiguos fuera del tiempo de ventana
        while (userMessages[0] < now - timeWindow) {
            userMessages.shift();
        }

        // Verificar si el usuario ha superado el límite de mensajes
        if (userMessages.length > messageLimit) {
            message.delete();
            await message.reply('¡No hagas spam! Has enviado demasiados mensajes en un corto periodo de tiempo.');

            // Registrar el tiempo de la última respuesta para el cooldown
            cooldown.set(userId, now);
        }

        recentMessages.set(userId, userMessages);
    });
};
