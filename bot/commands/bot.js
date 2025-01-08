module.exports = (client) => {
    client.once('ready', () => {
        console.log(`Bot iniciado como ${client.user.tag}`);
    });
};