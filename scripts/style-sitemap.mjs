import { copyFile, readFile, writeFile } from 'node:fs/promises'

const sitemap = new URL('../dist/sitemap.xml', import.meta.url)
const xml = await readFile(sitemap, 'utf8')
const declarationEnd = xml.indexOf('?>') + 2
if (!xml.startsWith('<?xml ') || declarationEnd < 2) throw new Error('Missing sitemap XML declaration')

const stylesheet = '<?xml-stylesheet type="text/css" href="sitemap.css"?>'
await writeFile(sitemap, `${xml.slice(0, declarationEnd)}\n${stylesheet}\n${xml.slice(declarationEnd)}`)

await copyFile(new URL('../CNAME', import.meta.url), new URL('../dist/CNAME', import.meta.url));
