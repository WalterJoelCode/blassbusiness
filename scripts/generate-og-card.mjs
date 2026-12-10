import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const width = 1200;
const height = 630;
const logo = await readFile(new URL('../public/images/valbas-logo.svg', import.meta.url), 'utf8');
const logoData = Buffer.from(logo).toString('base64');
const font = "'Segoe UI', Arial, sans-serif";

const card = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#ffffff"/>
  <circle cx="1110" cy="-18" r="220" fill="none" stroke="#669bbb" stroke-opacity=".2" stroke-width="4"/>
  <path d="M-40 566C190 448 320 646 560 526S930 420 1240 566" fill="none" stroke="#669bbb" stroke-opacity=".18" stroke-width="4"/>

  <image href="data:image/svg+xml;base64,${logoData}" x="72" y="54" width="286" height="96" preserveAspectRatio="xMinYMid meet"/>
  <rect x="72" y="190" width="1056" height="3" rx="1.5" fill="#c43b3b"/>
  <text x="72" y="292" fill="#012f49" font-family="${font}" font-size="74" font-weight="700">Invitaciones digitales</text>
  <text x="72" y="366" fill="#c43b3b" font-family="${font}" font-size="62" font-weight="700">interactivas</text>
  <text x="75" y="422" fill="#669bbb" font-family="${font}" font-size="24" font-weight="600">Bodas · cumpleaños · graduaciones · eventos personalizados</text>
  <text x="75" y="468" fill="#6f6f6e" font-family="${font}" font-size="21">Una experiencia digital diseñada para compartir cada momento.</text>
  <rect x="72" y="512" width="302" height="48" rx="24" fill="#012f49"/>
  <text x="98" y="543" fill="#ffffff" font-family="${font}" font-size="18" font-weight="700">Diseña tu invitación</text>
  <text x="72" y="592" fill="#6f6f6e" font-family="${font}" font-size="18">Una marca de Grupo Valbas</text>

</svg>`;

await sharp(Buffer.from(card))
  .png({ compressionLevel: 9 })
  .toFile(fileURLToPath(new URL('../public/og-valbas.png', import.meta.url)));
