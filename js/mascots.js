/*
 * Grass and Roots: the GRSS | RTS characters for the Minis clips.
 * Grass (cream ball, green grass hair, orange panels, whistle and clipboard) is the coach.
 * Roots (smaller cream ball, orange hair, green panels, bigger eyes) is the young player and does the moves.
 * Only Roots's feet face forward (Roots is doing the exercise); Grass's boots stay side-on.
 *
 *   Mascots.svg()                     the scene (760 x 470, light background, green border)
 *   Mascots.update(svgEl, cp, t)      sync Roots to a compiled solo clip (DrillEngine.compile) at time t
 *   Mascots.line(clip, cp, t)         Grass's speech bubble at time t: [big line, small line]
 * Drawings are generated from the approved drafts; edit with care.
 */
(function (global) {
  'use strict';
  const DEFS = "<radialGradient id=\"m-bg\" cx=\"50%\" cy=\"38%\" r=\"70%\"><stop offset=\"0\" stop-color=\"#2a5a36\"/><stop offset=\"1\" stop-color=\"#16351f\"/></radialGradient><radialGradient id=\"m-ballShade\" cx=\"38%\" cy=\"32%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".72\" stop-color=\"#f4f1ea\"/><stop offset=\"1\" stop-color=\"#d9d3c6\"/></radialGradient><radialGradient id=\"m-grass\" cx=\"50%\" cy=\"80%\" r=\"80%\"><stop offset=\"0\" stop-color=\"#5fd99a\"/><stop offset=\"1\" stop-color=\"#22a866\"/></radialGradient><linearGradient id=\"m-shirt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ec7a43\"/><stop offset=\"1\" stop-color=\"#cf5824\"/></linearGradient><linearGradient id=\"m-shorts\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#24502f\"/><stop offset=\"1\" stop-color=\"#16351f\"/></linearGradient><radialGradient id=\"m-skin\" cx=\"45%\" cy=\"38%\" r=\"70%\"><stop offset=\"0\" stop-color=\"#f4c9a0\"/><stop offset=\"1\" stop-color=\"#dfa577\"/></radialGradient><filter id=\"m-soft\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"160%\"><feDropShadow dx=\"0\" dy=\"6\" stdDeviation=\"6\" flood-color=\"#000\" flood-opacity=\".28\"/></filter><!-- big friendly eye --><g id=\"m-eye\"><ellipse rx=\"15\" ry=\"18\" fill=\"#fff\"/><ellipse cx=\"1.5\" cy=\"3\" rx=\"10\" ry=\"12\" fill=\"#1f2a24\"/><ellipse cx=\"1.5\" cy=\"4\" rx=\"6\" ry=\"7\" fill=\"#3c2a1e\"/><circle cx=\"-3\" cy=\"-3\" r=\"4.2\" fill=\"#fff\"/><circle cx=\"5\" cy=\"8\" r=\"2\" fill=\"#fff\" opacity=\".85\"/></g><!-- small proper football --><g id=\"m-fb\"><circle r=\"20\" fill=\"url(#m-ballShade)\" stroke=\"#2b2b2b\" stroke-width=\"2.5\"/><path d=\"M0 -8 l7.6 5.5 -2.9 9 h-9.4 l-2.9 -9z\" fill=\"#2b2b2b\"/><path d=\"M0 -8 V-19 M7.6 -2.5 l10 -3.5 M4.7 6.5 l6.5 9 M-4.7 6.5 l-6.5 9 M-7.6 -2.5 l-10 -3.5\" stroke=\"#2b2b2b\" stroke-width=\"2\"/></g><!-- boot --><g id=\"m-boot\"><path d=\"M-18 -10 q2 -8 12 -8 h8 q6 0 8 6 l10 4 q8 3 6 10 h-46 q-4 -6 2 -12z\" fill=\"#16351f\"/><path d=\"M-20 2 h48\" stroke=\"#d9622b\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M-6 -16 l14 6\" stroke=\"#f2e6cd\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g><g id=\"m-eyeG\"><ellipse rx=\"15\" ry=\"18\" fill=\"#fff\"/><ellipse cx=\"1.5\" cy=\"3\" rx=\"10\" ry=\"12\" fill=\"#1f2a24\"/><ellipse cx=\"1.5\" cy=\"4\" rx=\"7.5\" ry=\"9\" fill=\"#2fa86a\"/><ellipse cx=\"1.5\" cy=\"5\" rx=\"4\" ry=\"5\" fill=\"#123d24\"/><circle cx=\"-3\" cy=\"-3\" r=\"4.2\" fill=\"#fff\"/><circle cx=\"5\" cy=\"8\" r=\"2\" fill=\"#fff\" opacity=\".85\"/></g><g id=\"m-eyeA\"><ellipse rx=\"15\" ry=\"18\" fill=\"#fff\"/><ellipse cx=\"1.5\" cy=\"3\" rx=\"10\" ry=\"12\" fill=\"#3a2614\"/><ellipse cx=\"1.5\" cy=\"4\" rx=\"7.5\" ry=\"9\" fill=\"#a8641f\"/><ellipse cx=\"1.5\" cy=\"5\" rx=\"4\" ry=\"5\" fill=\"#2a1a0c\"/><circle cx=\"-3\" cy=\"-3\" r=\"4.2\" fill=\"#fff\"/><circle cx=\"5\" cy=\"8\" r=\"2\" fill=\"#fff\" opacity=\".85\"/></g><radialGradient id=\"m-creamShade\" cx=\"38%\" cy=\"32%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#fffaf0\"/><stop offset=\".7\" stop-color=\"#f2e6cd\"/><stop offset=\"1\" stop-color=\"#d8c7a3\"/></radialGradient><g id=\"m-fbC\"><circle r=\"20\" fill=\"url(#m-creamShade)\" stroke=\"#16351f\" stroke-width=\"2.5\"/><path d=\"M0 -8 l7.6 5.5 -2.9 9 h-9.4 l-2.9 -9z\" fill=\"#d9622b\"/><path d=\"M0 -8 V-19 M7.6 -2.5 l10 -3.5 M4.7 6.5 l6.5 9 M-4.7 6.5 l-6.5 9 M-7.6 -2.5 l-10 -3.5\" stroke=\"#16351f\" stroke-width=\"2\" opacity=\".6\"/></g><g id=\"m-bootC\"><path d=\"M-18 -10 q2 -8 12 -8 h8 q6 0 8 6 l10 4 q8 3 6 10 h-46 q-4 -6 2 -12z\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M-21 2 h50\" stroke=\"#d9622b\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M-6 -15 l13 5 M-2 -17 l12 5\" stroke=\"#d9622b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></g><radialGradient id=\"m-orangeShade\" cx=\"38%\" cy=\"32%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#f6a26f\"/><stop offset=\".7\" stop-color=\"#e06a30\"/><stop offset=\"1\" stop-color=\"#b9501f\"/></radialGradient><radialGradient id=\"m-orangeHair\" cx=\"50%\" cy=\"80%\" r=\"80%\"><stop offset=\"0\" stop-color=\"#f6a26f\"/><stop offset=\"1\" stop-color=\"#d9622b\"/></radialGradient><g id=\"m-bootF\"><path d=\"M-17 2 q-2 -14 6 -20 h22 q8 6 6 20 q-2 10 -17 10 q-15 0 -17 -10z\" fill=\"#16351f\" stroke=\"#16351f\" stroke-width=\"2\"/><path d=\"M-9 -16 l9 6 9 -6 M-8 -10 l8 5 8 -5\" stroke=\"#f2e6cd\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M-16 6 q16 10 32 0\" stroke=\"#d9622b\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/></g>";
  const GRASS = "<g><ellipse cx=\"200\" cy=\"388\" rx=\"110\" ry=\"14\" fill=\"#16351f\" opacity=\".12\"/><g filter=\"url(#m-soft)\"><rect x=\"166\" y=\"318\" width=\"22\" height=\"46\" rx=\"11\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\"/><rect x=\"212\" y=\"318\" width=\"22\" height=\"46\" rx=\"11\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\"/><rect x=\"166\" y=\"334\" width=\"22\" height=\"30\" rx=\"8\" fill=\"#d9622b\"/><rect x=\"212\" y=\"334\" width=\"22\" height=\"30\" rx=\"8\" fill=\"#d9622b\"/><path d=\"M166 342 h22 M212 342 h22\" stroke=\"#f2e6cd\" stroke-width=\"4\"/><use href=\"#m-boot\" transform=\"translate(170 370) scale(-1.05 1.05)\"/><use href=\"#m-boot\" transform=\"translate(230 370) scale(1.05)\"/><path d=\"M106 262 q-28 8 -38 32\" stroke=\"#16351f\" stroke-width=\"26\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M106 262 q-28 8 -38 32\" stroke=\"#f2e6cd\" stroke-width=\"20\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"66\" cy=\"298\" r=\"14\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\"/><path d=\"M294 244 q30 -14 36 -48\" stroke=\"#16351f\" stroke-width=\"26\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M294 244 q30 -14 36 -48\" stroke=\"#f2e6cd\" stroke-width=\"20\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"331\" cy=\"192\" r=\"14\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\"/><circle cx=\"200\" cy=\"236\" r=\"104\" fill=\"url(#m-creamShade)\"/><clipPath id=\"m-c1\"><circle cx=\"200\" cy=\"236\" r=\"103\"/></clipPath><g clip-path=\"url(#m-c1)\"><path d=\"M144.8 189.7Q214.5 223.0 295.5 246.0M295.5 246.0Q258.0 265.8 265.6 308.8M265.6 308.8Q194.9 280.2 120.3 285.8M120.3 285.8Q205.5 245.4 295.1 212.3M295.1 212.3Q214.4 210.8 144.8 189.7\" stroke=\"#2b2b2b\" stroke-width=\"2.2\" fill=\"none\" opacity=\"0\" stroke-linecap=\"round\"/><polygon points=\"144.3,166.6 166.7,175.4 158.9,204.0 131.7,212.9 122.7,189.8\" fill=\"#d9622b\" stroke=\"#d9622b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"283.4,242.1 295.4,221.4 307.5,234.7 303.0,263.6 288.0,268.2\" fill=\"#d9622b\" stroke=\"#d9622b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"117.4,303.2 102.8,277.8 112.4,263.4 132.8,280.0 136.0,304.6\" fill=\"#d9622b\" stroke=\"#d9622b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"286.3,220.5 284.6,193.9 297.4,192.8 307.0,218.6 300.1,235.7\" fill=\"#d9622b\" stroke=\"#d9622b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"273.1,291.7 284.2,299.8 269.5,320.4 249.4,325.0 251.6,307.3\" fill=\"#d9622b\" stroke=\"#d9622b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M226 140 l26 4 6 18 -10 6 q-12 -14 -24 -16z\" fill=\"#d9622b\" stroke=\"#d9622b\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"200\" cy=\"236\" r=\"104\" fill=\"none\" stroke=\"#000\" stroke-width=\"22\" opacity=\".07\"/></g><circle cx=\"200\" cy=\"236\" r=\"104\" fill=\"none\" stroke=\"#16351f\" stroke-width=\"4\"/><ellipse cx=\"244\" cy=\"178\" rx=\"28\" ry=\"13\" fill=\"#fff\" opacity=\".75\" transform=\"rotate(25 244 178)\"/><g transform=\"translate(200 150) scale(.78) translate(-200 -150)\"><path d=\"M108 190 q-8 -38 18 -62 l-2 -30 18 20 6 -36 18 30 8 -38 14 34 12 -36 12 36 14 -34 8 38 18 -30 6 36 18 -20 -2 30 q26 24 18 62 l-12 -14 -8 12 -12 -16 -10 14 -12 -18 -10 16 -12 -18 -10 16 -12 -18 -10 16 -12 -18 -10 16 -12 -16 -8 14 z\" fill=\"url(#m-grass)\"/><path d=\"M150 104 l6 -16 M186 90 l6 -18 M222 88 l4 -18 M258 100 l8 -14\" stroke=\"#7ce6ad\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><use href=\"#m-eyeG\" x=\"172\" y=\"220\"/><use href=\"#m-eyeG\" x=\"228\" y=\"220\"/><ellipse cx=\"146\" cy=\"248\" rx=\"12\" ry=\"7\" fill=\"#f28c6a\" opacity=\".5\"/><ellipse cx=\"254\" cy=\"248\" rx=\"12\" ry=\"7\" fill=\"#f28c6a\" opacity=\".5\"/><path d=\"M182 246 q18 22 36 0 q-18 7 -36 0z\" fill=\"#8c2f17\"/><path d=\"M189 252 q11 7 22 0 q-11 -2 -22 0z\" fill=\"#f07e6a\"/><circle cx=\"200\" cy=\"312\" r=\"21\" fill=\"#16351f\" stroke=\"#d9622b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"309\" font-family=\"Montserrat\" font-weight=\"800\" font-size=\"9.5\" fill=\"#f2e6cd\" text-anchor=\"middle\" letter-spacing=\".6\">GRSS</text><text x=\"200\" y=\"321\" font-family=\"Montserrat\" font-weight=\"800\" font-size=\"8.5\" fill=\"#d9622b\" text-anchor=\"middle\" letter-spacing=\".6\">RTS</text><use href=\"#m-fbC\" transform=\"translate(318 364) scale(1.05)\"/><g transform=\"translate(338 172) rotate(-30)\"><rect x=\"-13\" y=\"-7\" width=\"26\" height=\"14\" rx=\"7\" fill=\"#c9ced4\" stroke=\"#16351f\" stroke-width=\"2.5\"/><rect x=\"11\" y=\"-4\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#c9ced4\" stroke=\"#16351f\" stroke-width=\"2.5\"/><circle cx=\"-4\" cy=\"0\" r=\"3\" fill=\"#16351f\"/></g><g transform=\"translate(56 300) rotate(-12)\"><rect x=\"-22\" y=\"-28\" width=\"44\" height=\"56\" rx=\"5\" fill=\"#a8641f\" stroke=\"#16351f\" stroke-width=\"3\"/><rect x=\"-17\" y=\"-20\" width=\"34\" height=\"44\" rx=\"2\" fill=\"#fffaf0\"/><rect x=\"-9\" y=\"-32\" width=\"18\" height=\"9\" rx=\"3\" fill=\"#c9ced4\" stroke=\"#16351f\" stroke-width=\"2\"/><path d=\"M-11 -10 h22 M-11 -2 h22 M-11 6 h14\" stroke=\"#d9622b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M-6 14 l8 -6 M2 14 l-8 -6\" stroke=\"#16351f\" stroke-width=\"2\"/></g></g></g>";
  const ROOTS = "<g transform=\"translate(420 112) scale(.72)\"><ellipse cx=\"200\" cy=\"388\" rx=\"110\" ry=\"14\" fill=\"#16351f\" opacity=\".12\"/><g filter=\"url(#m-soft)\"><path d=\"M106 262 q-28 8 -38 32\" stroke=\"#16351f\" stroke-width=\"26\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M106 262 q-28 8 -38 32\" stroke=\"#f2e6cd\" stroke-width=\"20\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"66\" cy=\"298\" r=\"14\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\"/><path d=\"M294 244 q30 -14 36 -48\" stroke=\"#16351f\" stroke-width=\"26\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M294 244 q30 -14 36 -48\" stroke=\"#f2e6cd\" stroke-width=\"20\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"331\" cy=\"192\" r=\"14\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\"/><circle cx=\"200\" cy=\"236\" r=\"104\" fill=\"url(#m-creamShade)\"/><clipPath id=\"m-g1c1\"><circle cx=\"200\" cy=\"236\" r=\"103\"/></clipPath><g clip-path=\"url(#m-g1c1)\"><path d=\"M144.8 189.7Q214.5 223.0 295.5 246.0M295.5 246.0Q258.0 265.8 265.6 308.8M265.6 308.8Q194.9 280.2 120.3 285.8M120.3 285.8Q205.5 245.4 295.1 212.3M295.1 212.3Q214.4 210.8 144.8 189.7\" stroke=\"#2b2b2b\" stroke-width=\"2.2\" fill=\"none\" opacity=\"0\" stroke-linecap=\"round\"/><polygon points=\"144.3,166.6 166.7,175.4 158.9,204.0 131.7,212.9 122.7,189.8\" fill=\"#2fa86a\" stroke=\"#2fa86a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"283.4,242.1 295.4,221.4 307.5,234.7 303.0,263.6 288.0,268.2\" fill=\"#2fa86a\" stroke=\"#2fa86a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"117.4,303.2 102.8,277.8 112.4,263.4 132.8,280.0 136.0,304.6\" fill=\"#2fa86a\" stroke=\"#2fa86a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"286.3,220.5 284.6,193.9 297.4,192.8 307.0,218.6 300.1,235.7\" fill=\"#2fa86a\" stroke=\"#2fa86a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"273.1,291.7 284.2,299.8 269.5,320.4 249.4,325.0 251.6,307.3\" fill=\"#2fa86a\" stroke=\"#2fa86a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M226 140 l26 4 6 18 -10 6 q-12 -14 -24 -16z\" fill=\"#2fa86a\" stroke=\"#2fa86a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"200\" cy=\"236\" r=\"104\" fill=\"none\" stroke=\"#000\" stroke-width=\"22\" opacity=\".07\"/></g><circle cx=\"200\" cy=\"236\" r=\"104\" fill=\"none\" stroke=\"#16351f\" stroke-width=\"4\"/><ellipse cx=\"244\" cy=\"178\" rx=\"28\" ry=\"13\" fill=\"#fff\" opacity=\".75\" transform=\"rotate(25 244 178)\"/><g transform=\"translate(200 150) scale(.5 .55) translate(-200 -146)\"><path d=\"M108 190 q-8 -38 18 -62 l-2 -30 18 20 6 -36 18 30 8 -38 14 34 12 -36 12 36 14 -34 8 38 18 -30 6 36 18 -20 -2 30 q26 24 18 62 l-12 -14 -8 12 -12 -16 -10 14 -12 -18 -10 16 -12 -18 -10 16 -12 -18 -10 16 -12 -18 -10 16 -12 -16 -8 14 z\" fill=\"url(#m-orangeHair)\"/><path d=\"M150 104 l6 -16 M186 90 l6 -18 M222 88 l4 -18 M258 100 l8 -14\" stroke=\"#fbc29c\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g transform=\"translate(168 228) scale(1.3)\"><use href=\"#m-eyeG\"/></g><g transform=\"translate(232 228) scale(1.3)\"><use href=\"#m-eyeG\"/></g><ellipse cx=\"146\" cy=\"248\" rx=\"12\" ry=\"7\" fill=\"#f28c6a\" opacity=\".5\"/><ellipse cx=\"254\" cy=\"248\" rx=\"12\" ry=\"7\" fill=\"#f28c6a\" opacity=\".5\"/><path d=\"M182 246 q18 22 36 0 q-18 7 -36 0z\" fill=\"#8c2f17\"/><path d=\"M189 252 q11 7 22 0 q-11 -2 -22 0z\" fill=\"#f07e6a\"/><circle cx=\"200\" cy=\"312\" r=\"21\" fill=\"#16351f\" stroke=\"#d9622b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"309\" font-family=\"Montserrat\" font-weight=\"800\" font-size=\"9.5\" fill=\"#f2e6cd\" text-anchor=\"middle\" letter-spacing=\".6\">GRSS</text><text x=\"200\" y=\"321\" font-family=\"Montserrat\" font-weight=\"800\" font-size=\"8.5\" fill=\"#d9622b\" text-anchor=\"middle\" letter-spacing=\".6\">RTS</text><g data-part=\"armsUp\" style=\"display:none\"><path d=\"M60 150 l8 17 18 1 -14 11 5 18 -17 -10 -16 10 5 -18 -14 -11 18 -1z\" fill=\"#d9622b\"/><path d=\"M330 130 l7 14 15 1 -11 9 4 15 -15 -8 -13 8 4 -15 -11 -9 15 -1z\" fill=\"#2fa86a\"/></g><g data-part=\"ballR\"><use href=\"#m-fbC\" transform=\"translate(200 412) scale(1.05)\"/></g><g data-part=\"legL\"><rect x=\"166\" y=\"318\" width=\"22\" height=\"46\" rx=\"11\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\"/><rect x=\"166\" y=\"334\" width=\"22\" height=\"30\" rx=\"8\" fill=\"#d9622b\"/><path d=\"M166 342 h22\" stroke=\"#f2e6cd\" stroke-width=\"4\"/><use href=\"#m-bootF\" transform=\"translate(177 368) scale(1.15)\"/></g><g data-part=\"legR\"><rect x=\"212\" y=\"318\" width=\"22\" height=\"46\" rx=\"11\" fill=\"#f2e6cd\" stroke=\"#16351f\" stroke-width=\"3\"/><rect x=\"212\" y=\"334\" width=\"22\" height=\"30\" rx=\"8\" fill=\"#d9622b\"/><path d=\"M212 342 h22\" stroke=\"#f2e6cd\" stroke-width=\"4\"/><use href=\"#m-bootF\" transform=\"translate(223 368) scale(1.15)\"/></g></g></g>";

  let count = 0;
  // each copy gets its own ids, so two copies on one page (e.g. a hidden one) don't clash
  function svg() {
    const p = 'm' + (++count) + '-';
    return scene().replace(/(id="|url\(#|href="#)m-/g, '$1' + p);
  }
  function scene() {
    return `<svg class="mascot-svg" viewBox="0 0 760 470" role="img" aria-label="Grass the coach and Roots the player">
      <defs>${DEFS}</defs>
      <rect x="4" y="4" width="752" height="462" rx="18" fill="#eef0f2" stroke="#2b5233" stroke-width="8"/>
      <g data-part="grass">${GRASS}</g><g data-part="roots">${ROOTS}</g>
      <g font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="22" text-anchor="middle">
        <text x="200" y="456" fill="#16351f">GRASS</text><text x="564" y="456" fill="#d9622b">ROOTS</text></g></svg>`;
  }

  const ease = k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  const part = (el, name) => el.querySelector(`[data-part="${name}"]`);

  // every touch in the clip, in time order: { t, td, foot }
  function touches(cp) {
    if (cp.__touches) return cp.__touches;
    const out = [];
    (cp.steps || []).forEach(st => {
      const m0 = st.start + st.phases.stepIn + st.phases.arrows + st.phases.read;
      (st.seq || []).forEach((tc, i) => { if (tc.foot) out.push({ t: m0 + (tc.t0 != null ? tc.t0 : i * st.td), td: tc.dur || st.td, foot: tc.foot }); });
    });
    return (cp.__touches = out);
  }

  function update(el, cp, t) {
    if (!el) return;
    const E = global.DrillEngine, S = E && E.soloAt ? E.soloAt(cp, t) : null;
    if (S) demo(el, S);
    else {
      let L = 0, R = 0;
      for (const tc of touches(cp)) {
        if (t >= tc.t && t < tc.t + tc.td) {
          const k = (t - tc.t) / tc.td;
          const v = k < 0.35 ? ease(k / 0.35) : k < 0.7 ? 1 : 1 - ease((k - 0.7) / 0.3);
          if (tc.foot === 'L') L = v; else R = v;
        }
      }
      // the working foot comes forward and down onto the top of the ball
      part(el, 'legL').setAttribute('transform', `translate(${18 * L} ${22 * L})`);
      part(el, 'legR').setAttribute('transform', `translate(${-18 * R} ${22 * R})`);
    }
    const done = t >= cp.outroStart;
    part(el, 'armsUp').style.display = done ? '' : 'none';
    if (done || !S) part(el, 'roots').setAttribute('transform', `translate(0 ${done ? Math.abs(Math.sin(t * 7)) * -12 : 0})`);
    part(el, 'grass').setAttribute('transform', `translate(0 ${Math.sin(t * 6) * 1.8})`);
  }

  // Roots demonstrates the move: the ball and feet follow the feet view beside it (same sides as the feet view, so they
  // match), seen from the front: forward in the feet view = towards us (lower and a little bigger).
  function demo(el, S) {
    const KX = 85, KY = 34;
    const toSvg = p => [200 + p[0] * KX, 372 + 66 * Math.tanh((1.35 - p[1]) * KY / 66)];   // far forward (a wall pass) eases off, so the ball stays above Roots's name
    const b = toSvg(S.ball), sc = 1 + Math.max(-0.2, Math.min(0.25, (1.35 - S.ball[1]) * 0.05));
    const rb = 20 * 1.05 * sc;   // ball radius in Roots's drawing
    part(el, 'ballR').setAttribute('transform', `translate(${b[0] - 200} ${b[1] - 412}) translate(200 412) scale(${sc.toFixed(3)}) translate(-200 -412)`);
    const T = S.touch;
    ['L', 'R'].forEach(f => {
      const ft = S.feet[f], hm = S.home[f], hx = f === 'L' ? 177 : 223, hy = 322, len = 46;
      const s = f === 'R' ? 1 : -1;
      // resting: where the feet view puts the foot
      let target = [hx + (ft.p[0] - hm[0]) * KX, 368 + (hm[1] - ft.p[1]) * KY * 0.6];
      let hi = null, w = 0;
      if (T && T.foot === f && T.kind !== 'rebound' && T.part !== 'over') {
        // the working foot meets the ball with the right part: sole on top, inside / outside on the side, laces / toe behind
        const k = T.k;
        w = k < 0.3 ? ease(k / 0.3) : k < 0.78 ? 1 : 1 - ease((k - 0.78) / 0.22);
        let c;
        if (T.part === 'sole') c = [b[0], b[1] - rb - 13];
        else if (T.part === 'inside') c = [b[0] + s * (rb + 17), b[1] - 4];
        else if (T.part === 'outside') c = [b[0] - s * (rb + 17), b[1] - 4];
        else c = [b[0], b[1] - rb - 2];
        if (T.fake) c = [c[0] + s * 10, c[1] - 14];   // stops short
        target = [target[0] + (c[0] - target[0]) * w, target[1] + (c[1] - target[1]) * w];
        if (w > 0.5 && !T.fake) hi = T.part;
      }
      // the leg swings from the hip and stretches to reach; the boot keeps its shape
      const vx = target[0] - hx, vy = target[1] - hy;
      const ang = Math.atan2(-vx, Math.max(8, vy)) * 180 / Math.PI;
      const stretch = Math.max(0.6, Math.min(1.6, Math.hypot(vx, vy) / len));
      const g = part(el, 'leg' + f);
      g.setAttribute('transform', `rotate(${ang.toFixed(1)} ${hx} ${hy}) translate(${hx} ${hy}) scale(1 ${stretch.toFixed(3)}) translate(${-hx} ${-hy})`);
      const boot = g.querySelector('use');
      if (boot) boot.setAttribute('transform', `translate(${hx} 368) scale(1 ${(1 / stretch).toFixed(3)}) rotate(${(-ang).toFixed(1)}) scale(1.15)`);
      // light up the part that touches the ball
      let h = g.querySelector('[data-hi]');
      if (!h) { h = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse'); h.setAttribute('data-hi', '1'); h.setAttribute('fill', '#f8c3a6'); h.setAttribute('stroke', '#d9622b'); h.setAttribute('stroke-width', '2'); g.appendChild(h); }
      if (hi) {
        const spot = hi === 'sole' ? [0, 12, 16, 5] : hi === 'inside' ? [-s * 14, 0, 6, 13] : hi === 'outside' ? [s * 14, 0, 6, 13] : [0, -14, 10, 6];
        h.setAttribute('transform', `translate(${hx} 368) scale(1 ${(1 / stretch).toFixed(3)}) rotate(${(-ang).toFixed(1)}) scale(1.15)`);
        h.setAttribute('cx', spot[0]); h.setAttribute('cy', spot[1]); h.setAttribute('rx', spot[2]); h.setAttribute('ry', spot[3]);
        h.style.display = '';
      } else h.style.display = 'none';
    });
    // the body leans a touch towards the working foot
    const lean = T && T.foot && T.kind !== 'rebound' ? (T.foot === 'L' ? -5 : 5) : 0;
    part(el, 'roots').setAttribute('transform', `translate(${lean} 0)`);
  }

  // clip.coach = { intro: [a, b], steps: [[a, b], ...], outro: [a, b] }
  function line(clip, cp, t) {
    const c = clip.coach || {};
    if (t < cp.timing.intro) return c.intro || ['', ''];
    if (t >= cp.outroStart) return c.outro || ['', ''];
    let i = 0;
    cp.steps.forEach((s, k) => { if (t >= s.start) i = k; });
    return (c.steps || [])[i] || c.intro || ['', ''];
  }

  global.Mascots = { svg, update, line };
})(typeof window !== 'undefined' ? window : globalThis);
