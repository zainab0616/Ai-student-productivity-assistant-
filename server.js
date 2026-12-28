// Demo Mode web server. No packages, no API key.
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 3000;
const FILES = {
  '/': ['index.html', 'text/html'], '/styles.css': ['styles.css', 'text/css'],
  '/app.js': ['app.js', 'text/javascript'], '/demo.js': ['demo.js', 'text/javascript']
};

http.createServer((req, res) => {
  const file = FILES[req.url.split('?')[0]];
  if (!file) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': file[1] + '; charset=utf-8' });
  res.end(fs.readFileSync(path.join(__dirname, 'public', file[0])));
}).on('error', e => {
  console.error(e.code === 'EADDRINUSE'
    ? `Port ${PORT} is already in use. Press Ctrl+C in the other terminal, then run npm start again.`
    : e.message);
  process.exit(1);
}).listen(PORT, '127.0.0.1', () => console.log(`Demo Mode is running. Open http://localhost:${PORT}`));
