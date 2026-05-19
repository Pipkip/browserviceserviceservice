import Elysia, { file } from "elysia";

const PORT = Number(Bun.env.SERVER_PORT) || 80;
const BROWSERVICE_URL = Bun.env.BROWSERVICE_URL || "http://localhost:8080";

new Elysia()
  .all("*", async ({ params, request }) => {
    const pathname = params["*"] || "";
    const resp = await fetch(`${BROWSERVICE_URL}/${pathname}`, request);

    if (resp.headers.get("content-type")?.startsWith("text/html")) {
      const html = await resp.text();

      const finalHtml = html.replace(
        "\n</body>\n</html>\n",
        `<script src="/injection.js"></script></body></html>`,
      );

      return new Response(finalHtml, resp);
    } else {
      return resp;
    }
  })
  .get("/injection.js", () => file("./dist/bundle.js"))
  .get("/keyboard.jpg", () => file("./keyboard.jpg"))
  .listen(PORT);

console.log(`listening on http://localhost:${PORT}`);
