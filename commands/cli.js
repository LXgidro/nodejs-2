#!/usr/bin/env node
const yargs = require('yargs');

yargs(process.argv.slice(2))
  .command(require('./add'))
  .command(require('./list'))
  .command(require('./remove'))
  .command(require('./edit'))
  .demandCommand(1, 'Specify a command')
  .help()
  .parse();
