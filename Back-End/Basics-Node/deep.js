const http = require('http');
const handlerest = require('./task');

const server = http.createServer(handlerest);

server.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});

