# C4 — уровень 2: Containers

Из каких запускаемых частей состоит бот.
Картинка: [02-container.png](02-container.png)

```mermaid
---
title: Эхо-бот на Hono — Containers
---
flowchart LR
  user["<b>Пользователь Telegram</b><br/>[Person]"]
  telegram["<b>Telegram Bot API</b><br/>[Software System, внешняя]<br/><br/>api.telegram.org"]

  subgraph bot["Эхо-бот [Software System]"]
    direction LR
    tunnel["<b>Cloudflare Tunnel</b><br/>[Container: cloudflared, npm run tunnel]<br/><br/>Публичный HTTPS-адрес *.trycloudflare.com,<br/>пересылает запросы на localhost:3002"]
    server["<b>HTTP-сервер</b><br/>[Container: Node.js, Hono, порт 3002]<br/><br/>Маршруты /webhook и /echo,<br/>регистрация вебхука при старте"]
    secrets[("<b>Файлы секретов</b><br/>[token.mjs, webhookSecret.mjs]<br/><br/>Токен бота и секрет вебхука,<br/>лежат в .gitignore")]
  end

  user -- "Пишет сообщение" --> telegram
  telegram -- "POST /webhook<br/>+ заголовок с секретом<br/>[HTTPS]" --> tunnel
  tunnel -- "Пересылает запрос<br/>[HTTP localhost:3002]" --> server
  server -- "Импортирует<br/>[ES import]" --> secrets
  server -- "setWebhook при старте,<br/>sendMessage на сообщение<br/>[HTTPS fetch]" --> telegram

  classDef person fill:#08427b,stroke:#052e56,color:#fff
  classDef system fill:#1168bd,stroke:#0b4884,color:#fff
  classDef ext fill:#999999,stroke:#6b6b6b,color:#fff
  classDef container fill:#438dd5,stroke:#2e6295,color:#fff
  classDef component fill:#85bbf0,stroke:#5d82a8,color:#000
  class user person
  class telegram ext
  class tunnel,server,secrets container
  style bot fill:none,stroke:#1168bd,stroke-dasharray:6 4
```
