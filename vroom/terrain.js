// Terreno già calcolato: un file per pista in terrain/. Si rigenerano con: node tools/bake.mjs
// Se il file manca, è vecchio o il browser non sa aprirlo, il gioco calcola il terreno da sé, solo più lentamente.
const cache = new Map();
export function terrain(level) {
  if (!cache.has(level.id)) cache.set(level.id, load(level.id).catch(() => { cache.delete(level.id); return null; }));
  return cache.get(level.id);
}
async function load(id) {
  const res = await fetch(new URL(`./terrain/${id}.bin`, import.meta.url));
  if (!res.ok) throw new Error(res.status);
  const bytes = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const h = new Int16Array(bytes);
  for (let i = 1; i < h.length; i++) h[i] += h[i - 1];           // nel file ci sono le differenze: si comprimono meglio
  return h;
}
