const express = require('express');
const { RouterOSAPI } = require('node-routeros');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const app = express();
app.use(express.json());

const PORT = parseInt(process.env.API_PORT) || 3002;

function createApi() {
  return new RouterOSAPI({
    host: process.env.MIKROTIK_HOST,
    user: process.env.MIKROTIK_USERNAME,
    password: process.env.MIKROTIK_PASSWORD,
    port: parseInt(process.env.MIKROTIK_PORT || '8728'),
  });
}

app.get('/ping', (req, res) => { console.log('PING'); res.json({ ok: true }); });

// POST /api/mikrotik/test — test connection + return router info
app.post('/api/mikrotik/test', async (req, res) => {
  const api = createApi();
  try {
    await api.connect();
    const info = await api.write('/system/resource/print');
    const identity = await api.write('/system/identity/print');
    await api.close();

    res.json({
      connected: true,
      routerName: identity[0]?.name || 'Unknown',
      model: info[0]?.['board-name'] || 'Unknown',
      version: info[0]?.version || 'Unknown',
      uptime: info[0]?.uptime || 'Unknown',
      cpuLoad: info[0]?.['cpu-load'] || '0',
    });
  } catch (err) {
    try { await api.close(); } catch (e) { /* ignore */ }
    res.status(500).json({ connected: false, error: err.message });
  }
});

// GET /api/mikrotik/info — router info (GET friendly)
app.get('/api/mikrotik/info', async (req, res) => {
  const api = createApi();
  try {
    await api.connect();
    const info = await api.write('/system/resource/print');
    const identity = await api.write('/system/identity/print');
    await api.close();

    res.json({
      connected: true,
      routerName: identity[0]?.name || 'Unknown',
      model: info[0]?.['board-name'] || 'Unknown',
      version: info[0]?.version || 'Unknown',
      uptime: info[0]?.uptime || 'Unknown',
      cpuLoad: info[0]?.['cpu-load'] || '0',
    });
  } catch (err) {
    try { await api.close(); } catch (e) { /* ignore */ }
    res.status(500).json({ connected: false, error: err.message });
  }
});

// GET /api/mikrotik/hotspot/users — active hotspot users
app.get('/api/mikrotik/hotspot/users', async (req, res) => {
  const api = createApi();
  try {
    await api.connect();
    const users = await api.write('/ip/hotspot/print');
    await api.close();
    res.json({ users });
  } catch (err) {
    try { await api.close(); } catch (e) { /* ignore */ }
    res.status(500).json({ error: err.message });
  }
});

// POST /api/mikrotik/hotspot/disconnect — disconnect a user by .id
app.post('/api/mikrotik/hotspot/disconnect', async (req, res) => {
  const api = createApi();
  try {
    const { id } = req.body;
    await api.connect();
    await api.write('/ip/hotspot/remove', [`=.id=${id}`]);
    await api.close();
    res.json({ success: true });
  } catch (err) {
    try { await api.close(); } catch (e) { /* ignore */ }
    res.status(500).json({ error: err.message });
  }
});

// GET /api/mikrotik/hotspot/profiles — hotspot user profiles
app.get('/api/mikrotik/hotspot/profiles', async (req, res) => {
  const api = createApi();
  try {
    await api.connect();
    const profiles = await api.write('/ip/hotspot/user-profile/print');
    await api.close();
    res.json({ profiles });
  } catch (err) {
    try { await api.close(); } catch (e) { /* ignore */ }
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`[SKYNITY MikroTik API] http://localhost:${PORT}`);
  console.log(`  → Host : ${process.env.MIKROTIK_HOST}`);
  console.log(`  → User : ${process.env.MIKROTIK_USERNAME}`);
  console.log(`  → Port : ${process.env.MIKROTIK_PORT}`);
});
