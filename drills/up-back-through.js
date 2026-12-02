/*
 * SESSION (DRAFT): Up, Back, Through (Attacking · passing)
 * From the owner's own session plan. draft: true keeps it off the site until approved (index.html?drafts#up-back-through).
 *
 * Six cones in a hexagon, a player on each (two at the start). Clip 1: pass round the layout and follow your pass.
 * Clip 2 (progression 1): up, back, through: pass up, a soft set back, then a firm pass that misses a player out; repeat.
 * Clip 3 (progression 2): two "gates" (points A and B) with an extra player: play a one-two there, then carry on as clip 2.
 * Focus: rhythm and tempo (soft set, firm through) and the timing of movements (move as the previous pass is played).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  const CENTRE = [50, 40];
  const CONES = { B: [50, 63], LR: [68, 51.5], UR: [68, 28.5], T: [50, 17], UL: [32, 28.5], LL: [32, 51.5] };
  const RING = ['B', 'LR', 'UR', 'T', 'UL', 'LL'];
  const GATE = { A: [80, 60], Bg: [16, 17] };            // red gate cones (progression 2)
  const ORANGE = '#e8913a';

  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const len = a => Math.hypot(a[0], a[1]);
  const unit = a => mul(a, 1 / (len(a) || 1));
  const r1 = p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];

  const OBST = Object.values(CONES).concat(Object.values(GATE));
  const outDir = k => unit(sub(CONES[k], CENTRE));
  const stand = k => r1(add(CONES[k], mul(outDir(k), 4)));              // beside the cone, before the movement
  // sharp movement off the cone, OUTSIDE it, a little towards the ball: opens the passing lane, sees passer and next player
  const outAt = (k, from) => r1(add(add(CONES[k], mul(outDir(k), 8)), mul(unit(sub(from, CONES[k])), 2.2)));
  // join in: move inside the cone onto a set, facing the next pass
  const inAt = (k, next) => r1(add(add(CONES[k], mul(unit(sub(CENTRE, CONES[k])), 4)), mul(unit(sub(next, CONES[k])), 2)));
  // a little check off the cone first (separation, like losing a defender)
  const checkAt = (pos, from) => r1(add(pos, mul(unit(sub(pos, from)), 2)));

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

  // pass weights: rhythm and tempo. Soft set = slower ball, firm = quick ball.
  const WEIGHT = {
    pass: { start: 0.32, end: 0.74 },
    set: { start: 0.22, end: 0.84 },
    firm: { start: 0.32, end: 0.58 },
    into: { start: 0.3, end: 0.62 },
  };

  /*
   * Builds steps from a list of passes. Each entry:
   *   f, t        passer and receiver ids
   *   kind        pass | set | firm | into
   *   recv        'out' (default: check, then sharp move off the cone, outside it) | 'in' (join in onto a set; needs next)
   *   next        [x, y]: where the receiver's next pass goes (for 'in')
   *   at          a set spot for the receiver instead
   *   run         [x, y]: passer runs on after the pass (one-two)
   *   follow      passer follows the pass to this spot
   *   home        ids that jog back beside their cone (no arrow)
   *   homeTo      [{ id, to }]: as home, to a new spot
   *   tags, title, text, timing
   */
  function build(seq, st, realTime) {
    const steps = [];
    seq.forEach(e0 => {
      let e = e0;
      const w = WEIGHT[e.kind];
      const moves = [];
      const tags = Object.assign({}, e.tags || {});
      const from = st.pos[e.f], cur = st.pos[e.t];
      const recv = e.at ? 'at' : (e.recv || (e.kind === 'set' ? 'in' : 'out'));
      let target;
      if (recv === 'out') {
        const k = (st.ring && st.ring[e.t]) || e.t;
        target = outAt(k, from);
        const chk = checkAt(cur, from);
        moves.push({ id: e.t, path: route(cur, chk).concat(route(chk, target)), start: 0, end: Math.min(w.end - 0.06, w.start + 0.22), ease: 'out' });
        if (!tags[e.t]) tags[e.t] = 'SHARP MOVE';
      } else if (recv === 'in') {
        target = inAt((st.ring && st.ring[e.t]) || e.t, e.next);
        moves.push({ id: e.t, path: route(cur, target), start: 0.12, end: w.end - 0.02 });
        if (!tags[e.t]) tags[e.t] = 'JOIN IN';
      } else {
        target = e.at;
        if (len(sub(target, cur)) > 0.8) moves.push({ id: e.t, path: route(cur, target), start: 0, end: Math.min(w.end - 0.06, w.start + 0.2), ease: 'out' });
      }
      st.pos[e.t] = target;
      if (e.run) {
        moves.push({ id: e.f, path: route(from, e.run), start: w.start + 0.02, end: Math.min(1, w.end + 0.05) });
        st.pos[e.f] = e.run;
      }
      if (e.follow === 'auto') {
        // stand beside the next cone, on the far side from where the receiver went
        const c = CONES[e.followRing];
        e = Object.assign({}, e, { follow: r1(add(add(c, mul(outDir(e.followRing), 3)), mul(unit(sub(c, from)), 3.2))) });
      }
      if (e.follow) {
        moves.push({ id: e.f, path: route(from, e.follow), start: w.start + 0.15, end: 1 });
        st.pos[e.f] = e.follow;
        st.home[e.f] = e.follow;
        if (e.followRing) st.ring[e.f] = e.followRing;
      }
      (e.homeTo || []).forEach(h => { st.home[h.id] = h.to; });
      (e.home || []).concat((e.homeTo || []).map(h => h.id)).forEach(id => {
        if (len(sub(st.home[id], st.pos[id])) > 0.8) {
          moves.push({ id, path: route(st.pos[id], st.home[id]), start: 0.25, end: 0.95, arrow: false });
          st.pos[id] = st.home[id];
        }
      });
      if (!tags[e.f] && !e.follow) tags[e.f] = { set: 'SOFT SET', firm: 'FIRM', into: 'NICE WEIGHT', pass: 'NICE WEIGHT' }[e.kind];

      const step = {
        title: e.title || '', text: e.text || [],
        timing: Object.assign({ move: 3 }, e.timing || {}),
        moves,
        passes: [{ to: e.t, start: w.start, end: w.end }],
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

  const RT = ['Now *in real time*.', '*Soft* set, *firm* through.', 'Move as the *previous pass* is played.'];

  const baseClip = {
    plain: true,
    turnToPass: true,
    goals: [],
    facing: { a: -1, o: -1 },
    teamColors: { o: ORANGE },
    legendTeams: [{ label: 'Players', color: '#2fbf7f' }],
    keyPhrase: { big: 'SOFT SET, FIRM THROUGH', small: 'Rhythm and tempo: move as the previous pass is played' },
  };
  const coneList = () => RING.map(k => ({ at: CONES[k] }));

  // ---------------- Clip 1: pass round the layout, follow your pass ----------------
  function clip1() {
    const ids = ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'];
    const home = {}, pos = {}, ring = {};
    ids.forEach((id, i) => { home[id] = stand(RING[i]); pos[id] = home[id]; ring[id] = RING[i]; });
    const qSpot = r1(add(stand('B'), [4.5, 2.5]));
    home.q = qSpot; pos.q = qSpot; ring.q = 'B';
    const st = { home, pos, ring };
    const players = ids.concat('q').map(id => ({ id, team: 'a', x: pos[id][0], y: pos[id][1] }));

    // one lap: B → LR → UR → T → UL → LL → B. Everyone follows their pass to stand beside the next cone.
    function lap(order, extra) {
      const seq = [];
      for (let k = 0; k < 6; k++) {
        const nk = RING[(k + 1) % 6];
        seq.push(Object.assign({ f: order[k], t: order[k + 1], kind: 'pass', follow: 'auto', followRing: nk }, (extra && extra[k]) || {}));
      }
      return seq;
    }

    const steps = [{
      title: 'THE SET-UP',
      text: ['Six cones, a player on each.', 'Two at the start cone.', 'Pass *round the layout*, then *follow your pass*.'],
    }];
    const L1 = ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'q'];
    steps.push.apply(steps, build(lap(L1, [
      { title: 'CHECK, THEN SHARP MOVE', text: ['Receiver: a little *check*...', '...then a *sharp movement* off the cone.', 'That makes *separation* (losing a defender).'],
        homeTo: [{ id: 'q', to: stand('B') }], tags: { p1: 'SHARP MOVE' }, timing: { move: 3.6 } },
      { title: 'OPEN UP', text: ['*Open your body*: see the passer...', '...*and* the next player.', 'Pass, then *follow your pass*.'],
        tags: { p2: 'OPEN UP' }, timing: { move: 3.4 } },
      { title: 'BACK FOOT', text: ['Receive on the *back foot*.', 'First touch *towards the next pass*.'],
        tags: { p3: 'BACK FOOT' }, timing: { move: 3.2 } },
      { title: 'TIMING', text: ['Move as the *previous pass* is played.', 'Arrive as the ball does.'],
        tags: { p4: 'TIME IT' }, timing: { move: 3 } },
      { title: 'KEEP IT MOVING', text: ['Check, *sharp move*, open up.', 'Find a *rhythm*.'], timing: { move: 2.8 } },
      { title: 'BACK TO THE START', text: ['Back to the start cone.', 'Everyone has moved *one cone on*.'], timing: { move: 2.8 } },
    ]), st));
    const L2 = ['q', 'p0', 'p1', 'p2', 'p3', 'p4', 'p5'];
    steps.push.apply(steps, build(lap(L2), st, ['Now *in real time*.', 'Check, *sharp move*, open up, back foot.', 'Follow your pass.']));

    return Object.assign({}, baseClip, {
      id: 'pass-and-follow',
      video: 'videos/up-back-through-1.mp4',
      kicker: 'Clip 1',
      title: 'Pass and Follow',
      tagline: 'Round the layout, follow your pass.',
      intro: ['Pass *round the layout*, then follow your pass.', 'Receiver: a little *check*, then a *sharp move* off the cone.', '*Open up*: see the passer and the next player.'],
      cones: coneList(),
      players,
      ball: { owner: 'p0' },
      keyPhrase: { big: 'CHECK, SHARP, OPEN UP', small: 'Separation, back foot, see the passer and the next player' },
      steps,
      summary: ['A little *check*, then a *sharp move* off the cone.', '*Open up* and receive on the *back foot*.', 'Move as the *previous pass* is played.'],
    });
  }

  // ---------------- Clip 2: up, back, through ----------------
  // Receivers move OUTSIDE their cone (keeps the passing lanes open). The set goes INSIDE: a team-mate joins in onto it
  // and plays the firm pass that misses a player out. The player missed out stays wide, then joins in for the next set.
  const R = i => RING[((i % 6) + 6) % 6];
  function chain(i0, count) {
    const out = [];
    for (let i = i0; i < i0 + count; i++) {
      if (i === 0) { out.push({ f: 'B', t: 'LR', kind: 'pass' }); continue; }
      const j = Math.floor((i - 1) / 2);
      if (i % 2 === 1) out.push({ f: R(j + 1), t: R(j), kind: 'set', next: CONES[R(j + 2)], home: i >= 3 ? [R(j - 1)] : [] });
      else out.push({ f: R(j), t: R(j + 2), kind: 'firm', tags: { [R(j + 1)]: 'STAY WIDE' } });
    }
    return out;
  }

  function clip2() {
    const home = {}, pos = {};
    RING.forEach(k => { home[k] = stand(k); pos[k] = home[k]; });
    const st = { home, pos };
    const players = RING.map(k => ({ id: k, team: 'a', x: pos[k][0], y: pos[k][1] }));

    const texts = [
      { title: 'UP', text: ['Pass *up* to the next cone.', 'Receiver: check, then a *sharp move outside* the cone.', 'Outside keeps the *passing lane* open.'], timing: { move: 3.4 } },
      { title: 'BACK: A SOFT SET INSIDE', text: ['*Soft set*, first time, *inside*.', 'Your team-mate *joins in* onto it...', '...and plays the next pass.'], timing: { move: 3.6 } },
      { title: 'THROUGH: A FIRM PASS', text: ['*Firm pass* that *misses a player out*.', 'The player missed out *stays wide*.', 'Move inside and you *block the lane*.'], timing: { move: 3.2 } },
      { title: 'SET INSIDE AGAIN', text: ['Soft *set inside*.', 'The player missed out *joins in* onto it.', 'Change of *tempo*: soft, then firm.'], timing: { move: 3.6 } },
      { title: 'THROUGH AGAIN', text: ['*Firm* pass, miss a player out.', 'Receiver: *sharp move outside* the cone.'], timing: { move: 3.2 } },
      { title: 'FIND A RHYTHM', text: ['Out to receive, *set inside*.', 'Soft, firm. Soft, firm.'], timing: { move: 3.4 } },
      { title: 'KEEP IT GOING', text: ['Firm pass across the top.', 'Keep repeating: *set*, then *through*.'], timing: { move: 3.2 } },
    ];
    const seq = chain(0, texts.length).map((e, i) => Object.assign(e, texts[i]));
    const steps = [{
      title: 'THE SET-UP',
      text: ['Same six cones, a player on each.', 'Now: *up*, *back*, *through*.', 'Soft set back, then a *firm* pass that misses a player out.'],
    }].concat(build(seq, st));
    steps.push.apply(steps, build(chain(texts.length, 4), st, RT));

    return Object.assign({}, baseClip, {
      id: 'up-back-through',
      video: 'videos/up-back-through-2.mp4',
      kicker: 'Progression 1',
      title: 'Up, Back, Through',
      tagline: 'Soft set inside, firm pass through.',
      intro: ['Pass *up*: receive *outside* the cone.', 'A soft *set inside*: a team-mate joins in...', '...and plays a *firm pass* that misses a player out.'],
      cones: coneList(),
      players,
      ball: { owner: 'B' },
      steps,
      summary: ['Receive *outside* the cone: lanes stay open.', '*Soft* set inside: a team-mate *joins in*.', '*Firm* pass through: miss a player out.'],
    });
  }

  // ---------------- Clip 3: gates at A and B, one-two there ----------------
  function clip3() {
    const home = {}, pos = {};
    RING.forEach(k => { home[k] = stand(k); pos[k] = home[k]; });
    home.gA = r1(add(GATE.A, [1.5, 2.5])); pos.gA = home.gA;
    home.gB = r1(add(GATE.Bg, [-2.5, -0.5])); pos.gB = home.gB;
    const st = { home, pos };
    const players = RING.map(k => ({ id: k, team: 'a', x: pos[k][0], y: pos[k][1] }))
      .concat([{ id: 'gA', team: 'o', x: pos.gA[0], y: pos.gA[1] }, { id: 'gB', team: 'o', x: pos.gB[0], y: pos.gB[1] }]);

    const runA = [61, 63], runB = [44, 20];
    const seq = [
      { f: 'B', t: 'gA', kind: 'pass', run: runA, at: r1(add(home.gA, [-2.5, 0])),
        tags: { B: 'ONE-TWO', gA: 'GATE' },
        title: 'GATE A: ONE-TWO', text: ['Pass into the *gate* player...', '...and *run on*.'], timing: { move: 3.4 } },
      { f: 'gA', t: 'B', kind: 'into', at: runA,
        tags: { gA: 'ONE-TWO', B: 'RUN ONTO IT' },
        title: 'INTO THE RUN', text: ['Gate player plays it *into the run*.'], timing: { move: 3 } },
      { f: 'B', t: 'LR', kind: 'pass',
        title: 'NOW AS PROGRESSION 1', text: ['Cone player: check, *sharp move outside*.', 'Then carry on: *up, back, through*.'], timing: { move: 3.2 } },
      { f: 'LR', t: 'UR', kind: 'pass', homeTo: [{ id: 'B', to: home.B }], home: ['gA'],
        title: 'UP', text: ['Pass *up*: receive *outside* the cone.', 'The starter jogs back to the start cone.'], timing: { move: 3.2 } },
      { f: 'UR', t: 'LR', kind: 'set', next: CONES.T,
        title: 'SOFT SET INSIDE', text: ['*Soft set inside*.', 'Team-mate *joins in* onto it.'], timing: { move: 3.6 } },
      { f: 'LR', t: 'T', kind: 'firm', tags: { UR: 'STAY WIDE' },
        title: 'FIRM THROUGH', text: ['*Firm pass*: miss a player out.', 'The player missed out *stays wide*.'], timing: { move: 3.2 } },
      { f: 'T', t: 'UR', kind: 'set', next: GATE.Bg, home: ['LR'],
        title: 'SOFT SET INSIDE', text: ['*Soft set inside*.', 'Join in: now the pass goes to *gate B*.'], timing: { move: 3.6 } },
      { f: 'UR', t: 'gB', kind: 'firm', run: runB, at: r1(add(home.gB, [2.5, 0.8])),
        tags: { UR: 'ONE-TWO', gB: 'GATE' },
        title: 'GATE B: ONE-TWO', text: ['*Firm* into gate B...', '...and *run on* for the one-two.'], timing: { move: 3.4 } },
      { f: 'gB', t: 'UR', kind: 'into', at: runB,
        tags: { gB: 'ONE-TWO', UR: 'RUN ONTO IT' },
        title: 'INTO THE RUN', text: ['Back *into the run*.'], timing: { move: 3 } },
      { f: 'UR', t: 'UL', kind: 'pass', home: ['T', 'gB'],
        title: 'AND CARRY ON', text: ['Cone player: check, *sharp move outside*.', 'Carry on: *up, back, through*...', '...back round to the start, then go again.'], timing: { move: 3.2 } },
    ];

    const steps = [{
      title: 'THE SET-UP',
      text: ['Same layout, plus two *gates*: A and B.', 'An extra player stands at each gate.', 'Play a *one-two* at each gate, then carry on.'],
      zones: [{ at: GATE.A, r: 6 }, { at: GATE.Bg, r: 6 }],
    }].concat(build(seq, st));

    return Object.assign({}, baseClip, {
      id: 'one-two-gates',
      video: 'videos/up-back-through-3.mp4',
      kicker: 'Progression 2',
      title: 'One-Two Gates',
      tagline: 'A one-two at A and B, then up, back, through.',
      intro: ['Two *gates*, A and B, with an extra player.', 'Play a *one-two* at the gate...', '...then carry on: *up, back, through*.'],
      cones: coneList().concat([{ at: GATE.A, color: '#e5484d' }, { at: GATE.Bg, color: '#e5484d' }]),
      legendTeams: [{ label: 'Players', color: '#2fbf7f' }, { label: 'Gate players', color: ORANGE }],
      players,
      ball: { owner: 'B' },
      steps,
      summary: ['*One-two* at the gate: play it into the run.', 'Receive *outside*, set *inside*.', 'Soft set, firm through, *timing* of every movement.'],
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
    squad: [7, 12],
    thumb: 'assets/thumbs/up-back-through.jpg',
    summary: 'Passing round six cones: pass and follow, then up, back, through (a soft set back and a firm pass that misses a player out), then one-two gates. Rhythm and tempo of passing and the timing of movements.',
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
      players: '7 to 12 players: one on each cone, extras at the start cone (and at the two gates for progression 2).',
      equipment: '6 cones, 2 different coloured cones for the gates, balls.',
      setup: [
        'Pass round the layout and follow your pass. The receiver makes a little check, then a sharp movement off the cone (separation, like losing a defender).',
        'Key points: sharp movement from the cone, open body shape (see the passer and the next player), back-foot first touch, move as the previous pass is played.',
        'Progression 1: up, back, through. Receive outside the cone (moving inside blocks the passing lane), set it inside, a team-mate joins in and plays a firm pass that misses a player out. Repeat: set, through.',
        'Progression 2: two gates (A and B) with an extra player. Play a one-two at the gate, then carry on as progression 1.',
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
