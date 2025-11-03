import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";    
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/practical")
    .then(() => console.log("connected"))
    .catch((err) => console.log("unconnected"));
app.use("/api/auth", authRoutes);
app.listen(5000, () => console.log("running"));
