# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Aim
To containerize a Node.js application and MongoDB database using Docker.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Docker
- Docker Compose

## Procedure
1. Created a Node.js application using Express and Mongoose.
2. Connected the application to MongoDB.
3. Created a Dockerfile to build the application image.
4. Created a docker-compose.yml file to configure the application and database containers.
5. Built and started containers using Docker Compose.
6. Verified running containers using docker compose ps.
7. Tested the application using browser and curl commands.
8. Inserted and retrieved student records through the API.

## API Endpoints
- GET / - Check application status.
- GET /students - Retrieve all students.
- POST /students - Add a student.

## Result
Successfully containerized and ran a Node.js and MongoDB application using Docker Compose.
