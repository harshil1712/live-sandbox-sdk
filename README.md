# Cloudflare Sandbox SDK WorkerShop

**Secure AI Code Execution at the Edge**

This hands-on workshop teaches you how to use the [Cloudflare Sandbox SDK](https://sandbox.cloudflare.com/) to spin up disposable environments, handle dependencies, manage secrets, maintain clean sandbox hygiene, and securely transition your AI-powered prototypes into production.

📊 **Workshop Slides:** [Slides](https://harshil.dev/slides/sandbox)

---

## What You'll Learn

By the end of this workshop, you'll be able to:

- ✅ **Spin up isolated environments** with Sandbox SDK
- ✅ **Execute AI-generated code** securely
- ✅ **Manage secrets** and dependencies
- ✅ **Implement production-ready** patterns
- ✅ **Build real applications** with confidence

---

## Prerequisites

Before starting, make sure you have:

- ✅ **Docker** installed and running
- ✅ **Node.js** v18 or later
- ✅ **Cloudflare account**
- ✅ **Code editor** of your choice
- ✅ **Basic terminal/CLI** comfort

---

## Repository Structure

This workshop uses Git branches for each exercise:

| Branch              | Exercise    | Description                  |
| ------------------- | ----------- | ---------------------------- |
| `main`              | Exercise 1  | First Sandbox & Basics       |
| `exercise-2`        | Exercise 2  | AI Code Executor             |
| `exercise-3`        | Exercise 3  | Live Development Environment |
| _More coming soon!_ | Exercise 4+ | Additional advanced topics   |

Each branch builds on concepts from previous exercises.

---

## Getting Started

```bash
# Create a new project using the Sandbox SDK template
npm create cloudflare@latest -- my-sandbox --template=cloudflare/sandbox-sdk/examples/minimal

# Navigate to the repository
cd my-sandbox

# Install dependencies
npm install

# Start local development
npm run dev
```

> **Note:** The first run will build the Docker container. Subsequent runs are much faster.

---

## Exercise 3: Live Development Environment

**Current Branch:** `exercise-3`

### What You'll Build

In this exercise, you'll build a live development environment that runs entirely in a sandbox:
- Clone Git repositories directly into the sandbox
- Install dependencies and run dev servers inside isolated environments
- Stream process logs in real-time
- Expose sandbox ports to make services accessible externally
- Manage long-running processes securely

### Project Structure

```
my-sandbox/
├── src/
│   └── index.ts          # Worker with sandbox process management
├── wrangler.jsonc        # Cloudflare Workers configuration
├── Dockerfile            # Container definition with EXPOSE directive
└── package.json          # Dependencies
```

### API Endpoints

#### `/vibe` - Spin Up a Live React Dev Environment

Clones a Vite React repository, installs dependencies, starts the dev server, and exposes it publicly.

```bash
curl -X POST http://localhost:8787/vibe
```

**Response:**
```json
{
  "url": "https://your-worker.your-subdomain.workers.dev/sandbox/my-sandbox/8080/"
}
```

**How it works:**
1. Clones the Vite React repository using `gitCheckout()`
2. Installs npm dependencies inside the sandbox
3. Starts the Vite dev server as a long-running process using `startProcess()`
4. Streams process logs in the background using `parseSSEStream()` and `waitUntil()`
5. Exposes port 8080 to make the dev server accessible externally
6. Returns the public URL where the React app is running

**Key Features:**
- Full Git repository cloning in sandbox
- Real package manager (npm) dependency installation
- Long-running process management (dev servers, not just scripts)
- Real-time log streaming from sandbox processes
- Port exposure for external access to sandbox services

### Key Concepts Covered

**1. Git Checkout in Sandbox**
```typescript
await sandbox.gitCheckout("https://github.com/harshil1712/vite-react.git");
```
Clones a Git repository directly into the sandbox `/workspace` directory.

**2. Running Commands with Working Directory**
```typescript
await sandbox.exec("npm i", {
  cwd: "/workspace/vite-react",
});
```
Execute commands in specific directories within the sandbox.

**3. Starting Long-Running Processes**
```typescript
const server = await sandbox.startProcess("npm run dev", {
  cwd: "/workspace/vite-react",
});
```
Unlike `exec()` which waits for completion, `startProcess()` starts a background process and returns immediately with a process ID.

**4. Streaming Process Logs**
```typescript
import { parseSSEStream, type LogEvent } from "@cloudflare/sandbox";
import { waitUntil } from "cloudflare:workers";

const logStream = await sandbox.streamProcessLogs(server.id);

waitUntil(
  (async () => {
    for await (const log of parseSSEStream<LogEvent>(logStream)) {
      console.log(log.data);
    }
  })(),
);
```
Stream logs from running processes in real-time. Uses `waitUntil()` to handle streaming in the background without blocking the response.

**5. Exposing Sandbox Ports**
```typescript
const exposed = await sandbox.exposePort(8080, { hostname: url.host });
return Response.json({ url: exposed.url });
```
Makes internal sandbox ports accessible externally, enabling you to access web servers running inside the sandbox.

### Configuration

This exercise requires specific configuration in `wrangler.jsonc`:

**1. Sandbox Container Binding**
```json
"containers": [
  {
    "class_name": "Sandbox",
    "image": "./Dockerfile",
    "instance_type": "lite",
    "max_instances": 1
  }
]
```

**2. Durable Objects Binding**
```json
"durable_objects": {
  "bindings": [
    {
      "class_name": "Sandbox",
      "name": "Sandbox"
    }
  ]
}
```

**Dockerfile Configuration:**
```dockerfile
FROM docker.io/cloudflare/sandbox:0.7.0

# Required during local development to access exposed ports
EXPOSE 8080
```
The `EXPOSE` directive is essential for port exposure to work in local development.

### Deploy to Production

```bash
npm run deploy
```

## Quick Reference

### Common Commands

```bash
npm run dev         # Start local development
npm run deploy      # Deploy to Cloudflare
npm run typecheck   # Type check TypeScript
npm run cf-typegen  # Generate Cloudflare types
```

## Additional Resources

### Workshop Materials

- 📊 [Workshop Slides](https://harshil.dev/slides/sandbox) - Full presentation deck

### Documentation

- 📚 [Sandbox SDK Docs](https://developers.cloudflare.com/sandbox/)
- 🚀 [Getting Started Guide](https://developers.cloudflare.com/sandbox/get-started/)
- 📖 [API Reference](https://developers.cloudflare.com/sandbox/api/)
- 🔧 [Containers Documentation](https://developers.cloudflare.com/containers/)

### Tutorials

- [Build an AI Code Executor](https://developers.cloudflare.com/sandbox/tutorials/ai-code-executor/)
- [Analyze Data with AI](https://developers.cloudflare.com/sandbox/tutorials/analyze-data-with-ai/)
- [Automated Testing Pipeline](https://developers.cloudflare.com/sandbox/tutorials/automated-testing-pipeline/)

### Examples

- [Sandbox SDK Examples](https://github.com/cloudflare/sandbox-sdk/tree/main/examples)
- [Minimal Example](https://github.com/cloudflare/sandbox-sdk/tree/main/examples/minimal)
- [Code Interpreter](https://github.com/cloudflare/sandbox-sdk/tree/main/examples/code-interpreter)

### Community

- 💬 [Cloudflare Discord](https://discord.gg/cloudflaredev)
- 🐦 [Follow @CloudflareDev](https://x.com/cloudflaredev)
- 💼 [Cloudflare Developers](https://developers.cloudflare.com/)

---


### Ideas to Explore

- 🤖 **Code review bot** - Automated code analysis and suggestions
- 📊 **Data analysis with AI** - Execute analytics code on user data
- 🧪 **Automated testing pipeline** - Run tests in isolated environments
- 📚 **Interactive coding tutorials** - Safe code execution for learners

---

## License

MIT

---

## Contributing

This is a workshop repository. For Sandbox SDK issues or contributions, visit the [official Sandbox SDK repository](https://github.com/cloudflare/sandbox-sdk).

For workshop feedback or suggestions, please open an issue in this repository.

---

**Happy coding! 🚀**

Build something amazing with Cloudflare Sandbox SDK.
