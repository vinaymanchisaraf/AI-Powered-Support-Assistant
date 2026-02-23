const router = require("express").Router();
const db = require("../config/db");

router.get("/sessions", (req, res) => {
  db.all("SELECT * FROM sessions", [], (e, r) =>
    e ? res.status(500).json(e) : res.json(r)
  );
});

router.get("/conversations/:id", (req, res) => {
  db.all(
    "SELECT * FROM messages WHERE session_id=?",
    [req.params.id],
    (e, r) => (e ? res.status(500).json(e) : res.json(r))
  );
});

module.exports = router;