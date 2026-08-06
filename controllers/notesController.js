const notes = require("../data/notes");

exports.getAllNotes = (req, res) => {
  res.json(notes);
};

exports.getNoteById = (req, res) => {
  const noteId = req.params.id;
  const singleNote = notes.find((note) => note.id === parseInt(noteId));
  if (!singleNote) {
    return res.status(404).json({ message: "note not found" });
  }
  res.json(singleNote);
};

exports.createNote = (req, res) => {
  const { title, content } = req.body;
  if (!title) {
    return res.status(400).json({ message: "title required" });
  }

  const newNote = {
    id: Date.now(),
    title,
    content: content || "",
  };

  notes.push(newNote);
  res.status(201).json(newNote);
};

exports.updateNote = (req, res) => {
  const updateId = req.params.id;
  const noteToUpdate = notes.find((note) => note.id === parseInt(updateId));
  if (!noteToUpdate) {
    return res.status(404).json({ message: "note not found" });
  }

  const { title, content } = req.body;
  if (title !== undefined) noteToUpdate.title = title;
  if (content !== undefined) noteToUpdate.content = content;

  res.json(noteToUpdate);
};

exports.deleteNote = (req, res) => {
  const deleteId = req.params.id;
  const noteIndexToDelete = notes.findIndex(
    (note) => note.id === parseInt(deleteId),
  );
  if (noteIndexToDelete === -1) {
    return res.status(404).json({ message: "note not found" });
  }

  const deleted = notes.splice(noteIndexToDelete, 1);
  res.json({ message: "note deleted", note: deleted[0] });
};
