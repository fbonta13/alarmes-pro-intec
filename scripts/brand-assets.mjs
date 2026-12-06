// One-off: rasterize the supplied logo files into icons and a PNG logo for JSON-LD.
// Uses the vector files as-is (no redraw); only pads them onto a square canvas.
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';

const mark = readFileSync('public/brand/prointec-mark.svg', 'utf8');
const logo = readFileSync('public/brand/prointec-logo.svg', 'utf8');
const inner = mark.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

function square(size, bg) {
  // mark viewBox is -6 -1 54 53; centre it with padding on a square.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -7.5 66 66" width="${size}" height="${size}">${bg ? `<rect x="-12" y="-7.5" width="66" height="66" fill="${bg}"/>` : ''}${inner}</svg>`;
  return new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
}
writeFileSync('public/apple-touch-icon.png', square(180, '#EEF3F7'));
writeFileSync('public/icon-192.png', square(192, '#EEF3F7'));
writeFileSync('public/icon-512.png', square(512, '#EEF3F7'));
const png32 = square(32, null);
// ICO container with one embedded PNG image.
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12); header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([header, png32]));
writeFileSync('public/brand/prointec-logo.png', new Resvg(logo, { fitTo: { mode: 'width', value: 600 }, background: '#FFFFFF' }).render().asPng());
console.log('brand assets written');
