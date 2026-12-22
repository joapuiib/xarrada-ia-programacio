// Baixa els cartells de la Wikipedia. No es guarden en git: tenen drets d'autor.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const desti = new URL('../web/public/cartells/', import.meta.url);
const pelis = JSON.parse(readFileSync(new URL('./pelis.json', import.meta.url), 'utf8'));
const headers = { 'User-Agent': 'demo-cartells/1.0' };

mkdirSync(desti, { recursive: true });

for (const peli of pelis) {
  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(peli.wiki)}`;
    const resum = await fetch(url, { headers });
    if (!resum.ok) throw new Error(`resum ${resum.status}`);
    const imatge = (await resum.json()).originalimage?.source;
    if (!imatge) throw new Error('sense imatge');
    const res = await fetch(imatge, { headers });
    if (!res.ok) throw new Error(`imatge ${res.status}`);
    writeFileSync(new URL(`${peli.id}.jpg`, desti), Buffer.from(await res.arrayBuffer()));
    console.log('ok   ', peli.titol);
  } catch (error) {
    console.log('falta', peli.titol, '-', error.message);
  }
}
