const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    let filePath = '.' + req.url;
    
    // Default to index.html
    if (filePath === './') {
        filePath = './index.html';
    }
    
    // Get file extension
    const extname = String(path.extname(filePath)).toLowerCase();
    const mimeType = mimeTypes[extname] || 'application/octet-stream';
    
    // Read and serve file
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // File not found
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
            } else {
                // Server error
                res.writeHead(500);
                res.end('Server Error: ' + error.code + ' ..\n');
            }
        } else {
            // Success
            res.writeHead(200, { 'Content-Type': mimeType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(port, () => {
    console.log(`North America E-Museum server running at http://localhost:${port}/`);
    console.log('Available pages:');
    console.log('- Home: http://localhost:' + port + '/');
    console.log('- Culture Gallery: http://localhost:' + port + '/culture.html');
    console.log('- About: http://localhost:' + port + '/about.html');
    console.log('- Members: http://localhost:' + port + '/members.html');
    console.log('- Landscape: http://localhost:' + port + '/landscape.html');
    console.log('- Natural Resources: http://localhost:' + port + '/resources.html');
    console.log('- Disclaimer: http://localhost:' + port + '/disclaimer.html');
    console.log('- References: http://localhost:' + port + '/references.html');
});