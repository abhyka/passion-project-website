// Checks the built site: every internal link must lead to a page or file that exists,
// and no page may show a path from someone's computer. Usage: node scripts/check-links.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const files = readdirSync('dist', { recursive: true }).filter((f) => /\.(html|xml)$/.test(f));
const problems = [];

for (const file of files) {
	const page = readFileSync(join('dist', file), 'utf8');
	if (/\/(Users|home)\/[A-Za-z0-9]+\//.test(page)) problems.push(`${file}: private path`);

	const here = new URL(file.replace(/index\.html$/, ''), 'http://site/');
	for (const [, link] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
		const target = new URL(link.replaceAll('&amp;', '&'), here);
		if (target.origin !== here.origin) continue; // links to other sites are not checked
		const path = join('dist', decodeURIComponent(target.pathname));
		const wanted = path.endsWith('/') ? join(path, 'index.html') : path;
		if (!existsSync(wanted)) problems.push(`${file}: broken link ${link}`);
	}
}

if (files.length === 0) problems.push('dist/ has no pages, run npm run build first');
for (const problem of problems) console.error(problem);
console.log(`Checked ${files.length} files, ${problems.length} problems.`);
process.exit(problems.length ? 1 : 0);
