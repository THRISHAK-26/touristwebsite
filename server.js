const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  let data = [];
  if (fs.existsSync("data.json")) {
    data = JSON.parse(fs.readFileSync("data.json", "utf8"));
  }

  data.push({ name, email, message, time: new Date() });
  fs.writeFileSync("data.json", JSON.stringify(data, null, 2));

  res.json({ status: "success" });
});

app.get("/messages", (req, res) => {
  let data = [];
  if (fs.existsSync("data.json")) {
    data = JSON.parse(fs.readFileSync("data.json", "utf8"));
  }
  res.json(data);
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});