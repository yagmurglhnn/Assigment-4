# Assignment 4 – Dynamic Task Dashboard

## Project Structure
The project consists of five files.  
index.html defines the DOM structure.  
styles.css provides basic visual styling.  
api.js simulates an asynchronous server request.  
taskManager.js contains the Task and TaskManager classes.  
main.js controls asynchronous logic, DOM manipulation, and event handling.

## Application Flow
When the user clicks the Load Tasks button, tasks are fetched asynchronously.
The received data is converted to JSON and parsed back.
Each task is converted into a Task class instance and stored immutably.
Tasks are rendered dynamically using DOM methods.
Toggle and Delete buttons update the state immutably and re-render the list.

## Challenges
The main challenge was managing immutable state updates while keeping the UI synchronized.
Another difficulty was handling asynchronous logic together with DOM rendering.
Ensuring the Task id remained immutable required careful use of Object.defineProperty.
