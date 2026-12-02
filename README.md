<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# Basketball Player Insights MCP Server with Sportmicro API

## Overview
This project implements a focused MCP server for querying documented basketball player and player-statistics data from the Sportmicro API. 

## Features
- Player-research MCP tools
- Supported player and team filters
- Documented statistics retrieval
- Typed result normalization
- No-result guidance
- Read-only operation

## Prerequisites
- Node.js
- TypeScript

## Installation
1. Clone the repository
2. Navigate into the project directory
3. Run `npm install`

## Environment Variables
- `SPORTMICRO_API_KEY`: Your API key from Sportmicro

## Running the Application
Run `npm start` to start the application.

## Project Structure
- **src/**: Contains the source code for the application
  - `index.ts`: Entry point for the server
  - `client.ts`: Contains API client logic
- **.env.example**: Example environment variables
- **.gitignore**: Files to ignore in Git