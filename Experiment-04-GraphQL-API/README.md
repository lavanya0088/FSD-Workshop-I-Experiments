# Experiment 04: Building a Basic GraphQL API

## Objective
To create a basic GraphQL API using Node.js, Express and GraphQL.

## Requirements
- Node.js
- Express
- GraphQL
- express-graphql

## Implementation
The application defines a Student type with the fields id, name, age and branch.

It provides two queries:
1. students – Retrieves all students.
2. student(id: ID!) – Retrieves a student using their ID.

## Execution
Run the following command:

node server.js

Open http://localhost:4000/graphql in the browser.

## Output
The API was tested using GraphiQL with:
- A query to retrieve all students.
- A query to retrieve a student by ID.

Screenshots of both query results are saved in the output folder.
