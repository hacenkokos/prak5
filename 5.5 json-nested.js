const http = require('http');
const PORT = process.argv[2] || process.env.PORT || 3000;
const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/json-nested') {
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
                if (!parsed || !parsed.user || typeof parsed.user !== 'object' || Array.isArray(parsed.user)) {
                    res.statusCode = 422;
                    return res.end();
                }
                const { user } = parsed;
                if (!user.roles || !Array.isArray(user.roles)) {
                    res.statusCode = 422;
                    return res.end();
                }
                const name = user.name || '';
                const roleCount = user.roles.length;
                const isAdmin = user.roles.includes('admin');
                const responseData = {
                    name,
                    roleCount,
                    isAdmin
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
