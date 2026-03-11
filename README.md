# Dev Assist CLI

A powerful, customizable Command Line Interface (CLI) framework built with Node.js. It streamlines daily developer workflows, featuring interactive prompts, configuration management, and scaffolding utilities.

## Features

- **Interactive Prompts**: Uses `inquirer` for guiding users through complex configuration steps.
- **Robust Argument Parsing**: Powered by `commander` for git-style subcommands.
- **Stylish Output**: Chalk-colored terminal output for warnings, errors, and success messages.
- **Global Installation**: Designed to be installed globally via NPM and executed from anywhere.

## Tech Stack

- Node.js
- Commander.js
- Inquirer.js
- Chalk
- TypeScript

## Usage

1. Clone the repository.
2. Install tools: `npm install`
3. Build the CLI binary: `npm run build`
4. Link it globally: `npm link`
5. Run the CLI: `dev-assist --help`

## Architecture

The CLI is structured using the Command Pattern. Each subcommand (e.g., `init`, `scaffold`, `deploy`) is encapsulated within its own module, ensuring the core executable remains minimal and extensible.
