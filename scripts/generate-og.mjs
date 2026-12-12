// Gera a imagem de compartilhamento (public/og.jpg, 1200x630) e os ícones PNG do site.
// Uso: node scripts/generate-og.mjs
import sharp from "sharp";
import path from "node:path";

// Logotipo (mesmo desenho do componente Logo e do favicon)
const LOGO = `<rect width="64" height="64" fill="#14130f"/><path d="M10 25h44l-6 23H16Z" fill="#ffc400"/><rect x="7" y="19" width="50" height="7" fill="#ff5a0a"/><rect x="16" y="48" width="8" height="4" fill="#ffc400"/><rect x="40" y="48" width="8" height="4" fill="#ffc400"/><path d="M40 30H27v7h11v7H24" fill="none" stroke="#14130f" stroke-width="4.6" stroke-linejoin="miter"/>`;

// Ícones PNG (apple-touch e Android/atalhos)
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${LOGO}</svg>`;
await sharp(Buffer.from(iconSvg), { density: 600 }).resize(512, 512).png().toFile(path.resolve("public/icon-512.png"));
await sharp(Buffer.from(iconSvg), { density: 600 }).resize(180, 180).png().toFile(path.resolve("public/apple-icon.png"));

// Cartão de compartilhamento
const F = `font-family="Impact, 'Arial Narrow', sans-serif"`;
const truck = await sharp(path.resolve("public/images/caminhao.webp")).resize({ width: 690 }).toBuffer();
const bg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="r" width="56" height="12" patternUnits="userSpaceOnUse"><rect width="28" height="12" fill="#d9261c"/><rect x="28" width="28" height="12" fill="#f4f1e8"/></pattern></defs>
<rect width="1200" height="630" fill="#efe9da"/>
<rect x="590" y="96" width="560" height="420" fill="#ffc400" stroke="#14130f" stroke-width="6" transform="rotate(-2 870 306)"/>
<rect x="0" y="540" width="1200" height="90" fill="#14130f"/>
<rect x="0" y="540" width="1200" height="12" fill="url(#r)"/>
<g transform="translate(64 44) scale(1.625)">${LOGO}</g>
<text x="190" y="98" ${F} font-size="54" fill="#14130f" letter-spacing="1">SENHOR</text>
<rect x="190" y="108" width="176" height="38" fill="#14130f"/>
<text x="198" y="138" ${F} font-size="30" fill="#ffc400" letter-spacing="6">ENTULHO</text>
<text x="64" y="252" ${F} font-size="84" fill="#14130f">CAÇAMBA</text>
<text x="64" y="330" ${F} font-size="84" fill="#14130f">NA PORTA.</text>
<text x="64" y="412" ${F} font-size="84" fill="#ff5a0a">OBRA SEM</text>
<text x="64" y="490" ${F} font-size="84" fill="#ff5a0a">PARAR.</text>
<text x="64" y="586" ${F} font-size="24" fill="#ffc400" letter-spacing="3">ENTREGA E RETIRADA INCLUSAS</text>
<text x="64" y="616" ${F} font-size="24" fill="#efe9da" letter-spacing="3">CTR · NOTA FISCAL · TODO O BRASIL</text>
<g transform="rotate(-6 1000 110)"><rect x="906" y="60" width="256" height="100" fill="#ff5a0a"/><rect x="898" y="52" width="256" height="100" fill="#14130f"/>
<text x="918" y="86" ${F} font-size="22" fill="#efe9da" letter-spacing="3">A PARTIR DE</text>
<text x="916" y="138" ${F} font-size="58" fill="#ffc400">R$ 167,91</text></g>
</svg>`);
await sharp(bg).composite([{ input: truck, left: 500, top: 138 }]).jpeg({ quality: 88 }).toFile(path.resolve("public/og.jpg"));
console.log("og.jpg, icon-512.png e apple-icon.png ok");
