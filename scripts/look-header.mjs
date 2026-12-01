import { chromium } from 'playwright-core'
const base = process.env.BASE ?? 'http://localhost:3000'
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
for (const w of [1024, 1280, 1440, 1920]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 300 } })).newPage()
  await p.goto(base + '/bracelets', { waitUntil: 'load' }); await p.waitForTimeout(2000)
  const over = await p.evaluate(() => [...document.querySelectorAll('header a')].filter((a) => a.getBoundingClientRect().height > 30).map((a) => a.textContent))
  console.log(w, 'wrapped:', JSON.stringify(over))
  await p.screenshot({ path: `look/dec01/header-${w}.jpg`, type: 'jpeg', quality: 80, clip: { x: 0, y: 0, width: w, height: 70 } })
}
await b.close()
