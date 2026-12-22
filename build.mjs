import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const files = ['js/data.js', 'js/shared.js', 'js/home-news.js', 'js/Signal.js', 'js/Search.js', 'js/tabs/Home.js', 'js/tabs/Members.js',
  'js/tabs/Publications.js', 'js/tabs/Teaching.js', 'js/tabs/Project.js',
  'js/tabs/ForStudents.js', 'js/tabs/Vacant.js', 'js/tabs/YearInReview.js', 'js/main.js'];
const source = await Promise.all(files.map(file => readFile(path.join(root, file), 'utf8')));
await build({
  stdin: {
    contents: "import React from 'react';\nimport {createRoot} from 'react-dom/client';\n" + source.join('\n'),
    resolveDir: root,
    loader: 'jsx',
  },
  bundle: true,
  minify: true,
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: path.join(root, 'site.bundle.js'),
  legalComments: 'inline',
});
let html = await readFile(path.join(root, 'index.html'), 'utf8');
for (const asset of ['site.bundle.js', 'styles.css', 'design.css', 'concept-sections.css', 'search.css', 'favicon.svg']) {
  // Hash the LF form served by GitHub Pages, even on CRLF checkouts.
  const bytes = (await readFile(path.join(root, asset), 'utf8')).replaceAll('\r\n', '\n');
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  html = html.replace(new RegExp(asset.replaceAll('.', '\\.') + '(?:\\?v=[a-zA-Z0-9-]+)?', 'g'), asset + '?v=' + hash);
}
// Link preview crawlers read the HTTP response before React runs. The two
// entry points share the app, assets and canonical URL, with localized cards.
const home = 'https://tsi-yoontae.github.io/';
const poster = 'share/tsi-lab-signal.png';
const version = createHash('sha256').update(await readFile(path.join(root, poster))).digest('hex').slice(0, 12);
const image = home + poster + '?v=' + version;
const preview = /<!-- Share preview -->[\s\S]*?<!-- End share preview -->/;
if (!preview.test(html)) throw new Error('Missing share preview block in index.html');
const entries = [
  {
    file: 'index.html', locale: 'en_US', url: home,
    title: 'TSI Lab | Pusan National University',
    description: 'AI in Finance · Market Intelligence · AI Agents · DL Methods & Applications',
    alt: 'Time Series Intelligence Lab at Pusan National University, with a copper time series trace on Oxford blue.',
  },
  {
    file: 'lab.html', locale: 'ko_KR', url: home + 'lab.html',
    title: '부산대학교 TSI Lab',
    description: '금융 AI, 시장 분석, AI 에이전트, 딥러닝 방법론과 과학 응용을 연구합니다.',
    alt: '부산대학교 Time Series Intelligence Lab 로고와 옥스퍼드 블루 바탕의 구릿빛 시계열 그래프',
  },
];
const attr = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
for (const {file, locale, url, title, description, alt} of entries) {
  const metadata = {
    'og:type': 'website', 'og:site_name': 'TSI Lab', 'og:locale': locale, 'og:url': url,
    'og:title': title, 'og:description': description,
    'og:image': image, 'og:image:type': 'image/png', 'og:image:width': '1200', 'og:image:height': '600', 'og:image:alt': alt,
    'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description,
    'twitter:image': image, 'twitter:image:alt': alt,
  };
  const tags = Object.entries(metadata).map(([key, value]) =>
    `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${attr(value)}">`);
  const block = ['<!-- Share preview -->', `<link rel="canonical" href="${home}">`, ...tags, '<!-- End share preview -->'];
  await writeFile(path.join(root, file), html.replace(preview, () => block.join('\n    ')));
}
console.log('Built site.bundle.js, index.html and lab.html.');

// Only the explicit refresh sends the sorted set of distinct syllables to Google Fonts.
if (process.argv.includes('--refresh-korean')) {
  const text = [...source, ...entries.map(entry => Object.values(entry).join(' '))].join('\n');
  const syllables = [...new Set(text.match(/[가-힣]/gu))].sort().join('');
  if (!syllables) throw new Error('No Korean text found');
  const fetchFont = async url => {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36' },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error('Font request failed with HTTP ' + response.status);
    return response;
  };
  const css = await (await fetchFont('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600&text=' + encodeURIComponent(syllables))).text();
  const urls = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\) format\('woff2'\)/g)];
  if (urls.length !== 1) throw new Error('Expected one Noto Serif KR subset');
  const bytes = Buffer.from(await (await fetchFont(urls[0][1])).arrayBuffer());
  if (bytes.toString('ascii', 0, 4) !== 'wOF2') throw new Error('Invalid WOFF2 file');
  await writeFile(path.join(root, 'fonts/noto-serif-kr-600.woff2'), bytes);
  console.log('Refreshed Noto Serif KR for ' + syllables.length + ' syllables.');
}

if (process.argv.includes('--serve')) {
  const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.pdf': 'application/pdf' };
  createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
      if (!file.startsWith(root + path.sep) || pathname.split('/').some(part => part.startsWith('.') || part === 'node_modules')) {
        res.writeHead(403); res.end(); return;
      }
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(body);
    } catch { res.writeHead(404); res.end('Not found'); }
  }).listen(8765, '127.0.0.1', () => console.log('Preview: http://127.0.0.1:8765 (run npm run build after edits)'));
}
