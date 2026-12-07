import { Hono } from "hono";
import { serve } from "@hono/node-server";

const PORT = 3000;

const app = new Hono();

// GET /echo?text=Привет&name=Инна → { "text": "Привет", "name": "Инна" }
app.get("/echo", (c) => {
  const params = c.req.query();

  return c.json(params);
});

app.notFound((c) => c.json({ error: "Not found!" }, 404));

serve({ fetch: app.fetch, port: PORT }, (info) => {
  console.log(`Server is running: http://localhost:${info.port}`);
});
