const { chromium } = require('playwright'); const fs = require('fs');
const R = '/home/user/grssrts/', S = process.argv[2] + '/';
const logo = fs.readFileSync(R + 'assets/logo/grss-rts.svg', 'utf8').replace('<svg', '<svg style="height:56px;width:auto"');
const css = `@font-face{font-family:M;src:url(${R}assets/fonts/montserrat-700.woff)}@font-face{font-family:M6;src:url(${R}assets/fonts/montserrat-600.woff)}
body{margin:0;width:1080px;height:1350px;background:#f6eedd;font-family:M;color:#16351f;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;padding:70px 70px 60px}
.n{width:84px;height:84px;border-radius:50%;background:#d9622b;color:#fff;font-size:44px;display:grid;place-items:center;margin-top:34px}
h1{font-size:76px;margin:26px 0 0;text-align:center;line-height:1.05} h1 em{font-style:normal;color:#d9622b}
p{font-family:M6;font-size:36px;line-height:1.35;text-align:center;margin:22px 0 0;color:#3f5a45;max-width:880px}
img.pic{margin-top:auto;width:900px;border-radius:22px;border:5px solid #16351f;box-shadow:0 10px 30px rgba(22,53,31,.18);display:block}
.chips{margin-top:auto;display:flex;gap:18px}.chips span{font-size:38px;border:3px solid #d9622b;color:#16351f;border-radius:999px;padding:18px 34px;background:#fff8ea}
.cta{margin-top:70px;margin-bottom:auto;background:#d9622b;color:#fff;font-size:40px;padding:26px 54px;border-radius:999px}
.foot{font-family:M6;font-size:26px;color:#5d7563;margin-top:26px}
.dots{position:absolute;bottom:34px;display:flex;gap:12px}.dots i{width:14px;height:14px;border-radius:50%;background:#d8ccb2}.dots i.on{background:#d9622b}`;
const dots = k => `<div class="dots">${[0,1,2,3,4].map(i => `<i class="${i === k ? 'on' : ''}"></i>`).join('')}</div>`;
const slides = [
  `${logo}<h1 style="margin-top:60px">How it <em>works</em></h1><p>Every session as a short animated clip. Swipe to see how ›</p><img class="pic" src="c-s24r.png">`,
  `${logo}<div class="n">1</div><h1>See the <em>plan</em></h1><p>Labels show each player's job. Arrows show where everyone goes.</p><img class="pic" src="c-s24.png">`,
  `${logo}<div class="n">2</div><h1>Watch it <em>move</em></h1><p>Then it plays out, step by step, so everyone sees exactly what to do.</p><img class="pic" src="c-s28.png">`,
  `${logo}<div class="n">3</div><h1>Coach the <em>detail</em></h1><p>Coaching points sit beside every step. Players arrive knowing the drill, so you coach instead of explain.</p><img class="pic" src="c-panel.png" style="width:820px;margin-bottom:auto">`,
  `${logo}<div class="n">4</div><h1>Share it with your <em>squad</em></h1><p>One link for players, parents and co-coaches, plus a one-page plan to print.</p><div class="chips"><span>Players</span><span>Parents</span><span>Co-coaches</span></div><div class="cta">Join free: link in bio</div><div class="foot">grssrts.co.uk</div>`,
];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let i = 0; i < slides.length; i++) {
    fs.writeFileSync(S + 'slide.html', `<html><head><style>${css}</style></head><body>${slides[i]}${dots(i)}</body></html>`);
    await p.goto('file://' + S + 'slide.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: S + `post-2-how-it-works-${i + 1}.png` }); }
  await b.close(); })();
