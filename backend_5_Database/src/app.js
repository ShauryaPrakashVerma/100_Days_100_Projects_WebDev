const express = require("express");

const app = express();

app.use(express.json());

const notes = [];

app.post("/notes", (req, res) => {
  notes.push(req.body);

  // the response of api should always be in json format with status code
  res.status(201).json({
    message: "Note created successfully",
  });
});

app.get("/notes", (req, res) => {
  res.status(200).json({
    notes: notes,
  });
});

app.delete("/notes/:index", (req, res) => {
  delete notes[req.params.index];

  res.status(204).json({
    message: "note deleted successfully.",
  });
});

// patch to update partial info
app.patch("/notes/:index", (req, res) => {
  
  notes[req.params.index].description = req.params.description

  res.status(200).json({
    message: "Notes updated successfully"
  })
})

module.exports = app;
