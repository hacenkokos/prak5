const http = require('http');
const PORT = process.argv[2];
const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/json-echo') {
        let raw = '';
        req.on('data', chunk => {
            raw += chunk;
        });

        req.on('end', () => {
            if (!raw.trim()) {
                res.statusCode = 400;
                return res.end();
            }

            try {
                const parsedBody = JSON.parse(raw);
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(parsedBody));
            } catch (err) {
                res.statusCode = 400;
                res.end('Invalid JSON');
            }
        });
    } else {
        res.statusCode = 404;
        res.end();
    }
});

server.listen(PORT);
