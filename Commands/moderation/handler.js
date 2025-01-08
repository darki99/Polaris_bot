const handleBan = require('./ban');
const handleKick = require('./kick');
const handleWarn = require('./warn');
const moderatorRoleIds = ['1321358015495929887', '1321357912840605756', '1321357829780672612'];
const autoResponses = require('./AutoResponses');

function handleCommands(client, message) {
    const args = message.content.split(' ');
    const command = args.shift().toLowerCase();
    const isModerator = message.member.roles.cache.some((role) => moderatorRoleIds.includes(role.id));

    autoResponses(message);

    if (command === '&ban') handleBan(message, args, isModerator);
    else if (command === '&kick') handleKick(message, args, isModerator);
    else if (command === '&warn') handleWarn(message, args, isModerator);
}

module.exports = { handleCommands };
