const { EmbedBuilder } = require('discord.js');  // Asegúrate de que EmbedBuilder esté importado

module.exports = (client) => {
    client.on('guildMemberAdd', (member) => {
        const welcomeChannelId = '1329949275580403732'; // Reemplaza con el ID del canal de bienvenida
        const anunciosChannelId = '1321358828851302462'; // Reemplaza con el ID del canal de anuncios
        const normasChannelId = '1321355644313272343'; // Reemplaza con el ID del canal de normas
        const actualizacionesdelservidorChannelId = '1324196229281873951'; // Reemplaza con el ID del canal de modalidades

        const channel = member.guild.channels.cache.get(welcomeChannelId);
        if (!channel) {
            console.error('Canal de bienvenida no encontrado.');
            return;
        }

        // Crear el Embed
        const welcomeEmbed = new EmbedBuilder()
            .setColor('#00FF00')  // Puedes elegir el color que desees
            .setTitle('¡Bienvenido a polaris! :crescent_moon:')
            .setDescription(`
¡Bienvenido <@${member.id}>! 🤗

Reglas, actualizaciones e información ⤵️
➜ Obtén información sobre nosotros, cambios realizados y algunas reglas a seguir:
⁠📣 <#${anunciosChannelId}>
⁠📚 <#${normasChannelId}>
⁠🎮 <#${actualizacionesdelservidorChannelId}>
            `)
            .setThumbnail(member.user.displayAvatarURL())  // Añade la imagen de perfil del usuario
            .setTimestamp();  // Añade la fecha de cuando se unió

        // Enviar el mensaje Embed al canal de bienvenida
        channel.send({ embeds: [welcomeEmbed] }).catch(console.error);
    });
};
