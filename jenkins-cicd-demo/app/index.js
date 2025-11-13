const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hello world — CI/CD demo'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', ts: Date.now() });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`App listening on port ${port}`));
