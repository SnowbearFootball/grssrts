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
  const CONES = { B: [50, 66], LR: [70, 53], UR: [70, 27], T: [50, 14], UL: [30, 27], LL: [30, 53] };
  const RING = ['B', 'LR', 'UR', 'T', 'UL', 'LL'];
  const GATE = { A: [79, 60], Bg: [14, 15] };            // red gate cones (progression 2)
  const ORANGE = '#e8913a';

  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const len = a => Math.hypot(a[0], a[1]);
  const unit = a => mul(a, 1 / (len(a) || 1));
  const r1 = p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];

  const stand = k => r1(add(CONES[k], mul(unit(sub(CONES[k], CENTRE)), 3.5)));
  // sharp move off the cone towards the ball (stays outside the cone)
  const recvAt = (home, from) => r1(add(home, mul(unit(sub(from, home)), 4.5)));
  // little check away from the passer, as the previous pass is played
  const checkAt = (home, from) => r1(add(home, mul(unit(sub(home, from)), 1.8)));

  // pass weights: rhythm and tempo. Soft set = slower ball, firm = quick ball.
  const WEIGHT = {
    pass: { start: 0.3, end: 0.72 },
    set: { start: 0.2, end: 0.82 },
    firm: { start: 0.3, end: 0.56 },
    into: { start: 0.3, end: 0.62 },
  };

  /*
   * Builds steps from a list of passes. Each entry:
   *   f, t        passer and receiver ids
   *   kind        pass | set | firm | into
   *   at          where the receiver takes it (default: a sharp move off their cone towards the ball)
   *   ready       [{ id, from }]: gets ready for the NEXT ball (check away from `from`, tag TIME IT)
   *   prep        [{ id, from }]: moves into position for a later set (towards `from`, tag TIME IT)
   *   run         [x, y]: passer runs on after the pass (one-two)
   *   follow      passer follows the pass to this spot
   *   home        ids that jog back to their spot (no arrow)
   *   tags, title, text, timing
   */
  function build(seq, st, realTime) {
    const steps = [];
    seq.forEach(e => {
      const w = WEIGHT[e.kind];
      const moves = [];
      const tags = Object.assign({}, e.tags || {});
      const target = e.at || recvAt(st.home[e.t], st.pos[e.f]);
      if (len(sub(target, st.pos[e.t])) > 0.8) {
        moves.push({ id: e.t, to: target, start: 0, end: Math.min(w.end - 0.06, w.start + 0.18), ease: 'out' });
        st.pos[e.t] = target;
      }
      (e.ready || []).forEach(r => {
        const to = checkAt(st.home[r.id], Array.isArray(r.from) ? r.from : st.pos[r.from]);
        moves.push({ id: r.id, to, start: w.start, end: w.start + 0.3 });
        st.pos[r.id] = to;
        if (!tags[r.id]) tags[r.id] = 'TIME IT';
      });
      (e.prep || []).forEach(r => {
        const to = recvAt(st.home[r.id], Array.isArray(r.from) ? r.from : st.pos[r.from]);
        if (len(sub(to, st.pos[r.id])) > 0.8) {
          moves.push({ id: r.id, to, start: w.start, end: w.start + 0.35 });
          st.pos[r.id] = to;
        }
        if (!tags[r.id]) tags[r.id] = 'TIME IT';
      });
      if (e.run) {
        moves.push({ id: e.f, to: e.run, start: w.start + 0.02, end: w.end + 0.05 > 1 ? 1 : w.end + 0.05, ease: 'inOut' });
        st.pos[e.f] = e.run;
      }
      if (e.follow) {
        moves.push({ id: e.f, to: e.follow, start: w.start + 0.15, end: 1 });
        st.pos[e.f] = e.follow;
        st.home[e.f] = e.follow;
      }
      (e.home || []).forEach(id => {
        if (len(sub(st.home[id], st.pos[id])) > 0.8) {
          moves.push({ id, to: st.home[id], start: 0.25, end: 0.95, arrow: false });
          st.pos[id] = st.home[id];
        }
      });
      (e.homeTo || []).forEach(h => {
        st.home[h.id] = h.to;
        moves.push({ id: h.id, to: h.to, start: 0.25, end: 0.95, arrow: false });
        st.pos[h.id] = h.to;
      });
      if (!tags[e.f] && !e.follow) tags[e.f] = { set: 'SOFT SET', firm: 'FIRM', into: 'NICE WEIGHT', pass: 'NICE WEIGHT' }[e.kind];
      if (!tags[e.t] && moves.some(m => m.id === e.t)) tags[e.t] = 'SHARP MOVE';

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
          timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: (e.kind === 'set' ? 1.9 : 1.5) },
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
    const home = {}, pos = {};
    ids.forEach((id, i) => { home[id] = stand(RING[i]); pos[id] = home[id]; });
    const qSpot = r1(add(stand('B'), [4.5, 3]));
    home.q = qSpot; pos.q = qSpot;
    const st = { home, pos };
    const players = ids.concat('q').map(id => ({ id, team: 'a', x: pos[id][0], y: pos[id][1] }));

    // one lap: B → LR → UR → T → UL → LL → B. Everyone follows their pass; the queue player steps up.
    function lap(order, firstTexts) {
      const seq = [];
      for (let k = 0; k < 6; k++) {
        const f = order[k], t = order[k + 1], next = order[k + 2];
        const e = {
          f, t, kind: 'pass', follow: r1(add(CONES[RING[(k + 1) % 6]], mul(unit(sub(CONES[RING[(k + 1) % 6]], CENTRE)), 7))),
          ready: next ? [{ id: next, from: stand(RING[(k + 1) % 6]) }] : [],
        };
        if (firstTexts && firstTexts[k]) Object.assign(e, firstTexts[k]);
        seq.push(e);
      }
      return seq;
    }

    const steps = [{
      title: 'THE SET-UP',
      text: ['Six cones, a player on each.', 'Two at the start cone.', 'Pass *round the layout*, then *follow your pass*.'],
    }];

    const order1 = ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'q'];
    const s1 = build(lap(order1, [
      { title: 'PASS AND FOLLOW', text: ['Pass with *nice weight*...', '...then *follow your pass*.', 'Receiver: a *sharp movement* off the cone.'],
        homeTo: [{ id: 'q', to: stand('B') }], timing: { move: 3.4 } },
      { title: 'MOVE AS THE PASS IS PLAYED', text: ['The next player *moves as the pass is played*.', 'Not after it arrives: *timing*.'], timing: { move: 3.2 } },
      { title: 'BODY SHAPE', text: ['*Open body shape*: see the next cone.', 'First touch *out of your feet*, towards the next pass.'] },
      { title: 'KEEP IT MOVING', text: ['Sharp movement, *first touch*, pass.', 'Follow your pass.'], timing: { move: 2.6 } },
      { title: 'KEEP IT MOVING', text: ['Find a *rhythm*.', 'Talk: call for it.'], timing: { move: 2.6 } },
      { title: 'BACK TO THE START', text: ['Back to the start cone.', 'The *next player* is ready to go again.'], timing: { move: 2.6 } },
    ]), st);
    // the queue player steps up during the first pass (merge its move into step 1)
    steps.push.apply(steps, s1);

    // one more lap in real time: everyone has moved one cone on
    const order2 = ['q', 'p0', 'p1', 'p2', 'p3', 'p4', 'p5'];
    steps.push.apply(steps, build(lap(order2), st, ['Now *in real time*.', 'Sharp movement, *first touch*, follow your pass.', 'Move as the *previous pass* is played.']));

    return Object.assign({}, baseClip, {
      id: 'pass-and-follow',
      video: 'videos/up-back-through-1.mp4',
      kicker: 'Clip 1',
      title: 'Pass and Follow',
      tagline: 'Round the layout, follow your pass.',
      intro: ['Pass *round the layout*, then follow your pass.', 'A *sharp movement* off the cone to receive.', 'Move as the *previous pass* is played.'],
      cones: coneList(),
      players,
      ball: { owner: 'p0' },
      keyPhrase: { big: 'SHARP, OPEN, ON TIME', small: 'Sharp movement, body shape, move as the previous pass is played' },
      steps,
      summary: ['*Sharp movement* off the cone.', '*Body shape* and first touch: see the next pass.', 'Move as the *previous pass* is played.'],
    });
  }

  // ---------------- Clip 2: up, back, through ----------------
  // ring players: B, LR, UR, T, UL, LL. Pattern: up to the next, soft set back, firm pass that misses them out.
  function clip2() {
    const home = {}, pos = {};
    RING.forEach(k => { home[k] = stand(k); pos[k] = home[k]; });
    const st = { home, pos };
    const players = RING.map(k => ({ id: k, team: 'a', x: pos[k][0], y: pos[k][1] }));

    // index arithmetic round the ring
    const R = i => RING[((i % 6) + 6) % 6];
    // pass i of the chain: 0 = up (B → LR), then set / firm alternately
    function seqFrom(i0, count) {
      const out = [];
      for (let i = i0; i < i0 + count; i++) {
        if (i === 0) {
          out.push({ f: 'B', t: 'LR', kind: 'pass', ready: [] });
          continue;
        }
        const j = Math.floor((i - 1) / 2);            // which triple
        if (i % 2 === 1) {
          // soft set back: receiver of the last pass (ring j+1) sets to ring j. The next firm target (j+2) checks away.
          out.push({ f: R(j + 1), t: R(j), kind: 'set', ready: [{ id: R(j + 2), from: stand(R(j)) }], home: [R(j - 1)] });
        } else {
          // firm pass from ring j to ring j+2, missing out j+1, who gets ready for the next set
          out.push({ f: R(j), t: R(j + 2), kind: 'firm', prep: [{ id: R(j + 1), from: stand(R(j + 2)) }] });
        }
      }
      return out;
    }

    const texts = [
      { title: 'UP', text: ['Pass *up* to the next cone.', 'Receiver: a *sharp movement* towards the ball.'], timing: { move: 3.2 } },
      { title: 'BACK: A SOFT SET', text: ['*Set it back*: a *soft* pass, first time...', '...easy for your team-mate to play.', 'The next player *checks away* as it is played.'], timing: { move: 3.4 } },
      { title: 'THROUGH: A FIRM PASS', text: ['*Firm pass* that *misses a player out*.', 'The player missed out *moves as it is played*...', '...ready for the next set.'], timing: { move: 3.2 } },
      { title: 'SET AGAIN', text: ['Soft *set* back.', 'Change of *tempo*: soft, then firm.'], timing: { move: 3.4 } },
      { title: 'THROUGH AGAIN', text: ['*Firm* pass, miss a player out.', 'The player missed out *gets ready* for the set.'], timing: { move: 3 } },
      { title: 'FIND A RHYTHM', text: ['*Set*, then *through*.', 'Soft, firm. Soft, firm.'], timing: { move: 3.2 } },
      { title: 'KEEP IT GOING', text: ['Firm pass across the top.', 'Keep repeating: *set*, then *through*.'], timing: { move: 3 } },
    ];
    const seq = seqFrom(0, texts.length).map((e, i) => Object.assign(e, texts[i]));
    const steps = [{
      title: 'THE SET-UP',
      text: ['Same six cones, a player on each.', 'Now: *up*, *back*, *through*.', 'Soft set back, then a *firm* pass that misses a player out.'],
    }].concat(build(seq, st));
    steps.push.apply(steps, build(seqFrom(texts.length, 4), st, RT));

    return Object.assign({}, baseClip, {
      id: 'up-back-through',
      video: 'videos/up-back-through-2.mp4',
      kicker: 'Progression 1',
      title: 'Up, Back, Through',
      tagline: 'Soft set back, firm pass through.',
      intro: ['Pass *up*, a soft *set back*...', '...then a *firm pass* that misses a player out.', 'Repeat: set, through. Find the *rhythm*.'],
      cones: coneList(),
      players,
      ball: { owner: 'B' },
      steps,
      summary: ['*Soft* set back: easy to play.', '*Firm* pass through: miss a player out.', 'Move as the *previous pass* is played.'],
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

    const runA = [60, 64], runB = [40, 16];
    const seq = [
      { f: 'B', t: 'gA', kind: 'pass', run: runA, at: r1(add(home.gA, [-2.5, 0])),
        tags: { B: 'ONE-TWO', gA: 'GATE' },
        title: 'GATE A: ONE-TWO', text: ['Pass into the *gate* player...', '...and *run on*.'], timing: { move: 3.4 } },
      { f: 'gA', t: 'B', kind: 'into', at: runA, ready: [{ id: 'LR', from: runA }],
        tags: { gA: 'ONE-TWO', B: 'RUN ONTO IT' },
        title: 'INTO THE RUN', text: ['Gate player plays it *into the run*.', 'The cone player *moves as it is played*.'], timing: { move: 3 } },
      { f: 'B', t: 'LR', kind: 'pass', at: [72.5, 57.5],
        title: 'NOW AS PROGRESSION 1', text: ['Pass to the cone player.', 'Then carry on: *up, back, through*.'], timing: { move: 3 } },
      { f: 'LR', t: 'UR', kind: 'pass', homeTo: [{ id: 'B', to: home.B }], home: ['gA'],
        title: 'UP', text: ['Pass *up*.', 'The starter jogs back to the start cone.'], timing: { move: 3 } },
      { f: 'UR', t: 'LR', kind: 'set', ready: [{ id: 'T', from: home.LR }],
        title: 'SOFT SET', text: ['*Soft set* back.', 'The top player *checks away* as it is played.'], timing: { move: 3.4 } },
      { f: 'LR', t: 'T', kind: 'firm', prep: [{ id: 'UR', from: home.T }],
        title: 'FIRM THROUGH', text: ['*Firm pass*: miss a player out.', 'The player missed out gets ready.'], timing: { move: 3 } },
      { f: 'T', t: 'UR', kind: 'set', ready: [{ id: 'gB', from: home.UR }],
        title: 'SOFT SET', text: ['*Soft set* back.', 'Gate B *moves as it is played*.'], timing: { move: 3.4 } },
      { f: 'UR', t: 'gB', kind: 'firm', run: runB, at: r1(add(home.gB, [2.5, 0.8])),
        tags: { UR: 'ONE-TWO', gB: 'GATE' }, home: ['LR'],
        title: 'GATE B: ONE-TWO', text: ['*Firm* into gate B...', '...and *run on* for the one-two.'], timing: { move: 3.2 } },
      { f: 'gB', t: 'UR', kind: 'into', at: runB, ready: [{ id: 'UL', from: runB }],
        tags: { gB: 'ONE-TWO', UR: 'RUN ONTO IT' },
        title: 'INTO THE RUN', text: ['Back *into the run*.', 'The cone player *times the movement*.'], timing: { move: 3 } },
      { f: 'UR', t: 'UL', kind: 'pass', at: [25, 24], home: ['T', 'gB'],
        title: 'AND CARRY ON', text: ['Pass to the cone player...', '...who carries on: *up, back, through*.', 'Back round to the start, then go again.'], timing: { move: 3 } },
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
      summary: ['*One-two* at the gate: play it into the run.', 'Then *up, back, through*.', 'Soft set, firm through, *timing* of every movement.'],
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
          { heading: 'The set', items: ['First time, *soft*', 'Easy for your team-mate to play', 'Into their path, not behind them'] },
          { heading: 'The through pass', items: ['*Firm*: miss a player out', 'Along the ground, on an angle', 'Change of tempo: soft, then firm'] },
        ],
        phrase: { big: 'SOFT SET, FIRM THROUGH', small: 'Find the rhythm: soft, firm, soft, firm' },
      },
      {
        title: 'Timing of movements',
        lead: 'Move as the *previous pass* is played.',
        columns: [
          { heading: 'Off the ball', items: ['*Sharp movement* off the cone', 'Check away, then come to the ball', 'Not too early, not too late'] },
          { heading: 'On the ball', items: ['*Open body shape*: see the next pass', 'First touch out of your feet', 'Talk: call for it'] },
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
        'Pass round the layout and follow your pass. The receiver makes a sharp movement off the cone.',
        'Key points: sharp movement from the cone, body shape and first touch, move as the previous pass is played.',
        'Progression 1: up, back, through. Pass up, a soft set back, then a firm pass that misses a player out. Repeat: set, through.',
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
