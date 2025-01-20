// Archivo: Commands/moderation/autoModeracion.js

module.exports = (client) => {
    const palabrasProhibidas = ['Mierda', 
        'Unance a mi servidor', 
        'Negro',
        'Basura',
        'doxeo',
        'palabra3',]; // Reemplaza con las palabras que quieras filtrar

    client.on('messageCreate', message => {
        if (message.author.bot) return;

        const contenidoMensaje = message.content.toLowerCase();
        const contienePalabraProhibida = palabrasProhibidas.some(palabra => contenidoMensaje.includes(palabra));

        if (contienePalabraProhibida) {
            message.delete()
                .then(() => {
                    message.channel.send(`${message.author}, tu mensaje ha sido eliminado por contener contenido inapropiado.`)
                        .then(msg => setTimeout(() => msg.delete(), 5000)); // Eliminar el mensaje de advertencia después de 5 segundos
                })
                .catch(err => console.error('Error al eliminar el mensaje:', err));
        }
    });
};
