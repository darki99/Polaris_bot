const fs = require('fs');

module.exports = (guildId, userId) => {
    const logMessage = `Advertencia registrada: GuildID: ${guildId}, UserID: ${userId}, Fecha: ${new Date().toISOString()}\n`;
    fs.appendFile('warnings.log', logMessage, (err) => {
        if (err) {
            console.error('Error al guardar el log de advertencia:', err);
        } else {
            console.log('Advertencia registrada correctamente');
        }
    });
};
