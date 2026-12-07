import { telegramApiClient } from "../adapters/telegramApiClient.mjs";

// Application — сценарии (use cases) бота

export const echoMessageUseCase = {
  async execute(chatId, text) {
    await telegramApiClient.sendMessage(chatId, `Ха-ха, я за тобой повторяю: ${text}`);
  },
};
