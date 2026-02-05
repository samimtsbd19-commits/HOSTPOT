const express = require('express');
const app = express();
app.use(express.json());

console.log('Setting up routes...');

app.get('/ping', (req, res) => {
  console.log('PING HANDLER CALLED');
  res.json({ ok: true });
});

console.log('Routes defined. app._router:', app._router !== undefined);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log('After listen - app._router:', app._router !== undefined);
  
  // Test it
  const http = require('http');
  setTimeout(() => {
    http.get('http://localhost:3001/ping', (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        console.log('GET /ping response:', res.statusCode, body);
        process.exit(0);
      });
    });
  }, 100);
});
