# C4-диаграммы этапа 07-hono-simple-backend

| Уровень | Картинка | Исходник |
|---|---|---|
| 1. System Context: бот, пользователь и Telegram | [01-context.png](01-context.png) | [01-context.md](01-context.md) |
| 2. Containers: туннель cloudflared, HTTP-сервер, файлы секретов | [02-container.png](02-container.png) | [02-container.md](02-container.md) |
| 3. Components: модули сервера по слоям presentation → application → adapters | [03-component.png](03-component.png) | [03-component.md](03-component.md) |

Исходники — Mermaid `flowchart` в цветах C4. PNG сделаны из них программой
`mermaid-cli` (`mmdc`). Если меняете `.md`, перерисуйте PNG:

```
npx -p @mermaid-js/mermaid-cli mmdc -i диаграмма.mmd -o диаграмма.png -s 2 -b white
```

(в `.mmd` кладётся только содержимое блока ```mermaid из `.md`).
