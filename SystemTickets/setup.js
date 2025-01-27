const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.content === '&setup-tickets' && message.member.permissions.has('Administrator')) {
            // Creamos el Embed con el contenido
            const embed = new EmbedBuilder()
                .setColor(0x0099ff)
                .setTitle('Sistema de tickets de polaris')
                .setDescription('✅ ¿Necesitas soporte? Haz click en el botón de aquí abajo para poder abrir un ticket con el soporte del servidor.')
                .setFooter({ text: '❌ Nota: Los tickets abiertos sin motivo o con algo no relacionado al soporte serán sancionados.' }); // Puedes personalizar más si es necesario

            const row = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId('create_ticket')
                    .setLabel('Abrir Ticket')
                    .setStyle(ButtonStyle.Primary)
            );
            await message.channel.send({ embeds: [embed], components: [row] });
        }
    });
};
