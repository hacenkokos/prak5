const http = require('http');
const PORT = process.argv[2];
const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/json-calc') {
        let raw = '';

        req.on('data', chunk => {
            raw += chunk;
        });
        req.on('end', () => {
            try {
                if (!raw.trim()) {
                    res.statusCode = 422;
                    return res.end();
                }

                const parsed = JSON.parse(raw);
                if (
                    parsed.a === undefined || typeof parsed.a !== 'number' ||
                    parsed.b === undefined || typeof parsed.b !== 'number' ||
                    !parsed.operation || typeof parsed.operation !== 'string'
                ) {
                    res.statusCode = 422;
                    return res.end();
                }

                const { a, b, operation } = parsed;
                let result;
                switch (operation) {
                    case 'add':
                        result = a + b;
                        break;
                    case 'subtract':
                        result = a - b;
                        break;
                    case 'multiply':
                        result = a * b;
                        break;
                    case 'divide':
                        if (b === 0) {
                            res.statusCode = 400;
                            return res.end('Division by zero');
                        }
                        result = a / b;
                        break;
                    default:
                        res.statusCode = 400;
                        return res.end('Unknown operation');
                }
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ result }));
            } catch (err) {
                res.statusCode = 422;
                res.end();
            }
        });
    } else {
        res.statusCode = 404;
        res.end();
    }
});

server.listen(PORT);
