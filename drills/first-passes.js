/*
 * SESSION (DRAFT): First Passes (Attacking · passing, U7–U9)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved (index.html?drafts#first-passes).
 *
 * A 20 yd square with small gates (two cones). 1: Through the Gate (pairs, one ball: pass through a gate, then move to a new one;
 * keep the ball and wait for a free gate, never force it). 2: Gates Game (3 v 3, four gates: pass through any gate to a friend =
 * 1 point, not the same gate twice in a row; owner's rule: defenders can't stand in a gate, they get between the ball and the gate).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). 3 units = 1 yard.
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', P = '#8a4fc7';

  // ---- the gates: centre, and the direction a pass goes through ----
  const gate = (c, n, cone) => {
    const l = Math.hypot(n[0], n[1]), u = [n[0] / l, n[1] / l], r = v => Math.round(v * 10) / 10;
    return {
      edge: { a: [r(c[0] - u[1] * 4), r(c[1] + u[0] * 4)], b: [r(c[0] + u[1] * 4), r(c[1] - u[0] * 4)], cone },
      out: [r(c[0] + u[0] * 8), r(c[1] + u[1] * 8)], in: [r(c[0] - u[0] * 8), r(c[1] - u[1] * 8)],   // where the two friends stand
    };
  };
  const O = '#e8742c';
  const gA = gate([36, 17], [-0.82, -0.57], O), gB = gate([64, 17], [0.82, -0.57], O);        // top left, top right
  const gD = gate([64, 57], [0.82, 0.57], O), gE = gate([36, 57], [-0.82, 0.57], O);          // bottom right, bottom left
  const gC = gate([72, 37], [0.12, 1], O), gF = gate([28, 37], [0.12, -1], O);                // right, left

  // a dribble that ends facing the friend you are about to pass to
  const drib = (id, via, at, friend, o) => {
    const l = Math.hypot(friend[0] - at[0], friend[1] - at[1]), k = 2.2 / l;
    const before = [at[0] - (friend[0] - at[0]) * k, at[1] - (friend[1] - at[1]) * k];
    return Object.assign({ id, path: via.concat([before, at]) }, o);
  };
  const run = (id, path, o) => Object.assign({ id, path }, o);
  const quiet = { arrow: false };
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 2.6 };

  const common = {
    plain: true, goals: [],
    areas: [{ x: 20, y: 6, w: 60, h: 62 }],
    dims: [{ a: [20, 72], b: [80, 72], label: '20 yds' }],
    tagPlace: 'auto',
    ballAhead: true,
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'first-passes',
    draft: true,
    title: 'First Passes',
    subtitle: 'Pass through the gate, then move',
    type: 'Technical',
    category: 'attacking',
    topics: ['Passing'],
    squad: [6, 12],
    thumb: 'assets/thumbs/first-passes.jpg',
    summary: 'A first passing session for young players. In pairs, pass through a gate, then move and find a new one. Then play the Gates Game: 3 v 3, with a point for every pass through a gate to a friend.',
    keyPhrase: 'Pass, then move',
    ages: { from: 7, to: 9 },

    cards: [
      {
        title: 'A good pass',
        lead: 'Use the *inside of your foot*.',
        columns: [
          { heading: 'The pass', items: ['*Look* at your friend first', 'Standing foot *beside the ball*', 'Turn your other foot *sideways* and push'] },
          { heading: 'The first touch', items: ['Be *on your toes*, ready', '*Soft* touch: keep it close', 'Touch it *towards the next gate*'] },
        ],
        phrase: { big: 'PASS, THEN MOVE', small: 'Don\'t stand and watch' },
      },
      {
        title: 'Which gate?',
        lead: '*Look up*. Find a gate that\'s *open*.',
        columns: [
          { heading: 'With the ball', items: ['Gate open? *Pass!*', 'Not open? *Keep the ball*', '*Don\'t force it*. Look again'] },
          { heading: 'Without the ball', items: ['Get to the *other side* of a gate', 'Can your friend *see you*?', '*Keep moving*'] },
        ],
        phrase: { big: 'OTHER SIDE OF THE GATE', small: 'Give your friend someone to pass to' },
      },
    ],
    keywords: [
      { word: 'Gate', meaning: 'Two cones with a gap in the middle. You pass the ball through the gap.' },
      { word: 'Inside of your foot', meaning: 'The flat side of your foot, by the arch. It gives you the straightest pass.' },
      { word: 'First touch', meaning: 'The touch you use to control the ball when it gets to you.' },
      { word: 'Don\'t force it', meaning: 'If no gate is open, keep the ball and wait. Don\'t pass just to get rid of it.' },
      { word: 'Pass, then move', meaning: 'As soon as the ball leaves your foot, go somewhere new.' },
    ],
    training: {
      area: 'About 20 × 20 yards. Make it bigger for more players.',
      players: '6 to 12. Pairs with a ball each pair, then 3 v 3. More than 6? Set up a second 3 v 3 pitch so nobody waits.',
      equipment: '12 cones for six gates, a size 3 ball for each pair, bibs.',
      setup: [
        'Put out six gates, each 2 to 3 yards wide. You need more gates than pairs.',
        'Through the Gate: pass through a gate to your friend. Then both move and find a new gate.',
        'No free gate yet? Keep the ball close, head up, and wait for one. Don\'t rush it.',
        'How many gates can you do in one minute? Have a rest, then try to beat it.',
        'Gates Game: take away the two side gates. Play 3 v 3 with one ball.',
        'Pass through any gate to a friend = 1 point. Both teams can use every gate. Play carries on after a point.',
        'You can\'t score in the same gate twice in a row.',
        'Defenders can\'t stand in a gate. They stop passes by getting between the ball and the gate.',
        'Ball goes out? The other team passes or dribbles it back in.',
        'Easier: wider gates, or an extra player who helps the team with the ball. Harder: narrower gates, or use your other foot.',
      ],
    },
    questions: [
      'Which part of your foot gives you a straight pass?',
      'What do you do as soon as you have passed?',
      'Where should your first touch go?',
      'How did you know which gate was open?',
      'No gate open? What can you do with the ball?',
      'Your friend has the ball. Where can you stand to help?',
    ],

    clips: [
      // ---------------- 1: pairs ----------------
      Object.assign({}, common, {
        id: 'through-the-gate',
        video: 'videos/first-passes-1.mp4',
        kicker: 'Clip 1 · In pairs',
        title: 'Through the Gate',
        tagline: 'Pass, move, and find a free gate.',
        intro: ['*Two friends*, one ball.', '*Pass* through a gate.', 'Then *move* and find a *free gate*.'],
        keyPhrase: { big: 'PASS, THEN MOVE', small: 'Find a free gate' },
        edges: [gA, gB, gC, gD, gE, gF].map(g => g.edge),
        teamColors: { p: P },
        legendTeams: [{ label: 'Pair 1', color: G }, { label: 'Pair 2', color: B }, { label: 'Pair 3', color: P }],
        players: [
          { id: 'G1', team: 'a', x: gA.out[0], y: gA.out[1] }, { id: 'G2', team: 'a', x: gA.in[0], y: gA.in[1] },
          { id: 'B1', team: 'd', x: gC.in[0], y: gC.in[1] }, { id: 'B2', team: 'd', x: gC.out[0], y: gC.out[1] },
          { id: 'V1', team: 'p', x: gE.in[0], y: gE.in[1] }, { id: 'V2', team: 'p', x: gE.out[0], y: gE.out[1] },
        ],
        ball: { owner: 'G1' }, ball2: { owner: 'B1' }, ball3: { owner: 'V1' },
        steps: [
          {
            title: 'THE SET-UP', text: ['*One ball* for two friends.', 'One on *each side* of a gate.', '*More gates* than pairs.'],
            face: { G1: gA.in, G2: gA.out, B1: gC.out, B2: gC.in, V1: gE.out, V2: gE.in },
          },
          {
            title: 'INSIDE OF YOUR FOOT',
            text: ['Standing foot *beside the ball*.', 'Turn your other foot *sideways*.', '*Push* it through the gate.'],
            foot: { at: [35.6, 24.8], title: 'INSIDE OF YOUR FOOT', sub: 'Push it to your friend' },
            timing: { read: 4.2, move: 2, hold: 2.4 },
            passes: [{ to: 'G2', start: 0.15, end: 0.75 }], passes2: [{ to: 'B2', start: 0.2, end: 0.8 }], passes3: [{ to: 'V2', start: 0.1, end: 0.7 }],
          },
          {
            title: 'NO RUSH',
            text: ['Passed it? *Move* with your friend.', 'Keep the ball *close*, head *up*.', 'Look for a *free gate*.'],
            tags: { G2: 'HEAD UP' }, tagPlace: 'below', timing: { move: 3.4 },
            moves: [
              run('G2', [[47, 28], [53, 29]], { start: 0.05, end: 0.95 }),
              run('G1', [[37, 17.7], [44, 17], [50, 17]], { start: 0, end: 0.95 }),
              run('B2', [[64, 42], [60, 46]], { start: 0.05, end: 0.95, arrow: false }), run('B1', [[65, 31], [63, 36]], { start: 0, end: 0.9, arrow: false }),
              run('V2', [[25.5, 53], [31, 46]], { start: 0.05, end: 0.95, arrow: false }), run('V1', [[42, 43]], { start: 0, end: 0.9, arrow: false }),
            ],
          },
          {
            title: 'FREE GATE? GO!',
            text: ['There\'s one! *Nobody* is using it.', 'One on *each side* of the gate.', 'Now you\'re ready to *pass*.'],
            tags: { G1: 'RUN', G2: 'DRIBBLE' }, tagPlace: 'below', zones: [{ at: [64, 17], r: 7 }], timing: { move: 2.8 },
            moves: [
              drib('G2', [], gB.in, gB.out, { start: 0.1, end: 0.9 }), run('G1', [[57, 10], [64, 8.8], gB.out], { start: 0, end: 0.95 }),
              drib('B2', [], gD.in, gD.out, { start: 0.1, end: 0.8, arrow: false }), run('B1', [[66, 45], [73, 50], gD.out], { start: 0, end: 0.95, arrow: false }),
              drib('V2', [], gF.in, gF.out, { start: 0.1, end: 0.8, arrow: false }), run('V1', [[37, 32], gF.out], { start: 0, end: 0.9, arrow: false }),
            ],
          },
          {
            title: 'LOOK, THEN PASS',
            text: ['Is your friend *ready*?', '*Pass* through the gate.', 'Friend: *on your toes*, soft touch.'],
            tags: { G2: 'HEAD UP' }, tagPlace: 'below', timing: { move: 2 },
            face: { G1: gB.in, B1: gD.in, V1: gF.in },
            passes: [{ to: 'G1', start: 0.15, end: 0.75 }], passes2: [{ to: 'B1', start: 0.1, end: 0.7 }], passes3: [{ to: 'V1', start: 0.2, end: 0.8 }],
          },
          {
            title: 'UH OH, IT\'S BUSY',
            text: ['Green wants *this gate*...', '...but purple got there *first*.', '*Head up*, so you don\'t bump!'],
            tags: { G1: 'HEAD UP' }, tagPlace: 'below', zones: [{ at: [36, 17], r: 7 }], timing: { move: 3 },
            moves: [
              run('G1', [[64, 17], [57, 23], [51, 26]], { start: 0.1, end: 0.95 }),
              run('G2', [[62, 31]], { start: 0, end: 0.6, arrow: false }),
              drib('V1', [[24, 22], [23, 13]], gA.out, gA.in, { start: 0, end: 0.7 }),
              run('V2', [[36, 38], [41, 30], gA.in], { start: 0, end: 0.75 }),
              drib('B1', [[62, 65.2], [48, 60]], gE.in, gE.out, { start: 0.05, end: 0.95, arrow: false }),
              run('B2', [[50, 47], [38, 45], [26, 52], gE.out], { start: 0, end: 0.9, arrow: false }),
            ],
          },
          {
            title: 'DON\'T FORCE IT',
            text: ['*Turn away* and *keep the ball*.', '*Wait* for a gate to be free.', 'There\'s one! *Both* of you go.'],
            tags: { G1: 'TURN' }, tagPlace: 'below', zones: [{ at: [72, 37], r: 7 }], timing: { move: 3.8 },
            moves: [
              drib('G1', [[49, 34], [58, 45], [66, 48]], gC.out, gC.in, { start: 0, end: 0.95 }),
              run('G2', [gC.in], { start: 0.35, end: 0.95 }),
              run('B2', [[33, 64], [30, 62]], { start: 0.6, end: 1, arrow: false }),
              run('V1', [[27, 10], [26, 13]], { start: 0.6, end: 1, arrow: false }),
              run('V2', [[46, 24], [44, 22]], { start: 0.2, end: 0.9, arrow: false }),
            ],
            passes2: [{ to: 'B2', start: 0.2, end: 0.55 }], passes3: [{ to: 'V2', start: 0.1, end: 0.5 }],
          },
          // ---- real time: keep the ball, wait for a free gate, then go ----
          {
            title: 'IN REAL TIME', text: ['Now at *game speed*.', 'Ball *close*, head *up*, no rush.'], noArrows: true, timing: Object.assign({}, RT, { move: 4 }),
            passes: [{ to: 'G2', start: 0.04, end: 0.2 }],
            moves: [
              run('G1', [[72, 37], [77, 50], gD.out], { start: 0.1, end: 0.85 }),
              drib('G2', [[61, 40], [53, 42]], gD.in, gD.out, { start: 0.22, end: 0.95 }),
              drib('B2', [[22, 52]], gF.in, gF.out, { start: 0, end: 0.5 }),
              run('B1', [[40, 40], [34, 31], gF.out], { start: 0, end: 0.55 }),
              drib('V2', [[45, 31], [53, 30]], gB.in, gB.out, { start: 0, end: 0.75 }),
              run('V1', [[37, 8.6], [54, 9], gB.out], { start: 0, end: 0.85 }),
            ],
            passes2: [{ to: 'B1', start: 0.62, end: 0.8 }],
          },
          {
            title: 'IN REAL TIME', text: ['Gate busy? *Keep the ball*.', 'Free? *Both* of you go.'], noArrows: true, timing: Object.assign({}, RT, { move: 4.4 }),
            passes: [{ to: 'G1', start: 0.04, end: 0.2 }], passes3: [{ to: 'V1', start: 0.02, end: 0.18 }],
            moves: [
              drib('G1', [[72.5, 51], [61, 48], [50, 46]], gE.in, gE.out, { start: 0.2, end: 0.95 }),
              run('G2', [[48, 60], [44, 64.8], gE.out], { start: 0.08, end: 0.8 }),
              run('B2', [[28, 37], [23.5, 24], [23.5, 15], gA.out], { start: 0, end: 0.75 }),
              drib('B1', [[38, 37], [44, 31]], gA.in, gA.out, { start: 0.05, end: 0.85 }),
              drib('V1', [[77, 18]], gC.in, gC.out, { start: 0.2, end: 0.7 }),
              run('V2', [[60, 30], [64, 41], gC.out], { start: 0.08, end: 0.75 }),
            ],
          },
          {
            title: 'IN REAL TIME', text: ['How many gates in *one minute?*', 'Then try to *beat it*.'], noArrows: true, timing: Object.assign({}, RT, { move: 1.6, hold: 1.4 }),
            face: { G2: gE.in, B2: gA.in, V2: gC.in },
            passes: [{ to: 'G2', start: 0.12, end: 0.6 }], passes2: [{ to: 'B2', start: 0.05, end: 0.5 }], passes3: [{ to: 'V2', start: 0.2, end: 0.7 }],
          },
        ],
        summary: ['*Inside* of your foot.', '*Pass*, then *move*.', '*Wait* for a free gate.', '*Don\'t force it*.'],
      }),

      // ---------------- 2: 3 v 3 ----------------
      Object.assign({}, common, {
        id: 'gates-game',
        video: 'videos/first-passes-2.mp4',
        kicker: 'Clip 2 · 3 v 3',
        title: 'The Gates Game',
        tagline: 'Pass through a gate to a friend: 1 point.',
        intro: ['*3 v 3*. *Four gates*.', 'Pass *through a gate* to a friend.', 'That\'s *1 point*. Any gate!'],
        keyPhrase: { big: 'FIND AN OPEN GATE', small: 'Get to the other side' },
        edges: [gA, gB, gD, gE].map(g => g.edge),
        legendTeams: [{ label: 'Greens', color: G }, { label: 'Blues', color: B }],
        players: [
          { id: 'G1', team: 'a', x: 50, y: 47 }, { id: 'G2', team: 'a', x: 38, y: 43 }, { id: 'G3', team: 'a', x: 62, y: 43 },
          { id: 'B1', team: 'd', x: 50, y: 30 }, { id: 'B2', team: 'd', x: 40, y: 31 }, { id: 'B3', team: 'd', x: 60, y: 31 },
        ],
        ball: { owner: 'G1' },
        steps: [
          { title: 'THE SET-UP', text: ['*Four gates*. Both teams can use them all.', 'Pass through one to a friend = *1 point*.', 'Defenders *can\'t stand* in a gate.'], face: { G1: [50, 30] } },
          {
            title: 'SPREAD OUT',
            text: ['One *dribbles*.', 'Friends: *move away* from the ball.', 'Now there\'s *space*.'],
            tags: { G2: 'SPREAD OUT', G3: 'SPREAD OUT' }, tagPlace: 'below', timing: { move: 2.6 },
            moves: [
              run('G1', [[53, 38]], { end: 0.95 }), run('G2', [[28, 34]], { end: 0.9 }), run('G3', [[73, 39]], { end: 0.9 }),
              run('B1', [[52, 29]], { start: 0.1, end: 0.95, arrow: false }), run('B2', [[34, 31]], { start: 0.15, end: 0.95, arrow: false }), run('B3', [[66, 34]], { start: 0.15, end: 0.95, arrow: false }),
            ],
          },
          {
            title: 'GET TO THE OTHER SIDE',
            text: ['Your friend has the ball?', 'Run to the *other side* of a gate.', 'Now they can *pass through it*.'],
            tags: { G2: 'RUN' }, tagPlace: 'auto', zones: [{ at: [36, 17], r: 7 }], timing: { move: 3 },
            moves: [
              run('G2', [[23.5, 24], [24, 14], gA.out], { end: 0.85 }), drib('G1', [[48, 32]], [44.5, 25], gA.out, { start: 0.15, end: 0.95 }),
              run('B1', [[52, 25]], { start: 0.3, end: 1, arrow: false }), run('B2', [[31, 27]], { start: 0.3, end: 1, arrow: false }),
              run('B3', [[62, 31]], { start: 0.1, end: 0.9, arrow: false }), run('G3', [[71, 33]], { start: 0.1, end: 0.9, arrow: false }),
            ],
          },
          {
            title: 'PASS THROUGH IT!',
            text: ['*Inside* of your foot.', 'Through the gate, to a friend...', '...that\'s *1 point!*'],
            tags: { G2: '1 POINT' }, tagPlace: 'auto', timing: { move: 1.8 },
            passes: [{ to: 'G2', start: 0.12, end: 0.65 }],
            moves: [run('B2', [[29, 22.5]], { start: 0.1, end: 0.9, arrow: false }), run('B1', [[50, 28]], { start: 0.2, end: 1, arrow: false }), run('G1', [[46, 31]], { start: 0.3, end: 1, arrow: false })],
            face: { G2: [44.5, 25] },
          },
          {
            title: 'KEEP PLAYING',
            text: ['The game *doesn\'t stop*.', 'Next point: a *different gate*.', 'Friends: *move again*.'],
            tags: { G2: 'DRIBBLE' }, tagPlace: 'auto', timing: { move: 3.6 },
            moves: [
              run('G2', [[37, 8.8], [46, 14], [47, 26], [45, 39]], { start: 0, end: 0.95 }),
              run('G1', [[37, 41], [25, 50], gE.out], { start: 0, end: 0.8 }),
              run('B1', [[43, 38], [38.5, 51]], { start: 0.1, end: 0.95, arrow: false }),
              run('B2', [[30, 27], [35, 34]], { start: 0.2, end: 1, arrow: false }),
              run('B3', [[58, 36]], { start: 0.2, end: 0.95, arrow: false }), run('G3', [[73, 40]], { start: 0.1, end: 0.95, arrow: false }),
            ],
          },
          {
            title: 'DON\'T FORCE IT',
            text: ['A blue is *in the way*.', '*Keep the ball* and turn away.', 'Look again. Which gate is *open*?'],
            tags: { B1: 'BLOCK', G2: 'TURN' }, tagPlace: 'auto', zones: [{ at: [64, 57], r: 7 }], timing: { move: 3 },
            moves: [
              drib('G2', [[47, 43]], [54, 48], gD.out, { start: 0.05, end: 0.95 }),
              run('G3', [[76, 52], gD.out], { start: 0, end: 0.85 }),
              run('B3', [[62, 42]], { start: 0.3, end: 1, arrow: false }), run('B2', [[46, 39]], { start: 0.2, end: 1, arrow: false }),
              run('G1', [[31, 63.5]], { start: 0.3, end: 1, arrow: false }), run('B1', [[43, 51]], { start: 0.3, end: 1, arrow: false }),
            ],
          },
          {
            title: 'OPEN? PASS!',
            text: ['*Pass* through the open gate.', 'Another point: that\'s *two*.'],
            tags: { G3: '1 POINT' }, tagPlace: 'below', timing: { move: 1.8 }, face: { G3: [54, 48] },
            passes: [{ to: 'G3', start: 0.12, end: 0.65 }],
            moves: [run('B3', [[68, 47]], { start: 0.15, end: 1, arrow: false }), run('B2', [[51, 38]], { start: 0.1, end: 1, arrow: false }), run('B1', [[45, 48]], { start: 0.3, end: 1, arrow: false }), run('G2', [[55, 45]], { start: 0.4, end: 1, arrow: false })],
          },
          {
            title: 'BLUES WIN IT',
            text: ['A *big touch*, and blue *wins it*.', 'Now *blues* can score.', '*Any gate*. Go!'],
            tags: { B3: 'WON IT!' }, tagPlace: 'auto', timing: { move: 2.2 },
            moves: [
              run('G3', [[76, 55]], { start: 0, end: 0.6 }), run('B3', [[74.5, 47.5]], { start: 0.15, end: 0.65, arrow: false }),
              run('B2', [[54, 32]], { start: 0.3, end: 1, arrow: false }), run('G2', [[60, 41]], { start: 0.4, end: 1, arrow: false }),
              run('B1', [[33, 42]], { start: 0.2, end: 1, arrow: false }), run('G1', [[40, 50]], { start: 0.2, end: 1, arrow: false }),
            ],
            ball: { pass: 'B3', start: 0.45, end: 0.65, arrow: false },
          },
          {
            title: 'SAME IDEA FOR BLUES',
            text: ['One *dribbles*, one gets to the *other side*.', 'Greens: lost it? *Get back!*'],
            tags: { B2: 'RUN' }, tagPlace: 'auto', zones: [{ at: [64, 17], r: 7 }], timing: { move: 3 },
            moves: [
              drib('B3', [[76, 30], [76, 17]], gB.out, gB.in, { start: 0, end: 0.95 }), run('B2', [gB.in], { start: 0.1, end: 0.75 }),
              run('G2', [[65, 29]], { start: 0.1, end: 0.95, arrow: false }), run('G3', [[73, 31]], { start: 0.15, end: 1, arrow: false }),
              run('G1', [[46, 38]], { start: 0, end: 0.95, arrow: false }), run('B1', [[27, 35]], { start: 0, end: 0.95, arrow: false }),
            ],
          },
          {
            title: '1 POINT TO BLUES',
            text: ['*Look up*, pass *through*, 1 point.', 'Then *everyone moves* again.'],
            tags: { B2: '1 POINT' }, tagPlace: 'below', timing: { move: 1.8 }, face: { B2: gB.out },
            passes: [{ to: 'B2', start: 0.12, end: 0.6 }],
            moves: [run('G2', [[64, 34]], { start: 0.15, end: 1, arrow: false }), run('G3', [[71, 36]], { start: 0.2, end: 1, arrow: false }), run('G1', [[44, 33]], { start: 0.1, end: 1, arrow: false }), run('B1', [[23.5, 25]], { start: 0.1, end: 1, arrow: false })],
          },
          // ---- real time: the game carries on ----
          {
            title: 'IN REAL TIME', text: ['Now at *game speed*.', 'Blues go for a *different gate*.'], noArrows: true, timing: Object.assign({}, RT, { move: 1.9 }),
            moves: [
              drib('B2', [[53, 24]], [45, 24], gA.out, { start: 0, end: 0.9 }), run('B1', [[23.5, 15], gA.out], { start: 0, end: 0.8 }), run('B3', [[72, 23], [68, 28]], { start: 0.1, end: 1 }),
              run('G2', [[53, 28]], { start: 0.1, end: 1 }), run('G1', [[38, 31]], { start: 0, end: 0.9 }), run('G3', [[56, 41]], { start: 0, end: 1 }),
            ],
          },
          {
            title: 'IN REAL TIME', text: ['Through the gate: *1 point*.', 'Play *carries on*.'], noArrows: true, timing: Object.assign({}, RT, { move: 1.2 }), face: { B1: [45, 24] },
            passes: [{ to: 'B1', start: 0.05, end: 0.6 }],
            moves: [run('G1', [[30, 25]], { start: 0.1, end: 1 }), run('G2', [[49, 34]], { start: 0.1, end: 1 }), run('G3', [[45, 50]], { start: 0, end: 1 }), run('B2', [[42, 28]], { start: 0.4, end: 1 }), run('B3', [[62, 34]], { start: 0, end: 1 })],
          },
          {
            title: 'IN REAL TIME', text: ['*Big touch!* Greens win it.', 'Friends: *get to a gate*.'], noArrows: true, timing: Object.assign({}, RT, { move: 1.5 }),
            moves: [run('B1', [[24, 18.5]], { start: 0, end: 0.6 }), run('G1', [[26, 27]], { start: 0.1, end: 0.6 }), run('G3', [[35, 47], [26, 51]], { start: 0, end: 1 }), run('G2', [[54, 42]], { start: 0, end: 1 }), run('B2', [[38, 34]], { start: 0, end: 1 }), run('B3', [[56, 36]], { start: 0, end: 1 })],
            ball: { pass: 'G1', start: 0.4, end: 0.62, arrow: false },
          },
          {
            title: 'IN REAL TIME', text: ['*Head up*. This gate is *open*.', 'A friend is on the *other side*.'], noArrows: true, timing: Object.assign({}, RT, { move: 2.2 }),
            moves: [
              drib('G1', [[27, 38], [36, 44]], [43, 51], gE.out, { start: 0, end: 0.95 }), run('G3', [[25, 58], gE.out], { start: 0, end: 0.6 }), run('G2', [[60, 47]], { start: 0, end: 1 }),
              run('B1', [[28, 31], [33, 38]], { start: 0.1, end: 1 }), run('B2', [[43, 40]], { start: 0.1, end: 1 }), run('B3', [[56, 43]], { start: 0.1, end: 1 }),
            ],
          },
          {
            title: 'IN REAL TIME', text: ['*1 point!*', 'Keep going: first team to *five?*'], noArrows: true, timing: Object.assign({}, RT, { move: 1.4, hold: 1.2 }), face: { G3: [43, 51] },
            passes: [{ to: 'G3', start: 0.05, end: 0.55 }],
            moves: [run('B1', [[30, 47]], { start: 0, end: 0.9 }), run('B2', [[41, 45]], { start: 0, end: 0.9 }), run('B3', [[53, 47]], { start: 0, end: 0.9 }), run('G1', [[47, 53]], { start: 0.4, end: 1 }), run('G2', [[66, 49]], { start: 0, end: 0.9 })],
          },
        ],
        summary: ['*Spread out*.', 'Get to the *other side* of a gate.', 'Blocked? *Keep it*, look again.', '*Pass*, then *move*.'],
      }),
    ],
  });
})();
