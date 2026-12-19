const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');
test('GET /api/books y filtrado HTTP real', async () => {
  const server = app.listen(0, '127.0.0.1');
  try {
    await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
    const base = `http://127.0.0.1:${server.address().port}/api/books`;
    const all = await fetch(base);
    assert.equal(all.status, 200);
    assert.equal((await all.json()).length, 10);
    const filtered = await fetch(base + '?q=Python');
    assert.equal((await filtered.json())[0].title, 'Fundamentos de Python');
    assert.deepEqual(await (await fetch(base + '?q=zzzzz')).json(), []);
    assert.equal((await fetch(base + '?q=x&q=y')).status, 400);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
