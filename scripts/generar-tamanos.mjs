// Genera los tamaños reducidos de las imágenes que usan las entradas, para
// servirlas con srcset. Los originales no se tocan.
//
//   npm run images:sizes   crea o renueva lo que falte y actualiza el manifiesto
//   npm run images:check   solo comprueba; sale con 1 si algo falta o está desfasado
//
// Cada variante se guarda junto a su original (foto.jpg -> foto.640w.webp) y
// solo se conserva si pesa al menos un 10 % menos que el original. El manifiesto
// src/data/image-sizes.json guarda, por imagen, la huella del original y los
// anchos conservados; el build lo usa para escribir el srcset.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { variantPath, variantWidths } from '../src/utils/image-sizes.mjs';

const check = process.argv.includes('--comprobar');
const manifestFile = 'src/data/image-sizes.json';
const contentDir = 'src/content/portfolio';
const previous = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};

const sources = new Set();
for (const name of fs.readdirSync(contentDir)) {
    if (!name.endsWith('.md')) continue;
    for (const line of fs.readFileSync(path.join(contentDir, name), 'utf8').split('\n')) {
        if (line.startsWith('socialImage:')) continue;
        for (const match of line.matchAll(/\/images\/[^\s)"'<>]+\.(?:jpe?g|png|webp)/gi)) sources.add(decodeURIComponent(match[0]));
    }
}

const manifest = {};
const problems = [];
let created = 0;
for (const source of [...sources].sort()) {
    const file = path.join('public', source);
    if (!fs.existsSync(file)) continue;
    const bytes = fs.readFileSync(file);
    const hash = crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 16);
    const { width } = await sharp(bytes).metadata();
    const candidates = variantWidths(width);
    if (!candidates.length) continue;
    const old = previous[source];
    const upToDate = old?.hash === hash && old.widths.every(w => fs.existsSync(path.join('public', variantPath(source, w))));
    if (upToDate) { manifest[source] = old; continue; }
    if (check) { problems.push(source); continue; }
    const widths = [];
    for (const w of candidates) {
        const target = path.join('public', variantPath(source, w));
        const out = await sharp(bytes).resize({ width: w }).webp({ quality: 90, effort: 6 }).toBuffer();
        if (out.length <= bytes.length * 0.9) { fs.writeFileSync(target, out); widths.push(w); created++; }
        else fs.rmSync(target, { force: true });
    }
    manifest[source] = { hash, widths };  // widths vacío: ningún tamaño compensa
}

if (check) {
    const stale = Object.keys(previous).filter(source => !sources.has(source));
    if (problems.length || stale.length) {
        console.error([...problems.map(s => `Falta o está desfasado: ${s}`), ...stale.map(s => `Ya no se usa: ${s}`)].join('\n'));
        console.error('Ejecuta: npm run images:sizes');
        process.exitCode = 1;
    } else console.log(`Tamaños al día: ${Object.keys(previous).length} imágenes con variantes.`);
} else {
    for (const [source, entry] of Object.entries(previous)) {
        if (manifest[source]) continue;
        for (const w of entry.widths) fs.rmSync(path.join('public', variantPath(source, w)), { force: true });
    }
    fs.writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`${created} tamaños creados; ${Object.keys(manifest).length} imágenes con variantes.`);
}
