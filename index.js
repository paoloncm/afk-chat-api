import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.use(cors({
  origin: ["http://localhost:5500"],
  methods: ["POST"],
}));

const N8N_WEBHOOK =
  "https://primary-production-aa252.up.railway.app/webhook/afk-chat";

app.post("/api/chat", async (req, res) => {
  try {
    const r = await fetch(N8N_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const text = await r.text();
    res.status(r.status).send(text);

  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({
      error: "proxy_error",
      detail: String(err),
    });
  }
});

app.get("/health", (_, res) => res.send("ok"));

app.listen(process.env.PORT || 3000, () =>
  console.log("AFK Chat API online")
);
