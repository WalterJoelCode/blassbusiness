import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const issues = [];
const records = [];
const read = (f) => fs.readFileSync(f, 'utf8');
const pageFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith('.html')) pageFiles.push(file);
  }
}
if (!fs.existsSync(dist)) throw new Error('Ejecuta npm run build antes de la auditoría.');
walk(dist);
const home = read(path.join(dist, 'index.html'));
const canonicalHome = home.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
if (!canonicalHome) throw new Error('No se encontró la URL canónica de inicio.');
const origin = new URL(canonicalHome);
const basePath = origin.pathname.endsWith('/') ? origin.pathname : `${origin.pathname}/`;
const titles = new Map();
const descriptions = new Map();
const idsByFile = new Map();
const attrs = (tag, attr) => tag.match(new RegExp(`\\b${attr}="([^"]*)"`, 'i'))?.[1];
const decode = (s) => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");

for (const file of pageFiles) {
  const html = read(file);
  const relative = path.relative(dist, file).replaceAll('\\', '/');
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1];
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1];
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  const noindex = /<meta\s+name="robots"[^>]*noindex/i.test(html);
  const h1 = [...html.matchAll(/<h1(?:\s|>)/gi)].length;
  if (!/<html\b[^>]*lang="es(?:-[^"]+)?"/i.test(html)) issues.push(`${relative}: idioma no especificado`);
  if (!title || !description || (!canonical && relative !== '404.html')) issues.push(`${relative}: metadatos incompletos`);
  if (h1 !== 1) issues.push(`${relative}: ${h1} títulos h1`);
  if (title && titles.has(title)) issues.push(`${relative}: título duplicado con ${titles.get(title)}`); else if (title) titles.set(title, relative);
  if (description && descriptions.has(description)) issues.push(`${relative}: descripción duplicada con ${descriptions.get(description)}`); else if (description) descriptions.set(description, relative);
  const ids = new Set();
  for (const match of html.matchAll(/\bid="([^"]+)"/g)) {
    if (ids.has(match[1])) issues.push(`${relative}: id duplicado ${match[1]}`);
    ids.add(match[1]);
  }
  idsByFile.set(file, ids);
  for (const match of html.matchAll(/\b(?:aria-labelledby|aria-describedby|aria-controls)="([^"]+)"/g)) {
    for (const id of match[1].split(/\s+/)) if (!ids.has(id)) issues.push(`${relative}: referencia ARIA inexistente ${id}`);
  }
  for (const match of html.matchAll(/<script\b(?=[^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(match[1]); } catch { issues.push(`${relative}: JSON-LD inválido`); }
  }
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=/.test(match[0])) issues.push(`${relative}: imagen sin alt`);
    if (!/\bwidth=/.test(match[0]) || !/\bheight=/.test(match[0])) issues.push(`${relative}: imagen sin dimensiones`);
  }
  const pageUrl = canonical ?? new URL(relative, canonicalHome).href;
  records.push({ file, relative, html, canonical, pageUrl, noindex });
}

function localFile(url) {
  let pathname = decodeURIComponent(url.pathname);
  if (!pathname.startsWith(basePath)) return null;
  pathname = pathname.slice(basePath.length);
  let file = path.resolve(dist, pathname);
  if (file !== dist && !file.startsWith(`${dist}${path.sep}`)) return null;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) && !path.extname(file)) file = path.join(file, 'index.html');
  return file;
}
for (const page of records) {
  for (const match of page.html.matchAll(/<(?:a|img|script|link)\b[^>]*>/gi)) {
    const tag = match[0];
    const srcset = attrs(tag, 'srcset');
    if (srcset) for (const candidate of srcset.split(',')) {
      const candidateUrl = new URL(decode(candidate.trim().split(/\s+/)[0]), page.pageUrl);
      if (candidateUrl.origin === origin.origin) {
        const candidateFile = localFile(candidateUrl);
        if (!candidateFile || !fs.existsSync(candidateFile)) issues.push(`${page.relative}: imagen srcset inexistente ${candidate.trim()}`);
      }
    }
    const value = attrs(tag, tag.startsWith('<a') || tag.startsWith('<link') ? 'href' : 'src');
    if (!value || /^(?:mailto:|tel:|data:|javascript:)/i.test(value)) continue;
    let url;
    try { url = new URL(decode(value), page.pageUrl); } catch { issues.push(`${page.relative}: URL inválida ${value}`); continue; }
    if (url.origin !== origin.origin) continue;
    const file = localFile(url);
    if (!file || !fs.existsSync(file)) { issues.push(`${page.relative}: recurso o enlace inexistente ${value}`); continue; }
    if (tag.startsWith('<a') && url.hash && file.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!idsByFile.get(file)?.has(id)) issues.push(`${page.relative}: ancla inexistente ${value}`);
    }
  }
}
const sitemapIndex = read(path.join(dist, 'sitemap.xml'));
const sitemapFile = read(path.join(dist, 'sitemap-0.xml'));
const robots = read(path.join(dist, 'robots.txt'));
if (!sitemapIndex.includes('sitemap-0.xml')) issues.push('sitemap.xml no apunta al sitemap generado');
if (!robots.includes(new URL('sitemap.xml', canonicalHome).href)) issues.push('robots.txt no apunta al sitemap canónico');
for (const page of records) {
  if (page.relative === '404.html') continue;
  const included = sitemapFile.includes(`<loc>${page.canonical}</loc>`);
  if (page.noindex && included) issues.push(`${page.relative}: noindex aparece en sitemap`);
  if (!page.noindex && !included) issues.push(`${page.relative}: página indexable ausente del sitemap`);
}
if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Auditoría estática correcta: ${records.length} páginas, títulos y descripciones únicos, enlaces internos, anclas, JSON-LD y sitemap verificados.`);
}
