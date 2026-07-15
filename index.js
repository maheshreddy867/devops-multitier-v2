const express = require('express');
const os = require('os');
const app = express();

app.get('/', (req, res) => {
  res.send(`Container ID: ${os.hostname()}`);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
