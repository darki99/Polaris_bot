const { ActionRowBuilder, ButtonBuilder, EmbedBuilder } = require('discord.js');

// Mapa para almacenar las calificaciones temporales
const ticketRatings = new Map();

/**
 * Enviar una solicitud de calificación cuando se cierra un ticket.
 * @param {User} user - Usuario que abrió el ticket.
 * @param {Channel} ticketChannel - Canal del ticket cerrado.
 */
const sendRatingRequest = async (user, ticketChannel) => {
    try {
        const embed = new EmbedBuilder()
            .setColor(0xf1c40f)
            .setTitle('⭐ Califica nuestro servicio')
            .setDescription(`Por favor, califica el soporte recibido en este ticket.`)
            .setFooter({ text: 'Tu opinión es importante para mejorar el servicio.' });

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder().setCustomId(`rate_1_${ticketChannel.id}`).setLabel('⭐').setStyle('Secondary'),
                new ButtonBuilder().setCustomId(`rate_2_${ticketChannel.id}`).setLabel('⭐⭐').setStyle('Secondary'),
                new ButtonBuilder().setCustomId(`rate_3_${ticketChannel.id}`).setLabel('⭐⭐⭐').setStyle('Secondary'),
                new ButtonBuilder().setCustomId(`rate_4_${ticketChannel.id}`).setLabel('⭐⭐⭐⭐').setStyle('Secondary'),
                new ButtonBuilder().setCustomId(`rate_5_${ticketChannel.id}`).setLabel('⭐⭐⭐⭐⭐').setStyle('Secondary')
            );

        await user.send({ embeds: [embed], components: [row] });

        // Guardamos la referencia del ticket para la calificación
        ticketRatings.set(ticketChannel.id, { userId: user.id });

    } catch (error) {
        console.error('❌ Error al enviar la solicitud de calificación:', error);
    }
};

/**
 * Manejar la calificación de un ticket por parte del usuario.
 */
const handleRating = async (interaction) => {
    try {
        const { customId, user } = interaction;
        const [_, ratingValue, ticketId] = customId.split('_');

        if (!ticketId || !ratingValue) {
            return interaction.reply({ content: '❌ Error al registrar la calificación.', ephemeral: true });
        }

        const rating = parseInt(ratingValue);
        if (isNaN(rating) || rating < 1 || rating > 5) {
            return interaction.reply({ content: '❌ Calificación inválida.', ephemeral: true });
        }

        // Verificar si el ticket tiene registro en `ticketRatings`
        const ticketData = ticketRatings.get(ticketId);
        if (!ticketData) {
            return interaction.reply({ content: '❌ No se encontró la información del ticket.', ephemeral: true });
        }

        // Verificar que el usuario que califica es el que abrió el ticket
        if (user.id !== ticketData.userId) {
            return interaction.reply({ content: '❌ Solo el usuario que abrió el ticket puede calificar.', ephemeral: true });
        }

        // 📌 Canal de logs corregido (debe ser `1324184108636700693`)
        const logChannel = await interaction.client.channels.fetch('1339065904935342080');
        if (!logChannel) {
            return interaction.reply({ content: '❌ No se encontró el canal de logs.', ephemeral: true });
        }

        // Construcción del embed con el formato anterior
        const embed = new EmbedBuilder()
            .setColor(0xf1c40f)
            .setTitle('CALIFICACIÓN DADA POR EL USUARIO POR SERVICIOS Y TICKETS RESUELTOS')
            .addFields(
                { name: "TICKET ID", value: ticketId },
                { name: "USUARIO QUE CALIFICO", value: `<@${user.id}>` },
                { name: "CALIFICACION", value: '⭐'.repeat(rating) }
            )
            .setFooter({ text: 'Sistema de Calificaciones de Tickets' })
            .setTimestamp();

        // Enviar el embed al canal de logs
        await logChannel.send({ embeds: [embed] });

        // Confirmar la calificación al usuario
        await interaction.reply({ content: `✅ ¡Gracias por tu calificación de ${'⭐'.repeat(rating)}!`, ephemeral: true });

        // Eliminar la calificación del mapa
        ticketRatings.delete(ticketId);

    } catch (error) {
        console.error('❌ Error al manejar la calificación:', error);
    }
};

module.exports = {
    sendRatingRequest,
    handleRating,
};
