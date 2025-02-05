module.exports = (message) => {
    const lowerCaseMessage = message.content.toLowerCase();

    if (lowerCaseMessage.includes('quién eres')) {
        message.channel.send('Soy Polaris, tu bot de Discord, listo para asistirte en cualquier momento.');
    }

    if (lowerCaseMessage.includes('cómo te llamas')) {
        message.channel.send('Soy Polaris, tu asistente en este servidor de Discord.');
    }

    if (lowerCaseMessage.includes('gracias')) {
        message.channel.send('¡De nada! Estoy aquí para ayudarte.');
    }
    
    if (lowerCaseMessage.includes('ip')) {
        message.channel.send('Aqui tienes la ip de polarismc: mc.polarismc.lat version 1.7 hasta la 1.9');
    }
};
