import { getSandbox } from "@cloudflare/sandbox";

export { Sandbox } from "@cloudflare/sandbox";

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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Get or create a sandbox instance
    const sandbox = getSandbox(env.Sandbox, "my-sandbox");

    // Run JavaScript code
    if (url.pathname === "/code") {
      const ctx = await sandbox.createCodeContext({ language: "javascript" });
      const result = await sandbox.runCode(`console.log('Hello World');`, {
        context: ctx,
      });
      return Response.json({
        code: result.code,
        error: result.error,
        stdout: result.logs.stdout,
      });
    }

    if (url.pathname === "/vibe" && request.method === "POST") {
      // Step 1: Take user input
      const { input }: { input: string } = (await request.json()) as {
        input: string;
      };

      // Step 2: Pass it to LLM
      const response = await env.AI.run("@cf/openai/gpt-oss-20b", {
        instructions:
          "You are a JavaScript developer. Based on the user input, you generate secure, and correct JavaScript code. You are responsible to only generate the code. Do not respond with anything else.",
        input,
      });

      // Extract the code from response
      const extractedCode = extractCodeFromResponse(response);

      // Step 3: Write the code in Sandbox
      if (extractedCode) {
        await sandbox.writeFile("/workspace/index.js", extractedCode);

        // Step 4: Execute the code
        const result = await sandbox.exec("node /workspace/index.js");
        return Response.json({
          extractedCode: extractedCode,
          executionResult: result.stdout,
        });

        // Alternatively, use the runCode API to directly execute the code
        /**
         *
         * const ctx = await sandbox.createCodeContext({ language: "javascript" });
         * const result = await sandbox.runCode(extractedCode, {context: ctx,});
         * return Response.json({
         * extractedCode: extractedCode,
         * executionResult: result.logs.stdout,
         * });
         */
      }

      return Response.json({
        llmResponse: response,
        extractedCode: extractedCode,
        message: "No code found in response",
      });
    }

    return new Response("Incorrect path or method");
  },
};
