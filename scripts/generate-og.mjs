// Gera a imagem de compartilhamento (WhatsApp / redes sociais) public/og.jpg, 1200x630.
// Uso: node scripts/generate-og.mjs
import sharp from "sharp";
import path from "node:path";

const truck = await sharp(path.resolve("public/images/caminhao.webp")).resize({ width: 700 }).toBuffer();
const bg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#efe9da"/>
<rect x="560" y="110" width="580" height="420" fill="#ffc400" stroke="#14130f" stroke-width="6" transform="rotate(-2 850 320)"/>
<rect x="0" y="560" width="1200" height="70" fill="#14130f"/>
<rect x="0" y="590" width="1200" height="6" fill="#ffc400" stroke-dasharray="48 48"/>
<g transform="translate(70 84) scale(0.9375)"><rect width="64" height="64" fill="#14130f"/><path d="M10 25h44l-6 23H16Z" fill="#ffc400"/><rect x="7" y="19" width="50" height="7" fill="#ff5a0a"/><rect x="16" y="48" width="8" height="4" fill="#ffc400"/><rect x="40" y="48" width="8" height="4" fill="#ffc400"/><path d="M40 30H27v7h11v7H24" fill="none" stroke="#14130f" stroke-width="4.6" stroke-linejoin="miter"/></g>
<text x="146" y="128" font-family="Impact, Arial Narrow, sans-serif" font-size="40" fill="#14130f" letter-spacing="2">SENHOR ENTULHO</text>
<text x="70" y="240" font-family="Impact, Arial Narrow, sans-serif" font-size="92" fill="#14130f">CAÇAMBA</text>
<text x="70" y="330" font-family="Impact, Arial Narrow, sans-serif" font-size="92" fill="#14130f">NA PORTA.</text>
<text x="70" y="430" font-family="Impact, Arial Narrow, sans-serif" font-size="92" fill="#ff5a0a">OBRA SEM</text>
<text x="70" y="520" font-family="Impact, Arial Narrow, sans-serif" font-size="92" fill="#ff5a0a">PARAR.</text>
</svg>`);
await sharp(bg).composite([{ input: truck, left: 500, top: 140 }]).jpeg({ quality: 86 }).toFile(path.resolve("public/og.jpg"));
console.log("og.jpg ok");
