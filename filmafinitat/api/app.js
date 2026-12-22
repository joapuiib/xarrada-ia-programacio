import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const pelis = JSON.parse(readFileSync(new URL('./pelis.json', import.meta.url), 'utf8'))
  .sort((a, b) => b.any - a.any);

export function createApp() {
  return createServer((req, res) => {
    const enviar = (estat, cos) => {
      res.writeHead(estat, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(cos));
    };

    if (req.method === 'GET' && req.url === '/api/pelis') return enviar(200, pelis);
    const id = req.method === 'GET' && req.url.match(/^\/api\/pelis\/(\d+)$/)?.[1];
    const peli = id && pelis.find((p) => p.id === Number(id));
    if (peli) return enviar(200, peli);
    enviar(404, { error: 'No trobat' });
  });
}
