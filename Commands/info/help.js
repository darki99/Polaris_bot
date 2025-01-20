const { EmbedBuilder } = require('discord.js');
const dm = require('./dm');

module.exports = (client) => {
    client.on('messageCreate', message => {
        if (message.author.bot) return;

        const args = message.content.split(' ');
        const command = args.shift().toLowerCase();

        if (command === '&help') {
            const requestedCommand = args[0];
            if (requestedCommand) {
                const commandInfo = getCommandInfo(requestedCommand);
                if (commandInfo) {
                    const embed = new EmbedBuilder()
                        .setTitle(`Comando: &${requestedCommand}`)
                        .setDescription(commandInfo.description)
                        .addFields({ name: 'Uso', value: commandInfo.usage })
                        .setColor(0x00AE86);

                    message.channel.send({ embeds: [embed] });
                } else {
                    message.channel.send(`No se encontró información para el comando &${requestedCommand}.`);
                }
            } else {
                const commandsList = getAllCommands();
                const embed = new EmbedBuilder()
                    .setTitle('LISTA DE COMANDOS DE POLARIS PUBLICOS')
                    .setDescription('Aquí están todos los comandos que puedes usar, recuerda que para usar los comandos estan diseñados solamente para usar el prefijo & :')
                    .addFields(commandsList.map(cmd => ({ name: `&${cmd.name}`, value: cmd.description })))
                    .setColor(0x00AE86);

                message.channel.send({ embeds: [embed] });
            }
        }
    });

    function getCommandInfo(commandName = null) {
        const commands = {
            serverinfo: { description: 'informacion sobre el servidor de polaris.', usage: '&serverinfo' },
            socials: { description: 'Aqui podrias visualizar nuestras redes sociales.', usage: '&socials' },
            userinfo: { description: 'Aqui podrias visualizar tu perfil.', usage: '&userinfo' },
            serverinfo: { description: 'Polaris informa.', usage: '&serverinfo' },
            dm: { description: 'Puedes mandar un mensaje con el bot polaris a una persona por interno.', usage: '&dm' },
            delete: { description: 'Elimina un mensaje en especifico.', usage: '&delete' },
            purge: { description: 'Elimina multiples mensajes.', usage: '&purge' },
            ban: { description: 'Banea a un usuario del servidor.', usage: '&ban @usuario [razón]' },
            kick: { description: 'Expulsa a un usuario del servidor.', usage: '&kick @usuario [razón]' },
            warn: { description: 'Advierte a un usuario.', usage: '&warn @usuario [razón]' },
            embed: { description: 'Envía un mensaje embed.', usage: '&embed título descripción' },
            // Añade más comandos según sea necesario
        };

        return commandName ? commands[commandName] : commands;
    }

    function getAllCommands() {
        const commands = getCommandInfo();
        return Object.keys(commands).map(cmd => ({
            name: cmd,
            description: commands[cmd].description,
        }));
    }
};
