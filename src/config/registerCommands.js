const { REST, Routes } = require('discord.js');
const { token, clientId } = require('./token');

// Define los comandos slash
const commands = [
    {
        name: 'invites',
        description: 'Muestra tus estadísticas de invitaciones.',
    },
    {
        name: 'bot',
        description: 'Muestra las estadísticas del bot.',
    },
    {
        name: 'moderation',
        description: 'Muestra la lista de comandos disponibles para la administración.',
    },
    {
        name: 'stats',
        description: 'Muestra tus estadísticas generales.',
    },
    {
        name: 'giveaway',
        description: 'Administra los sorteos.',
    },
];

// Configura el cliente REST
const rest = new REST({ version: '10' }).setToken(token);

(async () => {
    try {
        console.log('Iniciando el registro de comandos de aplicación...');

        // Registrar comandos globales
        await rest.put(
            Routes.applicationCommands(clientId), // Global (disponible en todos los servidores)
            { body: commands }
        );

        console.log('¡Comandos slash registrados exitosamente!');
    } catch (error) {
        console.error('Error al registrar los comandos:', error);
    }
})();
