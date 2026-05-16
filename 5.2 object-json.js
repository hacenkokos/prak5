const http = require('http');
const PORT = process.argv[2];
const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/json-object') {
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
                    parsed.name === undefined ||
                    parsed.age === undefined ||
                    typeof parsed.age !== 'number'
                ) {
                    res.statusCode = 422;
                    return res.end();
                }

                const responseData = {
                    greeting: `Hello ${parsed.name}`,
                    isAdult: parsed.age >= 18
                };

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
