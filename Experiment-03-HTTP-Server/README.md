
# Experiment 03: Creating a Basic HTTP Server Using Node.js

## Aim
To create a basic HTTP server using Node.js and understand HTTP client-server communication.

## Objectives
1. To understand client-server communication over HTTP.
2. To create an HTTP server using the built-in HTTP module.
3. To send HTTP status codes, response headers and response body.

## Requirements
- Node.js
- Visual Studio Code
- Web Browser
- Terminal

## Theory
HTTP (Hypertext Transfer Protocol) is an application-layer protocol used for communication between clients and servers. A client sends an HTTP request to the server, and the server processes the request and sends back an HTTP response.

Node.js provides a built-in HTTP module that allows developers to create web servers without installing additional packages. The `http.createServer()` method creates an HTTP server that listens for incoming requests and sends appropriate responses.

An HTTP response consists of a status code, response headers and a response body. Status code 200 indicates that the request was successful. The Content-Type header specifies the type of data being sent, while custom headers can provide additional information.

## Procedure
1. Create a project directory named `Experiment-03-HTTP-Server`.
2. Initialize the project using `npm init -y`.
3. Create a JavaScript file named `server.js`.
4. Import the built-in HTTP module using `require('http')`.
5. Define the server port as 3000.
6. Create an HTTP server using `http.createServer()`.
7. Set the response status code to 200.
8. Set the Content-Type header to `text/plain; charset=utf-8`.
9. Add a custom response header named `X-Workshop`.
10. Send the response body using `res.end('Hello World')`.
11. Start the server using `server.listen()`.
12. Open `http://localhost:3000` in a web browser.
13. Verify the HTTP response using the browser or terminal.

## Output
The server successfully displays the following message:

Hello World

Server running at http://localhost:3000

HTTP Response:
- Status Code: 200 OK
- Content-Type: text/plain; charset=utf-8
- X-Workshop: FSD-Workshop-I
- Response Body: Hello World

## Result
Successfully created and executed a basic HTTP server using Node.js. The server responded with "Hello World" and returned the appropriate HTTP status code and response headers.
