// MODULOS
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const { token } = require('./src/config/token');
const { handleCommands } = require('./Commands/moderation/handler');

// Crear un nuevo cliente
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildVoiceStates,
    ],
});

// Aumentar el número máximo de oyentes para evitar advertencias
client.setMaxListeners(20); // Puedes cambiar el número según lo necesites

// Importar y ejecutar el archivo `startbot.js`
require('./Commands/info/startbot')(client);
require('./Commands/info/help')(client);
require('./Commands/info/welcomechannel')(client);
require('./Commands/moderation/autoModeracion')(client);
require('./Commands/moderation/deleteMessages')(client);
require('./Commands/moderation/polls')(client);
require('./Commands/info/userinfo')(client);
require('./Commands/info/serverInfo')(client);
require('./Commands/moderation/antiSpam')(client);
require('./Commands/info/socials')(client);
require('./Commands/info/dm')(client);
require('./Commands/info/dm_all')(client);
require('./SystemTickets/interactionHandler')(client);
require('./SystemTickets/setup')(client);

// Manejar mensajes
client.on('messageCreate', (message) => {
    // Ignorar si el mensaje es de un bot
    if (message.author.bot) return;

    // Comando &embed (sin espacio después del comando)
    if (message.content.startsWith('&embed')) {
        // Eliminar el comando &embed y separar los argumentos
        const args = message.content.slice(6).trim().split('|');
        
        // Si no hay suficiente información, enviar un mensaje de error
        if (args.length < 2) {
            return message.reply('Por favor, usa el formato: `&embed <título> | <descripción>`');
        }

        // El primer argumento será el título y el segundo la descripción
        const title = args[0].trim();
        const description = args[1].trim();

        const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
        // Crear el embed con los parámetros proporcionados
        const embed = new EmbedBuilder()
            .setColor(randomColor) // Color del borde
            .setTitle(title)
            .setDescription(description)
            .setTimestamp(); // Añadir un timestamp si lo deseas

        // Enviar el embed al canal donde se escribió el comando
        return message.channel.send({ embeds: [embed] }); // Detener aquí
    }

    // Manejar otros comandos
    handleCommands(client, message);
});

// Manejar interacciones de comandos
client.on('interactionCreate', async interaction => {
    if (!interaction.isCommand()) return;

    const { commandName } = interaction;

    if (commandName === 'invites') {
        await interaction.reply('Estadísticas de invitaciones.');
    } else if (commandName === 'bot') {
        await interaction.reply('Muestra las estadísticas del bot.');
    } else if (commandName === 'moderation') {
        await interaction.reply('Muestra la lista de comandos disponibles para la administración.');
    } else if (commandName === 'stats') {
        await interaction.reply('Estadísticas generales.');
    } else if (commandName === 'giveaway') {
        await interaction.reply('Administración de sorteos.');
    }
});

client.login(token);
