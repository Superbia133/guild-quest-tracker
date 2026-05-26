# Guild Quest Tracker

## Description

Guild Quest Tracker is a fantasy-themed web application created for the CSE 310 Applied Programming SQL Relational Databases module.

The purpose of this project is to demonstrate how a web application can use a relational database to store, retrieve, update, and delete data. The application allows users to manage guild members and quests using a SQLite database.

## Software Demo Video

[\[Software Demo Video Link Here\]](https://youtu.be/M56_UeZc-Hg)

## Development Environment

- Visual Studio Code
- Node.js
- Express.js
- EJS
- SQLite
- HTML
- CSS
- JavaScript

## Useful Websites

- [Node.js Documentation](https://nodejs.org/en/docs)
- [Express Documentation](https://expressjs.com/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [EJS Documentation](https://ejs.co/)

## Features

- Add guild members
- View guild members
- Delete guild members
- Add member ranks
- Add quests
- View quests
- Assign quests to guild members
- Set quest difficulty
- Mark quests as completed
- Reopen completed quests
- Delete quests
- Store data in a SQLite relational database

## Database Structure

### Members Table

The members table stores guild member information.

Fields:
- id
- name
- member_class
- rank
- level

### Quests Table

The quests table stores quest information.

Fields:
- id
- title
- monster
- difficulty
- reward
- assigned_member
- status

## How to Run the Project

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Install dependencies:

```bash
npm install