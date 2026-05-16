const http = require('http');
const PORT = process.argv[2];
const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/json-array') {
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
                if (!parsed || !Array.isArray(parsed.numbers)) {
                    res.statusCode = 422;
                    return res.end();
                }

                const arr = parsed.numbers;
                const hasNonNumbers = arr.some(val => typeof val !== 'number' || Number.isNaN(val));
                if (hasNonNumbers) {
                    res.statusCode = 422;
                    return res.end();
                }

                const count = arr.length;
                const sum = arr.reduce((acc, curr) => acc + curr, 0);
                const average = count === 0 ? 0 : sum / count;
                const responseData = { count, sum, average };

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(responseData));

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
