import http from "node:http";

const PORT = 3000;

// GET /echo?text=Привет&name=Инна → { "text": "Привет", "name": "Инна" }
const getEcho = (url, response) => {
  const params = Object.fromEntries(url.searchParams);

  response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(params, null, 2));
};

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === "GET" && url.pathname === "/echo") {
    getEcho(url, response);
    return;
  }

  response.writeHead(404, { "Content-Type": "application/json" });
  response.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Server is running: http://localhost:${PORT}`);
});
