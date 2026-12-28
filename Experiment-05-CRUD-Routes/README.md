# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

## Objective
To implement CRUD operations using the built-in HTTP module in Node.js.

## Requirements
- Node.js
- HTTP module
- curl

## Implementation
The application uses an in-memory array to store student records.

It implements four HTTP methods:
1. GET – Retrieves all students.
2. POST – Adds a new student.
3. PUT – Updates an existing student.
4. DELETE – Deletes a student using their ID.

## Execution
Run the server using:

node server.js

Server URL: http://localhost:3000

## Output
All four HTTP methods were tested successfully:
- GET – 200 OK
- POST – 201 Created
- PUT – 200 OK
- DELETE – 200 OK
