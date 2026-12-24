// Lista lo que falta antes de enviarle el enlace a Paul.
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const pendientes = [];
const info = async (f) => stat(f).catch(() => null);
const pad = (n) => String(n).padStart(2, '0');

const fotos = [
  'public/assets/images/paul-avatar.jpeg',
  ...Array.from({ length: 10 }, (_, i) => `public/assets/images/recuerdos/recuerdo-${pad(i + 1)}.jpeg`),
  ...Array.from({ length: 3 }, (_, i) => `public/assets/images/misiones/mision-${pad(i + 1)}.jpeg`),
];
const ejemplos = JSON.parse(await readFile('scripts/fotos-de-ejemplo.json', 'utf8').catch(() => '[]'));
for (const f of fotos) {
  if (!(await info(f))) { pendientes.push(`Falta ${f}`); continue; }
  const hash = createHash('sha1').update(await readFile(f)).digest('hex');
  if (ejemplos.includes(hash)) pendientes.push(`Sigue la imagen de ejemplo: ${f}`);
}
const video = await info('public/assets/video/quiza-acabamos-asi.mp4');
if (!video) pendientes.push('Falta public/assets/video/quiza-acabamos-asi.mp4');
else if (video.size > 95 * 1024 * 1024) pendientes.push('El video pesa más de 95 MB: GitHub rechaza archivos de 100 MB. Comprímelo.');

if ((await readFile('src/data/letterContent.ts', 'utf8')).includes('esBorrador: true'))
  pendientes.push('La carta sigue en borrador (src/data/letterContent.ts)');
for (const f of ['src/data/memories.ts', 'src/data/paulProfile.ts']) {
  const n = ((await readFile(f, 'utf8')).match(/'\[[^\]]+\]'/g) ?? []).length;
  if (n) pendientes.push(`${n} textos entre [corchetes] sin rellenar en ${f}`);
}

console.log(pendientes.length ? `Pendiente (${pendientes.length}):\n - ${pendientes.join('\n - ')}` : '✓ Todo listo para enviar.');
