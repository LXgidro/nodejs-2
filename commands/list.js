const { getNotes } = require('../notes.controller');
const chalk = require('chalk');

exports.command = 'list';
exports.describe = 'Print notes';
exports.handler = async function () {
  const notes = await getNotes();
  if (notes.length === 0) {
    console.log(chalk.bgRed('No notes found'));
  } else {
    console.log('Notes:');
    notes.forEach((note) => {
      console.log(
        chalk.gray(` (ID: ${note.id})`) + chalk.green(`- ${note.title}`)
      );
    });
    console.log(chalk.blue(`Total notes: ${notes.length}`));
  }
};
