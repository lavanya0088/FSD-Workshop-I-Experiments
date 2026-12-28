import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

async function sendPage(fileName, res) {
    const filePath = path.join(__dirname, 'public', fileName);

    try {
        const content = await readFile(filePath, 'utf-8');
        res.setHeader('Content-Type', 'text/html');
        res.send(content);
    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
}

app.get('/', (req, res) => sendPage('index.html', res));
app.get('/about', (req, res) => sendPage('about.html', res));
app.get('/contact', (req, res) => sendPage('contact.html', res));

app.use((req, res) => res.status(404).send('Page not found'));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});