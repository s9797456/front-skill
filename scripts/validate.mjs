import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')
const fail = (m) => { console.error('validate: ' + m); process.exit(1) }
const mustExist = (p) => { if (!fs.existsSync(path.join(ROOT, p))) fail('missing ' + p) }

for (const p of ['README.md', 'LICENSE', 'CHANGELOG.md', 'package.json', 'bin/front-skill.mjs', 'skills/front/SKILL.md', 'skills/front/reference/FIELD-CONTENT-ITEMS.md', 'skills/front/reference/FIELD-WEIGHTS.md', 'skills/front/reference/lattice.css', 'demo/lattice.html']) mustExist(p)
const pkg = JSON.parse(read('package.json'))
if (pkg.name !== 'front-skill') fail('package name must be front-skill')
if (pkg.version !== '0.0.1') fail('release version must be 0.0.1')
if (pkg.license !== 'SEE LICENSE IN LICENSE') fail('license must be SEE LICENSE IN LICENSE')
if (!read('LICENSE').includes('MITNC-1.0')) fail('license text must be MITNC-1.0')
if (!read('README.md').includes('MITNC-1.0')) fail('README must state MITNC-1.0')
if (!pkg.bin?.['front-skill']) fail('missing front-skill bin')
if (!pkg.engines?.node) fail('missing node engine')
const skill = read('skills/front/SKILL.md')
if (!skill.startsWith('---\n')) fail('SKILL.md must start with frontmatter')
const fm = skill.split('---\n')[1] || ''
if (!/^name:\s*front\s*$/m.test(fm)) fail('frontmatter name must be front')
if (!/^description:/m.test(fm)) fail('frontmatter description missing')
if (skill.includes('/Users/')) fail('local absolute path remains in SKILL.md')
if (/MONOLITH|独石/.test(skill)) fail('legacy design language remains in SKILL.md')
for (const m of skill.matchAll(/reference\/([A-Za-z0-9_.-]+)/g)) {
  if (!fs.existsSync(path.join(ROOT, 'skills/front/reference', m[1]))) fail('missing referenced file ' + m[1])
}
const demo = read('demo/lattice.html')
if (!demo.includes('Lattice')) fail('demo is not Lattice')
if (/<script[^>]+src=/.test(demo)) fail('demo must be single-file (script src found)')
if (/<link[^>]+stylesheet/.test(demo)) fail('demo must be single-file (stylesheet link found)')
for (const t of ['github:s9797456/front-skill', 'front-skill install', 'npx skills add', 'MITNC-1.0']) if (!read('README.md').includes(t)) fail('README missing ' + t)
console.log('validated: front-skill ' + pkg.version + '; ' + skill.length + ' chars; ' + skill.split('\n').length + ' lines')
