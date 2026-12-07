import { Hono } from "hono";
import { serve } from "@hono/node-server";
import token from "../token.mjs";
import webhookSecret from "../webhookSecret.mjs";

const PORT = 3002;

// Публичный HTTPS-адрес, по которому Telegram будет слать обновления
// (например, адрес туннеля ngrok/cloudflared + /webhook)
const WEBHOOK_URL = "https://address-facility-milwaukee-released.trycloudflare.com"+"/webhook";

const app = new Hono();

// GET /echo?text=Привет&name=Инна → { "text": "Привет", "name": "Инна" }
app.get("/echo", (c) => {
  const params = c.req.query();

  return c.json(params);
});

// POST /webhook — сюда Telegram присылает обновления (update)
app.post("/webhook", async (c) => {
  // Telegram присылает секрет из setWebhook в этом заголовке
  if (c.req.header("X-Telegram-Bot-Api-Secret-Token") !== webhookSecret) {
    return c.json({ error: "Forbidden" }, 403);
  }

  const webhook = await c.req.json();
  console.log('webhook');

  return c.json({});
});

app.notFound((c) => c.json({ error: "Not found!" }, 404));

serve({ fetch: app.fetch, port: PORT }, async (info) => {
  console.log(`Server is running: http://localhost:${info.port}`);

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: WEBHOOK_URL, secret_token: webhookSecret }),
    });
    const result = await response.json();
    console.log("setWebhook:", result);
  } catch (error) {
    console.error("setWebhook failed:", error.cause?.code ?? error.message);
  }
});
