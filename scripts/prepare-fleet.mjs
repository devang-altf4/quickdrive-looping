import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import sharp from 'sharp';

const source = new URL('../../client-data/fleet/', import.meta.url);
const output = new URL('../public/fleet/', import.meta.url);
await mkdir(output, { recursive: true });

for (const file of await readdir(source)) {
  const extension = extname(file);
  if (!['.jpg', '.webp'].includes(extension)) continue;
  const input = await readFile(new URL(file, source));
  await Promise.all([800, 1600].map(async (width) => {
    const image = await sharp(input).autoOrient().resize({ width }).webp({ quality: 83 }).toBuffer();
    await writeFile(new URL(`${basename(file, extension)}-${width}.webp`, output), image);
  }));
}
