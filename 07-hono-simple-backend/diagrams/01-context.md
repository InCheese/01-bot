# C4 — уровень 1: System Context

Кто пользуется эхо-ботом и с какими внешними системами он общается.
Картинка: [01-context.png](01-context.png)

```mermaid
---
title: Эхо-бот на Hono — System Context
---
flowchart LR
  user["<b>Пользователь Telegram</b><br/>[Person]<br/><br/>Пишет боту текстовые сообщения"]
  telegram["<b>Telegram Bot API</b><br/>[Software System, внешняя]<br/><br/>api.telegram.org"]
  bot["<b>Эхо-бот</b><br/>[Software System]<br/><br/>Node.js + Hono. Принимает обновления<br/>по вебхуку и отвечает тем же текстом"]

  user -- "1. Пишет сообщение" --> telegram
  telegram -- "2. POST /webhook с update<br/>[HTTPS]" --> bot
  bot -- "3. sendMessage<br/>(при старте — setWebhook)<br/>[HTTPS]" --> telegram
  telegram -- "4. Доставляет ответ" --> user

  classDef person fill:#08427b,stroke:#052e56,color:#fff
  classDef system fill:#1168bd,stroke:#0b4884,color:#fff
  classDef ext fill:#999999,stroke:#6b6b6b,color:#fff
  classDef container fill:#438dd5,stroke:#2e6295,color:#fff
  classDef component fill:#85bbf0,stroke:#5d82a8,color:#000
  class user person
  class bot system
  class telegram ext
```
