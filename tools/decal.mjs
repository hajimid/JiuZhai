// Optional texture bake. The supplied vector has a transparent background.
// Preserve the original alpha so the bus paint shows through the lettering.
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
const file=p=>fileURLToPath(new URL(p,import.meta.url));
await sharp(file('../src/ysj-was-here.svg'),{density:144})
  .webp({lossless:true})
  .toFile(file('../dist/assets/ysj.webp'));
