// Renders featured image + 2 posters per post. Usage: node render.js [slugFilter]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const posts = require('./posts');

const OUT = path.resolve(__dirname, '..');
const FONTS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Jost:wght@400;500&display=block';

const plain = (h) => h.replace(/<[^>]+>/g, '');
const svg = (p, size) => `<svg viewBox="0 0 240 240" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p.motif}</svg>`;

function base(p, w, h, body, extraCss) {
  const c = p.pal;
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>
  :root{--bg:${c.bg};--panel:${c.panel};--ink:${c.ink};--muted:${c.muted};--accent:${c.accent};--line:${c.line}}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:${w}px;height:${h}px;overflow:hidden}
  body{background:var(--bg);color:var(--ink);font-family:'Jost',sans-serif;position:relative;
    background-image:radial-gradient(ellipse at 20% 0%,rgba(255,255,255,${p.dark ? '.05' : '.35'}),transparent 60%);}
  .frame{position:absolute;border:1px solid var(--line);pointer-events:none}
  .kicker{font-family:'Jost';font-weight:500;text-transform:uppercase;letter-spacing:.24em;color:var(--accent)}
  .serif{font-family:'Cormorant Garamond',serif;font-weight:600;line-height:1.04;letter-spacing:-.01em}
  .serif{text-wrap:balance} p{text-wrap:pretty} .serif em{font-style:italic;font-weight:500;color:var(--accent);display:block}
  .muted{color:var(--muted)}
  svg .pf{fill:var(--panel)} svg .af{fill:var(--accent);stroke:var(--accent)} svg .as{stroke:var(--accent)}
  ${extraCss}</style></head><body>${body}</body></html>`;
}

function featured(p, i) {
  const len = plain(p.title).length;
  const fs = Math.round(Math.min(76, 76 * Math.sqrt(30 / len)));
  return base(p, 1200, 630, `
  <div class="frame" style="inset:22px"></div>
  <div style="position:absolute;left:78px;top:0;bottom:0;width:620px;display:flex;flex-direction:column;justify-content:center;gap:26px">
    <div class="kicker" style="font-size:14px">${p.kicker}</div>
    <h1 class="serif" style="font-size:${fs}px">${p.title}</h1>
    <p class="muted" style="font-size:20px;line-height:1.5;max-width:520px">${p.sub}</p>
    <div style="display:flex;align-items:center;gap:16px;margin-top:6px">
      <span style="width:46px;height:1px;background:var(--accent)"></span>
      <span class="kicker" style="font-size:12px;color:var(--ink)">Read the guide</span>
    </div>
  </div>
  <div style="position:absolute;right:84px;bottom:22px;width:380px;height:520px;background:var(--panel);border-radius:190px 190px 0 0;display:flex;align-items:center;justify-content:center;color:var(--ink)">
    ${svg(p, 320)}
  </div>
  <div class="serif" style="position:absolute;right:46px;top:44px;font-size:20px;font-style:italic;color:var(--muted)">No. ${String(i + 1).padStart(2, '0')}</div>
  `, '');
}

function cover(p, i) {
  const len = plain(p.title).length;
  const fs = Math.round(Math.min(90, 90 * Math.sqrt(32 / len)));
  return base(p, 1000, 1500, `
  <div class="frame" style="inset:30px"></div>
  <div style="position:absolute;left:0;right:0;top:0;bottom:122px;display:flex;flex-direction:column;align-items:center;text-align:center;padding:96px 84px 0">
    <div class="kicker" style="font-size:17px">${p.kicker}</div>
    <div style="width:560px;height:720px;margin-top:50px;background:var(--panel);border-radius:280px 280px 4px 4px;display:flex;align-items:center;justify-content:center;flex:none">
      ${svg(p, 460)}
    </div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center">
    <h1 class="serif" style="font-size:${fs}px">${p.title}</h1>
    <p class="muted" style="font-size:27px;line-height:1.5;margin-top:24px;max-width:720px">${p.sub}</p>
    </div>
  </div>
  <div style="position:absolute;left:30px;right:30px;bottom:30px;height:92px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 56px">
    <span class="kicker" style="font-size:15px;color:var(--ink)">Read the full guide &nbsp;→</span>
    <span class="serif" style="font-size:24px;font-style:italic;color:var(--muted)">No. ${String(i + 1).padStart(2, '0')}</span>
  </div>`, '');
}

function tips(p, i) {
  const len = plain(p.title).length;
  const fs = Math.round(Math.min(70, 70 * Math.sqrt(32 / len)));
  const rows = p.tips.map(([h, d], k) => `
    <div style="flex:1;display:flex;gap:36px;align-items:center;border-top:1px solid var(--line)">
      <span class="serif" style="font-size:64px;font-style:italic;font-weight:500;color:var(--accent);width:80px;flex:none">0${k + 1}</span>
      <div><div class="serif" style="font-size:44px;line-height:1.12">${h}</div>
      <div class="muted" style="font-size:26px;line-height:1.4;margin-top:8px">${d}</div></div>
    </div>`).join('');
  return base(p, 1000, 1500, `
  <div class="frame" style="inset:30px"></div>
  <div style="position:absolute;left:0;right:0;top:0;bottom:122px;padding:100px 96px 60px;display:flex;flex-direction:column">
    <div class="kicker" style="font-size:17px">Five essentials</div>
    <h1 class="serif" style="font-size:${fs}px;margin-top:26px;max-width:760px">${p.title}</h1>
    <div style="margin-top:44px;flex:1;display:flex;flex-direction:column;border-bottom:1px solid var(--line)">${rows}</div>
  </div>
  <div style="position:absolute;left:30px;right:30px;bottom:30px;height:92px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 56px">
    <span class="kicker" style="font-size:15px;color:var(--ink)">Save this for later</span>
    <span class="kicker" style="font-size:14px;color:var(--muted)">${p.kicker.split('·')[0].trim()}</span>
  </div>`, '');
}

(async () => {
  const filter = process.argv[2];
  const browser = await chromium.launch();
  const jobs = [
    ['featured', featured, 1200, 630, 2],
    ['poster-1-cover', cover, 1000, 1500, 1.5],
    ['poster-2-essentials', tips, 1000, 1500, 1.5],
  ];
  for (const [i, p] of posts.entries()) {
    if (filter && !p.slug.includes(filter)) continue;
    const dir = path.join(OUT, `${String(i + 1).padStart(2, '0')}-${p.slug}`);
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, fn, w, h, dsf] of jobs) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf });
      await page.setContent(fn(p, i), { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => document.documentElement.scrollHeight > innerHeight + 1);
      if (overflow) console.warn('OVERFLOW', p.slug, name);
      await page.screenshot({ path: path.join(dir, `${name}.jpg`), type: 'jpeg', quality: 92 });
      await page.close();
    }
    console.log('done', p.slug);
  }
  await browser.close();
})();
