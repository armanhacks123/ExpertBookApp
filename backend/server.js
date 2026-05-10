const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

app.set("io", io);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch(err => {
        console.log(err);
    });

const expertRoutes = require("./routes/expertRoutes");

const bookingRoutes = require("./routes/bookingRoutes");

app.use("/api/experts", expertRoutes);

app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => {
    res.send("API Running");
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});