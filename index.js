import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// --- CORS (abierto para pruebas)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// --- Health check
app.get("/", (req, res) => {
  res.json({ status: "AFK Chat API running ✅" });
});

// --- Chat endpoint
app.post("/chat", async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message) {
      return res.status(400).json({ error: "message is required" });
    }

    // RESPUESTA MOCK (por ahora)
    res.json({
      reply: `Recibí tu mensaje: "${message}"`,
      sessionId
    });

  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// --- Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 AFK Chat API listening on port ${PORT}`);
});
