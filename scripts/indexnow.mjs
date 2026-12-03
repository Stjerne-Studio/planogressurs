/**
 * Tells Bing, Yandex, Seznam and Naver (through IndexNow) that the site's pages have changed, so they recrawl them
 * now instead of whenever they next visit. Bing's index feeds ChatGPT search and Copilot.
 *
 * Run after a deploy has gone live:  node scripts/indexnow.mjs [url ...]
 * With no URLs it sends every page in the live sitemap.xml. The key is public by design: IndexNow checks that
 * public/<key>.txt on the site holds it, which proves the request comes from the site's owner.
 */
const site = 'https://www.planogressurs.no'
const key = '4876b862c083507d5b2c9a3d43087348'

const urls = process.argv.slice(2)
if (urls.length === 0) {
  const sitemap = await fetch(`${site}/sitemap.xml`).then((res) => {
    if (!res.ok) throw new Error(`sitemap.xml: HTTP ${res.status}`)
    return res.text()
  })
  urls.push(...[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim()))
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: urls }),
})
// 200 = accepted, 202 = accepted while the key is being checked. Anything else is an error.
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URLs`, res.ok ? '' : await res.text())
if (!res.ok) process.exitCode = 1
