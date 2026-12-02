/*
 * SESSION (DRAFT): Up, Back, Through (Attacking · passing)
 * From the owner's own session plan. draft: true keeps it off the site until approved (index.html?drafts#up-back-through).
 *
 * Six cones in a hexagon, a player on each, extra players queue at the start (base) cone.
 * Clip 1: pass round the layout and follow your pass (to the next cone; at the base, the back of the queue).
 * Clip 2 (progression 1): up, back, through. Receive OUTSIDE the cone (keeps the lane open), soft set INSIDE, a team-mate
 *   joins in and plays a firm pass that misses a player out; the player missed out stays wide, then joins in. After your
 *   firm pass, move on to the next cone. The chain keeps going round (no waiting for a full lap).
 * Clip 3 (progression 2): a red cone at points A and B makes a gate with the green cone. The receiver moves outside the
 *   red cone, sets it back, and the return pass (the one-two) is played through the gate. Then carry on as clip 2.
 * Players follow in flow: the jog starts as the ball leaves and carries on through the next pass.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  const CENTRE = [50, 40];
  const CONES = { B: [50, 63], LR: [68, 51.5], UR: [68, 28.5], T: [50, 17], UL: [32, 28.5], LL: [32, 51.5] };
  const RING = ['B', 'LR', 'UR', 'T', 'UL', 'LL'];
  const NEXT = { B: 'LR', LR: 'UR', UR: 'T', T: 'UL', UL: 'LL', LL: 'B' };
  const RED = { A: [76, 57.5], B: [24, 23] };              // red cones: with the green cone they make a gate (progression 2)

  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const len = a => Math.hypot(a[0], a[1]);
  const unit = a => mul(a, 1 / (len(a) || 1));
  const r1 = p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
  const lerp = (a, b, k) => add(a, mul(sub(b, a), k));

  const outDir = k => unit(sub(CONES[k], CENTRE));
  const stand = k => r1(add(CONES[k], mul(outDir(k), 4)));
  // base queue (start cone)
  const QUEUE = [stand('B'), [55, 69.5], [60, 72]];
  // waiting beside a cone (after following your pass), on the side of the next cone: out of the way
  const waitAt = k => r1(add(add(CONES[k], mul(outDir(k), 3.5)), mul(unit(sub(CONES[NEXT[k]], CONES[k])), 3)));
  // sharp movement off the cone, OUTSIDE it, a little towards the ball: opens the lane, sees passer and next player
  const outAt = (k, from) => r1(add(add(CONES[k], mul(outDir(k), 8)), mul(unit(sub(from, CONES[k])), 2.2)));
  // join in: move inside the cone onto a set, facing the next pass
  const inAt = (k, next) => r1(add(add(CONES[k], mul(unit(sub(CENTRE, CONES[k])), 4)), mul(unit(sub(next, CONES[k])), 2)));
  // a little check off the cone first (separation, like losing a defender)
  const checkAt = (pos, from) => r1(add(pos, mul(unit(sub(pos, from)), 2)));

  let OBST = Object.values(CONES);
  // a run that would go over a cone goes round it
  function route(a, b) {
    for (const c of OBST) {
      const d = sub(b, a), L2 = d[0] * d[0] + d[1] * d[1];
      if (!L2) continue;
      const tt = Math.max(0, Math.min(1, ((c[0] - a[0]) * d[0] + (c[1] - a[1]) * d[1]) / L2));
      const p = add(a, mul(d, tt));
      if (len(sub(p, c)) < 3 && tt > 0.02 && tt < 0.98) {
        let side = sub(p, c);
        if (len(side) < 0.3) side = [-d[1], d[0]];
        return [r1(add(c, mul(unit(side), 3.6))), b];
      }
    }
    return [b];
  }
  const pathLen = (a, pts) => { let L = 0, p = a; pts.forEach(q => { L += len(sub(q, p)); p = q; }); return L; };
  // the point a given distance along a path
  function along(a, pts, d) {
    let p = a;
    for (const q of pts) {
      const s = len(sub(q, p));
      if (d <= s) return { pts: pts.slice(0, pts.indexOf(q)).concat([r1(lerp(p, q, d / (s || 1)))]), done: false };
      d -= s; p = q;
    }
    return { pts, done: true };
  }

  // pass weights: rhythm and tempo. Soft set = slower ball, firm = quick ball.
  const WEIGHT = {
    pass: { start: 0.32, end: 0.74 },
    set: { start: 0.22, end: 0.84 },
    firm: { start: 0.32, end: 0.58 },
  };
  const JOG = 13;          // how far a player following their pass jogs in one step (units): realistic, not a sprint

  /*
   * State: occ[ring] = ids at that cone (first = the active player), pos, goal (where a follower is jogging to).
   * Entries are written by CONE (ring), not by player, so players can rotate:
   *   f, t        passer and receiver cones
   *   kind        pass | set | firm
   *   recv        'out' (default: check, then a sharp move outside the cone) | 'in' (join in onto a set; needs next) |
   *               'stay' (no move) | 'at' with at: [x, y]
   *   done        the passer has finished: follows the pass on to the next cone (base cone: back of the queue)
   *   tags        { cone: 'WORD' } ; title, text, timing
   */
  function makeState(extraAtBase) {
    const st = { occ: {}, pos: {}, goal: {}, players: [] };
    RING.forEach((k, i) => {
      const id = 'p' + i;
      st.occ[k] = [id];
      st.pos[id] = stand(k);
    });
    for (let q = 1; q <= extraAtBase; q++) { const id = 'q' + q; st.occ.B.push(id); st.pos[id] = QUEUE[q]; }
    Object.keys(st.pos).forEach(id => st.players.push({ id, team: 'a', x: st.pos[id][0], y: st.pos[id][1] }));
    return st;
  }

  function build(seq, st, realTime) {
    const steps = [];
    seq.forEach(e0 => {
      const e = e0.atFn ? Object.assign({}, e0, { at: e0.atFn(st) }) : e0;
      const w = WEIGHT[e.kind];
      const moves = [], moved = {};
      const tags = {};
      const fId = st.occ[e.f][0], tId = st.occ[e.t][0];
      Object.entries(e.tags || {}).forEach(([k, v]) => { tags[st.occ[k][0]] = v; });
      const from = st.pos[fId], cur = st.pos[tId];
      delete st.goal[tId];

      const recv = e.at ? 'at' : (e.recv || (e.kind === 'set' ? 'in' : 'out'));
      let target = cur;
      if (recv === 'out') {
        target = outAt(e.t, from);
        const chk = checkAt(cur, from);
        moves.push({ id: tId, path: route(cur, chk).concat(route(chk, target)), start: 0, end: Math.min(w.end - 0.06, w.start + 0.22), ease: 'out' });
        if (!tags[tId]) tags[tId] = 'SHARP MOVE';
      } else if (recv === 'in') {
        target = inAt(e.t, e.next);
        moves.push({ id: tId, path: route(cur, target), start: 0.12, end: w.end - 0.02 });
        if (!tags[tId]) tags[tId] = 'JOIN IN';
      } else if (recv === 'at') {
        target = e.at;
        moves.push({ id: tId, path: route(cur, target), start: 0, end: Math.min(w.end - 0.06, w.start + 0.24), ease: 'out' });
      }
      moved[tId] = true;
      st.pos[tId] = target;
      if (!tags[fId]) tags[fId] = { set: 'SOFT SET', firm: 'FIRM', pass: 'NICE WEIGHT' }[e.kind];

      // the passer has finished: off to the next cone, starting as the ball leaves
      let followStart = null;
      if (e.done) {
        st.occ[e.f].shift();
        const nk = NEXT[e.f];
        st.occ[nk].push(fId);
        followStart = w.start + 0.1;
        if (e.f === 'B') st.occ.B.forEach((id, i) => { if (len(sub(QUEUE[i], st.pos[id])) > 0.5) st.goal[id] = QUEUE[i]; });
        st.goal[fId] = nk === 'B' ? QUEUE[st.occ.B.length - 1] : waitAt(nk);
      }

      // everyone still jogging carries on (no waiting for the move to finish)
      Object.keys(st.goal).forEach(id => {
        if (moved[id]) return;
        const goal = st.goal[id], p = st.pos[id];
        if (len(sub(goal, p)) < 0.5) { delete st.goal[id]; return; }
        const start = id === fId ? followStart : 0;
        const full = route(p, goal);
        const room = JOG * (1 - start) * (realTime ? 0.8 : 1);
        const leg = along(p, full, room);
        const end = leg.done ? Math.min(1, start + (1 - start) * pathLen(p, full) / room) : 1;
        moves.push({ id, path: leg.pts, start, end: Math.max(end, start + 0.15), ease: leg.done ? 'out' : 'linear', arrow: id === fId });
        st.pos[id] = leg.pts[leg.pts.length - 1];
        if (leg.done) delete st.goal[id];
        if (id === fId && !tags[id]) tags[id] = 'FOLLOW';
      });

      const step = {
        title: e.title || '', text: e.text || [],
        timing: Object.assign({ move: 3 }, e.timing || {}),
        moves,
        passes: [{ to: tId, start: w.start, end: w.end }],
      };
      if (realTime) {
        Object.assign(step, {
          title: 'IN REAL TIME', text: realTime, noArrows: true,
          moves: moves.map(m => Object.assign({}, m, { arrow: false })),
          timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: (e.kind === 'set' ? 1.9 : 1.6) },
        });
      } else {
        step.tags = tags;
      }
      steps.push(step);
    });
    if (realTime && steps.length) steps[steps.length - 1].timing.hold = 2;
    return steps;
  }

  const RT = ['Now *in real time*.', '*Soft* set, *firm* through.', 'Follow your pass: keep it *flowing*.'];

  const baseClip = {
    plain: true,
    turnToPass: true,
    goals: [],
    facing: { a: -1 },
    legendTeams: [{ label: 'Players', color: '#2fbf7f' }],
    keyPhrase: { big: 'SOFT SET, FIRM THROUGH', small: 'Rhythm and tempo: move as the previous pass is played' },
  };
  const coneList = () => RING.map(k => ({ at: CONES[k] }));

  // ---------------- Clip 1: pass round the layout, follow your pass ----------------
  function clip1() {
    OBST = Object.values(CONES);
    const st = makeState(2);
    const lap = n => Array.from({ length: n }, (_, k) => ({ f: RING[k % 6], t: RING[(k + 1) % 6], kind: 'pass', done: true }));
    const texts = [
      { title: 'CHECK, THEN SHARP MOVE', text: ['Receiver: a little *check*...', '...then a *sharp movement* off the cone.', 'That makes *separation* (losing a defender).'], timing: { move: 3.6 } },
      { title: 'FOLLOW YOUR PASS', text: ['Pass, then *follow your pass*...', '...to the side of the next cone, out of the way.', 'Next player at the base *steps up*.'], tags: { UR: 'OPEN UP' }, timing: { move: 3.4 } },
      { title: 'OPEN UP', text: ['*Open your body*: see the passer...', '...*and* the next player.', 'Receive on the *back foot*.'], tags: { T: 'BACK FOOT' }, timing: { move: 3.2 } },
      { title: 'TIMING', text: ['Move as the *previous pass* is played.', 'Keep it *flowing*: no waiting.'], tags: { UL: 'TIME IT' }, timing: { move: 3 } },
      { title: 'KEEP IT MOVING', text: ['Check, *sharp move*, open up.', 'Find a *rhythm*.'], timing: { move: 2.8 } },
      { title: 'BACK TO THE BASE', text: ['Into the *base*: the next player goes.', 'The last passer joins the *back of the queue*.'], timing: { move: 2.8 } },
    ];
    const seq = lap(6).map((e, i) => Object.assign(e, texts[i]));
    const steps = [{
      title: 'THE SET-UP',
      text: ['Six cones, a player on each.', 'Extra players queue at the *base*.', 'Pass *round the layout*, then *follow your pass*.'],
    }].concat(build(seq, st));
    steps.push.apply(steps, build(lap(6), st, ['Now *in real time*.', 'Check, *sharp move*, open up, back foot.', 'Follow your pass: keep it *flowing*.']));

    return Object.assign({}, baseClip, {
      id: 'pass-and-follow',
      video: 'videos/up-back-through-1.mp4',
      kicker: 'Clip 1',
      title: 'Pass and Follow',
      tagline: 'Round the layout, follow your pass.',
      intro: ['Pass *round the layout*, then follow your pass.', 'Receiver: a little *check*, then a *sharp move* off the cone.', '*Open up*: see the passer and the next player.'],
      cones: coneList(),
      players: st.players,
      ball: { owner: 'p0' },
      keyPhrase: { big: 'CHECK, SHARP, OPEN UP', small: 'Separation, back foot, see the passer and the next player' },
      steps,
      summary: ['A little *check*, then a *sharp move* off the cone.', '*Open up* and receive on the *back foot*.', 'Follow your pass: keep it *flowing*.'],
    });
  }

  // ---------------- Clip 2: up, back, through ----------------
  const R = i => RING[((i % 6) + 6) % 6];
  function chain(i0, count) {
    const out = [];
    for (let i = i0; i < i0 + count; i++) {
      if (i === 0) { out.push({ f: 'B', t: 'LR', kind: 'pass' }); continue; }
      const j = Math.floor((i - 1) / 2);
      if (i % 2 === 1) out.push({ f: R(j + 1), t: R(j), kind: 'set', next: CONES[R(j + 2)] });
      else out.push({ f: R(j), t: R(j + 2), kind: 'firm', done: true, tags: { [R(j + 1)]: 'STAY WIDE' } });
    }
    return out;
  }

  function clip2() {
    OBST = Object.values(CONES);
    const st = makeState(2);
    const texts = [
      { title: 'UP', text: ['Pass *up* to the next cone.', 'Receiver: check, then a *sharp move outside* the cone.', 'Outside keeps the *passing lane* open.'], timing: { move: 3.4 } },
      { title: 'BACK: A SOFT SET INSIDE', text: ['*Soft set*, first time, *inside*.', 'Your team-mate *joins in* onto it...', '...and plays the next pass.'], timing: { move: 3.6 } },
      { title: 'THROUGH: A FIRM PASS', text: ['*Firm pass* that *misses a player out*.', 'The player missed out *stays wide*.', 'Then *follow on* to the next cone.'], timing: { move: 3.2 } },
      { title: 'SET INSIDE AGAIN', text: ['Soft *set inside*.', 'The player missed out *joins in* onto it.', 'Next player at the base steps up.'], timing: { move: 3.6 } },
      { title: 'THROUGH AGAIN', text: ['*Firm* pass, miss a player out.', 'Then move on to the next cone.'], timing: { move: 3.2 } },
      { title: 'FIND A RHYTHM', text: ['Out to receive, *set inside*.', 'Soft, firm. Soft, firm.'], timing: { move: 3.4 } },
      { title: 'KEEP IT GOING', text: ['No waiting for a full lap.', 'It keeps going round: *set*, then *through*.'], timing: { move: 3.2 } },
    ];
    const seq = chain(0, texts.length).map((e, i) => Object.assign(e, texts[i]));
    const steps = [{
      title: 'THE SET-UP',
      text: ['Same six cones, extra players at the *base*.', 'Now: *up*, *back*, *through*.', 'After your firm pass, *move on* to the next cone.'],
    }].concat(build(seq, st));
    steps.push.apply(steps, build(chain(texts.length, 5), st, RT));

    return Object.assign({}, baseClip, {
      id: 'up-back-through',
      video: 'videos/up-back-through-2.mp4',
      kicker: 'Progression 1',
      title: 'Up, Back, Through',
      tagline: 'Soft set inside, firm pass through.',
      intro: ['Pass *up*: receive *outside* the cone.', 'A soft *set inside*: a team-mate joins in...', '...and plays a *firm pass* that misses a player out.'],
      cones: coneList(),
      players: st.players,
      ball: { owner: 'p0' },
      steps,
      summary: ['Receive *outside* the cone: lanes stay open.', '*Soft* set inside: a team-mate *joins in*.', '*Firm* pass through, then *move on*.'],
    });
  }

  // ---------------- Clip 3: gates at A and B, one-two through the gate ----------------
  function clip3() {
    OBST = Object.values(CONES).concat([RED.A, RED.B]);
    const st = makeState(2);
    const outsideRed = (red, green) => r1(add(red, mul(unit(sub(red, green)), 3.6)));
    const beyondGate = (red, green, fromPos) => { const m = lerp(red, green, 0.5); return r1(add(m, mul(unit(sub(m, fromPos)), 6.5))); };
    const A1 = outsideRed(RED.A, CONES.LR), A2 = beyondGate(RED.A, CONES.LR, stand('B'));
    const B1 = outsideRed(RED.B, CONES.UL);
    const beyondA = st2 => beyondGate(RED.A, CONES.LR, st2.pos[st2.occ.B[0]]);
    const beyondB = st2 => beyondGate(RED.B, CONES.UL, st2.pos[st2.occ.T[0]]);
    // one full lap: one-two at gate A, up / back / through to the top, one-two at gate B, up / back / through to the base.
    // Everyone moves on one cone once they have done their bit (in flow, not at the end).
    const lap = () => [
      { f: 'B', t: 'LR', kind: 'pass', at: A1, tags: { LR: 'OUTSIDE' },
        title: 'GATE A', text: ['The red cone makes a *gate*.', 'Receiver moves *outside the red cone*.'], timing: { move: 3.4 } },
      { f: 'LR', t: 'B', kind: 'set', recv: 'stay',
        title: 'SET IT BACK', text: ['*Soft set* back...'], timing: { move: 3.2 } },
      { f: 'B', t: 'LR', kind: 'firm', atFn: beyondA, done: true, tags: { LR: 'RUN ONTO IT', B: 'ONE-TWO' },
        title: 'ONE-TWO THROUGH THE GATE', text: ['...then the one-two *through the gate*.', 'Receiver *spins round* onto it.', 'Passer follows on.'], timing: { move: 3.6 } },
      { f: 'LR', t: 'UR', kind: 'pass',
        title: 'UP', text: ['Pass *up*: receive *outside* the cone.'], timing: { move: 3.2 } },
      { f: 'UR', t: 'LR', kind: 'set', next: CONES.T, done: true,
        title: 'SET BACK INSIDE', text: ['*Soft set inside*.', 'Team-mate *joins in* onto it.'], timing: { move: 3.6 } },
      { f: 'LR', t: 'T', kind: 'firm', done: true,
        title: 'THROUGH TO THE TOP', text: ['*Firm pass* to the top player.'], timing: { move: 3.2 } },
      { f: 'T', t: 'UL', kind: 'pass', at: B1, tags: { UL: 'OUTSIDE' },
        title: 'GATE B', text: ['Top player plays to the *next gate*.', 'Receiver moves *outside the red cone*.'], timing: { move: 3.4 } },
      { f: 'UL', t: 'T', kind: 'set', recv: 'stay',
        title: 'SET IT BACK', text: ['*Soft set* back...'], timing: { move: 3.2 } },
      { f: 'T', t: 'UL', kind: 'firm', atFn: beyondB, done: true, tags: { UL: 'RUN ONTO IT', T: 'ONE-TWO' },
        title: 'ONE-TWO THROUGH THE GATE', text: ['...the one-two *through the gate*.', 'Spin round onto it.'], timing: { move: 3.6 } },
      { f: 'UL', t: 'LL', kind: 'pass',
        title: 'UP', text: ['Pass *up*: receive *outside* the cone.'], timing: { move: 3.2 } },
      { f: 'LL', t: 'UL', kind: 'set', next: CONES.B, done: true,
        title: 'SET BACK INSIDE', text: ['*Soft set inside*.', 'Team-mate *joins in*.'], timing: { move: 3.6 } },
      { f: 'UL', t: 'B', kind: 'firm', done: true,
        title: 'THROUGH TO THE BASE', text: ['*Firm pass* to the base.', 'The next player goes again.'], timing: { move: 3.2 } },
    ];
    const steps = [{
      title: 'THE SET-UP',
      text: ['Same layout, plus two *red cones*: A and B.', 'With the green cone, each makes a *gate*.', 'One-two *through the gate*, then up, back, through.'],
      zones: [{ at: lerp(RED.A, CONES.LR, 0.5), r: 7 }, { at: lerp(RED.B, CONES.UL, 0.5), r: 7 }],
    }].concat(build(lap(), st));
    steps.push.apply(steps, build(lap(), st, ['Now *in real time*.', 'One-two through the gate, *up, back, through*.', 'Follow on: keep it *flowing*.']));

    return Object.assign({}, baseClip, {
      id: 'one-two-gates',
      video: 'videos/up-back-through-3.mp4',
      kicker: 'Progression 2',
      title: 'One-Two Gates',
      tagline: 'A one-two through the gate, then up, back, through.',
      intro: ['A *red cone* at A and B makes a *gate*.', 'Receive outside the red cone, *set it back*...', '...and the one-two goes *through the gate*.'],
      cones: coneList().concat([{ at: RED.A, color: '#e5484d' }, { at: RED.B, color: '#e5484d' }]),
      players: st.players,
      ball: { owner: 'p0' },
      steps,
      summary: ['Receive *outside the red cone*, set it back.', 'One-two *through the gate*: spin onto it.', 'Then *up, back, through*. Keep it flowing.'],
    });
  }

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'up-back-through',
    draft: true,
    title: 'Up, Back, Through',
    subtitle: 'Rhythm and tempo of passing',
    type: 'Technical',
    category: 'attacking',
    topics: ['Passing', 'Combination play'],
    squad: [8, 12],
    thumb: 'assets/thumbs/up-back-through.jpg',
    summary: 'Passing round six cones: pass and follow, then up, back, through (receive outside the cone, a soft set inside and a firm pass that misses a player out), then a one-two through a gate. Rhythm and tempo of passing and the timing of movements.',
    keyPhrase: 'Soft set, firm through',
    ages: { from: 11 },

    cards: [
      {
        title: 'Rhythm and tempo',
        lead: '*Soft* set back, *firm* pass through.',
        columns: [
          { heading: 'The set', items: ['First time, *soft*, *inside*', 'A team-mate *joins in* onto it', 'Easy to play first time'] },
          { heading: 'The through pass', items: ['*Firm*: miss a player out', 'Along the ground, on an angle', 'Change of tempo: soft, then firm'] },
        ],
        phrase: { big: 'SOFT SET, FIRM THROUGH', small: 'Find the rhythm: soft, firm, soft, firm' },
      },
      {
        title: 'Timing of movements',
        lead: 'Move as the *previous pass* is played.',
        columns: [
          { heading: 'Off the ball', items: ['A little *check*, then a *sharp movement* off the cone (separation)', 'Receive *outside* the cone: keeps the lane open', 'Move as the previous pass is played'] },
          { heading: 'On the ball', items: ['*Open up*: see the passer and the next player', 'Receive on the *back foot*', 'Talk: call for it'] },
        ],
      },
    ],
    keywords: [
      { word: 'Set (set back)', meaning: 'A soft, first-time pass back to the player who passed to you.' },
      { word: 'Up, back, through', meaning: 'Pass up, get a set back, then a firm pass forward that misses a player out.' },
      { word: 'One-two', meaning: 'Pass to a team-mate, run on, and get it straight back into your run.' },
      { word: 'Tempo', meaning: 'The speed of the passing. Changing it (soft, then firm) makes it hard to defend.' },
    ],
    training: {
      area: 'Six cones in a hexagon, about 10 to 12 yards apart (adjust for age).',
      players: '8 to 12 players: one on each cone and two or more extras queuing at the base (start) cone.',
      equipment: '6 cones, 2 different coloured cones for the gates, balls.',
      setup: [
        'Pass round the layout and follow your pass. The receiver makes a little check, then a sharp movement off the cone (separation, like losing a defender).',
        'Key points: sharp movement from the cone, open body shape (see the passer and the next player), back-foot first touch, move as the previous pass is played.',
        'Progression 1: up, back, through. Receive outside the cone (moving inside blocks the passing lane), set it inside, a team-mate joins in and plays a firm pass that misses a player out. Repeat: set, through.',
        'After your firm pass, move on to the next cone (from the last cone, join the back of the queue at the base). It keeps going round: no waiting for a full lap.',
        'Progression 2: a red cone at points A and B makes a gate with the green cone. The receiver moves outside the red cone, sets it back, and the one-two is played through the gate. Then carry on as progression 1.',
        'Mix up the direction.',
      ],
    },
    questions: [
      'When did you start your movement? As the previous pass was played?',
      'Was your set soft enough for your team-mate to play first time?',
      'Was the through pass firm enough?',
      'Could you see the next pass before the ball arrived?',
    ],

    clips: [clip1(), clip2(), clip3()],
  });
})();
