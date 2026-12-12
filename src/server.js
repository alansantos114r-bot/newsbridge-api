import http from 'node:http';

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200);
    return res.end(JSON.stringify({
      success: true,
      service: 'NewsBridge API',
      status: 'online',
      version: '1.0.0'
    }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({
    success: false,
    error: 'Endpoint not found'
  }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`NewsBridge API running on port ${PORT}`);
});
