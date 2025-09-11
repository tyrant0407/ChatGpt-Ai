const {Server} = require("socket.io");

const initSocket = (httpServer) => {
    const io = new Server(httpServer);

    io.on("connection", (socket) => {
        console.log("User connected");
        socket.on("disconnect", () => {
            console.log("User disconnected");
        })
    })
}

module.exports = initSocket;