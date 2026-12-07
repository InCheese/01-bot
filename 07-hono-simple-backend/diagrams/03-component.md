# C4 — уровень 3: Components (HTTP-сервер)

Модули внутри HTTP-сервера по слоям `presentation → application → adapters`.
Картинка: [03-component.png](03-component.png)

```mermaid
---
title: HTTP-сервер — Components
---
flowchart LR
  telegramIn["<b>Telegram Bot API</b><br/>[внешняя система]<br/>присылает update"]
  dev["<b>Разработчик</b><br/>[Person]<br/>браузер или curl"]

  subgraph server["HTTP-сервер [Container: Node.js + Hono, порт 3002]"]
    direction LR
    index["<b>index.mjs</b><br/>[Hono app + serve()]<br/><br/>Создаёт приложение,<br/>GET /echo, подключает<br/>роутер и notFound"]

    subgraph presentation["presentation"]
      direction TB
      router["<b>telegramWebhookRouter</b><br/>[Hono sub-app]<br/><br/>POST /webhook: проверяет секрет,<br/>берёт chat.id и text"]
      notFound["<b>notFoundHandler</b><br/><br/>404 { error: 'Not found!' }"]
      httpApp["<b>httpApp</b><br/>[колбэк serve()]<br/><br/>После старта пишет адрес<br/>и регистрирует вебхук"]
    end

    subgraph application["application"]
      useCase["<b>echoMessageUseCase</b><br/><br/>execute(chatId, text):<br/>«Ха-ха, я за тобой повторяю: …»"]
    end

    subgraph adapters["adapters"]
      apiClient["<b>telegramApiClient</b><br/><br/>sendMessage, setWebhook,<br/>getUpdates (не используется)"]
    end
  end

  secrets[("<b>Файлы секретов</b><br/>token.mjs, webhookSecret.mjs")]
  telegramOut["<b>Telegram Bot API</b><br/>[внешняя система]<br/>api.telegram.org"]

  telegramIn -- "POST /webhook<br/>через туннель" --> index
  dev -- "GET /echo?text=…" --> index
  index -- "app.route('/webhook')" --> router
  index -- "app.notFound()" --> notFound
  index -- "serve(…, httpApp)" --> httpApp
  router -- "execute(chatId, text)" --> useCase
  useCase -- "sendMessage(chatId, text)" --> apiClient
  httpApp -- "setWebhook(WEBHOOK_URL)" --> apiClient
  apiClient -- "HTTPS fetch" --> telegramOut
  router -. "WEBHOOK_SECRET" .-> secrets
  apiClient -. "TOKEN, WEBHOOK_SECRET" .-> secrets

  classDef person fill:#08427b,stroke:#052e56,color:#fff
  classDef system fill:#1168bd,stroke:#0b4884,color:#fff
  classDef ext fill:#999999,stroke:#6b6b6b,color:#fff
  classDef container fill:#438dd5,stroke:#2e6295,color:#fff
  classDef component fill:#85bbf0,stroke:#5d82a8,color:#000
  class dev person
  class telegramIn,telegramOut ext
  class secrets container
  class index,router,notFound,httpApp,useCase,apiClient component
  style server fill:none,stroke:#438dd5,stroke-dasharray:6 4
  style presentation fill:#eef5fc,stroke:#85bbf0
  style application fill:#eef5fc,stroke:#85bbf0
  style adapters fill:#eef5fc,stroke:#85bbf0
```
