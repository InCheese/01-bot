import { telegramApiClient } from "../adapters/telegramApiClient.mjs";
import { echoMessageUseCase } from "../application/echoMessageUseCase.mjs";

// Presentation — точка входа: опрашивает Telegram и вызывает
// use case на каждое новое сообщение

export const telegramPollingServer = {
  intervalMs: 1000, // как часто забирать обновления из Telegram
  offset: 0,

  async poll() {
    const updates = await telegramApiClient.getUpdates(this.offset);

    for (const update of updates) {
      console.log(JSON.stringify(update, null, 2));
      this.offset = update.update_id + 1;

      if (update.message?.text) {
        await echoMessageUseCase.execute(update.message.chat.id, update.message.text);
      }
    }
  },

  async start() {
    while (true) {
      await this.poll();
      await new Promise((resolve) => setTimeout(resolve, this.intervalMs));
    }
  },
};
