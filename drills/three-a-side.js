/*
 * SESSION (DRAFT): 3-a-Side: Spread Out (Attacking · small-sided game, U6–U7)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved.
 *
 * 3 v 3 (the U7 match format from 2026-27): no keepers, a small goal each end, start from the goal line, score from the
 * other half. 1: Make a Triangle (spread out, dribble into space, someone comes = pass, score).
 * 2: Lost It? Get Back! (everyone gets back, closest one goes, win it, spread out again).
 * The real-time part is the same pattern turned round, so the blues have a go (see flip()).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1';
  const TOP = [50, 5.5], BOT = [50, 69.5];
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.8 };
  const TRI = [{ from: 'G1', to: 'G2' }, { from: 'G2', to: 'G3' }, { from: 'G3', to: 'G1' }];

  // the same step turned round for the blues, in real time
  const WHO = { G1: 'B3', G2: 'B2', G3: 'B1', B1: 'G3', B2: 'G2', B3: 'G1' };
  const turn = p => [100 - p[0], 75 - p[1]];
  const flip = (s, text, move) => {
    const o = { title: 'IN REAL TIME', text, noArrows: true, timing: Object.assign({}, RT, move ? { move } : {}) };
    if (s.moves) o.moves = s.moves.map(m => Object.assign({}, m, { id: WHO[m.id] }, m.to ? { to: turn(m.to) } : {}, m.path ? { path: m.path.map(turn) } : {}));
    if (s.passes) o.passes = s.passes.map(p => Object.assign({}, p, { to: WHO[p.to] }));
    if (s.ball) o.ball = Object.assign({}, s.ball, s.ball.pass ? { pass: WHO[s.ball.pass] } : {}, s.ball.to ? { to: turn(s.ball.to) } : {});
    return o;
  };

  const common = {
    plain: true, goals: [],
    areas: [{ x: 26, y: 7, w: 48, h: 61 }],
    marks: [{ x: 26, y: 37.5, w: 48, h: 0 }],
    miniGoals: [{ at: BOT, angle: 180, scale: 0.9 }, { at: TOP, angle: 0, scale: 0.9 }],
    dims: [{ a: [20, 7], b: [20, 68], label: '20 yds' }, { a: [26, 73], b: [74, 73], label: '15 yds' }],
    tagPlace: 'below',   // greens attack up the screen, so labels underneath never cover the ball
    ballAhead: true,
    facing: { a: -1, d: 1 },
    legendTeams: [{ label: 'Greens', color: G }, { label: 'Blues', color: B }],
  };
  const team = pos => Object.keys(pos).map(id => ({ id, team: id[0] === 'G' ? 'a' : 'd', x: pos[id][0], y: pos[id][1] }));

  // ---------------- clip 1 ----------------
  const spread = {
    title: 'SPREAD OUT',
    text: ['One stays *back*. Two go *wide*.', 'That makes a *triangle*.'],
    tags: { G2: 'SPREAD OUT', G3: 'SPREAD OUT' }, lanes: TRI, timing: { move: 2.6 },
    moves: [{ id: 'G2', to: [33, 48], end: 0.9 }, { id: 'G3', to: [67, 46], end: 0.9 }],
  };
  const dribble = {
    title: 'SPACE? DRIBBLE!',
    text: ['Is there *space* in front of you?', '*Dribble* into it.', 'Friends *move up* with you.'],
    tags: { G1: 'DRIBBLE' }, timing: { move: 3 },
    moves: [
      { id: 'G1', path: [[49, 53], [48, 47]], end: 0.95 },
      { id: 'G2', to: [32, 39], start: 0.1, end: 0.95 }, { id: 'G3', to: [68, 37], start: 0.1, end: 0.95 },
      { id: 'B1', to: [46, 36], start: 0.2, end: 0.95, arrow: false }, { id: 'B2', to: [56, 28], start: 0.2, end: 0.9, arrow: false },
    ],
  };
  const pass = {
    title: 'SOMEONE COMES? PASS!',
    text: ['A blue comes to *you*.', 'So a friend is *free*. *Pass!*', 'Nobody comes? *Keep dribbling*.'],
    tags: { G3: 'FREE' }, timing: { move: 2.8 },
    moves: [
      { id: 'B1', to: [47, 40.5], start: 0, end: 0.4 },
      { id: 'G3', to: [68, 31], start: 0.1, end: 0.8 },
      { id: 'G2', to: [33, 30], start: 0.1, end: 0.9, arrow: false },
      { id: 'B3', to: [44, 18], start: 0.1, end: 0.9, arrow: false },
    ],
    passes: [{ to: 'G3', start: 0.35, end: 0.8 }],
  };
  const drive = {
    title: 'DRIBBLE TO GOAL',
    text: ['*Dribble* at the goal.', 'Get into *their half* before you shoot.'],
    tags: { G3: 'DRIBBLE' }, timing: { move: 2.6 },
    moves: [
      { id: 'G3', path: [[66, 22], [60, 17]], end: 0.95 },
      { id: 'B2', to: [66, 28.5], start: 0.25, end: 0.95, arrow: false }, { id: 'B3', to: [48, 16], start: 0.2, end: 0.95, arrow: false },
      { id: 'G2', to: [36, 22], start: 0.1, end: 0.9, arrow: false }, { id: 'G1', to: [48, 36], start: 0.1, end: 0.95, arrow: false },
      { id: 'B1', to: [54, 31], start: 0.1, end: 0.95, arrow: false },
    ],
  };
  const score = {
    title: 'SCORE!',
    text: ['Pass it *into the goal*.'],
    tags: { G3: 'SCORE' }, timing: { move: 1.8 },
    ball: { to: TOP, start: 0.1, end: 0.5 },
    moves: [{ id: 'G2', to: [40, 17], start: 0, end: 0.7, arrow: false }, { id: 'B3', to: [51, 13], start: 0.1, end: 0.6, arrow: false }],
  };
  const again = {
    title: 'BLUES START',
    text: ['Blues start from *their goal line*.', 'Greens go back to *their half*.', 'Now the *blues* spread out.'],
    timing: { move: 3 },
    ball: { pass: 'B3', start: 0.1, end: 0.35, arrow: false },
    moves: [
      { id: 'B3', to: [50, 13], start: 0, end: 0.35, arrow: false }, { id: 'B1', to: [43, 20], start: 0, end: 0.8, arrow: false }, { id: 'B2', to: [57, 20], start: 0, end: 0.8, arrow: false },
      { id: 'G1', to: [50, 59], end: 0.95 }, { id: 'G2', to: [42, 47], end: 0.95 }, { id: 'G3', to: [56, 45], end: 0.95 },
    ],
  };
  const go = ['Now the *blues* have a go.', '*Spread out*, *dribble*, *pass*, *score*.'];

  // ---------------- clip 2 ----------------
  const lost = {
    title: 'OH NO, LOST IT!',
    text: ['Green dribbles in...', '...and a blue *wins it*.', 'That\'s OK. *What next?*'],
    tags: { B2: 'WON IT!' }, tagPlace: 'auto', timing: { move: 2.6 },
    moves: [{ id: 'G3', to: [62, 28], end: 0.6 }, { id: 'B2', to: [60, 23], start: 0.15, end: 0.7 }],
    ball: { pass: 'B2', start: 0.6, end: 0.8, arrow: false },
  };
  const back = {
    title: 'EVERYONE GETS BACK',
    text: ['Don\'t stop. Don\'t be sad. *Run!*', 'Get between the *ball* and *your goal*.'],
    tags: { G1: 'GET BACK', G2: 'GET BACK', G3: 'GET BACK' }, timing: { move: 3 },
    moves: [
      { id: 'G3', to: [60, 42], start: 0, end: 0.9, ease: 'out' }, { id: 'G2', to: [41, 48], start: 0, end: 0.9, ease: 'out' }, { id: 'G1', to: [51, 57], start: 0, end: 0.8, ease: 'out' },
      { id: 'B2', to: [58, 32], start: 0.1, end: 0.95, arrow: false }, { id: 'B1', to: [36, 33], start: 0.1, end: 0.95, arrow: false }, { id: 'B3', to: [50, 21], start: 0.1, end: 0.95, arrow: false },
    ],
  };
  const slow = {
    title: 'CLOSEST ONE GOES',
    text: ['*Closest* green goes to the ball.', '*Slow down* when you get there.', 'The other two *guard the goal*.'],
    tags: { G3: 'SLOW DOWN', G1: 'GUARD THE GOAL' }, timing: { move: 2.6 },
    moves: [
      { id: 'B2', to: [57, 36], start: 0, end: 0.9, arrow: false }, { id: 'G3', to: [57.5, 42.5], start: 0, end: 0.7 },
      { id: 'G1', to: [54, 54], start: 0.1, end: 0.8 }, { id: 'G2', to: [43, 49], start: 0.1, end: 0.8, arrow: false },
      { id: 'B1', to: [40, 36], start: 0.1, end: 0.9, arrow: false },
    ],
  };
  const win = {
    title: 'WIN IT BACK',
    text: ['Big touch? *Pounce!*'],
    tags: { G3: 'WON IT!' }, timing: { move: 2 },
    moves: [{ id: 'G3', to: [59, 43], start: 0.2, end: 0.6 }, { id: 'B2', to: [54, 38], start: 0.1, end: 0.6, arrow: false }],
    ball: { pass: 'G3', start: 0.25, end: 0.6, arrow: false },
  };
  const respread = {
    title: 'SPREAD OUT AGAIN',
    text: ['We\'ve got it! *Spread out*.', 'Make your *triangle*.', '*Pass* to a free friend.'],
    tags: { G2: 'SPREAD OUT' }, lanes: TRI, timing: { move: 3 },
    moves: [
      { id: 'G2', to: [32, 42], start: 0, end: 0.6 }, { id: 'G1', to: [48, 57], start: 0, end: 0.6, arrow: false },
      { id: 'G3', to: [63, 46], start: 0, end: 0.45, arrow: false }, { id: 'B1', to: [47, 34], start: 0, end: 0.7, arrow: false },
      { id: 'B2', to: [58, 40], start: 0.1, end: 0.6, arrow: false }, { id: 'B3', to: [54, 18], start: 0.1, end: 0.8, arrow: false },
    ],
    passes: [{ to: 'G2', start: 0.5, end: 0.9 }],
  };
  const drive2 = {
    title: 'DRIBBLE AND GO',
    text: ['*Dribble* into the space.', 'Blues: now *you* get back!'],
    tags: { G2: 'DRIBBLE' }, timing: { move: 2.8 },
    moves: [
      { id: 'G2', path: [[32, 28], [39, 17]], end: 0.95 },
      { id: 'B1', to: [43, 29.5], start: 0.1, end: 0.95, arrow: false }, { id: 'B3', to: [52, 16], start: 0.1, end: 0.95, arrow: false }, { id: 'B2', to: [55, 29], start: 0.1, end: 0.95, arrow: false },
      { id: 'G3', to: [65, 30], start: 0.05, end: 0.95, arrow: false }, { id: 'G1', to: [49, 42], start: 0.1, end: 0.95, arrow: false },
    ],
  };
  const score2 = {
    title: 'SCORE!',
    text: ['*Everyone back*, *win it*, *spread out*, *score*.'],
    tags: { G2: 'SCORE' }, timing: { move: 1.8 },
    ball: { to: TOP, start: 0.1, end: 0.5 },
    moves: [{ id: 'G3', to: [62, 22], start: 0, end: 0.7, arrow: false }, { id: 'B3', to: [49, 13], start: 0.1, end: 0.6, arrow: false }],
  };
  const again2 = Object.assign({}, again, {
    text: ['Blues start from *their goal line*.', 'Greens go back to *their half*.', 'Now the *blues* have a go.'],
    moves: [
      { id: 'B3', to: [50, 13], start: 0, end: 0.35, arrow: false }, { id: 'B1', to: [36, 26], start: 0.1, end: 0.9, arrow: false }, { id: 'B2', to: [66, 28], start: 0.1, end: 0.9, arrow: false },
      { id: 'G1', to: [50, 60], end: 0.95 }, { id: 'G2', to: [40, 50], end: 0.95 }, { id: 'G3', to: [56, 47], end: 0.95 },
    ],
  });
  const go2 = ['Now the *blues* lose it...', '...and *everyone gets back*.'];

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'three-a-side',
    draft: true,
    title: '3-a-Side: Spread Out',
    subtitle: 'Make a triangle',
    type: 'Game',
    category: 'attacking',
    topics: ['Dribbling', 'Passing', 'Small-sided games'],
    squad: [6, 12],
    thumb: 'assets/thumbs/three-a-side.jpg',
    summary: 'A first 3 v 3 game for the youngest players. Spread out into a triangle, dribble into space, pass when someone comes, and everyone gets back when we lose it.',
    keyPhrase: 'Make a triangle',
    ages: { from: 6, to: 7 },

    cards: [
      {
        title: 'When we have the ball',
        lead: '*Spread out*. Make a *triangle*.',
        columns: [
          { heading: 'With the ball', items: ['Space in front? *Dribble*', 'Someone comes? *Pass*', 'Near their goal? *Score!*'] },
          { heading: 'Without it', items: ['Stay *away from the ball*', 'One *back*, two *wide*', '*Move up* with your friends'] },
        ],
        phrase: { big: 'MAKE A TRIANGLE', small: 'One back, two wide' },
      },
      {
        title: 'When we lose it',
        lead: '*Everyone gets back*.',
        columns: [
          { heading: 'Get back', items: ['*Run* straight away', 'Get between the *ball* and *your goal*'] },
          { heading: 'Win it', items: ['*Closest one* goes', '*Slow down* when you get there', 'Won it? *Spread out again*'] },
        ],
        phrase: { big: 'EVERYONE GETS BACK', small: 'Then spread out again' },
      },
    ],
    keywords: [
      { word: 'Triangle', meaning: 'The shape three players make when they spread out: one back, two wide.' },
      { word: 'Spread out', meaning: 'Move away from the ball and your friends, so there is room to play.' },
      { word: 'Space', meaning: 'Grass with nobody on it.' },
      { word: 'Free', meaning: 'Nobody is close to you, so a friend can pass to you.' },
      { word: 'Get back', meaning: 'Run towards your own goal when the other team has the ball.' },
    ],
    training: {
      area: 'About 20 × 15 yards, with a line across the middle.',
      players: '3 v 3, no keepers. More players? Set up another pitch so nobody stands and waits.',
      equipment: 'Two small goals, cones or flat markers, bibs, size 3 balls.',
      setup: [
        'Start from your own goal line with a dribble or a pass. The other team goes back to their own half.',
        'You must be in the other team\'s half to score.',
        'After a goal, the other team starts from their goal line.',
        'Ball off the side? Dribble it or pass it back in. Give them 3 big steps of room.',
        'Play short games of a few minutes, then swap who plays who.',
        'All round the ball? Call "Triangle!" and let them sort it out. Then play on.',
        'Too easy? Make the pitch smaller. Too hard? Make it bigger.',
        'No heading at these ages (FA guidance).',
      ],
    },
    questions: [
      'Where is your triangle?',
      'Is there space in front of you? What can you do?',
      'Someone is coming to you. Who is free?',
      'We lost the ball. Where do we run?',
      'We won it back. What do we do now?',
    ],

    clips: [
      Object.assign({}, common, {
        id: 'make-a-triangle',
        video: 'videos/three-a-side-1.mp4',
        kicker: 'Clip 1 · 3 v 3',
        title: 'Make a Triangle',
        tagline: 'Spread out, then dribble or pass.',
        intro: ['*3 v 3*, no keepers, two small goals.', '*Spread out* into a triangle.', '*Dribble* or *pass*? Look and choose.'],
        keyPhrase: { big: 'MAKE A TRIANGLE', small: 'One back, two wide' },
        players: team({ G1: [50, 59], G2: [41, 51], G3: [60, 51], B1: [44, 30], B2: [58, 28], B3: [50, 16] }),
        ball: { owner: 'G1' },
        steps: [
          { title: 'THE SET-UP', text: ['*3 v 3*. No keepers.', 'Greens start from *their goal line*.', 'Blues go back to *their half*.'] },
          spread, dribble, pass, drive, score, again,
          flip(spread, go), flip(dribble, go, 2), flip(pass, go), flip(drive, go), flip(score, go, 1.6),
        ],
        summary: ['*Spread out*: one back, two wide.', 'Space? *Dribble*.', 'Someone comes? *Pass*.', 'In their half? *Score!*'],
      }),
      Object.assign({}, common, {
        id: 'get-back',
        video: 'videos/three-a-side-2.mp4',
        kicker: 'Clip 2 · 3 v 3',
        title: 'Lost It? Get Back!',
        tagline: 'Everyone gets back, then spread out again.',
        intro: ['Everyone loses the ball sometimes.', 'Lost it? *Everyone gets back*.', 'Won it? *Spread out again*.'],
        keyPhrase: { big: 'EVERYONE GETS BACK', small: 'Then spread out again' },
        players: team({ G1: [50, 50], G2: [33, 34], G3: [68, 34], B1: [44, 27], B2: [58, 20], B3: [47, 14] }),
        ball: { owner: 'G3' },
        steps: [
          { title: 'THE SET-UP', text: ['Greens have the ball.', 'They are in a nice *triangle*.'], lanes: TRI },
          lost, back, slow, win, respread, drive2, score2, again2,
          {
            title: 'IN REAL TIME', text: go2, noArrows: true, timing: Object.assign({}, RT, { move: 2 }),
            moves: [{ id: 'B1', to: [32, 41], end: 0.9 }, { id: 'B2', to: [67, 41], end: 0.9 }, { id: 'B3', to: [50, 25], start: 0.3, end: 0.95 },
              { id: 'G3', to: [56, 48], end: 0.9 }, { id: 'G2', to: [42, 55], end: 0.9 }, { id: 'G1', to: [53, 61], end: 0.9 }],
            passes: [{ to: 'B1', start: 0, end: 0.6 }],
          },
          flip(lost, go2, 1.6), flip(back, go2, 2), flip(slow, go2, 1.4), flip(win, go2, 1.4), flip(respread, go2, 2), flip(drive2, go2, 2), flip(score2, go2, 1.6),
        ],
        summary: ['Lost it? *Everyone gets back*.', '*Closest one* goes. *Slow down*.', 'Two *guard the goal*.', 'Won it? *Spread out again*.'],
      }),
    ],
  });
})();
