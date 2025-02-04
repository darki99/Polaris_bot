const { ActivityType } = require('discord.js'); // Asegúrate de importar ActivityType

module.exports = (client) => {
    client.once('ready', () => {
        console.log(`✅ Bot iniciado como ${client.user.tag}`);

        client.user.setActivity('mc.polarismc.lat', { 
            type: ActivityType.Playing // Ahora ActivityType está definido
        });
    });
};
