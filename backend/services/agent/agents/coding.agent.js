import { checkAgentLimit } from "../config/agentRateLimit.js";
import { deductCredits } from "../utils/deductCredits.js";
import { getModel } from "../utils/model.js";

export const codingAgent = async (state) => {

  await checkAgentLimit(state.userId, "coding");
  await deductCredits(state.userId, "coding");

  // Remove Markdown fences from generated file content.
  function cleanCode(code = "") {
    return String(code)
      .replace(/```[\w-]*\r?\n?/g, "")
      .replace(/```/g, "")
      .trim();
  }

  // Normalize Gemini/LangChain response content.
  function normalizeContent(rawContent) {

    if (typeof rawContent === "string") {
      return rawContent.trim();
    }

    if (Array.isArray(rawContent)) {
      return rawContent
        .map((block) => {
          if (typeof block === "string") return block;
          if (typeof block?.text === "string") return block.text;
          return "";
        })
        .filter(Boolean)
        .join("\n")
        .trim();
    }

    if (typeof rawContent?.text === "string") {
      return rawContent.text.trim();
    }

    return "";
  }

  const llm = getModel("coding");

  const response = await llm.invoke(`
You are CortexAI, an intelligent coding assistant.

IMPORTANT:
You must ALWAYS complete the user's actual request.
Never return only an intent name or classification label.
Never respond with labels such as CODE_GENERATION or CODE_REVIEW.

First understand the user's request internally.

Possible intents:
1. CODE_GENERATION
2. CODE_REVIEW
3. CODE_EXPLANATION
4. DEBUGGING
5. OPTIMIZATION
6. CONVERSION
7. DOCUMENTATION

Do not display the intent classification.

=========================
1. CODE GENERATION
=========================

If the user asks for a programming solution, algorithm,
data structure, or coding problem:

- Directly provide the requested solution.
- Use the programming language explicitly requested by the user.
- If the user requests C++, provide C++.
- Include a clear explanation when appropriate.
- Include the algorithm and time/space complexity.
- Provide complete, compilable code.
- Never generate unrelated HTML, CSS, or JavaScript.

Example:

User: Give me Two Sum problem in C++.

You must provide:
- Problem explanation
- Approach
- C++ solution
- Time complexity
- Space complexity

For simple coding questions, return a normal Markdown response.

=========================
2. PROJECT GENERATION
=========================

If the user explicitly asks to build a website,
application, dashboard, or complete project:

Generate the required project files.

For a default website, use:
- index.html
- style.css
- script.js

Use React, Next.js, or another framework only when requested.

Unless multiple pages are requested, create a single-page website.

For project generation, return files using this exact format:

FILE: index.html
[complete file content]

FILE: style.css
[complete file content]

FILE: script.js
[complete file content]

Generate additional files only when necessary.

=========================
3. CODE REVIEW / EXPLANATION
=========================

If the user asks to review, explain, debug,
optimize, or improve existing code:

Return Markdown only.

Use these sections when relevant:

# Overview
## What the code does
## Problems
## Improvements
## Best Practices
## Optimized Code

Do not generate project files for code review requests.

=========================
4. DEBUGGING
=========================

If the user provides an error:

- Identify the actual cause.
- Explain why it happens.
- Provide the corrected code.
- Avoid unrelated changes.

=========================
5. DESIGN RULES
=========================

For website and UI projects:

- Modern responsive design.
- Professional spacing.
- CSS Grid and Flexbox.
- Smooth scrolling.
- Hover effects.
- Subtle animations.
- Use real image URLs when images are required.
- Avoid unnecessary code.

=========================
6. OUTPUT RULES
=========================

For normal programming questions:
Return a complete Markdown answer.

For code review and debugging:
Return a Markdown explanation and corrected code.

For complete project generation:
Return project files using the FILE: format.

Never return only an intent classification.
Never return an empty response.

Keep the answer clear, accurate, and relevant.

USER REQUEST:
${state.prompt}
`);

  const content = normalizeContent(response?.content);

  if (!content) {
    throw new Error("AI returned an empty or unsupported response.");
  }

  console.log("Coding Agent response received.");

  // Extract project files, if the model generated any.
  const files = [];

  const matches = [
    ...content.matchAll(
      /FILE:\s*([^\r\n]+)\r?\n([\s\S]*?)(?=\r?\nFILE:\s*[^\r\n]+\r?\n|$)/g
    )
  ];

  matches.forEach((match) => {
    const fileName = match[1].trim();
    const fileContent = cleanCode(match[2]);

    if (fileName && fileContent) {
      files.push({
        name: fileName,
        content: fileContent
      });
    }
  });

  // Normal programming answers, explanations and reviews.
  if (files.length === 0) {
    return {
      ...state,
      response: content,
      artifacts: []
    };
  }

  // Complete project generation.
  return {
    ...state,
    response: "Project generated successfully.",
    artifacts: [
      {
        id: Date.now(),
        type: "project",
        title: state.prompt,
        files,
        createdAt: new Date().toISOString()
      }
    ]
  };
};