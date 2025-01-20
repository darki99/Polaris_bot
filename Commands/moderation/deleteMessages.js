// Importar los módulos necesarios
const { PermissionFlagsBits } = require('discord.js');

module.exports = (client) => {
    // Manejar el evento `messageCreate`
    client.on('messageCreate', async (message) => {
        // Ignorar mensajes del bot
        if (message.author.bot) return;

        // Comando &delete para eliminar un mensaje específico
        if (message.content.startsWith('&delete')) {
            try {
                await message.delete(); // Elimina el mensaje
                console.log('Mensaje eliminado exitosamente.');
            } catch (error) {
                console.error('No se pudo eliminar el mensaje:', error);
            }
        }

        // Comando &purge para eliminar varios mensajes
        if (message.content.startsWith('&purge')) {
            const args = message.content.split(' ');
            const amount = parseInt(args[1]);

            if (isNaN(amount) || amount < 1 || amount > 100) {
                return message.reply('Por favor, proporciona un número válido entre 1 y 100.');
            }

            try {
                await message.channel.bulkDelete(amount, true);
                await message.channel.send(`Se eliminaron ${amount} mensajes. 🧹`);
            } catch (error) {
                console.error('Error al eliminar mensajes:', error);
                message.channel.send('No pude eliminar los mensajes debido a un error.');
            }
        }

        // Comando &cleanUser para eliminar mensajes de un usuario específico
        if (message.content.startsWith('&cleanUser')) {
            const args = message.content.split(' ');
            const userId = args[1];

            if (!userId) {
                return message.reply('Por favor, proporciona un ID de usuario.');
            }

            try {
                const messages = await message.channel.messages.fetch({ limit: 100 });
                const userMessages = messages.filter(msg => msg.author.id === userId);

                await message.channel.bulkDelete(userMessages, true);
                await message.channel.send(`Se eliminaron ${userMessages.size} mensajes del usuario.`);
            } catch (error) {
                console.error('Error al limpiar mensajes del usuario:', error);
                message.channel.send('No pude eliminar los mensajes debido a un error.');
            }
        }
    });
};
