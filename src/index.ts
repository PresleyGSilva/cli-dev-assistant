#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';

const program = new Command();

program
  .name('dev-assist')
  .description('Comprehensive Developer Assistant CLI')
  .version('1.0.0');

program
  .command('init')
  .description('Initialize a new project workspace')
  .action(async () => {
    console.log(chalk.blue.bold('Welcome to Dev Assist Initialization!'));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'What is the name of your new project?',
        default: 'my-awesome-app'
      },
      {
        type: 'list',
        name: 'framework',
        message: 'Which framework are you using?',
        choices: ['React', 'Vue', 'Svelte', 'Vanilla']
      }
    ]);

    console.log(chalk.green(`\nSuccess! Initialized ${answers.framework} project: ${answers.projectName}`));
    console.log(chalk.yellow(`Run 'cd ${answers.projectName}' to begin.`));
  });

program
  .command('ping')
  .description('Check CLI status')
  .action(() => {
    console.log(chalk.green('Dev Assist is online and ready.'));
  });

program.parse();
