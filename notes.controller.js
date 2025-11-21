const fs = require('fs/promises');
const path = require('path');
const chalk = require('chalk');
const notesPath = path.join(__dirname, 'db.json');

async function addNote(title) {
  const notes = await getNotes();
  const note = {
    title,
    id: Date.now().toString(),
  };

  notes.push(note);
  await fs.writeFile(notesPath, JSON.stringify(notes, null, 2));
}

async function removeNote(id) {
  const notes = await getNotes();
  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    return false;
  }

  notes.splice(noteIndex, 1);

  await fs.writeFile(notesPath, JSON.stringify(notes, null, 2));
  return true;
}

async function updateNote(id, title) {
  const notes = await getNotes();
  const noteIndex = notes.findIndex((note) => note.id === id);
  if (noteIndex === -1) {
    return false;
  }
  notes[noteIndex].title = title;
  await fs.writeFile(notesPath, JSON.stringify(notes, null, 2));
  return true;
}

async function getNotes() {
  try {
    const notes = await fs.readFile(notesPath, { encoding: 'utf-8' });
    return Array.isArray(JSON.parse(notes)) ? JSON.parse(notes) : [];
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

module.exports = {
  addNote,
  getNotes,
  removeNote,
  updateNote,
};
