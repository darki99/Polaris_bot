module.exports = (message) => {
    const lowerCaseMessage = message.content.toLowerCase();

    // Saludos
    if (lowerCaseMessage.includes('hola') || lowerCaseMessage.includes('buenas')) {
        message.channel.send('¡Hola! ¿Cómo te encuentras hoy?');
    }

    if (lowerCaseMessage.includes('buenos días')) {
        message.channel.send('¡Buenos días! Espero que tengas un excelente día.');
    }

    if (lowerCaseMessage.includes('buenas tardes')) {
        message.channel.send('¡Buenas tardes! ¿Cómo va tu día?');
    }

    if (lowerCaseMessage.includes('buenas noches')) {
        message.channel.send('¡Buenas noches! Descansa bien.');
    }

    // Preguntas comunes
    if (lowerCaseMessage.includes('cómo estás') || lowerCaseMessage.includes('cómo te va')) {
        message.channel.send('Estoy muy bien, gracias por preguntar. ¿Y tú?');
    }

    if (lowerCaseMessage.includes('qué haces')) {
        message.channel.send('Aquí, siempre listo para ayudarte en lo que necesites.');
    }

    if (lowerCaseMessage.includes('quién eres')) {
        message.channel.send('Soy Polaris, tu bot de Discord, listo para asistirte en cualquier momento.');
    }

    if (lowerCaseMessage.includes('cómo te llamas')) {
        message.channel.send('Soy Polaris, tu asistente en este servidor de Discord.');
    }

    if (lowerCaseMessage.includes('gracias')) {
        message.channel.send('¡De nada! Estoy aquí para ayudarte.');
    }

    if (lowerCaseMessage.includes('adiós') || lowerCaseMessage.includes('hasta luego')) {
        message.channel.send('¡Hasta luego! Que tengas un excelente día.');
    }

    // Preguntas sobre programación
    if (lowerCaseMessage.includes('en qué estás programado')) {
        message.channel.send('Estoy programado en JavaScript, usando la librería discord.js.');
    }

    if (lowerCaseMessage.includes('sabes programar')) {
        message.channel.send('Sí, estoy programado para entender y responder comandos en Discord.');
    }

    if (lowerCaseMessage.includes('puedes ayudarme con programación')) {
        message.channel.send('¡Claro! Puedo intentar ayudarte con preguntas de programación. ¿En qué necesitas ayuda?');
    }

    if (lowerCaseMessage.includes('qué es discord.js')) {
        message.channel.send('discord.js es una poderosa librería de JavaScript que permite interactuar con la API de Discord para crear bots.');
    }

    if (lowerCaseMessage.includes('qué lenguajes conoces')) {
        message.channel.send('Principalmente manejo JavaScript, pero puedo ayudarte con conceptos básicos de otros lenguajes de programación también.');
    }

    // Puedes añadir más preguntas y respuestas aquí
};
