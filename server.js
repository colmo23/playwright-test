const http = require('http');

const loginHTML = `<!DOCTYPE html>
<html>
<body>
  <form onsubmit="event.preventDefault(); window.location.href='/dashboard';">
    <input id="email" type="email" />
    <input id="password" type="password" />
    <button type="submit">Login</button>
  </form>
</body>
</html>`;

const dashboardHTML = `<!DOCTYPE html>
<html>
<body>
  <h1>Dashboard</h1>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost:3000');
  if (url.pathname === '/login') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(loginHTML);
  } else if (url.pathname === '/dashboard') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(dashboardHTML);
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(3000, () => console.log('Server running on http://localhost:3000'));
