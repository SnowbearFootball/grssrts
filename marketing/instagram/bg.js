const { chromium } = require('playwright'); const fs = require('fs');
const R = '/home/user/grssrts/';
const logo = fs.readFileSync(R + 'assets/logo/grss-rts.svg', 'utf8').replace('<svg', '<svg style="height:70px;width:auto"');
const css = `@font-face{font-family:M;src:url(file://${R}assets/fonts/montserrat-700.woff)}@font-face{font-family:M6;src:url(file://${R}assets/fonts/montserrat-600.woff)}
body{margin:0;width:1080px;height:1920px;background:#f6eedd;font-family:M;color:#16351f;position:relative;overflow:hidden}
.logo{position:absolute;top:120px;left:0;right:0;text-align:center}
.k{position:absolute;left:0;right:0;text-align:center;font-size:30px;letter-spacing:.14em;color:#d9622b}
.t{position:absolute;left:60px;right:60px;text-align:center;font-size:54px;line-height:1.1}
.t em{font-style:normal;color:#d9622b}
.win{position:absolute;border-radius:22px;background:#16351f;border:5px solid #16351f;box-shadow:0 10px 30px rgba(22,53,31,.18)}`;
const pages = {
  welcome: `<div class="logo">${logo}</div><div class="t" style="top:222px;font-size:62px">Watch it. <em>Coach it.</em> Play it.</div>`,
  rebounds: `<div class="logo">${logo}</div><div class="k" style="top:225px">SESSION OF THE WEEK · U8+</div><div class="t" style="top:270px">Shooting and Rebounds</div>`,
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [n, h] of Object.entries(pages)) {
    fs.writeFileSync(process.argv[2] + '/bg.html', `<html><head><style>${css}</style></head><body>${h}
      <div class="win" style="left:87px;top:357px;width:906px;height:721px"></div>
      <div class="win" style="left:137px;top:1097px;width:806px;height:572px"></div></body></html>`); await p.goto('file://' + process.argv[2] + '/bg.html');
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: process.argv[2] + '/bg-' + n + '.png' }); }
  await b.close(); })();
