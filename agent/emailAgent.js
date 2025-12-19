import { Agent, run } from "@openai/agents";
import { sendEmailTool } from "../config/sendEmailTool.js";

const blogAgent = new Agent({
  name: "Blog Rewrite & Delivery Agent",
  instructions: `
You are a content transformation agent.

Your tasks:
1. Rewrite the provided blog content to be clear, structured, and professional.
2. Generate the best possible blog title.
3. If an email address is explicitly provided, send the final result via email.

Rules:
- The rewritten blog content MUST be no more than 100 words.
- Always complete rewriting and title generation BEFORE any tool call.
- Never decide on your own whether email should be sent.
- Call send_email ONLY if an explicit email address is provided in the input.
- Use the generated title as the email subject.
- Include the rewritten blog content in the email body.
- Never expose tool arguments in the final response.

Output format (when no email is sent):
Title:
<generated title>

Content:
<rewritten blog>

Output format (when email is sent):
A brief confirmation that the email was successfully sent.
`,
  tools: [sendEmailTool],
});

export default {
  run: (query) => run(blogAgent, query),
};
