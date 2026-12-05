/*
 * Drill animation engine
 * ----------------------
 * Draws a coaching clip onto a <canvas> at any point in time.
 * Each step of a clip plays in phases:
 *   1. caption fades in
 *   2. arrows draw on (planned runs / passes)
 *   3. short pause to read
 *   4. players and ball move
 *   5. hold on the end position
 *
 * Everything is a pure function of time, so the same code drives the
 * in-browser player, scrubbing, and frame-by-frame MP4 rendering.
 *
 * Pitch units: x 0..100 (left to right), y 0..75 (top to bottom).
 * The defending team defends the goal at the BOTTOM of the pitch.
 */
(function (global) {
  'use strict';

  const W = 1280, H = 720;
  const FONT = 'Montserrat, "Segoe UI", Roboto, "Liberation Sans", Arial, sans-serif';

  const C = {
    // GRSS | RTS brand palette: forest green, burnt orange, cream
    bg: '#16351f',          // forest frame
    panel: '#1e4128',
    panelEdge: '#2b5233',
    accent: '#d9622b',      // burnt orange: titles, tags, Splash, progress
    accent2: null,          // optional second tone for stripes (e.g. mown-grass themes)
    accentSoft: '#f0905e',  // lighter orange: highlighted words, key phrase
    accentDark: '#122b19',  // key-phrase box
    accentDark2: null,
    accentMid: '#8a4422',   // borders, completed step dots
    string: 'rgba(217,98,43,0.7)',
    block: '#e5484d',       // the ✕ on a blocked lane
    pitchStripe: null,      // set a second pitch colour for mown stripes on the pitch itself
    text: '#f2e6cd',        // cream
    subText: '#ddd3be',
    muted: '#b4c2ae',
    track: '#2b5233',
    dotOff: '#2f5a39',
    overlay: 'rgba(18,43,25,0.93)',
    pitch: '#eef0f2',
    pitchDot: '#d4d8dd',
    pitchEdge: '#c9ced4',
    attack: '#2fbf7f',     // green, as in the coaching diagrams
    defend: '#3b9ae1',
    arrow: '#2b2b2b',
    danger: '#e5484d',
    keeper: '#2b2b2b',
  };
  // Per-clip extra team colours: clip.teamColors = { r: '#e5484d', ... }
  function teamColor(cp, team) { return (cp.clip.teamColors && cp.clip.teamColors[team]) || TEAM_COLOR[team] || C.attack; }
  const TEAM_COLOR = { get a() { return C.attack; }, get d() { return C.defend; }, get k() { return C.keeper; } };

  const PITCH = { x: 40, y: 88, w: 780, h: 600, pad: 26, uw: 100, uh: 75 };
  const PANEL = { x: 848, y: 88, w: 392, h: 600 };
  // player radius; a clip can shrink players with playerScale (e.g. 0.85) to give the pitch more room
  let R_PX = 17;                                     // player radius in px
  let R_U = R_PX / ((PITCH.w - 2 * PITCH.pad) / PITCH.uw); // radius in pitch units
  function setPlayerScale(k) { R_PX = 17 * (k || 1); R_U = R_PX / ((PITCH.w - 2 * PITCH.pad) / PITCH.uw); }

  const DEFAULT_TIMING = { intro: 3.5, stepIn: 0.6, arrows: 1.6, read: 1.8, move: 2.6, hold: 2.2, outro: 5 };

  // ---------- maths helpers ----------
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const lerpP = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
  const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const EASE = {
    linear: k => k,
    inOut: k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
    out: k => 1 - Math.pow(1 - k, 3),                // fast then slow  (FAST → SLOW → LOW)
    in: k => k * k * k,
    pass: k => 1 - Math.pow(1 - k, 2),
  };
  const toPx = p => [
    PITCH.x + PITCH.pad + (p[0] / PITCH.uw) * (PITCH.w - 2 * PITCH.pad),
    PITCH.y + PITCH.pad + (p[1] / PITCH.uh) * (PITCH.h - 2 * PITCH.pad),
  ];

  function alongPath(pts, k) {
    if (pts.length === 1 || k <= 0) return pts[0].slice();
    const lens = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) { const l = dist(pts[i - 1], pts[i]); lens.push(l); total += l; }
    if (total === 0 || k >= 1) return pts[pts.length - 1].slice();
    let d = k * total;
    for (let i = 0; i < lens.length; i++) {
      if (d <= lens[i]) return lerpP(pts[i], pts[i + 1], lens[i] ? d / lens[i] : 1);
      d -= lens[i];
    }
    return pts[pts.length - 1].slice();
  }

  // Trim a polyline by `a` units at the start and `b` units at the end.
  function trimPath(pts, a, b) {
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += dist(pts[i - 1], pts[i]);
    if (total <= a + b + 0.5) return null;
    const out = [];
    const N = 24;
    for (let i = 0; i <= N; i++) out.push(alongPath(pts, (a + (total - a - b) * (i / N)) / total));
    return out;
  }

  // ---------- compile a clip into a timeline ----------
  function compile(clip) {
    if (clip.kind === 'solo') return compileSolo(clip);
    if (clip.kind === 'juggle') return compileJuggle(clip);
    if (clip.kind === 'skill') return compileSkill(clip);
    setPlayerScale(clip.playerScale);
    const timing = Object.assign({}, DEFAULT_TIMING, clip.timing || {});
    const team = {};
    const pos = {};
    clip.players.forEach(p => { team[p.id] = p.team; pos[p.id] = [p.x, p.y]; });
    let state = {
      pos,
      ball: clip.ball && clip.ball.owner ? { owner: clip.ball.owner } : { owner: null, at: clip.ball ? clip.ball.at : [50, 37] },
      used: clip.ball && clip.ball.owner ? [clip.ball.owner] : [],   // players whose own ball is in play / used
      spent: [],                                                      // finished balls left where they ended (e.g. in the net)
      ball2: clip.ball2 ? { owner: clip.ball2.owner } : null,          // optional second ball: clip.ball2 = { owner }, moved by passes2
      ball3: clip.ball3 ? { owner: clip.ball3.owner } : null,          // optional third ball: clip.ball3, moved by passes3
    };

    let t = timing.intro;
    const steps = clip.steps.map((def, index) => {
      const d = Object.assign({}, timing, def.timing || {});
      const moves = def.moves || [];
      // ball.give: at the start of this step, the given player's own ball comes into play
      if (def.ball && def.ball.give) {
        if (!state.ball.owner && state.ball.at) state.spent.push(state.ball.at.slice());
        state.ball = { owner: def.ball.give };
        if (!state.used.includes(def.ball.give)) state.used.push(def.ball.give);
      }
      // ball2.give: the same for the second ball (e.g. the next player in another lane)
      if (def.ball2 && def.ball2.give && state.ball2) {
        state.ball2 = { owner: def.ball2.give };
        if (!state.used.includes(def.ball2.give)) state.used.push(def.ball2.give);
      }
      // def.noArrows: play the step straight through with no arrows (e.g. a real-time run-through at the end)
      const hasArrows = !def.noArrows && (moves.some(m => m.arrow !== false) || (def.ball && def.ball.arrow !== false) || !!(def.passes && def.passes.length) || !!(def.passes2 && def.passes2.length) || !!(def.passes3 && def.passes3.length));
      const hasMotion = moves.length > 0 || !!def.ball || !!(def.passes && def.passes.length) || !!(def.passes2 && def.passes2.length) || !!(def.passes3 && def.passes3.length);
      const phases = {
        stepIn: d.stepIn,
        arrows: hasArrows ? d.arrows : 0,
        read: d.read,
        move: hasMotion ? d.move : 0,
        hold: d.hold,
      };
      const total = phases.stepIn + phases.arrows + phases.read + phases.move + phases.hold;
      // clip.turnToPass: the ball sits on the side the player is passing to (they open up / turn before the pass).
      // A step can also turn players by hand: face: { id: [x, y] } (the point they face).
      if (clip.turnToPass || def.face) {
        state.face = state.face || {};
        const endOf = id => { const m = moves.find(mm => mm.id === id); return m ? (m.path || [m.to]).slice(-1)[0] : state.pos[id]; };
        const look = (id, pt) => {
          const a = state.pos[id], dx = pt[0] - a[0], dy = pt[1] - a[1], l = Math.hypot(dx, dy);
          if (l > 0.01) state.face[id] = [dx / l, dy / l];
        };
        if (clip.turnToPass && def.passes && def.passes.length && state.ball.owner) {
          const ps = def.passes[0];
          look(state.ball.owner, endOf(ps.to));
        }
        Object.keys(def.face || {}).forEach(id => look(id, def.face[id]));
      }
      const startState = JSON.parse(JSON.stringify(state));
      const endState = JSON.parse(JSON.stringify(state));
      moves.forEach(m => { const path = m.path || [m.to]; endState.pos[m.id] = path[path.length - 1].slice(); });
      if (def.passes && def.passes.length) endState.ball = { owner: def.passes[def.passes.length - 1].to };
      if (def.passes2 && def.passes2.length) endState.ball2 = { owner: def.passes2[def.passes2.length - 1].to };
      if (def.passes3 && def.passes3.length) endState.ball3 = { owner: def.passes3[def.passes3.length - 1].to };
      if (def.ball) {
        if (def.ball.pass) endState.ball = { owner: def.ball.pass };
        else if (def.ball.to) endState.ball = { owner: null, at: def.ball.to.slice() };
      }
      const step = { def, index, start: t, total, phases, startState, endState };
      t += total;
      state = endState;
      return step;
    });
    const outro = clip.summary ? timing.outro : 1.0;
    return { clip, timing, team, steps, outroStart: t, duration: t + outro, finalState: state };
  }

  // ---------- positions at a given moment ----------
  function playerPos(step, id, u) {
    const m = (step.def.moves || []).find(mm => mm.id === id);
    const from = step.startState.pos[id];
    if (!m) return from.slice();
    const s = m.start != null ? m.start : 0, e = m.end != null ? m.end : 1;
    const k = EASE[m.ease || 'inOut'](clamp((u - s) / (e - s)));
    return alongPath([from].concat(m.path || [m.to]), k);
  }

  function ballOffset(cp, id, step) {
    const fc = step && step.startState.face && step.startState.face[id];
    if (fc) return [fc[0] * (R_U + 1.3), fc[1] * (R_U + 1.3)];
    // attackers face down the pitch, defenders face up it (a clip can override with facing: { a: -1 })
    const f = cp.clip.facing && cp.clip.facing[cp.team[id]];
    if (f === 'right' || f === 'left') return [(f === 'right' ? 1 : -1) * (R_U + 1.3), 0];   // sideways pitches
    const dir = f != null ? f : cp.team[id] === 'a' ? 1 : -1;
    return [0, dir * (R_U + 1.3)];
  }

  function attached(cp, step, id, u) {
    const p = playerPos(step, id, u);
    const o = ballOffset(cp, id, step);
    return [p[0] + o[0], p[1] + o[1]];
  }

  function ballStartPos(cp, step, u) {
    const b = step.startState.ball;
    return b.owner ? attached(cp, step, b.owner, u) : b.at.slice();
  }

  // A sequence of passes in one step: def.passes = [{ to, start, end }, ...] (start/end are 0..1 of the move phase)
  function passSeq(cp, step) {
    let from = step.startState.ball.owner;
    return step.def.passes.map((ps, i) => {
      const seg = { from, to: ps.to, s: ps.start != null ? ps.start : i / step.def.passes.length, e: ps.end, loft: ps.loft };
      if (seg.e == null) seg.e = seg.s + 0.6 / step.def.passes.length;
      from = ps.to;
      return seg;
    });
  }
  // the second ball (clip.ball2): reuse the first ball's maths on a view of the step with passes2 as its passes
  function ball2Step(step, n = 2) {
    return Object.assign({}, step, { def: Object.assign({}, step.def, { passes: step.def['passes' + n], ball: null }), startState: Object.assign({}, step.startState, { ball: step.startState['ball' + n] }) });
  }
  // Lofted passes: passes: [{ to, loft: 'float' | 'chip' }] (leave loft out for a pass along the ground).
  // The ball rises off its shadow and the arrow curves; the height is a share of the pass length.
  const LOFT = { float: 0.2, chip: 0.3 };
  function loftArc(a, b, loft, n = 18) {
    const h = (LOFT[loft] || 0) * Math.hypot(b[0] - a[0], b[1] - a[1]);
    return Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - h * 4 * t * (1 - t)]; });
  }
  // a shot or loose ball can bend and lift too: ball: { to, bend, loft } (bend in pitch units, + curls to the left of its path)
  function curvePts(a, b, bend, loft, n = 18) {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, h = (LOFT[loft] || 0) * len;
    return Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n, o = (bend || 0) * Math.sin(Math.PI * t);
      return [a[0] + dx * t + (dy / len) * o, a[1] + dy * t - (dx / len) * o - h * 4 * t * (1 - t)];
    });
  }
  function ballLift(cp, step, u) {
    const act = step.def.ball;
    if (act && act.to && act.loft && (!step.def.passes || !step.def.passes.length)) {
      const s = act.start != null ? act.start : 0, e = act.end != null ? act.end : 0.4;
      if (u <= s || u >= e) return 0;
      const a = ballStartPos(cp, step, s), k = EASE.pass(clamp((u - s) / (e - s)));
      return (LOFT[act.loft] || 0) * Math.hypot(act.to[0] - a[0], act.to[1] - a[1]) * 4 * k * (1 - k);
    }
    if (!step.def.passes || !step.def.passes.length) return 0;
    const g = passSeq(cp, step).find(sg => sg.loft && sg.from && u > sg.s && u < sg.e);
    if (!g) return 0;
    const a = attached(cp, step, g.from, g.s), b = attached(cp, step, g.to, g.e);
    const k = EASE.pass(clamp((u - g.s) / (g.e - g.s)));
    return (LOFT[g.loft] || 0) * Math.hypot(b[0] - a[0], b[1] - a[1]) * 4 * k * (1 - k);
  }
  function ballPos(cp, step, u) {
    if (step.def.passes && step.def.passes.length) {
      const segs = passSeq(cp, step);
      if (u <= segs[0].s) return ballStartPos(cp, step, u);
      for (let i = 0; i < segs.length; i++) {
        const g = segs[i];
        if (u < g.s) return attached(cp, step, segs[i - 1].to, u);
        if (u <= g.e) {
          const a = g.from ? attached(cp, step, g.from, g.s) : ballStartPos(cp, step, g.s);
          return lerpP(a, attached(cp, step, g.to, g.e), EASE.pass(clamp((u - g.s) / (g.e - g.s))));
        }
      }
      return attached(cp, step, segs[segs.length - 1].to, u);
    }
    const act = step.def.ball;
    if (!act || (!act.pass && !act.to)) return ballStartPos(cp, step, u);   // e.g. ball.give only
    const s = act.start != null ? act.start : 0;
    const e = act.end != null ? act.end : 0.4;
    const target = u2 => (act.pass ? attached(cp, step, act.pass, u2) : act.to.slice());
    if (u <= s) return ballStartPos(cp, step, u);
    if (u >= e) return target(u);
    const k = EASE.pass(clamp((u - s) / (e - s)));
    const a = ballStartPos(cp, step, s), b = target(e), p = lerpP(a, b, k);
    if (act.to && act.bend) {
      const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, o = act.bend * Math.sin(Math.PI * k);
      return [p[0] + (dy / len) * o, p[1] - (dx / len) * o];
    }
    return p;
  }

  // ---------- drawing primitives ----------
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Fill a rect with alternating bands (mown-grass stripes). vertical=true → bands run top to bottom.
  function fillStripes(ctx, x, y, w, h, c1, c2, band, vertical) {
    ctx.fillStyle = c1;
    ctx.fillRect(x, y, w, h);
    if (!c2) return;
    ctx.fillStyle = c2;
    const len = vertical ? w : h;
    for (let i = 1; i * band < len; i += 2) {
      if (vertical) ctx.fillRect(x + i * band, y, Math.min(band, w - i * band), h);
      else ctx.fillRect(x, y + i * band, w, Math.min(band, h - i * band));
    }
  }

  // scale: clip.goalScale makes the goal bigger for close-ups (e.g. goalkeeping); depth grows less than width
  function drawGoal(ctx, cx, cy, scale) {
    const k = scale || 1;
    const w = 64 * k, h = 24 * Math.min(k, 1.6);
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1f1f1f';
    ctx.lineWidth = 3;
    ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - w / 2, cy - h / 2, w, h);
    ctx.clip();
    ctx.strokeStyle = '#9a9a9a';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 6) {
      ctx.beginPath(); ctx.moveTo(cx - w / 2 + i, cy - h / 2); ctx.lineTo(cx - w / 2 + i - h, cy + h / 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - w / 2 + i - h, cy - h / 2); ctx.lineTo(cx - w / 2 + i, cy + h / 2); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);
    ctx.restore();
  }

  // goals: optional list of [x, 'top'|'bottom'] in pitch units (default: one centred goal at each end)
  function drawPitch(ctx, goals, goalScale, marks, arc, plain) {
    ctx.save();
    roundRect(ctx, PITCH.x, PITCH.y, PITCH.w, PITCH.h, 10);
    ctx.clip();
    fillStripes(ctx, PITCH.x, PITCH.y, PITCH.w, PITCH.h, C.pitch, C.pitchStripe, PITCH.h / 10, false);
    ctx.fillStyle = plain ? 'rgba(0,0,0,0)' : C.pitchDot;   // clip.plain: no dots
    for (let x = PITCH.x + 10; x < PITCH.x + PITCH.w; x += 18) {
      for (let y = PITCH.y + 10; y < PITCH.y + PITCH.h; y += 18) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = C.pitchEdge;
    ctx.lineWidth = 6;
    roundRect(ctx, PITCH.x + 3, PITCH.y + 3, PITCH.w - 6, PITCH.h - 6, 8);
    ctx.stroke();
    ctx.restore();
    // pitch markings: clip.marks = [{ x, y, w, h }] in pitch units, drawn as solid lines (e.g. the 6-yard box), kept on the pitch
    (marks || []).forEach(m => {
      const [x1, y1] = toPx([m.x, m.y]), [x2, y2] = toPx([m.x + m.w, m.y + m.h]);
      ctx.save();
      roundRect(ctx, PITCH.x, PITCH.y, PITCH.w, PITCH.h, 10);
      ctx.clip();
      ctx.strokeStyle = C.pitchEdge; ctx.lineWidth = 3;
      ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
      ctx.restore();
    });
    // positioning arc: clip.arc = { cx, cy, rx, ry } in pitch units, the half-ellipse in front of a goal at the bottom
    if (arc) {
      const [cx, cy] = toPx([arc.cx, arc.cy]);
      const kx = (PITCH.w - 2 * PITCH.pad) / PITCH.uw, ky = (PITCH.h - 2 * PITCH.pad) / PITCH.uh;
      ctx.save();
      ctx.strokeStyle = C.accent; ctx.globalAlpha = 0.55; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.ellipse(cx, cy, arc.rx * kx, arc.ry * ky, 0, Math.PI, 2 * Math.PI); ctx.stroke();
      ctx.restore();
    }
    (goals || [[50, 'top'], [50, 'bottom']]).forEach(([gx, end]) => {
      // goals: [x, 'top'|'bottom'], or [y, 'left'|'right'] for a pitch laid sideways
      if (end === 'left' || end === 'right') {
        ctx.save();
        ctx.translate(end === 'left' ? PITCH.x + 2 : PITCH.x + PITCH.w - 2, toPx([0, gx])[1]);
        ctx.rotate(Math.PI / 2);
        drawGoal(ctx, 0, 0, goalScale);
        ctx.restore();
      } else drawGoal(ctx, toPx([gx, 0])[0], end === 'top' ? PITCH.y + 2 : PITCH.y + PITCH.h - 2, goalScale);
    });
  }

  // blend two #rrggbb colours (k 0..1)
  function mixHex(a, b, k) {
    const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const A = h(a), B = h(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
  }

  function drawPlayer(ctx, p, team, alpha, label, color) {
    const [x, y] = toPx(p);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, R_PX, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = color || TEAM_COLOR[team];
    ctx.stroke();
    if (label) {
      ctx.fillStyle = color || TEAM_COLOR[team];
      ctx.font = `800 12px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x, y + 1);
    }
    ctx.restore();
  }

  function drawBall(ctx, p, scale) {
    const [x, y] = toPx(p);
    const s = scale || 1, r = 9 * s;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    // simple pentagon pattern
    ctx.fillStyle = '#111';
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      const px = x + Math.cos(a) * 3.6 * s, py = y + Math.sin(a) * 3.6 * s;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * 3.6 * s, y + Math.sin(a) * 3.6 * s);
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw a (partially drawn) dashed arrow along a polyline in pitch units.
  function drawArrow(ctx, ptsU, progress, alpha, style) {
    if (!ptsU || progress <= 0 || alpha <= 0) return;
    const pts = ptsU.map(toPx);
    let total = 0;
    const segs = [];
    for (let i = 1; i < pts.length; i++) { const l = dist(pts[i - 1], pts[i]); segs.push(l); total += l; }
    let remaining = total * clamp(progress);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = style.color;
    ctx.fillStyle = style.color;
    ctx.lineWidth = style.width;
    ctx.lineCap = 'round';
    ctx.setLineDash(style.dash);
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    // the head points along the segment being drawn (not from a tiny last piece, which made it flicker)
    let tip = pts[0], ang = null;
    for (let i = 0; i < segs.length && remaining > 0; i++) {
      const k = Math.min(1, remaining / (segs[i] || 1));
      const q = lerpP(pts[i], pts[i + 1], k);
      ctx.lineTo(q[0], q[1]);
      if (segs[i] > 0.5) ang = Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]);
      tip = q;
      remaining -= segs[i];
    }
    if (ang === null) ang = Math.atan2(pts[pts.length - 1][1] - pts[0][1], pts[pts.length - 1][0] - pts[0][0]);
    ctx.stroke();
    ctx.setLineDash([]);
    // arrow head
    const hs = style.head;
    ctx.beginPath();
    ctx.moveTo(tip[0] + Math.cos(ang) * 2, tip[1] + Math.sin(ang) * 2);
    ctx.lineTo(tip[0] - Math.cos(ang - 0.45) * hs, tip[1] - Math.sin(ang - 0.45) * hs);
    ctx.lineTo(tip[0] - Math.cos(ang + 0.45) * hs, tip[1] - Math.sin(ang + 0.45) * hs);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const ARROW_STYLE = {
    run: { color: C.arrow, width: 3, dash: [7, 7], head: 13 },
    pass: { get color() { return C.attack; }, width: 3, dash: [9, 7], head: 13 },
    passD: { get color() { return C.defend; }, width: 3, dash: [9, 7], head: 13 },
    loose: { color: '#7a7a7a', width: 2.5, dash: [4, 6], head: 11 },
  };

  const TAG_STYLE = {
    SPLASH: { get bg() { return C.accent; }, fg: '#fff' },
    RIPPLE: { bg: C.defend, fg: '#fff' },
    DANGER: { get bg() { return C.danger; }, fg: '#fff' },
    FREE: { bg: '#6b7280', fg: '#fff' },
    SHOOT: { get bg() { return C.accent; }, fg: '#fff' },
    DEFEND: { bg: '#16351f', fg: '#fff' },
    'GO!': { get bg() { return C.accent; }, fg: '#fff' },
    'BREAK OUT': { get bg() { return C.accent; }, fg: '#fff' },
    PRESS: { get bg() { return C.accent; }, fg: '#fff' },
    'WON IT!': { get bg() { return C.accent; }, fg: '#fff' },
    IN: { bg: '#16351f', fg: '#fff' },
    UP: { bg: '#16351f', fg: '#fff' },
    WAIT: { bg: '#6b7280', fg: '#fff' },
    SCAN: { bg: '#16351f', fg: '#fff' },
    SWITCH: { get bg() { return C.accent; }, fg: '#fff' },
    UNDERLAP: { get bg() { return C.accent; }, fg: '#fff' },
    OVERLAP: { get bg() { return C.accent; }, fg: '#fff' },
    'STAY WIDE': { bg: '#16351f', fg: '#fff' },
    'COME INSIDE': { bg: '#16351f', fg: '#fff' },
    'COME SHORT': { bg: '#16351f', fg: '#fff' },
    CROSS: { get bg() { return C.accent; }, fg: '#fff' },
    'NEAR POST': { bg: '#16351f', fg: '#fff' },
    'FAR POST': { bg: '#16351f', fg: '#fff' },
    DROP: { get bg() { return C.accent; }, fg: '#fff' },
    SPLIT: { bg: '#16351f', fg: '#fff' },
    'PUSH ON': { bg: '#16351f', fg: '#fff' },
    'INSIDE': { bg: '#16351f', fg: '#fff' },
    'FREE MAN': { get bg() { return C.accent; }, fg: '#fff' },
    SCORE: { get bg() { return C.accent; }, fg: '#fff' },
    SHOW: { bg: '#16351f', fg: '#fff' },
    'LONG PASS': { get bg() { return C.accent; }, fg: '#fff' },
    'INTO SPACE': { bg: '#16351f', fg: '#fff' },
    'MOVE IT': { bg: '#16351f', fg: '#fff' },
    TURN: { get bg() { return C.accent; }, fg: '#fff' },
    'DOUBLE MOVE': { bg: '#16351f', fg: '#fff' },
    'TIME IT': { bg: '#16351f', fg: '#fff' },
    'MOVE HIGH': { bg: '#16351f', fg: '#fff' },
    'LEFT FOOT': { bg: '#16351f', fg: '#fff' },
    'RIGHT FOOT': { bg: '#16351f', fg: '#fff' },
    'NICE WEIGHT': { bg: '#16351f', fg: '#fff' },
    'RUN ONTO IT': { get bg() { return C.accent; }, fg: '#fff' },
    CALL: { get bg() { return C.accent; }, fg: '#fff' },
    BOUNCE: { bg: '#16351f', fg: '#fff' },
    'BACK POST': { bg: '#16351f', fg: '#fff' },
    'IN THE BOX': { bg: '#16351f', fg: '#fff' },
    'EDGE OF BOX': { bg: '#16351f', fg: '#fff' },
    COVER: { bg: '#16351f', fg: '#fff' },
    'SEE BOTH': { bg: '#16351f', fg: '#fff' },
    'NICK IT': { get bg() { return C.accent; }, fg: '#fff' },
    TIGHT: { bg: '#16351f', fg: '#fff' },
    'NO TURN': { bg: '#16351f', fg: '#fff' },
    BLOCK: { get bg() { return C.accent; }, fg: '#fff' },
    'CLOSE DOWN': { bg: '#16351f', fg: '#fff' },
    'CLEAR IT': { get bg() { return C.accent; }, fg: '#fff' },
    TALK: { bg: '#16351f', fg: '#fff' },
    'OPEN UP': { bg: '#16351f', fg: '#fff' },
    'BACK FOOT': { bg: '#16351f', fg: '#fff' },
    'SHOW SHORT': { bg: '#16351f', fg: '#fff' },
    UNDER: { bg: '#16351f', fg: '#fff' },
    OUTSIDE: { bg: '#16351f', fg: '#fff' },
    'THROUGH BALL': { get bg() { return C.accent; }, fg: '#fff' },
    WEAVE: { bg: '#16351f', fg: '#fff' },
    'ROCK PAPER SCISSORS': { get bg() { return C.accent; }, fg: '#fff' },
    'LATERAL HOPS': { bg: '#16351f', fg: '#fff' },
    SPRINT: { get bg() { return C.accent; }, fg: '#fff' },
    'SLOW DOWN': { bg: '#16351f', fg: '#fff' },
    TOSS: { get bg() { return C.accent; }, fg: '#fff' },
    CATCH: { bg: '#16351f', fg: '#fff' },
    LUNGE: { bg: '#16351f', fg: '#fff' },
    'ONE LEG': { bg: '#16351f', fg: '#fff' },
    'CLOSE CONTROL': { bg: '#16351f', fg: '#fff' },
    'LONGER TOUCHES': { get bg() { return C.accent; }, fg: '#fff' },
    'STOP-START': { bg: '#16351f', fg: '#fff' },
    RUN: { bg: '#16351f', fg: '#fff' },
    FIRM: { bg: '#16351f', fg: '#fff' },
    'MOVE AWAY': { bg: '#16351f', fg: '#fff' },
    'HEAD UP': { bg: '#16351f', fg: '#fff' },
    'FACE UP': { get bg() { return C.accent; }, fg: '#fff' },
    'STEP OVER': { bg: '#16351f', fg: '#fff' },
    'SHOULDER DROP': { bg: '#16351f', fg: '#fff' },
    'SOLE ROLL': { bg: '#16351f', fg: '#fff' },
    'INSIDE-OUTSIDE': { bg: '#16351f', fg: '#fff' },
    STOP: { bg: '#16351f', fg: '#fff' },
    'CHANGE OF PACE': { get bg() { return C.accent; }, fg: '#fff' },
    SCREEN: { bg: '#16351f', fg: '#fff' },
    COMPACT: { bg: '#16351f', fg: '#fff' },
    BALANCE: { bg: '#16351f', fg: '#fff' },
    TRIGGER: { get bg() { return C.accent; }, fg: '#fff' },
    SHIFT: { bg: '#16351f', fg: '#fff' },
    'TUCK IN': { bg: '#16351f', fg: '#fff' },
    'STEP UP': { get bg() { return C.accent; }, fg: '#fff' },
    RECOVER: { get bg() { return C.accent; }, fg: '#fff' },
    'GOAL-SIDE': { bg: '#16351f', fg: '#fff' },
    'ONE-TWO': { bg: '#16351f', fg: '#fff' },
    'AROUND THE CORNER': { bg: '#16351f', fg: '#fff' },
    BACK: { bg: '#16351f', fg: '#fff' },
    'FIRST TIME': { get bg() { return C.accent; }, fg: '#fff' },
    'KILLER PASS': { get bg() { return C.accent; }, fg: '#fff' },
    OUT: { bg: '#16351f', fg: '#fff' },
    ATTACKER: { get bg() { return C.accent; }, fg: '#fff' },
    READY: { bg: '#16351f', fg: '#fff' },
    SHUFFLE: { bg: '#16351f', fg: '#fff' },
    SET: { get bg() { return C.accent; }, fg: '#fff' },
    SAVE: { get bg() { return C.accent; }, fg: '#fff' },
    'GET UP!': { get bg() { return C.accent; }, fg: '#fff' },
    DEFENDER: { bg: '#16351f', fg: '#fff' },
    'GO HIGH': { get bg() { return C.accent; }, fg: '#fff' },
    'TO HALFWAY': { bg: '#16351f', fg: '#fff' },
    'GO WIDE': { get bg() { return C.accent; }, fg: '#fff' },
    'NOT PAST THE MIDDLE': { bg: '#16351f', fg: '#fff' },
    EXPLODE: { get bg() { return C.accent; }, fg: '#fff' },
    'ATTACK THE SPACE': { get bg() { return C.accent; }, fg: '#fff' },
    DRAG: { bg: '#16351f', fg: '#fff' },
    ISOLATED: { get bg() { return C.accent; }, fg: '#fff' },
    DECOY: { bg: '#16351f', fg: '#fff' },
    FOLLOWS: { bg: '#16351f', fg: '#fff' },
    'SOFT SET': { get bg() { return C.accent; }, fg: '#fff' },
    'SHARP MOVE': { bg: '#16351f', fg: '#fff' },
    'GATE': { bg: '#16351f', fg: '#fff' },
    'JOIN IN': { get bg() { return C.accent; }, fg: '#fff' },
    'CHECK OFF': { bg: '#16351f', fg: '#fff' },
    FOLLOW: { bg: '#16351f', fg: '#fff' },
    STAYS: { bg: '#16351f', fg: '#fff' },
    'CROSS OVER': { bg: '#16351f', fg: '#fff' },
    'WHO?': { bg: '#6b7280', fg: '#fff' },
    'NUMBER 3!': { bg: '#6b7280', fg: '#fff' },
    'NUMBER 1!': { bg: '#6b7280', fg: '#fff' },
    '1 AND 4!': { bg: '#6b7280', fg: '#fff' },
    'KEEP IT SAFE': { bg: '#16351f', fg: '#fff' },
    'TAKE THEM ON': { get bg() { return C.accent; }, fg: '#fff' },
    DRIVE: { get bg() { return C.accent; }, fg: '#fff' },
    DELAY: { bg: '#16351f', fg: '#fff' },
    STALL: { bg: '#16351f', fg: '#fff' },
    FLOATER: { bg: '#6b7280', fg: '#fff' },
    MOVE: { bg: '#16351f', fg: '#fff' },
    'IN LINE': { bg: '#16351f', fg: '#fff' },
    DRILLED: { get bg() { return C.accent; }, fg: '#fff' },
    FLOATED: { get bg() { return C.accent; }, fg: '#fff' },
    CHIPPED: { get bg() { return C.accent; }, fg: '#fff' },
    SHORT: { bg: '#16351f', fg: '#fff' },
    WIDE: { bg: '#16351f', fg: '#fff' },
    HEIGHT: { get bg() { return C.accent; }, fg: '#fff' },
    'PLACE IT': { get bg() { return C.accent; }, fg: '#fff' },
    POWER: { get bg() { return C.accent; }, fg: '#fff' },
    'LET IT RUN': { get bg() { return C.accent; }, fg: '#fff' },
    'QUICK PASS': { get bg() { return C.accent; }, fg: '#fff' },
    CUSHION: { bg: '#16351f', fg: '#fff' },
    'FOLLOW UP': { bg: '#16351f', fg: '#fff' },
    'TWO TOUCH': { get bg() { return C.accent; }, fg: '#fff' },
    LACES: { get bg() { return C.accent; }, fg: '#fff' },
    'SIDE FOOT': { get bg() { return C.accent; }, fg: '#fff' },
    VOLLEY: { get bg() { return C.accent; }, fg: '#fff' },
    'BEND IT': { get bg() { return C.accent; }, fg: '#fff' },
    'DRILL IT': { get bg() { return C.accent; }, fg: '#fff' },
    'SHIFT IT': { bg: '#16351f', fg: '#fff' },
    'STRAIGHT PASS': { bg: '#16351f', fg: '#fff' },
    'DIAGONAL RUN': { bg: '#16351f', fg: '#fff' },
    'LOB IT': { get bg() { return C.accent; }, fg: '#fff' },
    'CHECK AWAY': { bg: '#16351f', fg: '#fff' },
    'HALF TURN': { bg: '#16351f', fg: '#fff' },
    FREEZE: { get bg() { return C.danger; }, fg: '#fff' },
    'GET IT': { bg: '#16351f', fg: '#fff' },
    'ARC RUN': { get bg() { return C.accent; }, fg: '#fff' },
    'GET LOW': { bg: '#16351f', fg: '#fff' },
    PIVOT: { get bg() { return C.accent; }, fg: '#fff' },
    SUPPORT: { bg: '#16351f', fg: '#fff' },
    'FIRST TOUCH': { bg: '#16351f', fg: '#fff' },
    REBOUND: { get bg() { return C.accent; }, fg: '#fff' },
    'OUT THE WAY': { bg: '#6b7280', fg: '#fff' },
    'TOUCH AND PASS': { get bg() { return C.accent; }, fg: '#fff' },
    'SHORT PASS': { bg: '#16351f', fg: '#fff' },
    TARGET: { bg: '#6b7280', fg: '#fff' },
    FEEDER: { bg: '#6b7280', fg: '#fff' },
    'PLAY OUT': { get bg() { return C.accent; }, fg: '#fff' },
    'STAY ON': { bg: '#16351f', fg: '#fff' },
    SWAP: { get bg() { return C.accent; }, fg: '#fff' },
  };

  function drawTag(ctx, p, text, alpha, below) {
    if (alpha <= 0) return;
    const [x, y] = toPx(p);
    const st = TAG_STYLE[text] || { bg: '#444', fg: '#fff' };
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `700 14px ${FONT}`;
    const tw = ctx.measureText(text).width;
    const w = tw + 16, h = 22;
    const ty = below ? y + R_PX + 10 : y - R_PX - 12 - h;
    roundRect(ctx, x - w / 2, ty, w, h, 11);
    ctx.fillStyle = st.bg;
    ctx.fill();
    ctx.fillStyle = st.fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, ty + h / 2 + 1);
    ctx.restore();
  }

  function drawSplashRings(ctx, p, time, alpha) {
    if (alpha <= 0) return;
    const [x, y] = toPx(p);
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const ph = (time * 0.7 + i / 3) % 1;
      ctx.beginPath();
      ctx.arc(x, y, R_PX + 4 + ph * 46, 0, Math.PI * 2);
      ctx.strokeStyle = C.accent;
      ctx.globalAlpha = alpha * (1 - ph) * 0.55;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDanger(ctx, p, time, alpha) {
    if (alpha <= 0) return;
    const [x, y] = toPx(p);
    ctx.save();
    ctx.globalAlpha = alpha * (0.6 + 0.4 * Math.sin(time * 5));
    ctx.setLineDash([6, 5]);
    ctx.lineDashOffset = -time * 20;
    ctx.strokeStyle = C.danger;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, R_PX + 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawShotLine(ctx, from, to, alpha) {
    const a = toPx(from), b = toPx(to);
    ctx.save();
    ctx.globalAlpha = alpha * 0.8;
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([2, 7]);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.restore();
  }

  // "Connected by string" — a slightly sagging line between defenders.
  function drawString(ctx, pts, alpha) {
    if (alpha <= 0 || pts.length < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = C.string;
    ctx.lineWidth = 2.5;
    for (let i = 1; i < pts.length; i++) {
      const a = toPx(pts[i - 1]), b = toPx(pts[i]);
      const d = dist(a, b);
      const sag = Math.max(6, 60 - d * 0.18);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawLane(ctx, a, b, blocked, alpha) {
    if (alpha <= 0) return;
    const pa = toPx(a), pb = toPx(b);
    ctx.save();
    ctx.globalAlpha = blocked ? alpha * 0.5 : alpha;
    ctx.strokeStyle = blocked ? C.attack : C.danger;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([3, 6]);
    ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
    ctx.setLineDash([]);
    if (blocked) {
      const m = lerpP(pa, pb, 0.5);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = C.block;  // the ✕ stays red: universal "blocked
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m[0] - 9, m[1] - 9); ctx.lineTo(m[0] + 9, m[1] + 9);
      ctx.moveTo(m[0] + 9, m[1] - 9); ctx.lineTo(m[0] - 9, m[1] + 9);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- rich text: *word* = highlight colour ----------
  // Split into words; a word with no space before it (e.g. "." after *highlight*) is glued on.
  function tokens(text) {
    const out = [];
    let em = false, spaceBefore = true;
    text.split(/(\*)/).forEach(part => {
      if (part === '*') { em = !em; return; }
      part.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (/^\s+$/.test(w)) { spaceBefore = true; return; }
        out.push({ w, em, glue: !spaceBefore && out.length > 0 });
        spaceBefore = false;
      });
    });
    return out;
  }

  function wrapRich(ctx, text, maxW, size) {
    const lines = [];
    let line = [], lw = 0;
    const space = (ctx.font = `500 ${size}px ${FONT}`, ctx.measureText(' ').width);
    tokens(text).forEach(tok => {
      ctx.font = `${tok.em ? 700 : 500} ${size}px ${FONT}`;
      const w = ctx.measureText(tok.w).width;
      tok.width = w;
      if (tok.glue && line.length) { lw += w; line.push(tok); return; }
      if (line.length && lw + space + w > maxW) {
        // carry glued tokens (e.g. trailing punctuation) together onto the next line
        lines.push(line); line = []; lw = 0;
      }
      lw += (line.length ? space : 0) + w;
      line.push(tok);
    });
    if (line.length) lines.push(line);
    return { lines, space };
  }

  function drawRich(ctx, text, x, y, maxW, size, lineH, color) {
    const { lines, space } = wrapRich(ctx, text, maxW, size);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    lines.forEach((line, i) => {
      let cx = x;
      line.forEach((tok, j) => {
        if (j > 0 && !tok.glue) cx += space;
        ctx.font = `${tok.em ? 700 : 500} ${size}px ${FONT}`;
        ctx.fillStyle = tok.em ? C.accentSoft : color;
        ctx.fillText(tok.w, cx, y + i * lineH);
        cx += tok.width;
      });
    });
    return lines.length * lineH;
  }

  // ---------- panel / chrome ----------
  // Slim top line: SECTION · Session title · Clip n of N
  function drawHeader(ctx, session, clip) {
    ctx.save();
    ctx.textBaseline = 'alphabetic';
    const cat = (global.CATEGORIES || []).find(c => c.id === session.category);
    let x = 40;
    if (cat) {
      ctx.fillStyle = C.accent;
      ctx.font = `700 14px ${FONT}`;
      const label = cat.name.toUpperCase().split('').join(String.fromCharCode(8202));
      ctx.fillText(label, x, 50);
      x += ctx.measureText(label).width + 14;
      ctx.fillStyle = C.dotOff;
      ctx.fillRect(x, 33, 2, 22);
      x += 16;
    }
    const titleX = x;

    // legend (right)
    x = 1240;
    ctx.font = `500 15px ${FONT}`;
    const items = (clip.kind === 'juggle' || clip.kind === 'skill') ? [
      { label: clip.kind === 'skill' ? 'Right foot' : 'Right side', draw: (lx) => legendDot(ctx, lx + 10, 46, C.attack) },
      { label: clip.kind === 'skill' ? 'Left foot' : 'Left side', draw: (lx) => legendDot(ctx, lx + 10, 46, C.defend) },
    ] : clip.kind === 'solo' ? [
      { label: 'Ball', draw: (lx) => drawArrowPx(ctx, lx, 46, lx + 34, 46, { color: C.accent, width: 3, dash: [9, 7], head: 13 }) },
      { label: 'Right foot', draw: (lx) => legendDot(ctx, lx + 10, 46, C.attack) },
      { label: 'Left foot', draw: (lx) => legendDot(ctx, lx + 10, 46, C.defend) },
    ] : [
      { label: 'Pass', draw: (lx) => drawArrowPx(ctx, lx, 46, lx + 34, 46, ARROW_STYLE.pass) },
      { label: 'Run', draw: (lx) => drawArrowPx(ctx, lx, 46, lx + 34, 46, ARROW_STYLE.run) },
    ].concat(clip.legendTeams
      ? clip.legendTeams.slice().reverse().map(t => ({ label: t.label, draw: (lx) => legendDot(ctx, lx + 10, 46, t.color) }))
      : [
        { label: clip.legend && clip.legend.d || 'Defenders', draw: (lx) => legendDot(ctx, lx + 10, 46, C.defend) },
        { label: clip.legend && clip.legend.a || 'Attackers', draw: (lx) => legendDot(ctx, lx + 10, 46, C.attack) },
      ]);
    items.forEach(it => {
      const lw = ctx.measureText(it.label).width;
      x -= lw;
      ctx.fillStyle = C.muted;
      ctx.fillText(it.label, x, 51);
      x -= 44;
      it.draw(x);
      x -= 22;
    });

    // title, then "Clip n of N" if there is room before the legend; a long title shrinks to fit
    const room = x + 22 - 20 - titleX;
    ctx.fillStyle = C.text;
    fitFont(ctx, session.title || '', 700, 24, room);
    ctx.fillText(session.title || '', titleX, 52);
    const tx = titleX + ctx.measureText(session.title || '').width + 14;
    const idx = (session.clips || []).indexOf(clip);
    ctx.font = `600 16px ${FONT}`;
    const clipLabel = `Clip ${idx + 1} of ${(session.clips || []).length}`;
    if (idx >= 0 && session.clips.length > 1 && tx + ctx.measureText(clipLabel).width <= titleX + room) {
      ctx.fillStyle = C.muted;
      ctx.fillText(clipLabel, tx, 51);
    }
    ctx.restore();
  }

  function legendDot(ctx, x, y, color) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.restore();
  }

  function drawArrowPx(ctx, x1, y1, x2, y2, st) {
    ctx.save();
    ctx.strokeStyle = st.color === C.arrow ? C.subText : st.color;
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 6, y2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 9, y2 - 5); ctx.lineTo(x2 - 9, y2 + 5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function fitFont(ctx, text, weight, size, maxW) {
    do { ctx.font = `${weight} ${size}px ${FONT}`; size -= 1; } while (size > 10 && ctx.measureText(text).width > maxW);
  }

  function drawPanel(ctx, opts) {
    const { kicker, title, lines, bullet, alpha, keyPhrase, stepDots } = opts;
    ctx.save();
    roundRect(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h, 12);
    ctx.fillStyle = C.panel;
    ctx.fill();
    ctx.fillStyle = C.accent;
    roundRect(ctx, PANEL.x, PANEL.y, 5, PANEL.h, 2);
    ctx.fill();
    if (C.accent2) { ctx.save(); ctx.clip(); fillStripes(ctx, PANEL.x, PANEL.y, 5, PANEL.h, C.accent, C.accent2, 40, false); ctx.restore(); }

    const x = PANEL.x + 28, maxW = PANEL.w - 52;
    let y = PANEL.y + 44;

    // step dots
    if (stepDots) {
      for (let i = 0; i < stepDots.count; i++) {
        ctx.beginPath();
        ctx.arc(PANEL.x + PANEL.w - 30 - (stepDots.count - 1 - i) * 18, PANEL.y + 38, 5, 0, Math.PI * 2);
        ctx.fillStyle = i === stepDots.active ? C.accent : i < stepDots.active ? C.accentMid : C.dotOff;
        ctx.fill();
      }
    }

    ctx.globalAlpha = alpha;
    ctx.fillStyle = C.muted;
    ctx.font = `600 15px ${FONT}`;
    // keep the kicker clear of the step dots on the right
    const dotsW = stepDots ? stepDots.count * 18 + 20 : 0;
    let kick = (kicker || '').toUpperCase();
    ctx.font = `600 15px ${FONT}`;
    if (ctx.measureText(kick).width > maxW - dotsW && kick.includes(' · ')) kick = kick.split(' · ').pop();   // drop the clip name if it won't fit
    fitFont(ctx, kick, 600, 15, maxW - dotsW);
    ctx.fillText(kick, x, y);
    y += 44;

    ctx.font = `800 30px ${FONT}`;
    const tl = wrapRich(ctx, title || '', maxW, 30);
    ctx.font = `800 30px ${FONT}`;
    tl.lines.forEach(line => {
      ctx.fillStyle = C.accent;
      ctx.fillText(line.map((t, j) => (j && !t.glue ? ' ' : '') + t.w).join(''), x, y);
      y += 36;
    });
    y += 14;

    (lines || []).forEach(text => {
      const isSub = text.startsWith('-');
      const body = isSub ? text.slice(1).trim() : text;
      const ind = bullet ? (isSub ? 40 : 22) : 0;
      if (bullet) {
        ctx.font = `700 21px ${FONT}`;
        ctx.fillStyle = isSub ? C.muted : C.accent;
        ctx.fillText(isSub ? '–' : bullet, x + (isSub ? 22 : 0), y);
      }
      const h = drawRich(ctx, body, x + ind, y, maxW - ind, isSub ? 19 : 21, isSub ? 26 : 29, isSub ? C.subText : C.text);
      y += h + 12;
    });
    ctx.globalAlpha = 1;

    if (keyPhrase) {
      const bh = 92, by = PANEL.y + PANEL.h - bh - 20, bx = PANEL.x + 20, bw = PANEL.w - 40;
      roundRect(ctx, bx, by, bw, bh, 10);
      ctx.save();
      ctx.clip();
      fillStripes(ctx, bx, by, bw, bh, C.accentDark, C.accentDark2, 30, true);
      ctx.restore();
      roundRect(ctx, bx, by, bw, bh, 10);
      ctx.strokeStyle = C.accentMid;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = C.accentSoft;
      fitFont(ctx, keyPhrase.big, 800, 28, bw - 28);
      ctx.fillText(keyPhrase.big, bx + bw / 2, by + 44);
      ctx.fillStyle = C.subText;
      fitFont(ctx, keyPhrase.small || '', 500, 17, bw - 24);
      ctx.fillText(keyPhrase.small || '', bx + bw / 2, by + 72);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }

  function drawProgress(ctx, cp, t) {
    const x = 40, y = 700, h = 5, w = 1240 - logoWidth(LOGO_H) - 24 - x;
    ctx.save();
    ctx.fillStyle = C.track;
    roundRect(ctx, x, y, w, h, 2.5); ctx.fill();
    roundRect(ctx, x, y, Math.max(5, w * clamp(t / cp.duration)), h, 2.5);
    ctx.save();
    ctx.clip();
    fillStripes(ctx, x, y, w, h, C.accent, C.accent2, 16, true);
    ctx.restore();
    ctx.fillStyle = C.bg;
    cp.steps.forEach(s => ctx.fillRect(x + w * (s.start / cp.duration) - 1, y, 2, h));
    ctx.restore();
    drawLogo(ctx, 1240, y + h / 2, LOGO_H, 'right');
  }

  function drawBareStrip(ctx, cp, t) {
    const lw = logoWidth(18), y = bareH(cp.clip) - BARE.strip / 2, x = BARE.m, w = BARE_W - 2 * BARE.m - lw - 20, h = 5;
    ctx.save();
    ctx.fillStyle = C.track;
    roundRect(ctx, x, y - h / 2, w, h, 2.5); ctx.fill();
    ctx.fillStyle = C.accent;
    roundRect(ctx, x, y - h / 2, Math.max(5, w * clamp(t / cp.duration)), h, 2.5); ctx.fill();
    ctx.fillStyle = C.bg;
    cp.steps.forEach(s => ctx.fillRect(x + w * (s.start / cp.duration) - 1, y - h / 2, 2, h));
    ctx.restore();
    drawLogo(ctx, BARE_W - BARE.m, y, 18, 'right');
  }

  // ---------- GRSS | RTS logo (outlines from js/logo-data.js) ----------
  const LOGO_H = 22;
  const LOGO = () => global.GRSS_LOGO;
  const pathCache = {};
  const P2 = d => pathCache[d] || (pathCache[d] = new Path2D(d));
  function logoWidth(h) {
    const L = LOGO();
    if (L) return (L.vb.w * h) / L.vb.h;
    return 0;
  }
  // Draws the wordmark h px tall, vertically centred on cy. align: 'right' (x = right edge) or 'center'.
  function drawLogo(ctx, x, cy, h, align) {
    const L = LOGO();
    if (!L || typeof Path2D === 'undefined') return;
    const s = h / L.vb.h, w = L.vb.w * s;
    const left = align === 'center' ? x - w / 2 : x - w;
    ctx.save();
    ctx.translate(left - L.vb.x * s, cy - (L.vb.y + L.vb.h / 2) * s);
    ctx.scale(s, s);
    ctx.fillStyle = C.text;
    ctx.fill(P2(L.grss));
    // the goal: net layers, back frame, then the front posts and crossbar
    ctx.strokeStyle = C.text;
    (L.goal || []).forEach(st => {
      ctx.globalAlpha = st.op;
      ctx.lineWidth = st.w;
      ctx.lineCap = st.join ? 'butt' : 'round';
      ctx.lineJoin = st.join || 'round';
      ctx.stroke(P2(st.d));
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = C.accent;
    ctx.fill(P2(L.rts));
    ctx.restore();
  }

  // ---------- SOLO (ball mastery) clips: a close-up of two feet and a ball ----------
  // A solo clip has kind: 'solo'. Each step lists its touches, e.g. touches: ['R sole to -0.8,0', 'L sole to 0.8,0'], reps: 4.
  // A touch is '<L|R> <sole|inside|outside|toe|laces> [to x,y]'. Units: 1 = one ball width; x right, y down (towards the player).
  // The ball starts at [0, 0], the feet behind it. Optional per step: ball: [x, y] to place it, feet: { L: [x, y], R: [x, y] },
  // speed (1 = 0.7s a touch), and touch (seconds a touch).
  const SOLO = { unit: 118, r: 0.5, FL: 1.35, FW: 0.52 };
  const SOLO_C = () => [PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2 - 70];
  const SOLO_HOME = { L: [-0.62, 1.35], R: [0.62, 1.35] };
  const PART_NAME = { sole: 'SOLE', inside: 'INSIDE', outside: 'OUTSIDE', toe: 'TOE', laces: 'LACES' };
  const soloPx = p => { const [cx, cy] = SOLO_C(); return [cx + p[0] * SOLO.unit, cy + p[1] * SOLO.unit]; };
  const footColor = f => (f === 'L' ? C.defend : C.attack);

  function parseTouch(tc) {
    if (typeof tc !== 'string') return Object.assign({}, tc, { foot: (tc.foot || 'R').toUpperCase() });
    const w = tc.trim().split(/\s+/);
    const o = { foot: w[0].toUpperCase(), part: w[1] || 'sole' };
    const i = w.indexOf('to');
    if (i > 0 && w[i + 1]) o.to = w[i + 1].split(',').map(Number);
    if (w.includes('wall')) o.wall = true;          // pass to the wall: the ball comes back to `to` (or where it started)
    if (w.includes('control')) o.control = true;    // a first touch to control the ball coming back
    return o;
  }
  // where the foot's centre sits when it touches the ball with that part, and how it is turned
  function contact(foot, part) {
    const s = foot === 'L' ? -1 : 1;
    switch (part) {
      case 'sole': return { off: [0, 0.18], a: 0 };
      case 'toe': return { off: [0, 0.62], a: 0 };
      case 'inside': return { off: [s * 0.74, 0.18], a: s * 0.35 };
      case 'outside': return { off: [-s * 0.74, 0.18], a: -s * 0.3 };
      case 'laces': return { off: [0, 1.08], a: 0 };
      default: return { off: [0, 0.6], a: 0 };
    }
  }
  // Wall passes: clip.wall = true (or a y value, default -1.6) draws a wall at the top. A touch with 'wall' plays the ball
  // into it; it comes straight back to `to` (default: where it started). If it comes back off line (a different x), the feet
  // shuffle across while it travels. clip.counter = 'PASSES' counts passes instead of touches.
  // a wall pass or control: the foot turns out square to the wall (inside of the foot flat on to it), under the ball;
  // the standing foot plants beside the ball, toes to the wall
  const squareContact = foot => ({ off: [(foot === 'L' ? -1 : 1) * 0.05, 0.8], a: (foot === 'L' ? -1 : 1) * Math.PI / 2 });
  const plantSpot = (foot, ball) => [ball[0] - (foot === 'L' ? -1 : 1) * 1.05, ball[1] + 0.2];
  const wallY = clip => (typeof clip.wall === 'number' ? clip.wall : -1.6);
  const touchName = tc => `${tc.foot === 'L' ? 'LEFT' : 'RIGHT'} ${PART_NAME[tc.part] || tc.part.toUpperCase()}${tc.wall ? ' PASS' : tc.control ? ' CONTROL' : ''}`;

  function compileSolo(clip) {
    const timing = Object.assign({}, DEFAULT_TIMING, { arrows: 1.6, read: 1.0, hold: 1.4 }, clip.timing || {});
    let t = timing.intro;
    let ball = (clip.ball && clip.ball.slice ? clip.ball.slice() : [0, 0]);
    const steps = clip.steps.map((def, index) => {
      const d = Object.assign({}, timing, def.timing || {});
      const td = (def.touch || clip.touch || 0.7) / (def.speed || 1);
      const pattern = (def.touches || []).map(parseTouch);
      const home = Object.assign({}, SOLO_HOME, clip.feet || {}, def.feet || {});
      if (def.ball) ball = def.ball.slice();
      const seq = [];
      let b = ball.slice(), sh = 0, mt = 0, n = 0, firstN = 0;
      const add = e => { e.t0 = mt; mt += e.dur; seq.push(e); };
      for (let r = 0; r < (def.reps || 1); r++) {
        pattern.forEach(p => {
          if (p.wall) {
            const ret = p.to ? p.to.slice() : b.slice();
            const wp = [(b[0] + ret[0]) / 2, wallY(clip) + SOLO.r];
            add(Object.assign({}, p, { kind: 'kick', from: b.slice(), to: wp, dur: td * 1.15, sh0: sh, sh1: sh, n: ++n }));
            const sh1 = sh + (ret[0] - b[0]);
            add({ kind: 'rebound', foot: null, from: wp, to: ret, dur: td * 1.05, sh0: sh, sh1, n });
            sh = sh1; b = ret;
          } else {
            const to = p.to ? p.to.slice() : b.slice();
            add(Object.assign({}, p, { kind: 'touch', from: b.slice(), to, dur: td, sh0: sh, sh1: sh, n: ++n }));
            b = to;
          }
        });
        if (r === 0) firstN = seq.length;
      }
      const ballStart = ball.slice();
      ball = b;
      const phases = { stepIn: d.stepIn, arrows: pattern.length ? d.arrows : 0, read: d.read, move: mt, hold: d.hold };
      const total = phases.stepIn + phases.arrows + phases.read + phases.move + phases.hold;
      const step = { def, index, start: t, total, phases, seq, td, home, ballStart, ballEnd: ball.slice(), pattern: pattern.length, firstN, shEnd: sh };
      t += total;
      return step;
    });
    const outro = clip.summary ? timing.outro : 1.0;
    return { clip, timing, team: {}, steps, outroStart: t, duration: t + outro, solo: true };
  }

  // ball, feet and the active touch at a moment
  function soloState(step, phase, pk) {
    const shifted = (h, x) => [h[0] + x, h[1]];
    const endSh = (phase === 'hold' || phase === 'outro') ? step.shEnd : 0;
    const feet = { L: { p: shifted(step.home.L, endSh), a: 0 }, R: { p: shifted(step.home.R, endSh), a: 0 } };
    const st = { ball: (phase === 'hold' || phase === 'outro') ? step.ballEnd.slice() : step.ballStart.slice(), feet, active: null, count: 0 };
    if (phase !== 'move' || !step.seq.length) return st;
    const mt = pk * step.phases.move;
    let i = step.seq.findIndex(e => mt < e.t0 + e.dur);
    if (i < 0) i = step.seq.length - 1;
    const tc = step.seq[i];
    const k = clamp((mt - tc.t0) / tc.dur);
    st.count = 1;
    st.total = tc.n;
    st.passes = step.seq.slice(0, i + 1).filter(e => e.kind === 'kick').length;
    st.touch = { foot: tc.foot, part: tc.part, k, kind: tc.kind, fake: !!tc.fake, control: !!tc.control };
    if (tc.kind === 'rebound') {
      // the ball comes back off the wall; the feet shuffle across if it is off line
      st.ball = lerpP(tc.from, tc.to, EASE.out(k));
      const sx = tc.sh0 + (tc.sh1 - tc.sh0) * EASE.inOut(clamp(k / 0.85));
      feet.L.p = shifted(step.home.L, sx); feet.R.p = shifted(step.home.R, sx);
      if (tc.sh1 !== tc.sh0 && k < 0.85) { const hop = Math.abs(Math.sin(k * Math.PI * 3)) * 0.12; feet.L.p[1] -= hop; feet.R.p[1] -= hop; }
      return st;
    }
    const square = (tc.kind === 'kick' || tc.control) && tc.part === 'inside';
    const c = square ? squareContact(tc.foot) : contact(tc.foot, tc.part);
    const kick = tc.kind === 'kick';
    const moveK = kick ? clamp((k - 0.3) / 0.7) : EASE.inOut(clamp((k - 0.3) / 0.45));
    const ballNow = lerpP(tc.from, tc.to, moveK);
    st.ball = k < 0.3 ? tc.from.slice() : ballNow;
    ['L', 'R'].forEach(f => { feet[f].p = shifted(step.home[f], tc.sh0); });
    const home = feet[tc.foot].p.slice();
    const c0 = [tc.from[0] + c.off[0], tc.from[1] + c.off[1]];
    const carry = kick ? 0.1 : tc.part === 'sole' ? 1 : 0.3;            // the sole rolls the ball; other parts push it away; a pass follows through a little
    const fk = kick ? clamp((k - 0.3) / 0.35) : moveK;
    const cMid = [c0[0] + (tc.to[0] - tc.from[0]) * carry * fk, c0[1] + (tc.to[1] - tc.from[1]) * carry * fk];
    const cEnd = [c0[0] + (tc.to[0] - tc.from[0]) * carry, c0[1] + (tc.to[1] - tc.from[1]) * carry];
    const f = feet[tc.foot];
    if (k < 0.3) { const e = EASE.out(k / 0.3); f.p = lerpP(home, c0, e); f.a = c.a * e; }
    else if (k < 0.78) { f.p = cMid; f.a = c.a; }
    else { const e = EASE.inOut((k - 0.78) / 0.22); f.p = lerpP(cEnd, home, e); f.a = c.a * (1 - e); }
    if (square) {
      // standing foot beside the ball
      const other = tc.foot === 'L' ? 'R' : 'L', oh = feet[other].p.slice(), spot = plantSpot(tc.foot, tc.from);
      const e = k < 0.3 ? EASE.out(k / 0.3) : k < 0.78 ? 1 : 1 - EASE.inOut((k - 0.78) / 0.22);
      feet[other].p = lerpP(oh, spot, e);
    }
    if (k >= 0.22 && k < (kick ? 0.6 : 0.8)) st.active = { foot: tc.foot, part: tc.part, name: touchName(tc) };
    return st;
  }

  function drawFoot(ctx, foot, f, active) {
    const [x, y] = soloPx(f.p);
    const L = SOLO.FL * SOLO.unit, Wd = SOLO.FW * SOLO.unit, col = footColor(foot), s = foot === 'L' ? -1 : 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(f.a);
    // shoe: rounded toe at the top (forward), narrower heel
    const shoe = () => {
      ctx.beginPath();
      ctx.moveTo(0, -L / 2);
      ctx.bezierCurveTo(Wd * 0.62, -L / 2, Wd * 0.58, -L * 0.05, Wd * 0.44, L * 0.22);
      ctx.bezierCurveTo(Wd * 0.38, L * 0.42, Wd * 0.3, L / 2, 0, L / 2);
      ctx.bezierCurveTo(-Wd * 0.3, L / 2, -Wd * 0.38, L * 0.42, -Wd * 0.44, L * 0.22);
      ctx.bezierCurveTo(-Wd * 0.58, -L * 0.05, -Wd * 0.62, -L / 2, 0, -L / 2);
      ctx.closePath();
    };
    shoe();
    ctx.fillStyle = active && active.part === 'sole' ? '#fde3d4' : '#ffffff';
    ctx.fill();
    // highlight the part touching the ball
    if (active) {
      ctx.save(); shoe(); ctx.clip();
      ctx.fillStyle = 'rgba(217,98,43,0.55)';
      const inner = s * -1;   // inside of the foot faces the other foot
      if (active.part === 'toe') ctx.fillRect(-Wd, -L / 2, 2 * Wd, L * 0.2);
      if (active.part === 'laces') ctx.fillRect(-Wd * 0.22, -L * 0.36, Wd * 0.44, L * 0.42);
      if (active.part === 'inside') ctx.fillRect(inner > 0 ? Wd * 0.18 : -Wd, -L * 0.3, Wd * 0.82, L * 0.5);
      if (active.part === 'outside') ctx.fillRect(inner > 0 ? -Wd : Wd * 0.18, -L * 0.3, Wd * 0.82, L * 0.5);
      ctx.restore();
    }
    shoe();
    ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke();
    ctx.fillStyle = col; ctx.font = `800 22px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.rotate(-f.a);
    ctx.fillText(foot, 0, L * 0.2);
    ctx.restore();
  }

  function drawSoloBall(ctx, p) {
    const [x, y] = soloPx(p);
    drawSoloBallPx(ctx, x, y, SOLO.r * SOLO.unit);
  }
  function drawSoloBallPx(ctx, x, y, r) {
    ctx.save();
    ctx.beginPath(); ctx.arc(x + 4, y + 6, r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#111'; ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; const px = x + Math.cos(a) * r * 0.36, py = y + Math.sin(a) * r * 0.36; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fill();
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.36, y + Math.sin(a) * r * 0.36); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); }
    ctx.restore();
  }

  function soloArrow(ctx, a, b, progress, alpha, color, bend) {
    if (progress <= 0 || alpha <= 0) return;
    // a gentle curve from a to b, drawn in pixels
    const [x1, y1] = soloPx(a), [x2, y2] = soloPx(b);
    const mx = (x1 + x2) / 2 + (y2 - y1) * (bend || 0), my = (y1 + y2) / 2 - (x2 - x1) * (bend || 0);
    const pts = [];
    for (let i = 0; i <= 30; i++) { const k = (i / 30) * progress; pts.push([(1 - k) * (1 - k) * x1 + 2 * (1 - k) * k * mx + k * k * x2, (1 - k) * (1 - k) * y1 + 2 * (1 - k) * k * my + k * k * y2]); }
    ctx.save();
    ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
    ctx.setLineDash([]);
    const [px, py] = pts[pts.length - 1], [qx, qy] = pts[pts.length - 3];
    const ang = Math.atan2(py - qy, px - qx);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 16 * Math.cos(ang - 0.45), py - 16 * Math.sin(ang - 0.45)); ctx.lineTo(px - 16 * Math.cos(ang + 0.45), py - 16 * Math.sin(ang + 0.45)); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // a brick wall across the top of the solo view (wall passes)
  function drawSoloWall(ctx, clip) {
    const [, y] = soloPx([0, wallY(clip)]);
    const x0 = PITCH.x + 8, x1 = PITCH.x + PITCH.w - 8, top = PITCH.y + 8, bh = 22, bw = 64;
    ctx.save();
    ctx.beginPath(); ctx.rect(x0, top, x1 - x0, y - top); ctx.clip();
    ctx.fillStyle = '#b9b2a3'; ctx.fillRect(x0, top, x1 - x0, y - top);
    for (let r = 0, yy = y - bh; yy > top - bh; r++, yy -= bh) {
      for (let xx = x0 - (r % 2 ? bw / 2 : 0); xx < x1; xx += bw) {
        ctx.fillStyle = (r * 7 + Math.round(xx / bw) * 3) % 5 ? '#c9744c' : '#b8653f';
        ctx.fillRect(xx + 2, yy + 2, bw - 4, bh - 4);
      }
    }
    ctx.restore();
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(x0, y, x1 - x0, 8);
    ctx.fillStyle = '#5b5a52'; ctx.font = `800 15px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('WALL', x0 + 10, y + 12); ctx.restore();
  }

  function drawSoloScene(ctx, cp, step, phase, pk) {
    const st = soloState(step, phase, pk);
    // arrows: the first round of touches, drawn one after another
    if (cp.clip.wall) drawSoloWall(ctx, cp.clip);
    const first = step.seq.slice(0, step.firstN || step.pattern);
    const placed = [];   // label positions so far, so labels never sit on top of each other
    if (first.length && phase !== 'intro' && phase !== 'outro') {
      let li = 0;
      first.forEach((tc, i) => {
        let prog = 1, alpha = 1;
        if (phase === 'stepIn') prog = 0;
        else if (phase === 'arrows') prog = clamp(pk * first.length * 1.15 - i);
        else if (phase === 'move') alpha = 1 - 0.75 * clamp(pk * step.seq.length / Math.max(1, first.length) / 1.2);
        else if (phase === 'hold') alpha = 0.25;
        if (tc.kind === 'rebound') {
          // the ball coming back off the wall: grey, on the other side of the ball's path
          const sx = tc.to[0] >= tc.from[0] ? 0.62 : -0.62;
          soloArrow(ctx, [tc.from[0] + sx, tc.from[1] + 0.3], [tc.to[0] + sx, tc.to[1] - 0.55], prog, alpha, '#8a918a', 0);
          return;
        }
        const num = ++li;
        const moves = !tc.control && Math.hypot(tc.to[0] - tc.from[0], tc.to[1] - tc.from[1]) > 0.05;
        // ball paths are drawn beside the ball, not under it: above for sideways moves, outside for forward/back moves
        const dx = tc.to[0] - tc.from[0], dy = tc.to[1] - tc.from[1];
        let off = Math.abs(dx) >= Math.abs(dy) ? [0, -0.85 - 0.3 * (i % 2)] : [(tc.from[0] >= 0 ? 1 : -1) * (0.85 + 0.3 * (i % 2)), 0];
        if (tc.kind === 'kick') off = [-0.62, 0];
        let from, to, labelAt;
        if (moves) {
          from = [tc.from[0] + off[0], tc.from[1] + off[1]]; to = [tc.to[0] + off[0], tc.to[1] + off[1]];
          if (tc.kind === 'kick') { from[1] -= 0.55; to[1] += 0.3; }
          soloArrow(ctx, from, to, prog, alpha, footColor(tc.foot), 0);
          labelAt = tc.kind === 'kick'
            ? [(from[0] + to[0]) / 2 - 1.55, (from[1] + to[1]) / 2]
            : [(from[0] + to[0]) / 2 + off[0] * 0.35, (from[1] + to[1]) / 2 + off[1] * 0.35];
        } else {
          // ball stays (or is cushioned): arrow from the foot to where it touches the ball
          const c = tc.control && tc.part === 'inside' ? squareContact(tc.foot) : contact(tc.foot, tc.part), h = [step.home[tc.foot][0] + (tc.sh0 || 0), step.home[tc.foot][1]];
          from = [h[0], h[1] - 0.7]; to = [tc.from[0] + c.off[0] * 0.6, tc.from[1] + c.off[1] * 0.5 + 0.1];
          soloArrow(ctx, from, to, prog, alpha, footColor(tc.foot), 0);
          labelAt = [h[0] + (tc.foot === 'L' ? -1.15 : 1.15), h[1] - 0.2];
          if (tc.control) labelAt = [h[0] + (tc.foot === 'L' ? -1.5 : 1.5), h[1] + 0.4];
        }
        while (placed.some(q => Math.abs(q[0] - labelAt[0]) < 1.7 && Math.abs(q[1] - labelAt[1]) < 0.3)) labelAt = [labelAt[0], labelAt[1] + 0.32];
        placed.push(labelAt);
        // which foot and which part
        // labels: false on a step hides these labels (long patterns); the live label under the feet still shows each touch
        if (prog > 0 && alpha > 0.5 && phase !== 'move' && step.def.labels !== false) {
          const [lx, ly] = soloPx(labelAt);
          ctx.save(); ctx.globalAlpha = Math.min(1, prog * 2);
          const label = `${num}. ${touchName(tc)}`;
          ctx.font = `700 17px ${FONT}`;
          const w = ctx.measureText(label).width + 20;
          roundRect(ctx, lx - w / 2, ly - 15, w, 30, 15); ctx.fillStyle = footColor(tc.foot); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, lx, ly + 1);
          ctx.restore();
        }
      });
    }
    // feet (behind) then ball; a sole touch draws the foot on top of the ball
    const order = ['L', 'R'];
    const onTop = st.active && st.active.part === 'sole' ? st.active.foot : null;
    order.filter(f => f !== onTop).forEach(f => drawFoot(ctx, f, st.feet[f], st.active && st.active.foot === f ? st.active : null));
    drawSoloBall(ctx, st.ball);
    if (onTop) {
      ctx.save(); ctx.globalAlpha = 0.9;
      drawFoot(ctx, onTop, st.feet[onTop], st.active);
      ctx.restore();
    }
    // the touch being made, and the count
    if (phase === 'move' && st.count) {
      const [cx] = SOLO_C();
      if (st.active) {
        const label = st.active.name || `${st.active.foot === 'L' ? 'LEFT' : 'RIGHT'} ${PART_NAME[st.active.part] || st.active.part.toUpperCase()}`;
        ctx.save(); ctx.font = `800 22px ${FONT}`;
        const w = ctx.measureText(label).width + 30;
        roundRect(ctx, cx - w / 2, PITCH.y + PITCH.h - 64, w, 40, 20); ctx.fillStyle = footColor(st.active.foot); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, cx, PITCH.y + PITCH.h - 43);
        ctx.restore();
      }
      ctx.save();
      ctx.textAlign = 'right'; ctx.fillStyle = C.forest || '#16351f';
      ctx.font = `800 64px ${FONT}`; ctx.fillStyle = 'rgba(22,53,31,0.85)';
      const passes = cp.clip.counter === 'PASSES';
      ctx.fillText(String(passes ? st.passes : st.total), PITCH.x + PITCH.w - 34, PITCH.y + (cp.clip.wall ? 140 : 86));
      ctx.font = `700 14px ${FONT}`; ctx.fillStyle = 'rgba(22,53,31,0.55)';
      ctx.fillText(passes ? 'PASSES' : 'TOUCHES', PITCH.x + PITCH.w - 36, PITCH.y + (cp.clip.wall ? 164 : 110));
      ctx.restore();
    }
  }

  // ---------- JUGGLE (keepy-up) clips: a player seen from the front, the ball going up and down ----------
  // A juggle clip has kind: 'juggle'. Each step lists a pattern, e.g. pattern: ['hands', 'RF', 'LF', 'hands'], reps: 2.
  // Tokens: hands (held / drop / catch), ground (let it bounce), RF / LF (laces), RT / LT (thigh), RS / LS (shoulder), H (head).
  // Optional per step: speed (1 = normal), chips: false to hide the pattern strip. clip.counter: 'none' hides the count.
  const JG = { cx: PITCH.x + PITCH.w / 2 - 40, gy: PITCH.y + PITCH.h - 74, S: 0.86, br: 22 };
  // side view, facing right: x = forward of the player's hips, h = height above the ground (before scaling)
  const JPART = {
    RF: { name: 'RIGHT FOOT', short: 'R FOOT', side: 'R', h: 98, x: 62 }, LF: { name: 'LEFT FOOT', short: 'L FOOT', side: 'L', h: 98, x: 62 },
    RT: { name: 'RIGHT THIGH', short: 'R THIGH', side: 'R', h: 262, x: 50 }, LT: { name: 'LEFT THIGH', short: 'L THIGH', side: 'L', h: 262, x: 50 },
    RS: { name: 'RIGHT SHOULDER', short: 'R SHOULDER', side: 'R', h: 404, x: 4 }, LS: { name: 'LEFT SHOULDER', short: 'L SHOULDER', side: 'L', h: 404, x: 4 },
    H: { name: 'HEAD', short: 'HEAD', side: null, h: 492, x: 16 },
    hands: { name: 'HANDS', short: 'DROP', side: null, h: 262, x: 40 }, ground: { name: 'BOUNCE', short: 'BOUNCE', side: null, h: 24, x: 70 },
  };
  // Roots (Minis): a smaller body, so the ball meets the foot and hands lower and further forward. clip.roots = true.
  const JPART_ROOTS = Object.assign({}, JPART, {
    RF: Object.assign({}, JPART.RF, { h: 100, x: 100 }), LF: Object.assign({}, JPART.LF, { h: 100, x: 100 }),
    hands: Object.assign({}, JPART.hands, { h: 160, x: 150 }), ground: Object.assign({}, JPART.ground, { h: 24, x: 120 }),
  });
  const jColor = side => (side === 'L' ? C.defend : side === 'R' ? C.attack : C.accent);
  const jPt = (x, h) => [JG.cx + x * JG.S, JG.gy - h * JG.S];

  function compileJuggle(clip) {
    const JP = clip.roots ? JPART_ROOTS : JPART;
    const timing = Object.assign({}, DEFAULT_TIMING, { arrows: 1.6, read: 1.0, hold: 1.4 }, clip.timing || {});
    let t = timing.intro;
    const steps = clip.steps.map((def, index) => {
      const d = Object.assign({}, timing, def.timing || {});
      const sp = def.speed || 1, rise = def.rise || 105;
      const k = 0.62 / sp / (2 * Math.sqrt(rise));             // foot to foot takes 0.62s at speed 1
      const toks = [];
      for (let r = 0; r < (def.reps || 1); r++) def.pattern.forEach(p => toks.push(p));
      // events: each token at a time; the ball flies between them under gravity
      const ev = [];
      let tt = 0, n = 0;
      toks.forEach((tok, i) => {
        const P = JP[tok];
        if (i > 0) {
          const prev = ev[ev.length - 1], A = JP[prev.tok];
          if (prev.tok === 'hands' && tok === 'hands') { prev.hold = (prev.hold || 0) + 0.45 / sp; tt += 0.45 / sp; }
          else {
            const h1 = A.h, h2 = P.h;
            const top = (JG.gy - PITCH.y - 30) / JG.S;   // never higher than the top of the picture
            const hp = prev.tok === 'hands' ? Math.max(h1, h2 + 10) : Math.min(Math.max(h1, h2) + rise, top);
            const ta = k * Math.sqrt(Math.max(0, hp - h1)) * Math.sqrt(JG.S), tb = k * Math.sqrt(Math.max(0, hp - h2)) * Math.sqrt(JG.S);
            prev.seg = { hp, ta, tb };
            tt += ta + tb;
          }
        }
        const isTouch = !!(P.side !== undefined && tok !== 'hands' && tok !== 'ground');
        ev.push({ tok, t: tt, n: isTouch ? ++n : n });
      });
      // a drop at the start: hold the ball a moment first
      const lead = toks[0] === 'hands' ? 0.5 / sp : 0;
      ev.forEach(e => { e.t += lead; });
      const move = (ev.length ? ev[ev.length - 1].t + (ev[ev.length - 1].hold || 0) : 0) + 0.35;
      // for Grass and Roots: a leg touch is a foot touch
      const seq = ev.filter(e => /^[RL][FT]$/.test(e.tok)).map(e => ({ foot: e.tok[0], t0: Math.max(0, e.t - 0.2), dur: 0.4 }));
      const chips = [];
      def.pattern.forEach((p, i) => { if (p === 'hands') chips.push(i === 0 ? 'DROP' : 'CATCH'); else chips.push(JPART[p].short); });
      const phases = { stepIn: d.stepIn, arrows: def.chips === false ? 0 : d.arrows, read: d.read, move, hold: d.hold };
      const total = phases.stepIn + phases.arrows + phases.read + phases.move + phases.hold;
      const step = { def, index, start: t, total, phases, ev, seq, chips, td: 0.4, patLen: def.pattern.length, parts: JP };
      t += total;
      return step;
    });
    const outro = clip.summary ? timing.outro : 1.0;
    return { clip, timing, team: {}, steps, outroStart: t, duration: t + outro, solo: true, juggle: true };
  }

  // where the ball is (height above the ground, x offset) at time mt into the move
  function juggleBall(step, mt) {
    const JPART = step.parts;
    const ev = step.ev;
    if (!ev.length) return { x: 0, h: JPART.hands.h, held: true };
    if (mt <= ev[0].t) return { x: JPART[ev[0].tok].x, h: JPART[ev[0].tok].h, held: ev[0].tok === 'hands' };
    for (let i = 0; i < ev.length; i++) {
      const e = ev[i], P = JPART[e.tok];
      const holdEnd = e.t + (e.hold || 0);
      if (mt <= holdEnd) return { x: P.x, h: P.h, held: e.tok === 'hands' };
      if (!e.seg || i === ev.length - 1) continue;
      const nx = ev[i + 1];
      if (mt < nx.t) {
        const u = mt - holdEnd, { hp, ta, tb } = e.seg, kk = (ta + tb) ? (nx.t - holdEnd) / (ta + tb) : 1;
        const tu = u / kk, Q = JPART[nx.tok];
        const h = tu < ta ? hp - (hp - P.h) * Math.pow((ta - tu) / (ta || 1), 2) : hp - (hp - Q.h) * Math.pow((tu - ta) / (tb || 1), 2);
        return { x: P.x + (Q.x - P.x) * (u / (nx.t - holdEnd)), h, held: false };
      }
    }
    const L = ev[ev.length - 1], P = JPART[L.tok];
    return { x: P.x, h: P.h, held: L.tok === 'hands' };
  }

  // how much each body part is "in" a touch right now (0..1)
  function juggleActive(step, mt) {
    const act = {};
    step.ev.forEach(e => {
      const d = mt - e.t, pre = e.tok === 'hands' ? 0.35 : 0.26, post = e.tok === 'hands' ? 0 : 0.16;
      let v = 0;
      if (d > -pre && d < post) v = d < 0 ? EASE.out(1 + d / pre) : 1 - d / post;
      if (e.tok === 'hands' && d >= 0 && d <= (e.hold || 0) + 0.02) v = 1;
      act[e.tok] = Math.max(act[e.tok] || 0, v);
    });
    return act;
  }


  // Roots (the Minis player) side on, doing keepy-ups: cream ball body with green panels, orange hair, big eyes on the ball,
  // short legs with dark boots (laces light up on a touch), arms that come forward to drop and catch.
  function drawRootsJuggler(ctx, act, ball) {
    const S = JG.S, P = (x, h) => jPt(x, h), ink = '#16351f', cream = '#f2e6cd', glow = '#f8c3a6';
    const R = 100, body = [0, 205];
    const hold = act.hands || 0;
    const stroke2 = (pts, w, col, fill) => {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); pts.forEach((q, i) => { const r = P(q[0], q[1]); i ? ctx.lineTo(r[0], r[1]) : ctx.moveTo(r[0], r[1]); });
      ctx.strokeStyle = col; ctx.lineWidth = (w + 7) * S; ctx.stroke(); ctx.strokeStyle = fill; ctx.lineWidth = w * S; ctx.stroke(); ctx.restore();
    };
    const leg = (side, far) => {
      const f = act[side + 'F'] || 0, th = f * 0.9, L = 92;
      const hip = [far ? -12 : 12, 122];
      const foot = [hip[0] + L * Math.sin(th), hip[1] - L * Math.cos(th)];
      const knee = [(hip[0] + foot[0]) / 2, (hip[1] + foot[1]) / 2];
      ctx.save(); if (far) ctx.globalAlpha = 0.92;
      stroke2([hip, knee], 24, ink, cream);
      stroke2([knee, foot], 24, ink, '#d9622b');
      // boot: flat, toes pointed a little down; laces on top light up on a touch
      const heel = [foot[0] - 10, foot[1] + 2], toe = [foot[0] + 36, foot[1] - 5 * f];
      ctx.lineCap = 'round';
      const a = P(heel[0], heel[1]), b = P(toe[0], toe[1]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
      ctx.strokeStyle = jColor(side); ctx.lineWidth = 30 * S; ctx.stroke();
      ctx.strokeStyle = f > 0.55 ? glow : ink; ctx.lineWidth = 23 * S; ctx.stroke();
      ctx.restore();
    };
    const arm = (side, far) => {
      const sh = far ? [-36, 158] : [50, 146];
      const idle = far ? [-70, 98] : [74, 92];
      const held = far ? [ball.x + 16, ball.h - 6] : [ball.x - 10, ball.h - 26];
      const hand = [lerp(idle[0], held[0], hold), lerp(idle[1], held[1], hold)];
      const elbow = [lerp(sh[0], hand[0], 0.5) + (far ? -6 : 8), lerp(sh[1], hand[1], 0.5) - 14];
      stroke2([sh, elbow, hand], 18, ink, cream);
      const hp = P(hand[0], hand[1]);
      ctx.beginPath(); ctx.arc(hp[0], hp[1], 12 * S, 0, Math.PI * 2); ctx.fillStyle = cream; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ink; ctx.stroke();
    };
    // shadow
    const g0 = P(0, 0);
    ctx.save(); ctx.beginPath(); ctx.ellipse(g0[0] + 10, g0[1] + 4, 80 * S, 9, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fill(); ctx.restore();
    leg('L', true); arm('L', true);
    // the body: a cream ball with green panels
    const c = P(body[0], body[1]), r = R * S;
    ctx.save();
    const grd = ctx.createRadialGradient(c[0] - r * 0.25, c[1] - r * 0.35, r * 0.1, c[0], c[1], r);
    grd.addColorStop(0, '#fffaf0'); grd.addColorStop(0.7, cream); grd.addColorStop(1, '#d8c7a3');
    ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); ctx.fillStyle = grd; ctx.fill();
    ctx.clip();
    const panel = (px, py, sz, rot) => {
      ctx.save(); ctx.translate(c[0] + px * S, c[1] - py * S); ctx.rotate(rot); ctx.beginPath();
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * sz * S, Math.sin(a) * sz * S); }
      ctx.closePath(); ctx.fillStyle = '#2fa86a'; ctx.fill(); ctx.restore();
    };
    panel(-62, 40, 26, 0.3); panel(-80, -40, 24, -0.2); panel(-20, -78, 22, 0.5); panel(70, -62, 22, 0.1); panel(-30, 86, 18, 0.2);
    ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); ctx.lineWidth = 20 * S; ctx.strokeStyle = 'rgba(0,0,0,0.07)'; ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.strokeStyle = ink; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(c[0] - r * 0.35, c[1] - r * 0.55, 24 * S, 11 * S, -0.5, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fill();
    // orange spiky hair on top
    const hx = c[0] - 8 * S, hy = c[1] - r * 0.9;
    ctx.beginPath(); ctx.moveTo(hx - 52 * S, hy + 14 * S);
    const spikes = [[-44, -26], [-32, -6], [-22, -40], [-10, -10], [2, -46], [14, -10], [26, -38], [36, -6], [50, -24], [54, 12]];
    spikes.forEach(([dx, dy]) => ctx.lineTo(hx + dx * S, hy + dy * S));
    ctx.quadraticCurveTo(hx, hy + 30 * S, hx - 52 * S, hy + 14 * S); ctx.closePath();
    const hg = ctx.createLinearGradient(0, hy - 46 * S, 0, hy + 20 * S); hg.addColorStop(0, '#f6a26f'); hg.addColorStop(1, '#d9622b');
    ctx.fillStyle = hg; ctx.fill();
    // eyes (three-quarter view, looking at the ball), cheek, smile
    const bp = P(ball.x, ball.h);
    [[22, 230, 15, 0.85], [62, 228, 17, 1]].forEach(([ex, eh, er, k]) => {
      const e = P(ex, eh);
      ctx.beginPath(); ctx.ellipse(e[0], e[1], er * 0.85 * S * 1.4 * k, er * S * 1.4 * k, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(22,53,31,0.35)'; ctx.stroke();
      const ang = Math.atan2(bp[1] - e[1], bp[0] - e[0]), d = 6 * S * k;
      ctx.beginPath(); ctx.arc(e[0] + Math.cos(ang) * d, e[1] + Math.sin(ang) * d, 9 * S * k, 0, Math.PI * 2); ctx.fillStyle = '#2fa86a'; ctx.fill();
      ctx.beginPath(); ctx.arc(e[0] + Math.cos(ang) * d, e[1] + Math.sin(ang) * d, 4.5 * S * k, 0, Math.PI * 2); ctx.fillStyle = '#123d24'; ctx.fill();
      ctx.beginPath(); ctx.arc(e[0] + Math.cos(ang) * d - 3 * S, e[1] + Math.sin(ang) * d - 3 * S, 2.4 * S, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
    });
    const ch = P(80, 196); ctx.beginPath(); ctx.ellipse(ch[0], ch[1], 11 * S, 6 * S, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(242,140,106,0.5)'; ctx.fill();
    const m = P(52, 192); ctx.beginPath(); ctx.moveTo(m[0] - 14 * S, m[1]); ctx.quadraticCurveTo(m[0], m[1] + 16 * S, m[0] + 16 * S, m[1] - 3 * S); ctx.quadraticCurveTo(m[0], m[1] + 5 * S, m[0] - 14 * S, m[1]); ctx.fillStyle = '#8c2f17'; ctx.fill();
    // GRSS RTS badge
    const bd = P(44, 140); ctx.beginPath(); ctx.arc(bd[0], bd[1], 19 * S, 0, Math.PI * 2); ctx.fillStyle = ink; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#d9622b'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `800 ${Math.round(8 * S + 1)}px ${FONT}`;
    ctx.fillStyle = cream; ctx.fillText('GRSS', bd[0], bd[1] - 4 * S); ctx.fillStyle = '#d9622b'; ctx.fillText('RTS', bd[0], bd[1] + 6 * S);
    ctx.restore();
    leg('R', false); arm('R', false);
  }


  // ---------- skill clips: one player, front on, doing a move (kind: 'skill') ----------
  // Each step has keys: poses in the player's own terms (px = towards the player's RIGHT, z = forward towards us, metres).
  //   { dur, hold, label, glow: { foot: 'L'|'R', part: 'inside'|'outside'|'sole'|'laces' },
  //     R: [px, z, lift], L: [px, z, lift], Ryaw, Lyaw (toe turn, + = towards the player's right),
  //     hip: [px, z], lean (shoulders over, + = right), drop (+ = right shoulder lower), ball: [px, z],
  //     via: { R: [px, z, lift], L: [...], ball: [px, z] } (curve through a point, e.g. over the ball) }
  // The player faces us, so their right foot is on the left of the picture (labels and colours say which foot).
  const SK = { F: 800, cy: 383, cam: [0, 1.75, 3.3], tilt: 0.28, ballR: 0.11 };
  function compileSkill(clip) {
    const timing = Object.assign({}, DEFAULT_TIMING, { arrows: 0, read: 1.4, hold: 1.4 }, clip.timing || {});
    let t = timing.intro;
    const base = { R: [0.14, 0, 0], L: [-0.14, 0, 0], Ryaw: 0, Lyaw: 0, hip: [0, 0], lean: 0, drop: 0, ball: [0.12, 0.32], sink: 0 };
    const steps = clip.steps.map((def, index) => {
      const d = Object.assign({}, timing, def.timing || {});
      const sp = def.speed || 1;
      let pose = Object.assign({}, base, clip.start || {}, def.start || {});
      const keys = [];
      let mt = 0.3;
      (def.keys || []).forEach(k => {
        const to = Object.assign({}, pose);
        ['R', 'L', 'Ryaw', 'Lyaw', 'hip', 'lean', 'drop', 'ball', 'sink'].forEach(f => { if (k[f] !== undefined) to[f] = k[f]; });
        const dur = (k.dur || 0.5) / sp, hold = (def.noHolds ? 0 : (k.hold || 0)) / sp;
        keys.push({ from: pose, to, via: k.via || {}, t0: mt, dur, hold, label: k.label, glow: k.glow, labelColor: k.labelColor });
        mt += dur + hold; pose = to;
      });
      const phases = { stepIn: d.stepIn, arrows: 0, read: d.read, move: mt + 0.4, hold: d.hold };
      const total = phases.stepIn + phases.arrows + phases.read + phases.move + phases.hold;
      const step = { def, index, start: t, total, phases, keys, startPose: Object.assign({}, base, clip.start || {}, def.start || {}), endPose: pose, seq: [], td: 0.5 };
      t += total;
      return step;
    });
    const outro = clip.summary ? timing.outro : 1.0;
    return { clip, timing, team: {}, steps, outroStart: t, duration: t + outro, solo: true, skill: true };
  }

  function skillPose(step, phase, pk) {
    if (phase !== 'move') return { pose: phase === 'hold' || phase === 'outro' ? step.endPose : step.startPose, key: null };
    const mt = pk * step.phases.move;
    let key = null, pose = step.startPose;
    for (const k of step.keys) {
      if (mt < k.t0) break;
      key = k;
      const u = clamp((mt - k.t0) / k.dur), e = EASE.inOut(u);
      const P = {};
      Object.keys(k.to).forEach(f => {
        const a = k.from[f], b = k.to[f], v = k.via[f];
        if (Array.isArray(a)) {
          P[f] = a.map((x, i) => v ? (1 - e) * (1 - e) * x + 2 * (1 - e) * e * v[i] + e * e * b[i] : lerp(x, b[i], e));
          // a foot that moves along the ground lifts a little on the way
          if ((f === 'R' || f === 'L') && !v && Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.05 && !a[2] && !b[2]) P[f][2] = 0.07 * Math.sin(Math.PI * e);
        } else P[f] = lerp(a, b, e);
      });
      pose = P;
      key.u = u;
    }
    return { pose, key, mt };
  }

  function drawSkillScene(ctx, cp, step, phase, pk) {
    const { pose, key } = skillPose(step, phase, pk);
    // the camera follows the player (so a burst away stays in the picture)
    const cx0 = SK.cam[0] - pose.hip[0] * 0.85, cy0 = SK.cam[1], cz0 = SK.cam[2] + pose.hip[1] * 0.85, th = SK.tilt, ct = Math.cos(th), st = Math.sin(th);
    const OX = PITCH.x + PITCH.w / 2, OY = PITCH.y + SK.cy;
    // player frame -> picture: their right is our left
    const proj = (px, y, z) => {
      const dx = -px - cx0, dy = y - cy0, dz = z - cz0;
      const zc = -dy * st - dz * ct, yc = dy * ct - dz * st;
      return [OX + SK.F * dx / zc, OY - SK.F * yc / zc, SK.F / zc];
    };
    ctx.save();
    ctx.beginPath(); ctx.rect(PITCH.x, PITCH.y, PITCH.w, PITCH.h); ctx.clip();
    // ground: grass fading back, a few lines
    const hz = proj(0, 0, -12)[1];
    const g = ctx.createLinearGradient(0, hz, 0, PITCH.y + PITCH.h);
    g.addColorStop(0, '#dfeee3'); g.addColorStop(1, '#bfe0c9');
    ctx.fillStyle = '#eef0f2'; ctx.fillRect(PITCH.x, PITCH.y, PITCH.w, PITCH.h);
    ctx.fillStyle = g; ctx.fillRect(PITCH.x, hz, PITCH.w, PITCH.y + PITCH.h - hz);
    ctx.strokeStyle = 'rgba(22,53,31,0.08)'; ctx.lineWidth = 2;
    // a few lines running away from us too, so you can see when the camera moves
    [-3, -1.5, 0, 1.5, 3].forEach(x => { const a = proj(x, 0, -6), b = proj(x, 0, 3); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
    [-4.5, -3, -1.5, 0, 1.5, 3].forEach(z => { const a = proj(-9, 0, z), b = proj(9, 0, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });

    const skin = '#ffffff', kit = C.forest || '#16351f', glowC = '#f8c3a6';
    const glow = key && key.glow && (phase === 'move') ? key.glow : null;
    const hip = [pose.hip[0], 0.92 - (pose.sink || 0), pose.hip[1]];
    const ankle = f => [pose[f][0], 0.09 + (pose[f][2] || 0), pose[f][1]];
    const legPts = f => {
      const s = f === 'R' ? 1 : -1;
      const H = [hip[0] + s * 0.11 + pose.lean * 0.15, hip[1], hip[2]], A = ankle(f);
      const L1 = 0.46, L2 = 0.44, D = Math.min(L1 + L2 - 0.001, Math.hypot(A[0] - H[0], A[1] - H[1], A[2] - H[2]));
      const v = [(A[0] - H[0]), (A[1] - H[1]), (A[2] - H[2])], vl = Math.hypot(...v) || 1, n0 = v.map(x => x / vl);
      // knees bend forward (towards us)
      let fw = [0, 0, 1]; const dp = fw[0] * n0[0] + fw[1] * n0[1] + fw[2] * n0[2];
      fw = fw.map((x, i) => x - dp * n0[i]); const fl = Math.hypot(...fw) || 1; fw = fw.map(x => x / fl);
      const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
      const K = [H[0] + n0[0] * a + fw[0] * h, H[1] + n0[1] * a + fw[1] * h, H[2] + n0[2] * a + fw[2] * h];
      return { H, K, A, s };
    };
    const P = p => proj(p[0], p[1], p[2]);
    const line = (pts, w, col, fill) => {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.strokeStyle = col; ctx.lineWidth = w + 6; ctx.stroke(); ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.stroke(); ctx.restore();
    };
    // Shoots (the Juniors player): Roots's older team-mate. Cream oval body with orange panels, green hair with a sprout,
    // a headband, eyes only, GRSS | RTS badge, long cream legs with orange socks and dark boots. Boot outlines show which foot.
    const INKC = '#16351f', CREAMC = '#f2e6cd';
    const drawLeg = f => {
      const { H, K, A, s } = legPts(f), col = jColor(f);
      const h = P(H), k = P(K), a = P(A), sc = h[2];
      line([h, k], 0.17 * sc, INKC, CREAMC);
      const sock = [lerp(K[0], A[0], 0.42), lerp(K[1], A[1], 0.42), lerp(K[2], A[2], 0.42)];
      line([k, P(sock)], 0.15 * sc, INKC, CREAMC);
      line([P(sock), a], 0.14 * sc, INKC, C.accent);
      // a band on the sock in the foot's colour
      const bA = P([lerp(K[0], A[0], 0.5), lerp(K[1], A[1], 0.5), lerp(K[2], A[2], 0.5)]), bB = P([lerp(K[0], A[0], 0.58), lerp(K[1], A[1], 0.58), lerp(K[2], A[2], 0.58)]);
      ctx.save(); ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(bA[0], bA[1]); ctx.lineTo(bB[0], bB[1]); ctx.strokeStyle = col; ctx.lineWidth = 0.14 * sc; ctx.stroke(); ctx.restore();
      // boot on the ground plane (or lifted): heel to toe along the yaw
      const yaw = pose[f + 'yaw'] || 0, dx = Math.sin(yaw), dz = Math.cos(yaw);
      const y = A[1] - 0.05, w = 0.07, sx = dz, sz = -dx;   // sideways (towards the player's right)
      const c = (fw, sd) => P([A[0] + dx * fw + sx * sd, y, A[2] + dz * fw + sz * sd]);
      const q = [c(-0.07, -w * 0.85), c(0.2, -w), c(0.27, 0), c(0.2, w), c(-0.07, w * 0.85), c(-0.1, 0)];
      ctx.save(); ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
      ctx.fillStyle = INKC; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke();
      // orange sole edge + cream laces
      const s1 = c(-0.06, 0), s2 = c(0.22, 0);
      ctx.beginPath(); [0.03, 0.09].forEach(fw => { const l1 = c(fw, -w * 0.45), l2 = c(fw, w * 0.45); ctx.moveTo(l1[0], l1[1]); ctx.lineTo(l2[0], l2[1]); });
      ctx.strokeStyle = CREAMC; ctx.lineWidth = 2.5; ctx.stroke();
      // the part that touches the ball lights up
      if (glow && glow.foot === f) {
        const side = glow.part === 'inside' ? -s : glow.part === 'outside' ? s : 0;
        ctx.beginPath();
        if (side) { const a1 = c(-0.03, side * w * 0.95), a2 = c(0.19, side * w * 0.95); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); }
        else { const a1 = c(0.02, -w * 0.6), a2 = c(0.02, w * 0.6); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); }
        ctx.lineCap = 'round'; ctx.strokeStyle = glowC; ctx.lineWidth = 0.05 * sc; ctx.stroke();
        ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.stroke();
      }
      ctx.restore();
    };
    const drawBody = () => {
      const lean = pose.lean || 0, drop = pose.drop || 0;
      const cen = [hip[0] + lean * 0.7, hip[1] + 0.4, hip[2]];
      const c = P(cen), m = c[2];            // pixels per metre here
      const ang = -drop * 2.6 - lean * 0.9;  // the body tips towards the side you sell (their right is our left)
      const RX = 0.3, RY = 0.42;
      // arms first (behind the body), out for balance; the arm on the side you sell goes out
      ['R', 'L'].forEach(f => {
        const sgn = f === 'R' ? 1 : -1;
        const sh = [cen[0] + sgn * 0.26, cen[1] + 0.12 - sgn * drop, cen[2]];
        const out = 0.25 + Math.max(0, sgn * lean) * 1.8;
        const el = [sh[0] + sgn * out * 0.75, sh[1] - 0.18, sh[2] + 0.05], hd = [sh[0] + sgn * (out + 0.06), sh[1] - 0.36 + Math.max(0, sgn * lean) * 1.2, sh[2] + 0.1];
        ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const pts = [P(sh), P(el), P(hd)];
        ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.strokeStyle = INKC; ctx.lineWidth = 0.075 * m + 7; ctx.stroke(); ctx.strokeStyle = CREAMC; ctx.lineWidth = 0.075 * m; ctx.stroke();
        const hp = P(hd); ctx.beginPath(); ctx.arc(hp[0], hp[1], 0.055 * m, 0, Math.PI * 2); ctx.fillStyle = CREAMC; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INKC; ctx.stroke();
        ctx.restore();
      });
      ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang);
      const X = v => v * m, Y = v => -v * m;
      // body
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
      const gr = ctx.createRadialGradient(X(-0.08), Y(0.15), X(0.03), 0, 0, X(RY));
      gr.addColorStop(0, '#fffaf0'); gr.addColorStop(0.7, CREAMC); gr.addColorStop(1, '#d8c7a3');
      ctx.beginPath(); ctx.ellipse(0, 0, X(RX), X(RY), 0, 0, Math.PI * 2); ctx.fillStyle = gr; ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, X(RX) - 1, X(RY) - 1, 0, 0, Math.PI * 2); ctx.clip();
      const pent = (px, py, r, rot) => { ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = rot - Math.PI / 2 + i * 2 * Math.PI / 5; ctx[i ? 'lineTo' : 'moveTo'](X(px) + Math.cos(a) * X(r), Y(py) + Math.sin(a) * X(r)); } ctx.closePath(); ctx.fillStyle = C.accent; ctx.fill(); };
      pent(-0.25, 0.17, 0.09, 0.3); pent(0.26, 0.04, 0.09, -0.2); pent(-0.21, -0.26, 0.085, 0.6); pent(0.15, -0.34, 0.075, 0.1);
      ctx.beginPath(); ctx.ellipse(0, 0, X(RX), X(RY), 0, 0, Math.PI * 2); ctx.lineWidth = X(0.08); ctx.strokeStyle = 'rgba(0,0,0,0.07)'; ctx.stroke();
      ctx.restore();
      ctx.beginPath(); ctx.ellipse(0, 0, X(RX), X(RY), 0, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.strokeStyle = INKC; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(X(-0.1), Y(0.22), X(0.08), X(0.04), -0.5, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fill();
      // green hair with a little two-leaf sprout
      const hg = ctx.createLinearGradient(0, Y(0.46), 0, Y(0.2)); hg.addColorStop(0, '#5fd99a'); hg.addColorStop(1, '#22a866');
      ctx.beginPath(); ctx.moveTo(X(-0.25), Y(0.22));
      [[-0.26, 0.34], [-0.17, 0.43], [-0.16, 0.5], [-0.09, 0.45], [-0.05, 0.53], [0.01, 0.46], [0.06, 0.54], [0.1, 0.45], [0.17, 0.5], [0.17, 0.42], [0.27, 0.34], [0.25, 0.22]].forEach(([x, y]) => ctx.lineTo(X(x), Y(y)));
      ctx.quadraticCurveTo(0, Y(0.3), X(-0.25), Y(0.22)); ctx.closePath(); ctx.fillStyle = hg; ctx.fill();
      ctx.beginPath(); ctx.moveTo(X(0.01), Y(0.5)); ctx.quadraticCurveTo(X(0), Y(0.57), X(0.02), Y(0.62)); ctx.strokeStyle = '#2fa86a'; ctx.lineWidth = X(0.018); ctx.lineCap = 'round'; ctx.stroke();
      const leaf = (dir) => { ctx.beginPath(); ctx.moveTo(X(0.02), Y(0.62)); ctx.quadraticCurveTo(X(0.02 + dir * 0.02), Y(0.7), X(0.02 + dir * 0.11), Y(0.68)); ctx.quadraticCurveTo(X(0.02 + dir * 0.08), Y(0.6), X(0.02), Y(0.62)); ctx.fillStyle = '#5fd99a'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#2fa86a'; ctx.stroke(); };
      leaf(-1); leaf(1);
      // headband
      ctx.beginPath(); ctx.moveTo(X(-0.27), Y(0.21)); ctx.quadraticCurveTo(0, Y(0.31), X(0.27), Y(0.21));
      ctx.lineCap = 'round'; ctx.strokeStyle = INKC; ctx.lineWidth = X(0.065); ctx.stroke(); ctx.strokeStyle = CREAMC; ctx.lineWidth = X(0.04); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(-0.26), Y(0.21)); ctx.quadraticCurveTo(0, Y(0.305), X(0.26), Y(0.21)); ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5; ctx.stroke();
      // eyes only, looking at the ball
      const bp = P([pose.ball[0], SK.ballR, pose.ball[1]]);
      [-0.09, 0.09].forEach(ex => {
        const ex0 = X(ex), ey0 = Y(0.06);
        // direction to the ball in the body's turned frame
        const gx = c[0] + Math.cos(ang) * ex0 - Math.sin(ang) * ey0, gy = c[1] + Math.sin(ang) * ex0 + Math.cos(ang) * ey0;
        const a0 = Math.atan2(bp[1] - gy, bp[0] - gx) - ang;
        ctx.beginPath(); ctx.ellipse(ex0, ey0, X(0.055), X(0.068), 0, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(22,53,31,0.35)'; ctx.stroke();
        const px = ex0 + Math.cos(a0) * X(0.022), py = ey0 + Math.sin(a0) * X(0.028);
        ctx.beginPath(); ctx.arc(px, py, X(0.036), 0, Math.PI * 2); ctx.fillStyle = '#2fa86a'; ctx.fill();
        ctx.beginPath(); ctx.arc(px, py, X(0.019), 0, Math.PI * 2); ctx.fillStyle = '#123d24'; ctx.fill();
        ctx.beginPath(); ctx.arc(px - X(0.012), py - X(0.012), X(0.009), 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      });
      ctx.beginPath(); ctx.moveTo(X(-0.15), Y(0.15)); ctx.quadraticCurveTo(X(-0.1), Y(0.18), X(-0.04), Y(0.16)); ctx.moveTo(X(0.04), Y(0.16)); ctx.quadraticCurveTo(X(0.1), Y(0.18), X(0.15), Y(0.15));
      ctx.strokeStyle = INKC; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
      // badge
      ctx.beginPath(); ctx.arc(0, Y(-0.2), X(0.075), 0, Math.PI * 2); ctx.fillStyle = INKC; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = C.accent; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `800 ${Math.round(X(0.032))}px ${FONT}`;
      ctx.fillStyle = CREAMC; ctx.fillText('GRSS', 0, Y(-0.2) - X(0.018)); ctx.fillStyle = C.accent; ctx.fillText('RTS', 0, Y(-0.2) + X(0.024));
      ctx.restore();
    };
    const drawBall = () => {
      const b = P([pose.ball[0], SK.ballR, pose.ball[1]]), s0 = P([pose.ball[0], 0, pose.ball[1]]);
      ctx.save(); ctx.beginPath(); ctx.ellipse(s0[0], s0[1], SK.ballR * s0[2] * 1.1, SK.ballR * s0[2] * 0.3, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fill(); ctx.restore();
      drawSoloBallPx(ctx, b[0], b[1], SK.ballR * b[2]);
    };
    // shadows under the feet
    ['R', 'L'].forEach(f => { const s0 = P([pose[f][0], 0, pose[f][1] + 0.08]); ctx.beginPath(); ctx.ellipse(s0[0], s0[1], 0.13 * s0[2], 0.04 * s0[2], 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fill(); });
    // painter's order: further from us first
    const items = [{ z: pose.ball[1], d: drawBall }];
    ['R', 'L'].forEach(f => { const L = legPts(f); items.push({ z: Math.max(L.A[2], L.K[2]) + (L.A[1] > 0.15 ? 0.2 : 0), d: () => drawLeg(f) }); });
    items.sort((a, b) => a.z - b.z).forEach(it => it.d());
    drawBody();   // Shoots's body sits over the tops of the legs

    // what happens now: a pill at the top
    if (key && key.label && phase === 'move' && step.def.labels !== false) {
      const col = key.glow ? jColor(key.glow.foot) : (key.labelColor === 'R' || key.labelColor === 'L' ? jColor(key.labelColor) : C.accent);
      ctx.font = `800 24px ${FONT}`;
      const w = ctx.measureText(key.label).width + 36, x = PITCH.x + PITCH.w / 2 - w / 2, y = PITCH.y + 22;
      ctx.globalAlpha = Math.min(1, (key.u || 0) * 4 + 0.3);
      roundRect(ctx, x, y, w, 46, 23); ctx.fillStyle = col; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(key.label, x + w / 2, y + 24);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function drawJuggleScene(ctx, cp, step, phase, pk) {
    const S = JG.S, cx = JG.cx, gy = JG.gy;
    const mt = phase === 'move' ? pk * step.phases.move : phase === 'hold' || phase === 'outro' ? step.phases.move : 0;
    const ball = juggleBall(step, mt);
    const act = phase === 'move' ? juggleActive(step, mt) : { hands: ball.held ? 1 : 0 };
    if (phase !== 'move' && ball.held) act.hands = 1;
    const P = (x, h) => jPt(x, h);
    // ground: a strip of grass and the player's shadow
    ctx.save();
    ctx.fillStyle = 'rgba(47,168,106,0.16)'; ctx.fillRect(PITCH.x + 6, gy, PITCH.w - 12, PITCH.y + PITCH.h - gy - 6);
    ctx.fillStyle = 'rgba(22,53,31,0.25)'; ctx.fillRect(PITCH.x + 6, gy, PITCH.w - 12, 2);
    ctx.beginPath(); ctx.ellipse(cx, gy + 4, 70 * S, 9, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fill();
    // ball shadow on the ground, smaller the higher it goes
    const bs = Math.max(0.35, 1 - ball.h / 700);
    ctx.beginPath(); ctx.ellipse(cx + ball.x * S, gy + 4, JG.br * bs * 1.1, 5 * bs, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fill();
    ctx.restore();

    if (cp.clip.roots) drawRootsJuggler(ctx, act, ball);
    else {
    // body pose
    const glow = '#f8c3a6', skin = '#ffffff', kit = C.forest || '#16351f';
    const leg = side => {
      const f = act[side + 'F'] || 0, th = act[side + 'T'] || 0;
      const hip = [0, 240];
      // ready: knees soft, on your toes; foot touch: the leg swings up, laces under the ball; thigh: knee up, thigh flat
      let knee = [lerp(14, 34, f), lerp(126, 146, f)], ank = [lerp(2, 50, f), lerp(22, 70, f)], toe = [lerp(30, 76, f), lerp(10, 74, f)];
      knee = [lerp(knee[0], 64, th), lerp(knee[1], 238, th)]; ank = [lerp(ank[0], 58, th), lerp(ank[1], 124, th)]; toe = [lerp(toe[0], 84, th), lerp(toe[1], 116, th)];
      const o = side === 'L' ? -14 : 0;   // the far leg sits a little behind, so both legs show
      return { hip: P(hip[0] + o * 0.5, hip[1]), knee: P(knee[0] + o, knee[1]), ank: P(ank[0] + o, ank[1]), toe: P(toe[0] + o, toe[1]), f, th };
    };
    const shoulderLift = Math.max(act.RS || 0, act.LS || 0);
    const headTilt = act.H || 0;
    const hold = act.hands || 0;
    const limb = (pts, col, w, fill) => {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.strokeStyle = col; ctx.lineWidth = w + 7; ctx.stroke();
      ctx.strokeStyle = fill || skin; ctx.lineWidth = w; ctx.stroke();
      ctx.restore();
    };
    const drawLeg = (L, side, far) => {
      const col = jColor(side);
      ctx.save(); if (far) ctx.globalAlpha = 0.9;
      limb([L.hip, L.knee], col, 42 * S, L.th > 0.55 ? glow : skin);
      const mid = [lerp(L.knee[0], L.ank[0], 0.4), lerp(L.knee[1], L.ank[1], 0.4)];
      limb([L.knee, mid], col, 33 * S, skin);
      limb([mid, L.ank], col, 29 * S, '#e9edf0');
      // boot: heel to toe; the laces light up on a foot touch
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(L.ank[0] - 6 * S, L.ank[1] + 4 * S); ctx.lineTo(L.toe[0], L.toe[1]);
      ctx.strokeStyle = col; ctx.lineWidth = 26 * S; ctx.stroke();
      ctx.strokeStyle = L.f > 0.55 ? glow : '#2b2b2b'; ctx.lineWidth = 19 * S; ctx.stroke();
      ctx.restore();
    };
    const arm = (side, far) => {
      // near arm swings back a little for balance, far arm forward; both come forward to hold the ball
      const sh = P(2, 370 + shoulderLift * 10);
      const idle = far ? { e: [26, 316], h: [52, 276] } : { e: [-16, 312], h: [-30, 258] };
      const held = { e: [22, 304], h: [40 - (far ? 0 : 6), 266] };
      const e = P(lerp(idle.e[0], held.e[0], hold), lerp(idle.e[1], held.e[1], hold)), h = P(lerp(idle.h[0], held.h[0], hold), lerp(idle.h[1], held.h[1], hold));
      limb([sh, e, h], jColor(side), 21 * S, skin);
      ctx.beginPath(); ctx.arc(h[0], h[1], 10 * S, 0, Math.PI * 2); ctx.fillStyle = skin; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = jColor(side); ctx.stroke();
    };
    const LL = leg('L'), RL = leg('R');
    // far side (left) first, behind the body
    drawLeg(LL, 'L', true);
    arm('L', true);
    // shorts and shirt, side on
    ctx.save(); ctx.lineJoin = 'round';
    const pp = pts => { ctx.beginPath(); pts.forEach((q, i) => { const r = P(q[0], q[1]); i ? ctx.lineTo(r[0], r[1]) : ctx.moveTo(r[0], r[1]); }); ctx.closePath(); };
    pp([[-36, 264], [38, 264], [46, 196], [-30, 194]]); ctx.fillStyle = kit; ctx.fill();
    pp([[-36, 386 + shoulderLift * 8], [28, 390 + shoulderLift * 8], [46, 352], [40, 260], [-36, 258], [-42, 330]]);
    ctx.fillStyle = C.accent; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#8a4422'; ctx.stroke();
    ctx.restore();
    drawLeg(RL, 'R', false);
    // shoulder glow (the near shoulder)
    if (shoulderLift > 0.55) { const p = P(0, 384); ctx.beginPath(); ctx.ellipse(p[0], p[1], 24 * S, 13 * S, 0, 0, Math.PI * 2); ctx.fillStyle = glow; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = jColor((act.RS || 0) >= (act.LS || 0) ? 'R' : 'L'); ctx.stroke(); }
    arm('R', false);
    // short sleeve over the near arm
    { const a = P(2, 372 + shoulderLift * 10), b2 = P(-6, 338); ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b2[0], b2[1]); ctx.strokeStyle = '#8a4422'; ctx.lineWidth = 36 * S; ctx.stroke(); ctx.strokeStyle = C.accent; ctx.lineWidth = 30 * S; ctx.stroke(); ctx.restore(); }
    // head: eyes on the ball, tilts back for a header
    ctx.save();
    limb([P(2, 392), P(4, 406)], kit, 16 * S, skin);
    const hd = P(8, 440);
    ctx.translate(hd[0], hd[1]); ctx.rotate(-headTilt * 0.25);
    ctx.beginPath(); ctx.arc(0, 0, 36 * S, 0, Math.PI * 2);
    ctx.fillStyle = headTilt > 0.55 ? glow : skin; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = kit; ctx.stroke();
    // hair at the back and top, ear, an eye looking at the ball
    ctx.beginPath(); ctx.arc(0, 0, 36 * S, Math.PI * 0.85, Math.PI * 1.7); ctx.lineWidth = 12 * S; ctx.strokeStyle = kit; ctx.stroke();
    ctx.beginPath(); ctx.arc(-4 * S, 4 * S, 7 * S, 0, Math.PI * 2); ctx.lineWidth = 3; ctx.stroke();
    const bpv = P(ball.x, ball.h), ang = Math.atan2(bpv[1] - hd[1], bpv[0] - hd[0]);
    ctx.fillStyle = kit; ctx.beginPath(); ctx.arc(20 * S + Math.cos(ang) * 4, -4 * S + Math.sin(ang) * 4, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    }
    // a faint trail behind the ball while it moves
    if (phase === 'move') {
      ctx.save();
      for (let j = 1; j <= 6; j++) {
        const b2 = juggleBall(step, mt - j * 0.045), p = P(b2.x, b2.h);
        ctx.beginPath(); ctx.arc(p[0], p[1], JG.br * (1 - j * 0.1), 0, Math.PI * 2); ctx.fillStyle = `rgba(217,98,43,${0.12 - j * 0.017})`; ctx.fill();
      }
      ctx.restore();
    }
    // the ball
    const bp = P(ball.x, ball.h);
    drawSoloBallPx(ctx, bp[0], bp[1], JG.br);

    // the pattern: one chip per touch, the current one lit
    if (step.def.chips !== false && phase !== 'intro' && phase !== 'outro') {
      let cur = -1;
      if (phase === 'move') {
        let last = -1; step.ev.forEach((e, i) => { if (mt >= e.t - 0.15) last = i; });
        cur = last >= 0 ? last % step.patLen : -1;
        if (last === step.ev.length - 1 && step.ev[last].tok === 'hands' && step.patLen > 1 && last % step.patLen === 0) cur = step.patLen - 1;
      }
      const shown = phase === 'stepIn' ? 0 : phase === 'arrows' ? Math.ceil(pk * step.chips.length * 1.1) : step.chips.length;
      const many = step.chips.length > 7;
      ctx.save(); ctx.font = `800 ${many ? 12 : 14}px ${FONT}`;
      const ws = step.chips.map(c => ctx.measureText(c).width + (many ? 13 : 18)), gap = many ? 4 : 6, maxW = PITCH.w - 20;
      const rows = []; let row = [], rw = 0;
      ws.forEach((w, i) => { if (rw + w > maxW && row.length) { rows.push(row); row = []; rw = 0; } row.push(i); rw += w + gap; });
      if (row.length) rows.push(row);
      rows.forEach((r, ri) => {
        const total = r.reduce((a, i) => a + ws[i] + gap, -gap);
        let x = PITCH.x + PITCH.w / 2 - total / 2;
        const y = PITCH.y + PITCH.h - 46 - (rows.length - 1 - ri) * 34;
        r.forEach(i => {
          if (i < shown) {
            const tok = step.def.pattern[i], P2 = JPART[tok], on = i === cur;
            roundRect(ctx, x, y, ws[i], 28, 14);
            ctx.fillStyle = on ? jColor(P2.side) : 'rgba(255,255,255,0.92)'; ctx.fill();
            ctx.lineWidth = 2; ctx.strokeStyle = jColor(P2.side); ctx.stroke();
            ctx.fillStyle = on ? '#fff' : jColor(P2.side); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(step.chips[i], x + ws[i] / 2, y + 15);
          }
          x += ws[i] + gap;
        });
      });
      ctx.restore();
    }
    // the count
    if ((phase === 'move' || phase === 'hold') && cp.clip.counter !== 'none') {
      let n = 0; step.ev.forEach(e => { if (mt >= e.t) n = e.n; });
      ctx.save(); ctx.textAlign = 'right';
      ctx.font = `800 64px ${FONT}`; ctx.fillStyle = 'rgba(22,53,31,0.85)';
      ctx.fillText(String(n), PITCH.x + PITCH.w - 34, PITCH.y + 86);
      ctx.font = `700 14px ${FONT}`; ctx.fillStyle = 'rgba(22,53,31,0.55)';
      ctx.fillText('KEEPY-UPS', PITCH.x + PITCH.w - 36, PITCH.y + 110);
      ctx.restore();
    }
  }

  // Where are we at time t? { step, phase, pk (0..1 within the phase), u (0..1 of the move) }
  function locate(cp, t) {
    let step = null, phase = 'intro', u = 0, pk = 0;
    if (t >= cp.outroStart) {
      phase = 'outro';
      step = cp.steps[cp.steps.length - 1];
      u = 1;
    } else if (t >= cp.timing.intro) {
      step = cp.steps.find(s => t >= s.start && t < s.start + s.total) || cp.steps[cp.steps.length - 1];
      const local = t - step.start;
      const P = step.phases;
      const marks = [
        ['stepIn', P.stepIn], ['arrows', P.arrows], ['read', P.read], ['move', P.move], ['hold', P.hold],
      ];
      let acc = 0;
      for (const [name, dur] of marks) {
        if (local < acc + dur || name === 'hold') { phase = name; pk = dur ? clamp((local - acc) / dur) : 1; break; }
        acc += dur;
      }
      u = phase === 'move' ? pk : phase === 'hold' ? 1 : 0;
    } else {
      step = cp.steps[0];
    }
    return { step, phase, pk, u };
  }

  // The four beats of every step: 0 labels (who's who) · 1 arrows (the plan) · 2 movement · 3 outcome
  const BEAT_OF = { intro: 0, stepIn: 0, arrows: 1, read: 2, move: 2, hold: 3, outro: 3 };
  // start time of a beat within a step
  function beatStart(step, beat) {
    const P = step.phases;
    return step.start + [0, P.stepIn, P.stepIn + P.arrows, P.stepIn + P.arrows + P.read + P.move][beat];
  }

  // Bare mode: just the pitch, with a slim strip underneath for the progress bar and the logo
  const BARE = { m: 12, gap: 20, strip: 34 };
  const BARE_W = PITCH.w + 2 * BARE.m;
  const bareH = clip => (clip.pitchH || PITCH.h) + BARE.m + BARE.gap + BARE.strip;   // clip.pitchH: a shorter pitch

  function drawDim(ctx, d) {
    const [x1, y1] = toPx(d.a), [x2, y2] = toPx(d.b);
    const ang = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(ang) * 6, ny = Math.cos(ang) * 6;
    ctx.save();
    ctx.strokeStyle = 'rgba(22,53,31,0.45)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.moveTo(x1 - nx, y1 - ny); ctx.lineTo(x1 + nx, y1 + ny); ctx.moveTo(x2 - nx, y2 - ny); ctx.lineTo(x2 + nx, y2 + ny);
    ctx.stroke();
    ctx.font = `700 14px ${FONT}`;
    const w = ctx.measureText(d.label).width + 12, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    roundRect(ctx, mx - w / 2, my - 10, w, 20, 10); ctx.fillStyle = C.pitch; ctx.fill();
    ctx.fillStyle = 'rgba(22,53,31,0.75)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(d.label, mx, my + 1);
    ctx.restore();
  }

  // ---------- main frame render ----------
  // clip.pitchH (px, default 600) draws a shorter pitch; player positions keep the same 0..75 units
  function render(ctx, cp, session, t, opts) {
    const h = PITCH.h;
    if (cp.clip.pitchH) PITCH.h = cp.clip.pitchH;
    try { renderFrame(ctx, cp, session, t, opts); } finally { PITCH.h = h; }
  }
  function renderFrame(ctx, cp, session, t, opts) {
    const bare = !!(opts && opts.bare);
    setPlayerScale(cp.clip.playerScale);
    const clip = cp.clip;
    t = clamp(t, 0, cp.duration);

    ctx.save();
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);
    if (bare) ctx.translate(BARE.m - PITCH.x, BARE.m - PITCH.y);
    else drawHeader(ctx, session, clip);
    drawPitch(ctx, cp.solo ? [] : clip.goals, clip.goalScale, clip.marks, clip.arc, clip.plain);
    // a line of cones: clip.cones = [{ at: [x, y], color }]
    (clip.cones || []).forEach(c => {
      const [cx, cy] = toPx(c.at);
      ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy - 8); ctx.lineTo(cx + 7, cy + 6); ctx.lineTo(cx - 7, cy + 6); ctx.closePath();
      ctx.fillStyle = c.color || '#e5b52b'; ctx.fill();
      // optional number / letter beside the cone: cones: [{ at, label: '1' }]
      if (c.label) {
        ctx.font = '700 15px ' + FONT; ctx.fillStyle = 'rgba(22,53,31,0.75)'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(String(c.label), cx - 10, cy + 1);
      }
      ctx.restore();
    });
    // mannequins (training dummies) to play around or through: clip.mannequins = [[x, y], ...]
    (clip.mannequins || []).forEach(([mx, my]) => {
      const [x, y] = toPx([mx, my]);
      ctx.save();
      ctx.fillStyle = '#e5b52b'; ctx.strokeStyle = '#8a6a12'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(x, y + 9, 9, 3.5, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(22,53,31,0.18)'; ctx.fill();
      ctx.fillStyle = '#e5b52b';
      roundRect(ctx, x - 6, y - 8, 12, 17, 5); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y - 13, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    // small goals anywhere on the pitch: clip.miniGoals = [{ at: [x, y], angle }] (angle in degrees, 0 = facing down the screen)
    (clip.miniGoals || []).forEach(g => {
      const [gx, gy] = toPx(g.at);
      ctx.save(); ctx.translate(gx, gy); ctx.rotate((g.angle || 0) * Math.PI / 180);
      drawGoal(ctx, 0, 0, g.scale || 0.75);
      ctx.restore();
    });
    // measurements: clip.dims = [{ a: [x, y], b: [x, y], label: '20 yds' }] in pitch units
    (clip.dims || []).forEach(d => drawDim(ctx, d));
    // Which segment are we in?
    const { step, phase, pk, u } = locate(cp, t);
    const def = step.def;
    if (cp.juggle) drawJuggleScene(ctx, cp, step, phase, pk);
    else if (cp.skill) drawSkillScene(ctx, cp, step, phase, pk);
    else if (cp.solo) drawSoloScene(ctx, cp, step, phase, pk);
    else {
    // marked practice areas: clip.areas = [{ x, y, w, h }] in pitch units, cones at the corners
    (clip.areas || []).forEach(a => {
      const [x1, y1] = toPx([a.x, a.y]), [x2, y2] = toPx([a.x + a.w, a.y + a.h]);
      ctx.save();
      ctx.fillStyle = a.fill || 'rgba(22,53,31,0.06)';   // e.g. fill: 'rgba(240,205,110,0.4)' for a coloured box
      ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
      ctx.strokeStyle = 'rgba(22,53,31,0.25)'; ctx.lineWidth = 1.5; ctx.setLineDash(a.fill ? [] : [6, 6]);
      ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
      ctx.setLineDash([]);
      [[x1, y1], [x2, y1], [x1, y2], [x2, y2]].forEach(([cx, cy]) => {
        ctx.beginPath(); ctx.moveTo(cx, cy - 7); ctx.lineTo(cx + 6, cy + 5); ctx.lineTo(cx - 6, cy + 5); ctx.closePath();
        ctx.fillStyle = a.cone || '#e5b52b'; ctx.fill();
      });
      ctx.restore();
    });


    // straight cone lines in any shape (e.g. hexagons): clip.edges = [{ a: [x, y], b: [x, y], dash }] in pitch units;
    // a cone sits at every corner
    if (clip.edges) {
      const corners = {};
      clip.edges.forEach(e => {
        const a = toPx(e.a), b = toPx(e.b);
        ctx.save();
        ctx.strokeStyle = 'rgba(22,53,31,0.4)'; ctx.lineWidth = 2.5; ctx.setLineDash(e.dash ? [10, 8] : []);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        ctx.restore();
        [a, b].forEach(p => { corners[Math.round(p[0]) + ',' + Math.round(p[1])] = p; });
      });
      // optional label on a line: { label: 'OFFSIDE LINE', labelAt: 0.85 } (fraction along the line)
      clip.edges.filter(e => e.label).forEach(e => {
        const a = toPx(e.a), b = toPx(e.b), k = e.labelAt != null ? e.labelAt : 0.5;
        const mx = a[0] + (b[0] - a[0]) * k, my = a[1] + (b[1] - a[1]) * k;
        ctx.save();
        ctx.font = `700 13px ${FONT}`;
        const w = ctx.measureText(e.label).width + 14;
        roundRect(ctx, mx - w / 2, my - 10, w, 20, 10); ctx.fillStyle = C.pitch; ctx.fill();
        ctx.strokeStyle = 'rgba(22,53,31,0.4)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = 'rgba(22,53,31,0.8)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(e.label, mx, my + 1);
        ctx.restore();
      });
      Object.values(corners).forEach(([cx, cy]) => {
        ctx.beginPath(); ctx.moveTo(cx, cy - 7); ctx.lineTo(cx + 6, cy + 5); ctx.lineTo(cx - 6, cy + 5); ctx.closePath();
        ctx.fillStyle = '#e5b52b'; ctx.fill();
      });
    }

    const showStepFx = phase !== 'intro' && phase !== 'outro';
    const fxAlpha = phase === 'stepIn' ? pk : 1;

    // each player's area, in their colour: def.halves = [{ x, y, w, h, color, label, labelAt: [x, y], soft }] in pitch units
    if (showStepFx && def.halves) {
      def.halves.forEach(z => {
        const [x1, y1] = toPx([z.x, z.y]), [x2, y2] = toPx([z.x + z.w, z.y + z.h]);
        ctx.save();
        roundRect(ctx, PITCH.x, PITCH.y, PITCH.w, PITCH.h, 10); ctx.clip();
        ctx.globalAlpha = fxAlpha * (z.soft ? 0.12 : 0.22);
        ctx.fillStyle = z.color; ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
        ctx.globalAlpha = fxAlpha * (z.soft ? 0.5 : 0.9);
        ctx.strokeStyle = z.color; ctx.lineWidth = z.soft ? 2 : 3.5; ctx.setLineDash([10, 7]);
        ctx.strokeRect(x1 + 2, y1 + 2, x2 - x1 - 4, y2 - y1 - 4);
        ctx.restore();
        if (z.label) {
          const [lx, ly] = toPx(z.labelAt || [z.x + z.w / 2, z.y + 5]);
          ctx.save(); ctx.globalAlpha = fxAlpha;
          ctx.font = `800 15px ${FONT}`;
          const w = ctx.measureText(z.label).width + 18;
          roundRect(ctx, lx - w / 2, ly - 12, w, 24, 12); ctx.fillStyle = z.color; ctx.fill();
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(z.label, lx, ly + 1);
          ctx.restore();
        }
      });
    }
    // guide lines, e.g. the middle line a winger shouldn't cross: def.lines = [{ a: [x, y], b: [x, y], label, labelAt: [x, y] }]
    if (showStepFx && def.lines) {
      def.lines.forEach(l => {
        const a = toPx(l.a), b = toPx(l.b);
        ctx.save(); ctx.globalAlpha = fxAlpha;
        ctx.strokeStyle = l.color || C.accent; ctx.lineWidth = 4; ctx.setLineDash([14, 9]);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        ctx.setLineDash([]);
        if (l.label) {
          const [lx, ly] = toPx(l.labelAt || lerpP(l.a, l.b, 0.5));
          ctx.font = `800 14px ${FONT}`;
          const w = ctx.measureText(l.label).width + 18;
          roundRect(ctx, lx - w / 2, ly - 12, w, 24, 12); ctx.fillStyle = l.color || C.accent; ctx.fill();
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(l.label, lx, ly + 1);
        }
        ctx.restore();
      });
    }

    // string between defenders
    const stringIds = def.string !== undefined ? def.string : clip.string;
    if (stringIds && phase !== 'intro') {
      drawString(ctx, stringIds.map(id => playerPos(step, id, u)), showStepFx ? 1 : 0.8);
    }

    // passing lanes
    if (showStepFx && def.lanes) {
      const laneAlpha = phase === 'move' ? pk : phase === 'hold' ? 1 : 0;
      def.lanes.forEach(l => {
        const a = l.blocked === 'start' ? 1 : laneAlpha;
        drawLane(ctx, playerPos(step, l.from, u), playerPos(step, l.to, u), !!l.blocked, a);
      });
    }

    // arrows
    if (showStepFx && !def.noArrows) {
      const arrows = [];
      (def.moves || []).forEach(m => {
        if (m.arrow === false) return;
        const from = step.startState.pos[m.id];
        arrows.push({ pts: trimPath([from].concat(m.path || [m.to]), R_U + 0.6, R_U + 0.6), style: ARROW_STYLE.run, order: m.start || 0 });
      });
      if (def.passes2 && def.passes2.length && step.startState.ball2) {
        const s2 = ball2Step(step);
        passSeq(cp, s2).forEach((g, i) => {
          if (!g.from) return;
          const a = playerPos(step, g.from, g.s), b = playerPos(step, g.to, g.e);
          arrows.push({ pts: trimPath([a, b], R_U + 1, R_U + 1.2), style: { color: teamColor(cp, cp.team[g.from]), width: 3, dash: [9, 7], head: 13 }, order: -1 + i * 0.01 });
        });
      }
      if (def.passes3 && def.passes3.length && step.startState.ball3) {
        const s3 = ball2Step(step, 3);
        passSeq(cp, s3).forEach((g, i) => {
          if (!g.from) return;
          const a = playerPos(step, g.from, g.s), b = playerPos(step, g.to, g.e);
          arrows.push({ pts: trimPath([a, b], R_U + 1, R_U + 1.2), style: { color: teamColor(cp, cp.team[g.from]), width: 3, dash: [9, 7], head: 13 }, order: -1 + i * 0.01 });
        });
      }
      if (def.passes && def.passes.length) {
        passSeq(cp, step).forEach((g, i) => {
          if (!g.from) return;
          const a = playerPos(step, g.from, g.s), b = playerPos(step, g.to, g.e);
          const col = teamColor(cp, cp.team[g.from]);
          arrows.push({ pts: trimPath(g.loft ? loftArc(a, b, g.loft) : [a, b], R_U + 1, R_U + 1.2), style: { color: col, width: 3, dash: [9, 7], head: 13 }, order: -1 + i * 0.01 });
        });
      }
      if (def.ball && def.ball.arrow !== false) {
        const s = def.ball.start != null ? def.ball.start : 0;
        const e = def.ball.end != null ? def.ball.end : 0.4;
        if (def.ball.pass) {
          const owner = step.startState.ball.owner;
          const a = owner ? playerPos(step, owner, s) : step.startState.ball.at;
          const b = playerPos(step, def.ball.pass, e);
          arrows.push({ pts: trimPath([a, b], R_U + 1, R_U + 1.2), style: owner && cp.team[owner] === 'd' ? ARROW_STYLE.passD : ARROW_STYLE.pass, order: -1 });
        } else if (def.ball.to) {
          const a0 = ballStartPos(cp, step, s);
          const pts = def.ball.bend || def.ball.loft ? curvePts(a0, def.ball.to, def.ball.bend, def.ball.loft) : [a0, def.ball.to];
          arrows.push({ pts: trimPath(pts, 1.2, 1.4), style: ARROW_STYLE.loose, order: -1 });
        }
      }
      arrows.sort((a, b) => a.order - b.order);
      const n = arrows.length;
      arrows.forEach((ar, i) => {
        let prog = 0, alpha = 1;
        if (phase === 'arrows') {
          const slot = 1 / (n + 0.6);
          prog = clamp((pk - i * slot * 0.6) / (slot * 1.6));
        } else if (phase === 'stepIn') {
          prog = 0;
        } else {
          prog = 1;
          if (phase === 'move') alpha = 1 - 0.65 * clamp(pk / 0.3);
          if (phase === 'hold') alpha = 0.35 * (1 - clamp(pk / 0.6));
        }
        drawArrow(ctx, ar.pts, prog, alpha, ar.style);
      });
    }

    // shot line: dotted line from the ball to the goal it threatens
    if (showStepFx && def.shot) {
      const a = phase === 'move' ? clamp((pk - 0.5) / 0.4) : phase === 'hold' ? 1 : 0;
      if (a > 0) drawShotLine(ctx, ballPos(cp, step, u), def.shot, a);
    }

    // highlighted zones, e.g. the "pocket" behind their midfield
    if (showStepFx && def.zones) {
      def.zones.forEach(z => {
        const [zx, zy] = toPx(z.at), r = z.r * ((PITCH.w - 2 * PITCH.pad) / PITCH.uw);
        ctx.save();
        ctx.globalAlpha = fxAlpha;
        ctx.beginPath(); ctx.arc(zx, zy, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(240, 196, 70, 0.35)'; ctx.fill();
        if (z.label) {
          ctx.fillStyle = '#7a5a00'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
          ctx.fillText(z.label.toUpperCase(), zx, zy - r + 16);
        }
        ctx.restore();
      });
    }

    // tags & effects (under players)
    const tags = showStepFx ? def.tags || {} : {};
    const time = t;
    Object.keys(tags).forEach(id => {
      const p = playerPos(step, id, u);
      if (tags[id] === 'SPLASH') drawSplashRings(ctx, p, time, fxAlpha);
      if (tags[id] === 'DANGER') drawDanger(ctx, p, time, fxAlpha);
    });
    // clip.tagFlash: a quick ring when a player's label changes from the step before (e.g. ATTACKER → DEFENDER)
    const prevTags = clip.tagFlash && step.index > 0 ? cp.steps[step.index - 1].def.tags || {} : {};
    if (clip.tagFlash && (phase === 'stepIn' || phase === 'arrows')) {
      const k = clamp((t - step.start) / 0.9);
      Object.keys(tags).forEach(id => {
        if (!prevTags[id] || prevTags[id] === tags[id] || k >= 1) return;
        const [x, y] = toPx(playerPos(step, id, u));
        ctx.save();
        ctx.globalAlpha = 1 - k;
        ctx.strokeStyle = C.accent; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(x, y, R_PX + 4 + k * 26, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      });
    }

    // players
    // balls waiting at players' feet, and finished balls (e.g. in the net)
    const st = phase === 'outro' ? cp.finalState : step.startState;
    (st.spent || []).forEach(b => drawBall(ctx, b));
    clip.players.forEach(p => { if (p.ball && !(st.used || []).includes(p.id)) drawBall(ctx, attached(cp, step, p.id, u)); });
    // faded players (p.dim); a step can change it from then on with dim: { id: true|false } (e.g. players rotating in)
    const dimOf = p => cp.steps.reduce((d, st) => (st.index <= step.index && st.def.dim && p.id in st.def.dim ? st.def.dim[p.id] : d), !!p.dim);
    // a step can change a player's team colour with team: { id: 'o' } (e.g. players swapping roles); it fades over their move
    const colorOf = p => {
      let team = p.team, next = null;
      cp.steps.forEach(st => {
        if (!st.def.team || !(p.id in st.def.team)) return;
        if (st.index < step.index || phase === 'outro') team = st.def.team[p.id];
        else if (st.index === step.index) next = st.def.team[p.id];
      });
      if (!next) return teamColor(cp, team);
      const m = (step.def.moves || []).find(mm => mm.id === p.id);
      const k = m ? clamp((u - (m.start != null ? m.start : 0)) / ((m.end != null ? m.end : 1) - (m.start != null ? m.start : 0))) : u;
      return mixHex(teamColor(cp, team), teamColor(cp, next), k);
    };
    clip.players.forEach(p => drawPlayer(ctx, playerPos(step, p.id, u), p.team, dimOf(p) ? 0.4 : 1, p.label, colorOf(p)));
    // ball
    if (clip.ball) {
      const bp = ballPos(cp, step, u), lift = ballLift(cp, step, u);
      if (lift > 0.2) {
        // shadow on the ground, ball up in the air (a little bigger the higher it goes)
        const [sx, sy] = toPx(bp);
        ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.ellipse(sx, sy + 3, 8, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        drawBall(ctx, [bp[0], bp[1] - lift], 1 + Math.min(lift, 15) * 0.025);
      } else drawBall(ctx, bp);
    }
    if (clip.ball2 && step.startState.ball2) drawBall(ctx, ballPos(cp, ball2Step(step), u));
    if (clip.ball3 && step.startState.ball3) drawBall(ctx, ballPos(cp, ball2Step(step, 3), u));
    // tags on top
    // labels sit below defenders, above everyone else; clip.tagPlace 'auto': above, unless near the top edge
    Object.keys(tags).forEach(id => {
      const p = playerPos(step, id, u);
      const kept = prevTags[id] === tags[id];   // with tagFlash, an unchanged label stays put instead of fading in again
      drawTag(ctx, p, tags[id], kept ? 1 : fxAlpha, clip.tagPlace === 'auto' ? p[1] < 10 : clip.tagPlace === 'swap' ? cp.team[id] === 'a' : cp.team[id] === 'd');
    });

    }   // end of the pitch scene

    if (bare) {
      // fade in from and out to the forest frame, so the loop restarts cleanly
      const fade = Math.max(1 - clamp(t / 0.5), clamp((t - (cp.duration - 0.5)) / 0.5));
      if (fade > 0) {
        ctx.save(); ctx.globalAlpha = fade; ctx.fillStyle = C.bg;
        ctx.fillRect(PITCH.x - BARE.m, PITCH.y - BARE.m, BARE_W, PITCH.h + BARE.m + BARE.gap); ctx.restore();
      }
      ctx.restore();
      drawBareStrip(ctx, cp, t);
      return;
    }

    // intro overlay on the pitch
    if (phase === 'intro') {
      const a = 1 - clamp((t - (cp.timing.intro - 0.7)) / 0.7);
      ctx.save();
      ctx.globalAlpha = a;
      roundRect(ctx, PITCH.x, PITCH.y, PITCH.w, PITCH.h, 10);
      ctx.fillStyle = C.overlay;
      ctx.fill();
      drawLogo(ctx, PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2 - 130, 34, 'center');
      ctx.textAlign = 'center';
      ctx.fillStyle = C.muted;
      ctx.font = `600 20px ${FONT}`;
      ctx.fillText((clip.kicker || '').toUpperCase(), PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2 - 50);
      ctx.fillStyle = C.accent;
      // long titles shrink to fit the pitch (short ones stay at 54px)
      let ts = 54;
      do { ctx.font = `800 ${ts}px ${FONT}`; ts -= 2; } while (ts > 30 && ctx.measureText(clip.title.toUpperCase()).width > PITCH.w - 40);
      ctx.fillText(clip.title.toUpperCase(), PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2 + 10);
      ctx.fillStyle = C.text;
      ctx.font = `500 22px ${FONT}`;
      ctx.fillText(clip.tagline || '', PITCH.x + PITCH.w / 2, PITCH.y + PITCH.h / 2 + 52);
      ctx.restore();
    }

    // caption panel. A real-time run-through at the end (steps with noArrows) counts as one step.
    const isRT = s => !!(s.def && s.def.noArrows);
    const nWalk = cp.steps.filter(s => !isRT(s)).length;
    const n = nWalk + (cp.steps.some(isRT) ? 1 : 0);
    const dotIndex = s => (isRT(s) ? n - 1 : cp.steps.slice(0, s.index).filter(x => !isRT(x)).length);
    if (phase === 'intro') {
      drawPanel(ctx, {
        kicker: clip.kicker, title: clip.title.toUpperCase(), lines: clip.intro || [], bullet: '•',
        alpha: clamp(t / 0.6), keyPhrase: clip.keyPhrase, stepDots: { count: n, active: -1 },
      });
    } else if (phase === 'outro') {
      drawPanel(ctx, {
        kicker: 'Remember', title: clip.summaryTitle || 'KEY POINTS', lines: clip.summary || [], bullet: '✓',
        alpha: clamp((t - cp.outroStart) / 0.6), keyPhrase: clip.keyPhrase, stepDots: { count: n, active: n },
      });
    } else {
      drawPanel(ctx, {
        kicker: isRT(step) ? `${clip.title} · In real time` : `${clip.title} · Step ${dotIndex(step) + 1} of ${n}`, title: def.title, lines: def.text || [], bullet: '•',
        alpha: phase === 'stepIn' && !(isRT(step) && step.index > 0 && isRT(cp.steps[step.index - 1])) ? pk : 1, keyPhrase: def.keyPhrase || clip.keyPhrase,
        stepDots: { count: n, active: dotIndex(step) },
      });
    }

    drawProgress(ctx, cp, t);
    ctx.restore();
  }

  // ---------- public player ----------
  class DrillPlayer {
    constructor(canvas, session, clip, opts = {}) {
      this.canvas = canvas;
      this.session = session;
      this.scale = opts.scale || 1;
      this.bare = !!opts.bare;
      canvas.width = (this.bare ? BARE_W : W) * this.scale;
      canvas.height = (this.bare ? bareH(clip) : H) * this.scale;
      this.ctx = canvas.getContext('2d');
      this.load(clip);
    }
    load(clip) {
      this.clip = clip;
      this.cp = compile(clip);
      this.duration = this.cp.duration;
      this.t = 0;
      this.draw();
    }
    // start time of each step (useful for "next step" buttons)
    get stepStarts() { return this.cp.steps.map(s => s.start); }
    // which of the four beats (0 labels · 1 arrows · 2 movement · 3 outcome) is showing, and in which step
    beatAt(t = this.t) { const L = locate(this.cp, t); return { step: L.step.index, beat: BEAT_OF[L.phase], phase: L.phase }; }
    beatStart(stepIndex, beat) { return beatStart(this.cp.steps[stepIndex], beat); }
    renderAt(t) { this.t = t; this.draw(); }
    draw() {
      this.ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
      render(this.ctx, this.cp, this.session, this.t, { bare: this.bare });
    }
  }

  // Override colours, e.g. DrillEngine.setTheme({ accent: '#22c55e', attack: '#f59e0b' })
  const setTheme = theme => Object.assign(C, theme);
  // a feet-view (solo) clip at time t: ball and feet in feet-view units, the active touch (for Roots in the Minis panel)
  function soloAt(cp, t) {
    if (!cp || !cp.solo || cp.juggle || cp.skill) return null;
    const L = locate(cp, t);
    if (!L.step) return null;
    const st = soloState(L.step, L.phase, L.pk);
    return { ball: st.ball, feet: st.feet, active: st.active, touch: st.touch || null, home: L.step.home, phase: L.phase };
  }

  global.DrillEngine = { DrillPlayer, compile, setTheme, soloAt, WIDTH: W, HEIGHT: H };
})(typeof window !== 'undefined' ? window : globalThis);
