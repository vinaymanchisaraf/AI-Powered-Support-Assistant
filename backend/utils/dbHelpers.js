const db = require("../config/db");

exports.createSession = sessionId =>
  new Promise((res, rej) => {
    db.run(
      "INSERT OR IGNORE INTO sessions(id) VALUES(?)",
      [sessionId],
      err => (err ? rej(err) : res())
    );
  });

exports.saveMessage = (sessionId, role, content) =>
  new Promise((res, rej) => {
    db.run(
      "INSERT INTO messages(session_id, role, content) VALUES(?,?,?)",
      [sessionId, role, content],
      err => (err ? rej(err) : res())
    );
  });

exports.getRecentMessages = sessionId =>
  new Promise((res, rej) => {
    db.all(
      `SELECT role, content FROM messages
       WHERE session_id=?
       ORDER BY created_at DESC LIMIT 10`,
      [sessionId],
      (err, rows) => (err ? rej(err) : res(rows.reverse()))
    );
  });