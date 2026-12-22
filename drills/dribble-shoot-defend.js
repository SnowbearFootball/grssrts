/*
 * SESSION (DRAFT): Dribble, Shoot, Defend (Attacking · dribbling, shooting and 1 v 1)
 * From the owner's own hand-drawn plan (U8+). draft: true keeps it off the site until approved (index.html?drafts#dribble-shoot-defend).
 *
 * Two queues, a ball each, one goal with a keeper. Number 1 weaves up through 5 cones (the first two are red) and shoots.
 * Number 2 sets off when number 1 is through the red cones (or at the same time: depends on speed / ability), weaves DOWN
 * through 6 cones, goes round the last one and attacks the goal. Number 1 turns after the shot and defends: 1 v 1.
 * ONE clip (a simple drill), ending in real time with the next pair.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). Goal at the top.
 */
(function () {
  const G = '#2fbf7f', B = '#3b82f6', RED = '#e5484d', INK = '#26352b';

  // ---- cones: line 1 goes up towards the goal, line 2 comes down away from it
  const L1 = [[26.5, 53], [29.5, 46], [32.5, 39], [35.5, 32], [38.5, 25]];
  const L2 = [[77, 28], [73.2, 34.2], [69.4, 40.4], [65.6, 46.6], [61.8, 52.8], [58, 59]];
  // ---- queues (front first)
  const Q1 = [[22.5, 60], [18.5, 65.5], [13, 69.5], [6.5, 70.5], [4, 64]];
  const Q2 = [[82, 21.5], [87, 17], [92, 12.5], [95.5, 7], [89.5, 5]];
  const GK = [50, 4.5];

  // ---- weave: a smooth line in and out of the cones. side: 1 / -1 = which side of the first cone
  const A = 3.9;
  function weave(cones, side) {
    const a = cones[0], b = cones[cones.length - 1], n = cones.length - 1;
    const dx = (b[0] - a[0]) / n, dy = (b[1] - a[1]) / n, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
    const at = k => { const o = side * A * Math.cos(Math.PI * k); return [a[0] + dx * k + nx * o, a[1] + dy * k + ny * o]; };
    return Array.from({ length: n * 10 + 1 }, (_, i) => at(i / 10));      // 10 points per gap between cones
  }
  const W1 = weave(L1, 1);                                                // right of the first red cone, then left...
  const W2 = weave(L2, 1);                                                // goal side of the first cone, round the last one
  const SHOT1 = [44.5, 18.5];                                             // number 1 shoots from here
  const p1Red = W1.slice(0, 16);                                          // through the two red cones
  const p1Rest = W1.slice(16);
  const p2First = W2.slice(0, 26), p2Next = W2.slice(26, 46);
  // last bit of the weave, round the bottom of the last cone and up towards goal
  const c6 = L2[5], loop = [];
  for (let d = 10; d <= 170; d += 16) { const r = d * Math.PI / 180; loop.push([c6[0] + 4.3 * Math.cos(r), c6[1] + 0.8 + 4.3 * Math.sin(r)]); }
  const p2Turn = W2.slice(46, 50).concat(loop, [[53.2, 55], [53, 50]]);

  const len = (from, pts) => pts.reduce((s, p, i) => { const q = i ? pts[i - 1] : from; return s + Math.hypot(p[0] - q[0], p[1] - q[1]); }, 0);

  const players = [{ id: 'gk', team: 'k', label: 'GK', x: GK[0], y: GK[1] }];
  const lookAt = {};
  const queue = (key, team, spots, target) => spots.forEach((s, i) => {
    players.push({ id: key + (i + 1), team, label: i ? undefined : key === 'a' ? '1' : '2', x: s[0], y: s[1], ball: true });
    lookAt[key + (i + 1)] = i ? spots[i - 1] : target;
  });
  queue('a', 'a', Q1, W1[0]);
  queue('b', 'd', Q2, W2[0]);

  // step into a queue spot, finishing square on to whoever is in front (so the ball ends up in the right place)
  const arrive = (spots, i, target) => {
    const s = spots[i], t = i ? spots[i - 1] : target, l = Math.hypot(t[0] - s[0], t[1] - s[1]);
    return [[s[0] - 1.3 * (t[0] - s[0]) / l, s[1] - 1.3 * (t[1] - s[1]) / l], s];
  };

  // ---- the explained go (a1 and b1)
  const explain = [
    {
      title: 'THE SET-UP', text: ['Two queues, *a ball each*. Keeper in goal.', 'U8s: last cone about *10 yards* from goal.', 'Cones *wider* for younger or less able, *tighter* for older or better players.'], timing: { read: 4 },
      face: lookAt, tags: { a1: 'READY', b1: 'READY' },
    },
    {
      title: 'NUMBER 1 GOES', text: ['Dribble *in and out* of the cones.', '*Tight touches*: keep the ball close.', 'First, get through the *red cones*.'],
      tags: { a1: 'CLOSE CONTROL' }, timing: { move: 2 },
      moves: [{ id: 'a1', path: p1Red, ease: 'linear' }],
    },
    {
      title: 'NUMBER 2 SETS OFF', text: ['Number 1 is *through the red cones*...', '...that\'s the *trigger* for number 2 to go.', 'Or set off *together*: it depends on speed and ability.'],
      tags: { b1: 'GO!' }, timing: { move: 3 },
      moves: [{ id: 'a1', path: p1Rest, ease: 'linear' }, { id: 'b1', path: p2First, ease: 'linear' }],
    },
    {
      title: 'SHOOT', text: ['Out of the cones: *an extra touch*, then *shoot*.', 'A *good firm strike*, on target.', 'Number 2 keeps *dribbling*.'],
      tags: { a1: 'SHOOT' }, timing: { move: 2.4 },
      moves: [
        { id: 'a1', to: SHOT1, end: 0.45, ease: 'linear' },
        { id: 'b1', path: p2Next, ease: 'linear' },
        { id: 'gk', to: [46.5, 5], start: 0, end: 0.45, arrow: false },
      ],
      ball: { to: [54.5, -2], start: 0.47, end: 0.72 },
    },
    {
      title: 'TURN AND DEFEND', text: ['Number 1: *turn straight away*.', 'Now you are the *defender*.', 'Number 2: *round the last cone* and attack.'],
      tagPlace: 'team', tags: { a1: 'DEFENDER', b1: 'ATTACKER' }, timing: { move: 2.8 },
      moves: [
        { id: 'a1', path: [[47.5, 24], [51.5, 36]], start: 0.05, end: 0.9 },
        { id: 'b1', path: p2Turn, ease: 'linear' },
        { id: 'gk', to: GK, start: 0.1, end: 0.6, arrow: false },
      ],
      ball: { give: 'b1' },
    },
    {
      title: '1 v 1', text: ['Defender: stay *between the ball and the goal*.', 'Attacker: *run at them*, head up.', '*Where is the space*?'],
      tagPlace: 'team', tags: { a1: 'GOAL-SIDE', b1: 'TAKE THEM ON' }, timing: { move: 1.8 },
      moves: [
        { id: 'b1', to: [51.5, 42], ease: 'linear' },
        { id: 'a1', to: [51, 30.5], start: 0.05, arrow: false, ease: 'linear' },
      ],
    },
    {
      title: 'MOVE THE DEFENDER', text: ['Attacker: go *one way*...', '...to *move the defender*...', '...*away from the space* you want to attack.'],
      tagPlace: 'team', tags: { b1: 'SHIFT IT', a1: 'FOLLOWS' }, timing: { move: 1.8 }, zones: [{ at: [60, 27], r: 6.5, label: 'Space' }],
      moves: [
        { id: 'b1', to: [42.5, 36] },
        { id: 'a1', to: [44, 26], start: 0.08 },
      ],
    },
    {
      title: 'ATTACK THE SPACE', text: ['*Change direction*, quick feet...', '...into the *space* you have made.'],
      tagPlace: 'team', tags: { b1: 'GO!' }, timing: { move: 1.9 }, zones: [{ at: [60, 27], r: 6.5, label: 'Space' }],
      moves: [
        { id: 'b1', path: [[46, 35.2], [54, 30.5], [59, 25.5], [59, 19]], ease: 'linear' },
        { id: 'a1', path: [[45, 25], [52, 22.5]], start: 0.3, arrow: false },
        { id: 'gk', to: [55.5, 5.5], start: 0.35, arrow: false },
      ],
    },
    {
      title: 'SHOOT', text: ['*Good firm strike*, on target.'],
      tags: { b1: 'SHOOT' }, shot: [46, -2], timing: { move: 1.5 },
      moves: [{ id: 'gk', to: [53.8, 5.5], start: 0.15, end: 0.45, arrow: false }],
      ball: { to: [46, -2], start: 0.05, end: 0.4 },
    },
    {
      title: 'SWAP QUEUES', text: ['Goal, or the *defender wins it*? *Job done*.', 'Both *fetch your ball*...', '...then join the back of the *other queue*.'],
      timing: { read: 2.2, hold: 0.2, move: 1.5 },
      moves: [
        { id: 'a1', path: [[54, 14], [57.5, 7.5]], end: 0.65 },
        { id: 'b1', path: [[52, 18], [42.5, 7.5]], start: 0.3 },
        { id: 'gk', to: GK, arrow: false },
      ],
    },
    {
      title: 'NEXT PAIR', text: ['Go round the *outside*, out of the way.', 'Next two *step up*.'],
      timing: { move: 3.2 }, collect: ['a1', 'b1'], ball: { give: 'a2', arrow: false }, team: { a1: 'd', b1: 'a' },
      label: { a1: '', b1: '', a2: '1', b2: '2' },
      moves: [
        { id: 'a1', path: [[66, 5]].concat(arrive(Q2, 4)), end: 0.8, ease: 'linear' },
        { id: 'b1', path: [[24, 12], [11, 28], [6, 48]].concat(arrive(Q1, 4)), ease: 'linear' },
      ].concat([1, 2, 3, 4].flatMap(i => [
        { id: 'a' + (i + 1), path: arrive(Q1, i - 1, W1[0]), start: 0.1, end: 0.55, arrow: false },
        { id: 'b' + (i + 1), path: arrive(Q2, i - 1, W2[0]), start: 0.1, end: 0.55, arrow: false },
      ])),
    },
  ];

  // ---- the next pair in real time: steady dribbling speed, no pauses. This time the attacker goes the other way.
  const V = 17;                                                           // dribbling speed, pitch units a second
  const RT = { text: ['Now *in real time*.', 'Dribble, shoot, *turn and defend*.', 'This time: attack the *other side*.'] };
  const rt = (move, o) => Object.assign({
    title: 'IN REAL TIME', noArrows: true, text: RT.text, timing: { stepIn: 0.01, arrows: 0, read: 0, hold: o.hold || 0, move },
  }, { moves: o.moves, ball: o.ball });
  const lin = (id, path, x) => Object.assign({ id, path, ease: 'linear', arrow: false }, x);
  // number 2 covers its whole dribble at one speed, sliced to match number 1's stages
  const P2 = [Q2[0]].concat(W2.slice(0, 50), loop, [[53.2, 55], [53, 50]]);
  const cut = (d0, d1) => {                                               // the part of P2 between two distances
    const out = []; let d = 0;
    const pt = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    for (let i = 1; i < P2.length; i++) {
      const a = P2[i - 1], b = P2[i], l = len(a, [b]);
      if (d + l > d0 && d + l < d1) out.push(b);
      if (d < d1 && d + l >= d1) out.push(pt(a, b, (d1 - d) / l));
      d += l;
    }
    return out;
  };
  const total2 = len(P2[0], P2.slice(1));
  const t1 = len(Q1[0], p1Red) / V;                                       // number 1 through the red cones
  const run2 = p1Rest.concat([SHOT1]), t2 = len(p1Red[p1Red.length - 1], run2) / V, tShot = 0.45;
  const d2 = V * (t2 + tShot), t3 = (total2 - d2) / V;
  const real = [
    rt(t1, { moves: [lin('a2', p1Red)] }),
    rt(t2 + tShot, {
      moves: [lin('a2', run2, { end: t2 / (t2 + tShot) }), lin('b2', cut(0, d2)), { id: 'gk', to: [46.5, 5], start: 0.45, end: t2 / (t2 + tShot), arrow: false }],
      ball: { to: [54.5, -2], start: t2 / (t2 + tShot), end: 1 },
    }),
    rt(t3, {
      moves: [lin('a2', [[47.5, 24], [51.5, 36]], { end: Math.min(1, 1.5 / t3), ease: 'inOut' }), lin('b2', cut(d2, total2 + 1)), { id: 'gk', to: GK, end: 0.6, arrow: false }],
      ball: { give: 'b2' },
    }),
    rt(0.55, { moves: [lin('b2', [[53.5, 42]]), lin('a2', [[52, 31]])] }),
    rt(0.7, { moves: [lin('b2', [[60, 35.5]]), lin('a2', [[57.5, 26]], { start: 0.1 })] }),
    rt(1.35, {
      moves: [lin('b2', [[57, 34.5], [49.5, 30], [45.5, 25], [44.5, 18.5]]), lin('a2', [[56.5, 25], [51.5, 23.5]], { start: 0.3 }), { id: 'gk', to: [44.5, 5.5], start: 0.35, arrow: false }],
    }),
    rt(0.8, {
      hold: 2,
      moves: [{ id: 'gk', to: [46, 5.5], start: 0.2, end: 0.6, arrow: false }],
      ball: { to: [51.5, -2], start: 0, end: 0.55 },
    }),
  ];

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'dribble-shoot-defend',
    draft: true,
    title: 'Dribble, Shoot, Defend',
    subtitle: 'Weave, finish, then turn and defend 1 v 1',
    type: 'Technical',
    category: 'attacking',
    topics: ['Dribbling', 'Shooting'],
    squad: [6, 12],
    thumb: 'assets/thumbs/dribble-shoot-defend.jpg',
    summary: 'Number 1 dribbles through the cones and shoots, then turns to defend. Number 2 dribbles down their own cones, goes round the last one and attacks 1 v 1. Swap queues so everyone does every job.',
    keyPhrase: 'Shoot, then turn and defend',
    ages: { from: 8 },

    cards: [
      {
        title: 'Dribble and shoot',
        lead: '*Tight touches* through the cones, then a *good firm strike*.',
        columns: [
          { heading: 'Dribbling', items: ['Good, *tight touches*: ball close', 'Small steps, in and out', 'Look up between touches'] },
          { heading: 'Shooting', items: ['*Good firm strike*', 'Hit the target', 'Then *turn straight away*: you are the defender'] },
        ],
        phrase: { big: 'SHOOT, THEN DEFEND', small: 'Your job isn\'t done after the shot' },
      },
      {
        title: 'The 1 v 1',
        lead: 'The attacker tries to *move the defender*. The defender stays *in the way*.',
        columns: [
          { heading: 'Attacker', items: ['*Move the defender* away from the space you want', 'Change direction and go quickly', 'Finish with a firm shot'] },
          { heading: 'Defender', items: ['Get back quickly', 'Keep *between the ball and the goal*', 'Win the ball: *job done*'] },
        ],
        phrase: { big: 'MOVE THEM, THEN GO', small: 'Go one way to make space the other way' },
      },
    ],
    keywords: [
      { word: 'Tight touches', meaning: 'Small touches that keep the ball close to your feet.' },
      { word: 'Goal-side', meaning: 'Between the ball and the goal you are defending.' },
      { word: '1 v 1', meaning: 'One attacker against one defender.' },
    ],
    training: {
      area: 'In front of one goal. U8s: last cone of line 1 about 10 yards out, for an extra touch and a shot. Adjust for age and ability',
      players: '6 to 12 in two queues, plus a goalkeeper',
      equipment: 'A goal, 11 cones (2 of them red), a ball each',
      setup: [
        'Line 1: five cones going up towards goal, the first two red. Line 2: six cones coming down away from goal.',
        'Cone gaps: wider for younger or less able players, tighter for older or better players.',
        'Number 1 dribbles in and out of the cones and shoots.',
        'Number 2 sets off when number 1 is through the red cones, or at the same time. It depends on speed and ability.',
        'Number 2 dribbles down the cones, goes round the last one and attacks the goal.',
        'After shooting, number 1 turns and defends: 1 v 1.',
        'A goal, or the defender wins it: job done. Both fetch your ball and join the other queue.',
      ],
    },
    questions: [
      'How do you keep the ball close through the cones?',
      'What do you do as soon as you have taken your shot?',
      'Defender: where should you stand to make it hard to score?',
      'Attacker: how can you move the defender out of the way?',
    ],

    clips: [
      {
        id: 'dribble-shoot-defend',
        video: 'videos/dribble-shoot-defend-1.mp4',
        kicker: 'The drill',
        title: 'Dribble, Shoot, Defend',
        tagline: 'Finish, then turn and defend 1 v 1',
        intro: ['Number 1: *dribble and shoot*.', 'Then turn and *defend*.', 'Number 2: dribble, turn and *attack*.'],
        plain: true, ballAhead: true, playerScale: 0.88,
        goals: [[50, 'top']], goalScale: 1.8,
        cones: L1.map((at, i) => ({ at, color: i < 2 ? RED : INK })).concat(L2.map(at => ({ at, color: INK }))),
        dims: [{ a: [33.5, 0.5], b: [33.5, 25], label: '10 yds' }],
        facing: { a: -1, d: 1, k: 1 }, tagPlace: 'auto',
        legendTeams: [{ label: 'Queue 1', color: G }, { label: 'Queue 2', color: B }],
        keyPhrase: { big: 'SHOOT, THEN DEFEND', small: 'Turn straight away and get between the ball and the goal' },
        players, ball: { owner: 'a1' },
        steps: explain.concat(real),
        summary: ['*Tight touches*, then a *firm strike*.', 'Defend: *between the ball and the goal*.', 'Attack: *move the defender*, then go.'],
      },
    ],
  });
})();
