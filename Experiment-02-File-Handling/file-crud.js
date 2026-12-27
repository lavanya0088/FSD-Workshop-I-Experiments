const fs = require('fs').promises;

async function fileOperations() {
    try {
        const fileName = 'notes.txt';

        await fs.writeFile(fileName, 'FSD Workshop-I');
        console.log('File created.');

        const originalContent = await fs.readFile(fileName, 'utf8');
        console.log('Original content:\n' + originalContent);

        await fs.appendFile(fileName, '\nLearning Node.js file system module.');

        const updatedContent = await fs.readFile(fileName, 'utf8');
        console.log('\nUpdated content:\n' + updatedContent);

        await fs.unlink(fileName);
        console.log('\nFile deleted.');

    } catch (error) {
        console.log('Error:', error.message);
    }
}

fileOperations();