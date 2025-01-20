module.exports = (client) => {
    client.on('messageCreate', (message) => {
        if (message.author.bot || !message.content.startsWith('&poll')) return;

        const poll = message.content.slice(5).trim();
        if (!poll) {
            return message.reply('Por favor, proporciona una pregunta para la encuesta.');
        }

        message.channel.send(`📊ENCUENTAS DE POLARIS: **${poll}**`).then(sentMessage => {
            sentMessage.react('👍'); // Reacción positiva
            sentMessage.react('👎'); // Reacción negativa
        });
    });
};
