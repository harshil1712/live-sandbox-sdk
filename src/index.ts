import {
  getSandbox,
  type LogEvent,
  parseSSEStream,
  proxyToSandbox,
} from "@cloudflare/sandbox";
import { waitUntil } from "cloudflare:workers";

export { Sandbox } from "@cloudflare/sandbox";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const proxyResponse = await proxyToSandbox(request, env);
    if (proxyResponse) return proxyResponse;

    const url = new URL(request.url);

    // Get or create a sandbox instance
    const sandbox = getSandbox(env.Sandbox, "my-sandbox");

    if (url.pathname === "/vibe" && request.method === "POST") {
      // Step 1: Clone the repo
      await sandbox.gitCheckout(
        "https://github.com/harshil1712/vite-react.git",
      );

      await sandbox.exec("npm i", {
        cwd: "/workspace/vite-react",
      });

      const server = await sandbox.startProcess("npm run dev", {
        cwd: "/workspace/vite-react",
      });

      const logStream = await sandbox.streamProcessLogs(server.id);

      waitUntil(
        (async () => {
          for await (const log of parseSSEStream<LogEvent>(logStream)) {
            console.log(log.data);
          }
        })(),
      );

      const host = url.host;

      const exposed = await sandbox.exposePort(8080, { hostname: host });

      return Response.json({
        url: exposed.url,
      });
    }

    return new Response("Incorrect path or method");
  },
};
