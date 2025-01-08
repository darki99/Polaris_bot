const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const { token } = require('./src/config/token');

// CREACION DE UN NUEVO CLIENTE
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
    ],
});

// Importar comandos
require('./bot/commands/bot.js')(client);

// Importar funciones de reproducción de música
const { join, leave, play } = require('./bot/commands/play.js');

// Función para registrar la advertencia
async function logWarning(guildId, userId) {
    const logMessage = `Advertencia registrada: GuildID: ${guildId}, UserID: ${userId}, Fecha: ${new Date().toISOString()}\n`;
    fs.appendFile('warnings.log', logMessage, (err) => {
        if (err) {
            console.error('Error al guardar el log de advertencia:', err);
        } else {
            console.log('Advertencia registrada correctamente');
        }
    });
}

// EVENTO DE MENSAJES
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    // Respuesta automática al mensaje 'hola'
    if (message.content.toLowerCase() === 'hola') {
        message.channel.send('¡Hola! ¿En qué puedo ayudarte?');
    }

    // Respuesta automática al mensaje 'ps'
    if (message.content.toLowerCase() === 'ps') {
        message.channel.send(
            `¡Hola! Soy Polaris, tu bot de Discord, desarrollado por **${message.author.username}**.`,
        );
    }

    // Respuesta al comando &contacto
    if (message.content.toLowerCase() === '&contacto') {
        message.channel.send(
            'Puedes contactar a un moderador escribiendo en el canal de soporte o enviando un mensaje privado a un administrador.',
        );
    }

    // Respuesta al comando &embed
    if (message.content.startsWith('&embed')) {
        const args = message.content.split(' ').slice(1);
        const title = args[0];
        const description = args.slice(1).join(' ');

        if (!title || !description) {
            return message.reply(
                'Por favor, proporciona un título y una descripción. Ejemplo: `&embed Título Esto es una descripción`',
            );
        }

        const embed = new EmbedBuilder()
            .setTitle(title)
            .setDescription(description)
            .setColor(0x00ae86);

        message.channel.send({ embeds: [embed] });
    }

    // Comando &join
    if (message.content.startsWith('&join')) {
        await join(message);
    }

    // Comando &leave
    if (message.content.startsWith('&leave')) {
        leave(message);
    }

    // Comando &play
    if (message.content.startsWith('&play')) {
        const args = message.content.split(' ').slice(1);
        await play(message, args);
    }
});

client.login(token);
