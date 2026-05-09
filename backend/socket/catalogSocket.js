const onlineUsers = new Map();

export function configureCatalogSocket(io) {
  io.on('connection', (socket) => {
    const username = socket.handshake.auth?.username || 'anonymous';
    onlineUsers.set(socket.id, username);
    io.emit('online_users', onlineUsers.size);

    socket.on('disconnect', () => {
      onlineUsers.delete(socket.id);
      io.emit('online_users', onlineUsers.size);
    });
  });
}
