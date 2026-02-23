const express = require("express");
const cors = require("cors");
require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api", require("./routes/sessionRoutes"));

app.listen(5000, () => console.log("Server running on 5000"));