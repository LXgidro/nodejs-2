const { updateNote } = require('../notes.controller');
const chalk = require('chalk');

exports.command = 'edit';
exports.describe = 'Edit note by ID';
exports.builder = {
  id: {
    type: 'string',
    describe: 'Note ID',
    demandOption: true,
  },
  title: {
    type: 'string',
    describe: 'New note title',
    demandOption: true,
  },
};
exports.handler = async function ({ id, title }) {
  const result = await updateNote(id, title);
  if (result) {
    console.log(chalk.bgGreen(`Note with ID '${id}' updated successfully!`));
  } else {
    console.log(chalk.bgRed(`Note with ID '${id}' not found!`));
  }
};
