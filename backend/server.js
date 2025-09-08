import express from "express";
import dbConnect from "./config/db.js";
import dotenv from "dotenv";
import todoRoutes from "./routes/todoRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, './.env') });

const app = express();
const port = process.env.PORT || 3000;

// connect to mongodb
dbConnect();

// middlewire
app.use(express.json());

// routes
app.use("/api", todoRoutes);

// Serve React frontend (after build)
app.use(express.static(path.join(__dirname,"../frontend/dist")))
app.use( (req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
});
// server running
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
