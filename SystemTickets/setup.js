const { EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');

module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.content === '&setup-tickets' && message.member.permissions.has('Administrator')) {
            // Obtener el logo del servidor
            const serverIcon = message.guild.iconURL({ dynamic: true, size: 1024 });

            // Crear el Embed con el logo
            const embed = new EmbedBuilder()
                .setColor(0x0099ff)
                .setTitle('🎟️ Sistema de Tickets - Polaris')
                .setDescription(
                    '✅ **Selecciona el motivo de tu ticket**\n' +
                    'Usa el menú desplegable a continuación para elegir el tipo de soporte que necesitas.'
                )
                .setThumbnail(serverIcon)
                .setFooter({ 
                    text: '⚠️ El mal uso del sistema de tickets puede conllevar sanciones.', 
                    iconURL: serverIcon
                });

            // Crear el menú desplegable con opciones
            const selectMenu = new StringSelectMenuBuilder()
                .setCustomId('ticket_select')
                .setPlaceholder('📌 Selecciona una opción...')
                .addOptions([
                    {
                        label: '🛠 Asistencia General',
                        description: 'Consultas y dudas sobre el servidor.',
                        value: 'soporte_general',
                    },
                    {
                        label: '🔧 Soporte Técnico',
                        description: 'Problemas de conexión, lag o errores en el servidor.',
                        value: 'reporte_tecnico',
                    },
                    {
                        label: '💰 Gestión de Compras',
                        description: 'Soporte relacionado con compras dentro del servidor.',
                        value: 'gestion_compras',
                    },
                    {
                        label: '🔔 Reclamo de premios',
                        description: 'Solicitar un premio de sorteo ganado.',
                        value: 'solicitud_sorteo',
                    },
                    {
                        label: '🚨 Reporte de Conducta',
                        description: 'Denunciar a un usuario que incumple las normas.',
                        value: 'reporte_conducta',
                    },
                    {
                        label: '🐞 Reporte de Errores',
                        description: 'Informar sobre bugs o fallos en el servidor.',
                        value: 'reporte_errores',
                    },
                    {
                        label: '⚖ Apelaciones de Sanción',
                        description: 'Solicitar revisión de una sanción impuesta.',
                        value: 'apelacion_sancion',
                    },
                    {
                        label: '🎖 Solicitudes de Rango',
                        description: 'Aplicaciones para staff, rangos especiales o equipos.',
                        value: 'staff_apply',
                    }
                ]);                

            // Crear la fila con el menú
            const row = new ActionRowBuilder().addComponents(selectMenu);

            // Enviar mensaje con embed y menú
            await message.channel.send({ embeds: [embed], components: [row] });
        }
    });
};
