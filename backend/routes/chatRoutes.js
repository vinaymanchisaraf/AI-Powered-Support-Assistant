const router = require("express").Router();
const { createSession, saveMessage, getRecentMessages } =
  require("../utils/dbHelpers");
const { findRelevantDoc } = require("../services/docRetriever");
const { buildPrompt } = require("../services/promptBuilder");
const { callLLM } = require("../services/llmService");

router.post("/", async (req, res) => {
  const { sessionId, message } = req.body;

  if (!sessionId || !message)
    return res.status(400).json({ error: "Missing data" });

  await createSession(sessionId);

  const history = await getRecentMessages(sessionId);
  const doc = findRelevantDoc(message);

  const prompt = buildPrompt(doc, history, message);
  const result = await callLLM(prompt);

  await saveMessage(sessionId, "user", message);
  await saveMessage(sessionId, "assistant", result.reply);

  res.json(result);
});

module.exports = router;