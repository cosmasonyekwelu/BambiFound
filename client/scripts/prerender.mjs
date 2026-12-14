// Prerender the public landing page into dist/index.html so first paint has real
// content (no blank screen while JS downloads on slow networks).
// All other routes get dist/app.html, the untouched SPA shell (see netlify.toml).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const marker = '<!--app-html-->';
if (!template.includes(marker)) throw new Error('prerender: <!--app-html--> marker missing from dist/index.html');

// SPA shell for client-rendered routes.
fs.writeFileSync(path.join(dist, 'app.html'), template.replace(marker, ''));

const { render } = await import(pathToFileURL(ssrEntry).href);
const html = render('/');
if (!html.includes('Find the people who help you build.')) throw new Error('prerender: landing content missing');
fs.writeFileSync(path.join(dist, 'index.html'), template.replace(marker, html));

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerender: wrote dist/index.html (${(html.length / 1024).toFixed(1)} KB of HTML) and dist/app.html`);
