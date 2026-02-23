async function callLLM(prompt) {
  if (prompt.includes("No relevant documentation")) {
    return {
      reply: "Sorry, I don’t have information about that.",
      tokensUsed: 0
    };
  }

  const match = prompt.match(/DOCUMENT:\n(.+?)\n/s);

  return {
    reply: match ? match[1].trim() : "",
    tokensUsed: 50
  };
}

module.exports = { callLLM };