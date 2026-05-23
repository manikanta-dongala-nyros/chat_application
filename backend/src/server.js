// const express = require("express");
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/messages.route.js";

dotenv.config();

const app = express();
// const PORT = 3000; // dont hardcode like this
// console.log(process.env.PORT);
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.send("Welcome endpoint");
});

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.listen(PORT, () => {
  console.log(`the app is running at http://localhost:${PORT}`);
});
