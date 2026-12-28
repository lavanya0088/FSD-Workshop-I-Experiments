
const http = require('http');

let students = [
    { id: 1, name: 'Aarav', age: 20 }
];

const server = http.createServer((req, res) => {
    let body = '';

    req.on('data', chunk => {
        body += chunk;
    });

    req.on('end', () => {
        res.setHeader('Content-Type', 'application/json');

        const url = req.url;
        const method = req.method;

        if (url === '/students' && method === 'GET') {
            res.writeHead(200);
            res.end(JSON.stringify(students));
        }

        else if (url === '/students' && method === 'POST') {
            try {
                const data = JSON.parse(body);

                if (!data.name || !data.age) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({ message: 'Invalid student data' }));
                }

                const student = {
                    id: Date.now(),
                    name: data.name,
                    age: data.age
                };

                students.push(student);
                res.writeHead(201);
                res.end(JSON.stringify(student));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Invalid JSON' }));
            }
        }

        else if (url.startsWith('/students/') && method === 'PUT') {
            try {
                const id = Number(url.split('/')[2]);
                const data = JSON.parse(body);
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({ message: 'Student not found' }));
                }

                student.name = data.name || student.name;
                student.age = data.age || student.age;

                res.writeHead(200);
                res.end(JSON.stringify(student));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Invalid JSON' }));
            }
        }

        else if (url.startsWith('/students/') && method === 'DELETE') {
            const id = Number(url.split('/')[2]);
            const index = students.findIndex(s => s.id === id);

            if (index === -1) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: 'Student not found' }));
            }

            students.splice(index, 1);
            res.writeHead(200);
            res.end(JSON.stringify({ message: 'Student deleted' }));
        }

        else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: 'Route not found' }));
        }
    });
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

