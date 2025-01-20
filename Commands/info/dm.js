module.exports = (client) => {
    client.on('messageCreate', async (message) => {
        if (message.author.bot || !message.content.startsWith('&dm')) return;

        // IDs de los roles permitidos
        const allowedRoleIDs = [
            '1321358015495929887',//polaris  
            '1321357912840605756',//administrador
            '1326772681470771283',//dvps
            '1326772498968219708',//dvpss
            '1321357574506938368',//dvpj
            '1321357829780672612'//sp
        ];

        // Verificar si el autor tiene al menos uno de los roles permitidos
        if (!allowedRoleIDs.some(roleID => message.member.roles.cache.has(roleID))) {
            return message.reply('No tienes permiso para usar este comando. Solo personal administrativo esta autorizado.');
        }

        // Asegúrate de que se mencione a un usuario
        const mentionedUser = message.mentions.users.first();
        if (!mentionedUser) return message.reply('Por favor, menciona a un usuario para enviar el mensaje.');

        const args = message.content.slice(4).trim().split(' | ');
        if (args.length < 2) return message.reply('Por favor, usa el formato: `&dm <usuario> | <mensaje>`');

        const dmMessage = args[1].trim();

        try {
            // Enviar un mensaje directo (DM) al usuario mencionado
            await mentionedUser.send(dmMessage);
            message.reply(`Mensaje enviado correctamente a ${mentionedUser.tag}`);
        } catch (error) {
            console.error('Error al enviar DM:', error);
            message.reply('No se pudo enviar el mensaje directo. Asegúrate de que el usuario permita recibir mensajes directos.');
        }
    });
};
