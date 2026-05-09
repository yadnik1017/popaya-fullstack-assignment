const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let notes = [
  {
    id: 1,
    title: "First Note",
    content: "Hello World"
  }
];

app.get("/", (req, res) => {
  res.send("Notes API Running");
});

app.get("/notes", (req, res) => {
  res.send(notes);
});

app.get("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const note = notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).send({
      message: "Note not found"
    });
  }

  res.send(note);
});

app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).send({
      message: "Title and content required"
    });
  }

  const newNote = {
    id: Date.now(),
    title,
    content
  };

  notes.push(newNote);

  res.status(201).send(newNote);
});

app.put("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const { title, content } = req.body;

  const note = notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).send({
      message: "Note not found"
    });
  }

  note.title = title || note.title;
  note.content = content || note.content;

  res.send(note);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const noteIndex = notes.findIndex(n => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).send({
      message: "Note not found"
    });
  }

  notes.splice(noteIndex, 1);

  res.send({
    message: "Note deleted successfully"
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});