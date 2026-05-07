import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();

function getContentType(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.js')) return 'text/javascript; charset=utf-8';
  if (filePath.endsWith('.jsx')) return 'text/javascript; charset=utf-8';
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8';
  return 'application/octet-stream';
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const safePath = urlPath.replace(/^\//, '');
  const abs = path.join(ROOT, safePath || 'index.html');

  // Prevent directory traversal
  if (!abs.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  let file = abs;
  try {
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      file = path.join(file, 'index.html');
    }
    if (!fs.existsSync(file)) {
      res.writeHead(404);
      return res.end('Not found');
    }

    const contentType = getContentType(file);
    res.writeHead(200, { 'Content-Type': contentType });
    return fs.createReadStream(file).pipe(res);
  } catch {
    res.writeHead(500);
    res.end('Server error');
  }
});

const port = 5173;
server.listen(port, () => {
  console.log(`Dev server: http://localhost:${port}`);
});

