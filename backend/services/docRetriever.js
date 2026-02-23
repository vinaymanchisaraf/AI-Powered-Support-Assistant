const docs = require("../data/docs.json");

function findRelevantDoc(question) {
  const q = question.toLowerCase();

  for (let doc of docs) {
    if (q.includes("password") && doc.title === "Reset Password")
      return doc.content;

    if (q.includes("refund") && doc.title === "Refund Policy")
      return doc.content;
  }

  return null;
}

module.exports = { findRelevantDoc };