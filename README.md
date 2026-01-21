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

## Exercise 1: First Sandbox

**Current Branch:** `main`

### What You'll Build

In this exercise, you'll create your first sandbox and learn the fundamentals:
- Basic command execution endpoint
- File operations endpoint
- Understanding of Sandbox SDK architecture

### Project Structure

```
my-sandbox/
├── src/
│   └── index.ts          # Worker with sandbox integration
├── wrangler.jsonc        # Cloudflare Workers configuration
├── Dockerfile            # Container definition
└── package.json          # Dependencies
```

### API Endpoints

#### 1. `/run` - Execute Commands

Executes a simple shell command and returns the output.

```bash
curl http://localhost:8787/run
```

**Response:**
```json
{
  "output": "2 + 2 = 4\n",
  "error": "",
  "exitCode": 0,
  "success": true
}
```

#### 2. `/file` - File Operations

Creates a file, reads it back, and returns the contents.

```bash
curl http://localhost:8787/file
```

**Response:**
```json
{
  "content": "Hello, Sandbox!",
}
```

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
