// The site's own check, with nothing to install: every local link or file a page names is in the repo,
// and the home page still links to the privacy policy (Google asks for it for the channel-data app).
//   node .github/check.mjs      exit 0 ok · 1 something is broken, listed
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const pages = readdirSync(root).filter((f) => f.endsWith('.html'));
const problems = [];
for (const page of pages) {
    const html = readFileSync(path.join(root, page), 'utf8');
    for (const [, , target] of html.matchAll(/\b(href|src)="([^"]*)"/g)) {
        if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) continue; // another site, a mail address, an anchor
        const file = target.split(/[?#]/)[0];
        const local = file === '' || file === './' ? 'index.html' : file.endsWith('/') ? `${file}index.html` : file;
        if (!existsSync(path.join(root, local))) problems.push(`${page}: «${target}» is not in the repo`);
    }
}
for (const needed of ['index.html', 'privacidad.html', 'style.css', '.nojekyll']) {
    if (!existsSync(path.join(root, needed))) problems.push(`${needed} is missing`);
}
if (existsSync(path.join(root, 'index.html')) && !/href="privacidad\.html"/.test(readFileSync(path.join(root, 'index.html'), 'utf8'))) {
    problems.push('index.html no longer links to privacidad.html');
}
for (const p of problems) console.error(p);
console.log(problems.length ? `${problems.length} problem(s)` : `${pages.length} pages, every local link is there`);
process.exit(problems.length ? 1 : 0);
