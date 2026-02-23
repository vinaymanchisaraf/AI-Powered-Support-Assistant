function buildPrompt(doc, history, question) {
  return `
You are an AI support assistant.

Rules:
- Answer ONLY using documentation.
- If answer not found say EXACTLY:
"Sorry, I don’t have information about that."

DOCUMENT:
${doc || "No relevant documentation"}

CHAT HISTORY:
${history.map(m => `${m.role}: ${m.content}`).join("\n")}

QUESTION:
${question}
`;
}

module.exports = { buildPrompt };