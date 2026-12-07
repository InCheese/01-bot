import { Hono } from "hono";
import WEBHOOK_SECRET from "../../webhookSecret.mjs";
import { echoMessageUseCase } from "../application/echoMessageUseCase.mjs";

// Presentation — Telegram webhook router: маршруты, на которые Telegram присылает обновления (update).
// Отдельное Hono-приложение, монтируется в index.mjs через app.route("/webhook", ...)

export const telegramWebhookRouter = new Hono();

// POST /webhook
telegramWebhookRouter.post("/", async (c) => {
  // Telegram присылает секрет из setWebhook в этом заголовке
  if (c.req.header("X-Telegram-Bot-Api-Secret-Token") !== WEBHOOK_SECRET) {
    return c.json({ error: "Forbidden" }, 403);
  }

  const update = await c.req.json();

  await echoMessageUseCase.execute(update.message.chat.id, update.message.text);

  return c.json({});
});
