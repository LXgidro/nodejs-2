const { addNote } = require('../notes.controller');
const chalk = require('chalk');

exports.command = 'add';
exports.describe = 'Add new note';
exports.builder = {
  title: {
    type: 'string',
    describe: 'Note title',
    demandOption: true,
  },
};
exports.handler = async function ({ title }) {
  await addNote(title);
  console.log(chalk.bgGreen('Note added successfully!'));
};
