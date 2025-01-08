// MODULOS

const { Client, GatewayIntentBits } = require('discord.js');
const { token } = require('./src/config/token');
const { handleCommands } = require('./Commands/moderation/handler');

// Crear un nuevo cliente
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
    ],
});

// Importar y ejecutar el archivo `startbot.js`
require('./Commands/info/startbot')(client);
require('./Commands/info/help')(client);

// Manejar mensajes
client.on('messageCreate', (message) => {
    if (message.author.bot) return;
    handleCommands(client, message);
});

client.login(token);
