import express from "express";
import dotenv from "dotenv"; 
import cors from "cors";
import http from "http";
import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import { Server } from "socket.io";

// ✅ CRITICAL FIX: This MUST be the very first line of code.
dotenv.config();

const app = express();
const server = http.createServer(app);

//INIT SOCKET
export const io = new Server(server, {
  cors: {origin: "*"}
})

//Store online users
export const userSocketMap = {}; // {userId: socketId} keep track of online user

//Socket.io connnection handler
io.on("connection", (socket) =>{
  const userId = socket.handshake.query.userId;
  console.log("User Connected", userId);

  if(userId) userSocketMap[userId] = socket.id;
 

  //Emit online users to all connected clients
  io.emit("getOnlineUsers", Object.keys(userSocketMap));
  socket.on("disconnect", ()=>{
    console.log("User Disconnected",userId);
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap))
  })
})

// MIDDLEWARE SETUP
app.use(express.json({ limit: "4mb" }));
app.use(cors());

// TEST ROUTE
app.use("/api/status", (req, res) => {
  res.send("HEY DJ SERVER IS RUNNING");
});
app.use("/api/auth",userRouter);
app.use("/api/messages", messageRouter);


//connect to DJ-PenguChirp DB
await connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`HEY DJ Server is Running on PORT: ${PORT}`)
);