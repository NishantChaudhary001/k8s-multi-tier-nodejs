const express = require('express');
const fetch = require('node-fetch');
const app = express();
const port = process.env.PORT || 3000;
const backendUrl = process.env.BACKEND_URL || 'http://backend-service:4000';

app.use(express.static('public'));

app.get('/api/message', async (req, res) => {
  try {
    const r = await fetch(`${backendUrl}/api/data`);
    const json = await r.json();
    res.json({
      message: "Hello from Frontend",
      backend: json
    });
  } catch (err) {
    res.status(500).json({ error: 'Could not reach backend', details: err.message });
  }
});

app.get('/', (req, res) => {
  res.send(`
    <html>
    <head><title>Frontend</title></head>
    <body>
      <h1>Frontend Service</h1>
      <div id="data">Loading...</div>
      <script>
        fetch('/api/message').then(r=>r.json()).then(d=>{
          document.getElementById('data').innerText = JSON.stringify(d, null, 2);
        }).catch(e=>{
          document.getElementById('data').innerText = 'Error: ' + e;
        });
      </script>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Frontend running on port ${port}, backend target: ${backendUrl}`);
});
