import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import kitabRoutes from "./routes/kitabRoutes.js";
import pengarangRoutes from "./routes/pengarangRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// simple healthcheck
app.get("/", (req, res) => res.json({ status: "ok", app: "KitabKuning API" }));

// API routes
app.use("/api/kitab", kitabRoutes);
app.use("/api/pengarang", pengarangRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
