const express = require('express');
const os = require('os');
const app = express();
const port = process.env.PORT || 4000;

app.get('/api/data', (req, res) => {
  res.json({
    msg: "Hello from Backend",
    host: os.hostname(),
    uptime: process.uptime()
  });
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
