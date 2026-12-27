// Rigenera terrain/*.bin: da lanciare dopo aver cambiato una pista o il calcolo del terreno.
// Serve Playwright (npm i playwright): node tools/bake.mjs
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../..', import.meta.url));
const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css' };
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(req.url.split('?')[0]));
  if (path.endsWith('/')) path += 'index.html';
  try { const data = await readFile(join(root, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(data); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);

const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
await page.route(u => u.hostname !== 'localhost', r => r.abort());
await page.goto(`http://localhost:${server.address().port}/vroom/`);
const ids = await page.evaluate(async () => (await import('./campaign.js')).LEVELS.map(l => l.id));
await mkdir(join(root, 'vroom/terrain'), { recursive: true });
for (const id of ids) {
  const heights = await page.evaluate(async id => {
    const { LEVELS } = await import('./campaign.js'), { makeRace } = await import('./race.js'), { buildWorld } = await import('./world.js');
    const level = LEVELS.find(l => l.id === id);
    return Array.from(buildWorld(level, makeRace(level).track, null, true).heights);
  }, id);
  const diff = Int16Array.from(heights, (v, i) => v - (heights[i - 1] || 0));
  const file = gzipSync(Buffer.from(diff.buffer), { level: 9 });
  await writeFile(join(root, `vroom/terrain/${id}.bin`), file);
  console.log(id, Math.round(file.length / 1024) + ' KB');
}
await browser.close();
server.close();
