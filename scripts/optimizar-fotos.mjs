// Convierte las fotos de /fotos-originales a WebP (máx. 1200 px y 250 KB) en su carpeta correcta.
import { readdir, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const destino = (name) =>
  name === 'paul-avatar' ? 'public/assets/images'
  : /^recuerdo-(0[1-9]|10)$/.test(name) ? 'public/assets/images/recuerdos'
  : /^mision-0[1-9]$/.test(name) ? 'public/assets/images/misiones'
  : null;

const files = (await readdir('fotos-originales')).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
if (!files.length) console.log('No hay fotos en fotos-originales/. Lee el LEEME.txt de esa carpeta.');

for (const file of files) {
  const name = path.parse(file).name.toLowerCase();
  const dir = destino(name);
  if (!dir) { console.log(`✗ ${file}: nombre no reconocido`); continue; }
  let out;
  for (const quality of [82, 72, 62, 52, 42]) {
    // rotate() respeta la orientación con la que se tomó la foto en el celular
    out = await sharp(path.join('fotos-originales', file)).rotate()
      .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
      .webp({ quality }).toBuffer();
    if (out.length < 250 * 1024) break;
  }
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, `${name}.webp`), out);
  console.log(`✓ ${file} → ${dir}/${name}.webp (${Math.round(out.length / 1024)} KB)`);
}
