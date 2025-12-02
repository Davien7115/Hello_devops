const express = require('express');
const path = require('path');
const app = express();
const PORT = 8080;

// Statikus fájlok kiszolgálása (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Alap útvonal (opcionális, ha index.html van a public mappában)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
