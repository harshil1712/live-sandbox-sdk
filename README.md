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

## Exercise 2: AI Code Executor

**Current Branch:** `exercise-2`

### What You'll Build

In this exercise, you'll build an AI-powered code executor that combines LLMs with secure sandbox execution:
- Direct JavaScript code execution endpoint
- AI-powered code generation and execution
- LLM response parsing and code extraction
- Integration with Cloudflare Workers AI

### Project Structure

```
my-sandbox/
├── src/
│   └── index.ts          # Worker with AI + Sandbox integration
├── wrangler.jsonc        # Cloudflare Workers configuration (with AI binding)
├── Dockerfile            # Container definition
└── package.json          # Dependencies
```

### API Endpoints

#### 1. `/code` - Direct JavaScript Execution

Executes JavaScript code directly in the sandbox using the `runCode` API.

```bash
curl http://localhost:8787/code
```

**Response:**
```json
{
  "code": 0,
  "error": "",
  "stdout": ["Hello World"]
}
```

**What it does:**
- Creates a JavaScript code context
- Executes `console.log('Hello World')`
- Returns the execution result, logs, and any errors

#### 2. `/vibe` - AI-Powered Code Generation & Execution

Takes natural language input, generates JavaScript code using AI, and executes it securely.

```bash
curl -X POST http://localhost:8787/vibe \
  -H "Content-Type: application/json" \
  -d '{"input": "Write a function that calculates the fibonacci sequence"}'
```

**Response:**
```json
{
  "extractedCode": "function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n-1) + fibonacci(n-2);\n}\nconsole.log(fibonacci(10));",
  "executionResult": "55\n"
}
```

**How it works:**
1. Accepts user input in natural language
2. Sends request to Cloudflare Workers AI (`@cf/openai/gpt-oss-20b`)
3. Extracts JavaScript code from the LLM response (handles code blocks)
4. Writes the code to the sandbox filesystem
5. Executes the code using `node`
6. Returns both the generated code and execution output

**Key Features:**
- Code extraction from markdown code blocks (```javascript or ```js)
- Secure execution in isolated sandbox environment
- Support for multiple code blocks in a single response
- Fallback to raw text if no code blocks found

### Key Concepts Covered

**1. Code Context Creation**
```typescript
const ctx = await sandbox.createCodeContext({ language: "javascript" });
```
Creates an isolated execution context for running code.

**2. AI Integration**
```typescript
const response = await env.AI.run("@cf/openai/gpt-oss-20b", {
  instructions: "You are a JavaScript developer...",
  input: userInput
});
```
Uses Cloudflare Workers AI to generate code from natural language.

**3. Sandbox File Operations**
```typescript
await sandbox.writeFile("/workspace/index.js", code);
const result = await sandbox.exec("node /workspace/index.js");
```
Write files to the sandbox and execute them securely.

**4. Code Extraction**
The `extractCodeFromResponse()` function parses LLM responses to extract JavaScript code blocks, handling various markdown formats.

```ts
function extractCodeFromResponse(response: any): string | null {
  try {
    // Navigate to the message content
    if (!response.output || !Array.isArray(response.output)) {
      return null;
    }

    // Find the assistant message (type: "message", role: "assistant")
    const message = response.output.find(
      (item: any) => item.type === "message" && item.role === "assistant",
    );

    if (!message || !message.content || !Array.isArray(message.content)) {
      return null;
    }

    // Get the text content
    const textContent = message.content.find(
      (item: any) => item.type === "output_text",
    );
    if (!textContent || !textContent.text) {
      return null;
    }

    const text = textContent.text;

    // Extract all JavaScript/JS code blocks
    const codeBlockRegex = /```(?:javascript|js)\n([\s\S]*?)```/g;
    const matches = [];
    let match;

    while ((match = codeBlockRegex.exec(text)) !== null) {
      matches.push(match[1].trim());
    }

    // If we found code blocks, join them with newlines
    if (matches.length > 0) {
      return matches.join("\n\n");
    }

    // Fallback: return raw text if no code blocks found
    return text.trim();
  } catch (error) {
    return null;
  }
}
```

### Configuration

This exercise requires two bindings in `wrangler.jsonc`:

1. **AI Binding** - For LLM access
```json
"ai": {
  "binding": "AI"
}
```

2. **Sandbox Container** - For code execution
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
