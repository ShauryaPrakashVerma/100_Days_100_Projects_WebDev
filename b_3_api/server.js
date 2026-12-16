const express = require("express");

const app = express();
app.use(express.json());

const notes = [];

app.post("/post", (req, res) => {
  console.log(req.body);
  notes.push(req.body);
  res.send("you are accessing /post api");
});

app.get("/post", (req, res) => {
  res.send(notes);
  console.log("response sent");
});

app.listen(3000, () => {
  console.log("server running on port 3000");
});
