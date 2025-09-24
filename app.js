const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000; // Or any other desired port

// // Serve static files from a 'public' directory
// app.use(express.static(path.join(__dirname, '/')));

// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

// Serve static files from the Angular dist folder
app.use(express.static(path.join(__dirname, '/', 'my-angular-app'))); // Replace 'your-angular-app-name'

// For any other routes, serve the main Angular index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '/', 'my-angular-app', 'index.html')); // Replace 'your-angular-app-name'
});

app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

app.listen(PORT, () => {
    console.log(`Express server running at http://localhost:${PORT}/`);
});