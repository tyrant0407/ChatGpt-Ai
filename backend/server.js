const app = require("./src/app");
const PORT = process.env.PORT || 3000;
const connectDB = require("./src/db/db");
const initSocket = require("./src/sockets/socket.server");
const http = require("http");

const httpServer = http.createServer(app);

//db connection
connectDB();
initSocket(httpServer);

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
