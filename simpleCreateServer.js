const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('Hii, this is home page');
        return
    }
    if (req.url === '/about') {
        res.end('Hii, this is about page');
        return
    }
    res.end('oops error not found url !')
    return
})
server.listen(5000);