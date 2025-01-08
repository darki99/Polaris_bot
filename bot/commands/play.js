const { joinVoiceChannel, createAudioPlayer, createAudioResource, NoSubscriberBehavior } = require('@discordjs/voice');

async function join(message) {
    const voiceChannel = message.member?.voice.channel;

    if (!voiceChannel) {
        return message.reply('¡Debes estar en un canal de voz para usar este comando!');
    }

    const connection = joinVoiceChannel({
        channelId: voiceChannel.id,
        guildId: message.guild.id,
        adapterCreator: message.guild.voiceAdapterCreator,
    });

    message.reply('Me he unido al canal de voz.');
    return connection;
}

async function play(message, args) {
    const connection = await join(message);
    if (!connection) return;

    if (!args[0]) {
        return message.reply('Por favor, proporciona una URL o archivo para reproducir.');
    }

    const player = createAudioPlayer({
        behaviors: {
            noSubscriber: NoSubscriberBehavior.Play,
        },
    });

    const resource = createAudioResource(args[0]); // Debe ser una URL válida o un archivo local
    player.play(resource);
    connection.subscribe(player);

    message.reply(`Reproduciendo: ${args[0]}`);
}

function leave(message) {
    const voiceChannel = message.member?.voice.channel;

    if (!voiceChannel) {
        return message.reply('No estoy en un canal de voz actualmente.');
    }

    message.reply('Saliendo del canal de voz...');
    voiceChannel.leave(); // Cambiar esto si deseas manejar las conexiones manualmente
}

module.exports = { join, play, leave };
