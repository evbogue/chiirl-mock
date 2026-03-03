import { Hono } from "npm:hono";
import { serveStatic } from "npm:hono/deno";

const app = new Hono();

app.use("/logo.png", serveStatic({ path: "./logo.png" }));

app.get("/", serveStatic({ path: "./chiirl.html" }));

Deno.serve({
  port: Number(Deno.env.get("PORT") ?? 3000),
  hostname: Deno.env.get("HOST") ?? "127.0.0.1",
  onListen: ({ hostname, port }) =>
    console.log(`Server listening on http://${hostname}:${port}`),
}, app.fetch);
