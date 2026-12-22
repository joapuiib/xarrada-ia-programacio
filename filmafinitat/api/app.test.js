import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app.js';

test('GET /api/pelis torna el llistat', async (t) => {
  const app = createApp().listen(0, '127.0.0.1');
  t.after(() => app.close());
  await new Promise((resolve) => app.once('listening', resolve));

  const res = await fetch(`http://127.0.0.1:${app.address().port}/api/pelis`);
  const pelis = await res.json();

  assert.equal(res.status, 200);
  assert.ok(pelis.length > 0);
  assert.ok(pelis.every((p) => p.titol && p.any && p.director));
  assert.deepEqual(pelis.map((p) => p.any), pelis.map((p) => p.any).sort((a, b) => b - a));
});

test('GET /api/pelis/:id torna una pel·lícula o 404', async (t) => {
  const app = createApp().listen(0, '127.0.0.1');
  t.after(() => app.close());
  await new Promise((resolve) => app.once('listening', resolve));
  const base = `http://127.0.0.1:${app.address().port}/api/pelis`;

  const res = await fetch(`${base}/1`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).id, 1);

  assert.equal((await fetch(`${base}/999`)).status, 404);
});
