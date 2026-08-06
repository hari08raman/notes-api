const express = require("express");
// const notes = require("./data/notes");
const notesRouter = require("./routes/notes");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Notes API is alive");
});

app.use("/notes", notesRouter);

// app.get("/notes", (req, res) => {
//   res.json(notes);
// });

// app.get("/notes/:id", (req, res) => {
//   const noteId = req.params.id;
//   const singleNote = notes.find((note) => note.id === parseInt(noteId));
//   if (!singleNote) {
//     return res.status(404).json({ message: "note not found" });
//   }
//   res.json(singleNote);
// });

// app.post("/notes", (req, res) => {
//   const { title, content } = req.body;
//   if (!title) {
//     return res.status(400).json({ message: "title required" });
//   }

//   const newNote = {
//     id: Date.now(),
//     title,
//     content: content || "",
//   };

//   notes.push(newNote);
//   res.status(201).json(newNote);
// });

// app.put("/notes/:id", (req, res) => {
//   const updateId = req.params.id;
//   const noteToUpdate = notes.find((note) => note.id === parseInt(updateId));
//   if (!noteToUpdate) {
//     return res.status(404).json({ message: "note not found" });
//   }

//   const { title, content } = req.body;
//   if (title !== undefined) noteToUpdate.title = title;
//   if (content !== undefined) noteToUpdate.content = content;

//   res.json(noteToUpdate);
// });

// app.delete("/notes/:id", (req, res) => {
//   const deleteId = req.params.id;
//   const noteIndexToDelete = notes.findIndex(
//     (note) => note.id === parseInt(deleteId),
//   );
//   if (noteIndexToDelete === -1) {
//     return res.status(404).json({ message: "note not found" });
//   }

//   const deleted = notes.splice(noteIndexToDelete, 1);
//   res.json({ message: "note deleted", note: deleted[0] });
// });

// app.get("/crash-test", (req, res) => {
//   throw new Error("Test crash");
// });

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
