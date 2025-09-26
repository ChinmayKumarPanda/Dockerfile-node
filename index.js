const http = require('http');

const PORT = process.env.PORT || 81;

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>DevOps Training</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #0f172a;
          color: #f8fafc;
          text-align: center;
          padding: 50px;
        }
        button {
          padding: 10px 20px;
          background: #06b6d4;
          border: none;
          border-radius: 5px;
          color: white;
          cursor: pointer;
        }
        button:hover {
          background: #0891b2;
        }
      </style>
    </head>
    <body>
      <h1>🚀 Welcome to DevOps Training</h1>
      <p>This is your Node.js website without a public folder.</p>
      <button onclick="document.getElementById('msg').innerText = '🎉 Button clicked!'">
        Click Me
      </button>
      <p id="msg"></p>
    </body>
    </html>
  `);
  res.end();
}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

