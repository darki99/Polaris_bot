module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.author.bot || !message.content.startsWith('&socials')) return;

        const embed = {
            title: '¡Síguenos en nuestras redes sociales!',
            description: '¡Mantente al tanto de nuestras novedades, eventos y más! Únete a nuestras redes sociales para no perderte nada.',
            fields: [
                {
                    name: 'TIENDA DE POLARIS',
                    value: 'TIENDA OFICIAL: **[store.polarismc.lat]**', // Reemplaza con el enlace de Twitter de tu comunidad
                },
                {
                    name: 'IP DE MINECRAFT',
                    value: 'IP DEL SERVIDOR DE MINECRAFT: **[mc.polarismc.lat]**', // Reemplaza con el enlace de Instagram de tu comunidad
                },
                {
                    name: 'YOUTUBE',
                    value: 'Suscríbete a nuestro canal de YouTube: **[polaris]**', // Reemplaza con el enlace de Facebook de tu comunidad
                },
                {
                    name: 'DISCORD',
                    value: 'UNETE A NUESTRO DISCORD: **[discord.polarismc.lat]**', // Reemplaza con el enlace de YouTube de tu comunidad
                },
                {
                    name: 'PAGINA WEB',
                    value: 'UNETE A NUESTRO RINCON: **[N/A]**', // Reemplaza con el enlace de YouTube de tu comunidad
                },
            ],
            color: 0x00acee, // Color del embed (puedes elegir el color que prefieras)
            thumbnail: {
                url: '', // Reemplaza con el enlace a tu logo o imagen de la comunidad
            },
            footer: {
                text: '¡Gracias por ser parte de polaris!',
            },
        };

        message.channel.send({ embeds: [embed] });
    });
};
