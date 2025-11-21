const { removeNote } = require('../notes.controller');
const chalk = require('chalk');

exports.command = 'remove';
exports.describe = 'Remove note by ID';
exports.builder = {
  id: {
    type: 'string',
    describe: 'Note ID',
    demandOption: true,
  },
};
exports.handler = async function ({ id }) {
  const result = await removeNote(id);
  if (result) {
    console.log(chalk.bgGreen(`Note with ID '${id}' removed successfully!`));
  } else {
    console.log(chalk.bgRed(`Note with ID '${id}' not found!`));
  }
};
