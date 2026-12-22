/*
 * SESSION: Pick a Goal (Attacking · 1 v 1 game, U7–U9) (DRAFT)
 * Newly written for GRSS | RTS (not from another provider).
 *
 * 20 yd square, two small goals at each end. Dribble in, look up, pick the open goal.
 * 1: Trick and Turn (defender follows = turn to the other goal; doesn't follow = keep going). 2: Win It? Score! (the defender
 * guards both goals, wins it on a big touch and scores at the other end). Greens and blues take turns to start with the ball.
 * 3: 2 v 2 (the next step, a short clip): same goals, now you can turn or pass.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). The square is centred on (50, 36).
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1';
  const TL = [33, 9], TR = [67, 9], BL = [33, 63], BR = [67, 63];
  const turn = p => [100 - p[0], 72 - p[1]];      // the same thing for the other team
  const mirror = p => [100 - p[0], p[1]];         // the same thing on the other side

  // the same step again in real time: other players, turned round or mirrored
  const again = (s, who, fn, text, move) => {
    const o = { title: 'IN REAL TIME', text, noArrows: true, timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move } };
    if (s.moves) o.moves = s.moves.map(m => Object.assign({}, m, { id: who[m.id] }, m.to ? { to: fn(m.to) } : {}, m.path ? { path: m.path.map(fn) } : {}));
    if (s.passes) o.passes = s.passes.map(q => Object.assign({}, q, { to: who[q.to] }));
    if (s.face) o.face = Object.fromEntries(Object.entries(s.face).map(([id, q]) => [who[id], fn(q)]));
    if (s.ball) o.ball = Object.assign({}, s.ball, s.ball.pass ? { pass: who[s.ball.pass] } : {}, s.ball.to ? { to: fn(s.ball.to) } : {});
    return o;
  };

  const common = {
    plain: true, goals: [],
    areas: [{ x: 24.5, y: 10.5, w: 51, h: 51 }],
    marks: [{ x: 24.5, y: 36, w: 51, h: 0 }],
    miniGoals: [{ at: TL, angle: 0 }, { at: TR, angle: 0 }, { at: BL, angle: 180 }, { at: BR, angle: 180 }],
    dims: [{ a: [15, 10.5], b: [15, 61.5], label: '20 yds' }, { a: [24.5, 73], b: [75.5, 73], label: '20 yds' }],
    ballAhead: true,
    facing: { a: -1, d: 1 },
    legendTeams: [{ label: 'Greens', color: G }, { label: 'Blues', color: B }],
    players: [
      { id: 'G1', team: 'a', x: 50, y: 58, ball: true }, { id: 'G2', team: 'a', x: 46, y: 67 }, { id: 'G3', team: 'a', x: 54, y: 67, ball: true },
      { id: 'B1', team: 'd', x: 50, y: 14 }, { id: 'B2', team: 'd', x: 46, y: 5, ball: true }, { id: 'B3', team: 'd', x: 54, y: 5 },
    ],
    ball: { owner: 'G1' },
  };

  // ---------------- clip 1 ----------------
  const go = {
    title: 'GO!',
    text: ['Green *dribbles in*.', 'Blue comes out to *meet them*.', 'Small touches. Keep the ball *close*.'],
    timing: { move: 2.4 },
    moves: [{ id: 'G1', to: [50, 43], end: 0.95 }, { id: 'B1', to: [50, 28], start: 0.1, end: 0.95 }],
  };
  const look = {
    title: 'LOOK UP',
    text: ['*Head up*. You have *two goals*.', 'Where is the *defender*?', 'Now *pick a goal*.'],
    tags: { G1: 'HEAD UP' }, tagPlace: 'below', zones: [{ at: TL, r: 6 }, { at: TR, r: 6 }], timing: { move: 1.6 },
    moves: [{ id: 'G1', to: [49, 40], arrow: false }, { id: 'B1', to: [49.5, 29.5], arrow: false }],
  };
  const trick = {
    title: 'GO AT ONE GOAL',
    text: ['*Dribble* towards one goal.', 'Watch the defender.', 'Do they *follow you*?'],
    tags: { G1: 'DRIBBLE' }, tagPlace: 'below', timing: { move: 2.4 },
    moves: [{ id: 'G1', path: [[44, 36], [39, 31]], end: 0.9 }, { id: 'B1', to: [38.5, 22.5], start: 0.15, end: 0.95 }],
  };
  const turnGo = {
    title: 'THEY FOLLOWED? TURN!',
    text: ['The *other goal* is open.', '*Turn* away from the defender.', 'Then go *fast*.'],
    tags: { G1: 'TURN' }, tagPlace: 'below', zones: [{ at: TR, r: 6 }], timing: { move: 2.6 },
    moves: [{ id: 'G1', path: [[43, 33], [55, 27], [63, 20]], start: 0, end: 0.95 }, { id: 'B1', to: [52, 18], start: 0.3, end: 1, arrow: false }],
  };
  const score = {
    title: 'SCORE!',
    text: ['*Pass it* into the goal.', 'Get over *halfway* before you shoot.'],
    tags: { G1: 'SCORE' }, tagPlace: 'below', timing: { move: 1.8 },
    ball: { to: TR, start: 0.1, end: 0.5 },
    moves: [{ id: 'G1', to: [64, 17.5], start: 0.1, end: 0.7, arrow: false }, { id: 'B1', to: [56, 15], start: 0, end: 0.6, arrow: false }],
  };
  const swap = {
    title: 'NEXT TWO, BLUES START',
    text: ['Green *fetches the ball*. Both join their *own line*.', 'Next two step in *straight away*.', 'This time a *blue* has the ball.'],
    collect: ['G1'], ball: { give: 'B2' }, timing: { move: 3.4 },
    moves: [
      { id: 'B2', to: [50, 14], start: 0, end: 0.35, arrow: false }, { id: 'G2', to: [50, 58], start: 0, end: 0.35, arrow: false },
      { id: 'B3', to: [46, 5], start: 0.25, end: 0.5, arrow: false }, { id: 'G3', to: [46, 67], start: 0.25, end: 0.5, arrow: false },
      { id: 'B1', path: [[59, 9], [54, 5]], start: 0.3, end: 0.8, arrow: false },
      { id: 'G1', path: [[73, 15], [80, 22], [80, 60], [74, 69], [60, 69], [54, 67]], start: 0, end: 1, ease: 'linear' },
    ],
  };
  const blueGo = {
    title: 'PICK YOUR GOAL',
    text: ['Blue *looks up*...', '...and goes at *one goal*.', 'Does green *follow*?'],
    looseBalls: [[42.3, 66.5], [54, 63.3]],   // the greens put their spare balls down
    timing: { move: 2.6 },
    moves: [{ id: 'B2', path: [[49, 24], [43, 32]], end: 0.95 }, { id: 'G2', to: [51, 45], start: 0.1, end: 0.9 }],
  };
  const keep = {
    title: 'DIDN\'T FOLLOW? KEEP GOING!',
    text: ['Green stayed in the *middle*.', 'So *this goal* is open.', 'No turn needed. Just *go*.'],
    tags: { B2: 'GO!' }, tagPlace: 'auto', zones: [{ at: BL, r: 6 }], timing: { move: 2.4 },
    moves: [{ id: 'B2', path: [[37, 41], [35, 51]], start: 0, end: 0.95 }, { id: 'G2', to: [45, 52], start: 0.35, end: 1, arrow: false }],
  };
  const score2 = {
    title: 'SCORE!',
    text: ['*Pass it* into the goal.', 'Then the next two go.'],
    tags: { B2: 'SCORE' }, tagPlace: 'auto', timing: { move: 1.8 },
    ball: { to: BL, start: 0.1, end: 0.5 },
    moves: [{ id: 'B2', to: [35, 54], start: 0.1, end: 0.7, arrow: false }, { id: 'G2', to: [43, 56.5], start: 0, end: 0.6, arrow: false }],
  };
  const rtText = ['They follow? *Turn*.', 'They don\'t? *Keep going*.'];
  const rtSwap1 = {
    title: 'IN REAL TIME', text: rtText, noArrows: true, timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 3 },
    collect: ['B2'], ball: { give: 'G3' },
    moves: [
      { id: 'G3', to: [50, 58], start: 0, end: 0.35 }, { id: 'B3', to: [50, 14], start: 0, end: 0.35 },
      { id: 'G2', path: [[41, 63], [46, 67]], start: 0.35, end: 0.8 },
      { id: 'B2', path: [[27, 57], [20, 50], [20, 12], [26, 3], [40, 3], [46, 5]], start: 0, end: 1, ease: 'linear' },
    ],
  };
  // the greens' go again, on the other side
  const W1 = { G1: 'G3', B1: 'B3' };
  const rtSwap2 = {
    title: 'IN REAL TIME', text: rtText, noArrows: true, timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 3 },
    collect: ['G3'], ball: { give: 'B1' },
    moves: [
      { id: 'B1', to: [50, 14], start: 0, end: 0.35 }, { id: 'G1', to: [50, 58], start: 0, end: 0.35 },
      { id: 'B3', path: [[44, 11], [46, 5]], start: 0.4, end: 0.85 }, { id: 'B2', to: [54, 5], start: 0.2, end: 0.45 }, { id: 'G2', to: [54, 67], start: 0.2, end: 0.45 },
      { id: 'G3', path: [[27, 15], [20, 22], [20, 60], [26, 69.5], [40, 69.5], [46, 67]], start: 0, end: 1, ease: 'linear' },
    ],
  };
  const W2 = { B2: 'B1', G2: 'G1' };

  // ---------------- clip 2 ----------------
  const meet = {
    title: 'GET OUT, SLOW DOWN',
    text: ['Blue *runs out* as green starts.', 'Get close, then *slow down*.', 'Little steps. *Bend your knees*.'],
    timing: { move: 2.6 },
    moves: [{ id: 'G1', to: [50, 46], start: 0, end: 0.95 }, { id: 'B1', to: [50, 34], start: 0.05, end: 0.85, ease: 'out' }],
  };
  const guard = {
    title: 'GUARD BOTH GOALS',
    text: ['Stay *in the way*.', '*Don\'t dive in*. They will turn!', 'Move when the *ball* moves.'],
    tags: { B1: 'WAIT' }, tagPlace: 'auto', timing: { move: 2.4 },
    moves: [{ id: 'G1', to: [43, 42], end: 0.9 }, { id: 'B1', to: [45, 32], start: 0.1, end: 0.95 }],
  };
  const win = {
    title: 'BIG TOUCH? WIN IT!',
    text: ['The ball gets *too far* from green.', 'Now *pounce!*'],
    tags: { B1: 'WON IT!' }, tagPlace: 'auto', timing: { move: 2 },
    moves: [{ id: 'B1', to: [46, 37], start: 0.2, end: 0.6 }, { id: 'G1', to: [41, 41], start: 0.1, end: 0.6, arrow: false }],
    ball: { pass: 'B1', start: 0.2, end: 0.6, arrow: false },
  };
  const pick = {
    title: 'NOW YOU PICK A GOAL',
    text: ['Blue goes for the *other two goals*.', '*Look up*. Which one is open?', 'Green: lost it? *Get back!*'],
    tags: { B1: 'DRIBBLE' }, tagPlace: 'auto', zones: [{ at: BR, r: 6 }], timing: { move: 2.8 },
    moves: [{ id: 'B1', path: [[54, 41], [63, 51]], start: 0, end: 0.95 }, { id: 'G1', path: [[45, 49], [53, 55]], start: 0.1, end: 1 }],
  };
  const score3 = {
    title: 'SCORE!',
    text: ['*Win it*, *look up*, *score*.'],
    tags: { B1: 'SCORE' }, tagPlace: 'auto', timing: { move: 1.8 },
    ball: { to: BR, start: 0.1, end: 0.5 },
    moves: [{ id: 'B1', to: [64, 54], start: 0.1, end: 0.7, arrow: false }, { id: 'G1', to: [57, 58], start: 0, end: 0.6, arrow: false }],
  };
  const swap2 = {
    title: 'NEXT TWO, BLUES START',
    text: ['The scorer *fetches the ball*.', 'Next two step in *straight away*.', 'Now a *green* defends.'],
    collect: ['B1', 'G3'], ball: { give: 'B2' }, timing: { move: 3.4 },
    moves: [
      { id: 'B2', to: [50, 14], start: 0, end: 0.35, arrow: false }, { id: 'G2', to: [50, 58], start: 0, end: 0.35, arrow: false },
      { id: 'B3', to: [46, 5], start: 0.25, end: 0.5, arrow: false }, { id: 'G3', to: [46, 67], start: 0.25, end: 0.5, arrow: false },
      { id: 'G1', path: [[59, 63], [54, 67]], start: 0.3, end: 0.8, arrow: false },
      { id: 'B1', path: [[73, 57], [80, 50], [80, 12], [74, 2.5], [60, 2.5], [54, 5]], start: 0, end: 1, ease: 'linear' },
    ],
  };
  const W3 = { G1: 'B2', B1: 'G2' };
  const rt2 = ['Now a *green* wins it...', '...and scores at the *other end*.'];

  // ---------------- clip 3 (short) ----------------
  const spread = {
    title: 'SPREAD OUT',
    text: ['One green *dribbles*.', 'The other goes *wide*.'],
    tags: { G2: 'GO WIDE' }, tagPlace: 'below', timing: { move: 2.4 },
    moves: [
      { id: 'G1', to: [44, 43], end: 0.95 }, { id: 'G2', to: [64, 45], end: 0.9 },
      { id: 'B1', to: [44, 31], start: 0.1, end: 0.95, arrow: false }, { id: 'B2', to: [53, 24], start: 0.1, end: 0.95, arrow: false },
    ],
  };
  const both = {
    title: 'GO AT ONE GOAL',
    text: ['*Head up*. Watch the defenders.', 'They *both* come across.', 'So where is the *space*?'],
    tags: { G1: 'HEAD UP' }, tagPlace: 'below', zones: [{ at: TR, r: 6 }], timing: { move: 2.2 },
    moves: [
      { id: 'G1', to: [39, 38], end: 0.9 }, { id: 'G2', to: [66, 40], start: 0.1, end: 0.95, arrow: false },
      { id: 'B1', to: [39, 28], start: 0.1, end: 0.95 }, { id: 'B2', to: [47, 21], start: 0.15, end: 0.95 },
    ],
  };
  const passIt = {
    title: 'FRIEND FREE? PASS!',
    text: ['*Pass* in front of your friend.', 'Nobody free? *Turn* or *keep going*.'],
    tags: { G2: 'FREE' }, tagPlace: 'below', face: { G1: [66, 29] }, timing: { move: 2.4 },
    moves: [
      { id: 'G2', to: [66, 27], start: 0.1, end: 0.85 },
      { id: 'B2', to: [55, 19.5], start: 0.4, end: 1, arrow: false }, { id: 'B1', to: [43, 27], start: 0.4, end: 1, arrow: false },
    ],
    passes: [{ to: 'G2', start: 0.15, end: 0.75 }],
  };
  const score4 = {
    title: 'SCORE!',
    text: ['*Dribble* in and *score*.'],
    tags: { G2: 'SCORE' }, tagPlace: 'below', timing: { move: 2 },
    ball: { to: TR, start: 0.45, end: 0.75 },
    moves: [
      { id: 'G2', to: [66, 19], start: 0, end: 0.45 }, { id: 'B2', to: [59, 16], start: 0, end: 0.8, arrow: false },
      { id: 'G1', to: [44, 33], start: 0, end: 0.8, arrow: false }, { id: 'B1', to: [47, 22], start: 0, end: 0.8, arrow: false },
    ],
  };
  const rt3 = ['Next four go. *Blues* start.', '*Spread out*, *look up*, *pick a goal*.'];
  const swap3 = {
    title: 'IN REAL TIME', text: rt3, noArrows: true, timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 3.2 },
    collect: ['G2'], ball: { give: 'B4' },
    moves: [
      { id: 'B4', to: [56, 14], start: 0, end: 0.3 }, { id: 'B3', to: [38, 16], start: 0, end: 0.3 },
      { id: 'G4', to: [55, 54], start: 0, end: 0.3 }, { id: 'G3', to: [44, 58], start: 0, end: 0.3 },
      { id: 'B1', path: [[49, 14], [46, 5]], start: 0.35, end: 0.9 }, { id: 'B2', path: [[61, 10], [58.5, 5.5], [54, 5]], start: 0.2, end: 0.8 },
      { id: 'G1', path: [[24, 42], [20, 50], [20, 62], [26, 69], [40, 69], [46, 67]], start: 0, end: 1, ease: 'linear' },
      { id: 'G2', path: [[73, 15], [80, 22], [80, 60], [74, 69], [60, 69], [54, 67]], start: 0, end: 1, ease: 'linear' },
    ],
  };
  const W4 = { G1: 'B4', G2: 'B3', B1: 'G4', B2: 'G3' };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'pick-a-goal',
    draft: true,
    title: 'Pick a Goal',
    subtitle: '1 v 1 with two goals to aim at',
    type: 'Game',
    category: 'attacking',
    topics: ['Dribbling', 'Small-sided games'],
    squad: [4, 12],
    thumb: 'assets/thumbs/pick-a-goal.jpg',
    summary: 'A quick 1 v 1 game with two small goals at each end. Dribble in, look up and pick the open goal. If the defender follows you, turn and go for the other one. If the defender wins it, they score at the other end. Then try it 2 v 2.',
    keyPhrase: 'Look up, pick a goal',
    ages: { from: 7, to: 9 },

    cards: [
      {
        title: 'When you have the ball',
        lead: '*Look up*. Which goal is *open*?',
        columns: [
          { heading: 'Go at one goal', items: ['Keep the ball *close*', 'Head *up*', 'Watch the *defender*'] },
          { heading: 'Then choose', items: ['They follow? *Turn* to the other goal', 'They don\'t? *Keep going*', 'Go *fast* after you turn'] },
        ],
        phrase: { big: 'PICK A GOAL', small: 'Look up, then go' },
      },
      {
        title: 'When you defend',
        lead: '*Guard both goals*. Then win it and *score*.',
        columns: [
          { heading: 'Guard', items: ['Get out *fast*, then *slow down*', 'Stay *in the way*', '*Don\'t dive in*'] },
          { heading: 'Win it', items: ['Big touch? *Pounce!*', '*Look up*', 'Score at the *other end*'] },
        ],
        phrase: { big: 'WIN IT? SCORE!', small: 'Two goals for you too' },
      },
    ],
    keywords: [
      { word: 'Open goal', meaning: 'The goal the defender is not standing in front of.' },
      { word: 'Turn', meaning: 'Change direction with the ball, away from the defender.' },
      { word: 'Head up', meaning: 'Look at the goals and the defender, not just at the ball.' },
      { word: 'Dive in', meaning: 'Rush at the ball too soon. It makes it easy to go past you.' },
      { word: 'Big touch', meaning: 'When the ball goes too far from the dribbler\'s feet.' },
    ],
    training: {
      area: 'About 20 × 20 yards, with a line across the middle.',
      players: '4 to 6 players on a pitch, in two teams. More players? Set up another pitch so the lines stay short.',
      equipment: 'Four small goals, cones or flat markers, bibs, size 3 balls (plenty at each end).',
      setup: [
        'Put two small goals at each end, near the corners. Each team lines up behind its own end line, between its goals.',
        'One green dribbles in. One blue comes out to defend: 1 v 1.',
        'Score in either of the two goals at the other end: 1 point. You must be over halfway to shoot.',
        'If the defender wins the ball, they attack the two goals at the other end.',
        'Goal scored or ball off the pitch? That go is over. The next two start straight away.',
        'Take turns: greens start with the ball, then blues. Everyone attacks and everyone defends.',
        'Mix up who plays who, so everyone gets some close games.',
        'Too hard to score? Make the pitch wider, or let the defender start further back. Too easy? Make it narrower.',
        'Next step: 2 v 2 with the same goals. Now you can turn, keep going, or pass to a friend.',
      ],
    },
    questions: [
      'Which goal was open? How did you know?',
      'Did the defender follow you? What did you do next?',
      'When did you look up?',
      'Defending: how do you guard two goals at once?',
      'When is a good time to win the ball?',
      '2 v 2: is your friend free? When would you pass?',
    ],

    clips: [
      Object.assign({}, common, {
        id: 'trick-and-turn',
        video: 'videos/pick-a-goal-1.mp4',
        kicker: 'Clip 1 · 1 v 1',
        title: 'Which Goal Is Open?',
        tagline: 'Look up, pick a goal, and go.',
        intro: ['*1 v 1*. *Two goals* to aim at.', 'They follow you? *Turn*.', 'They don\'t? *Keep going*.'],
        keyPhrase: { big: 'PICK A GOAL', small: 'Look up, then go' },
        steps: [
          { title: 'THE SET-UP', text: ['*1 v 1*. Two small goals at *each end*.', 'Greens score at the *top*.', 'Blues score at the *bottom*.'] },
          go, look, trick, turnGo, score, swap, blueGo, keep, score2,
          rtSwap1,
          again(go, W1, mirror, rtText, 1.6), again(trick, W1, mirror, rtText, 1.5), again(turnGo, W1, mirror, rtText, 1.7), again(score, W1, mirror, rtText, 1.4),
          rtSwap2,
          again(blueGo, W2, mirror, rtText, 1.8), again(keep, W2, mirror, rtText, 1.6), again(score2, W2, mirror, rtText, 1.4),
        ],
        summary: ['*Look up*. Two goals.', 'They follow? *Turn*.', 'They don\'t? *Keep going*.', 'Go *fast* and *score*.'],
      }),
      Object.assign({}, common, {
        id: 'win-it-score',
        video: 'videos/pick-a-goal-2.mp4',
        kicker: 'Clip 2 · 1 v 1',
        title: 'Win It? Score!',
        tagline: 'Guard both goals, win it, and score.',
        intro: ['Now watch the *defender*.', '*Guard* both goals.', 'Win it? *You* pick a goal!'],
        keyPhrase: { big: 'WIN IT? SCORE!', small: 'Two goals for you too' },
        players: common.players.map(p => (p.id === 'B1' ? Object.assign({}, p, { ball: true }) : p)),   // shown only once he fetches it
        steps: [
          { title: 'THE SET-UP', text: ['Green has the ball.', 'Blue *guards* the two top goals.', 'Win it? Score in the *bottom* goals.'], looseBalls: [[54, 63.3], [46, 8.7]] },
          meet, guard, win, pick, score3, swap2,
          again(meet, W3, turn, rt2, 1.7), again(guard, W3, turn, rt2, 1.4), again(win, W3, turn, rt2, 1.2), again(pick, W3, turn, rt2, 1.9), again(score3, W3, turn, rt2, 1.5),
        ],
        summary: ['Get out *fast*, then *slow down*.', '*Guard* both goals.', 'Big touch? *Win it*.', 'Look up and *score*.'],
      }),
      Object.assign({}, common, {
        id: 'two-v-two',
        video: 'videos/pick-a-goal-3.mp4',
        kicker: 'Clip 3 · Next step',
        title: 'Now Try 2 v 2',
        tagline: 'Same goals. Now you can pass too.',
        intro: ['Same pitch, *same goals*.', 'Now you have a *friend*.', '*Turn*, *keep going* or *pass*?'],
        keyPhrase: { big: 'PICK A GOAL', small: 'Turn, keep going or pass' },
        timing: { intro: 3, read: 1.4, hold: 1.4, outro: 4 },
        players: [
          { id: 'G1', team: 'a', x: 44, y: 58 }, { id: 'G2', team: 'a', x: 62, y: 56, ball: true },   // G2's ball: shown once he fetches it
          { id: 'G3', team: 'a', x: 46, y: 67 }, { id: 'G4', team: 'a', x: 54, y: 67 },
          { id: 'B1', team: 'd', x: 45, y: 18 }, { id: 'B2', team: 'd', x: 56, y: 14 },
          { id: 'B3', team: 'd', x: 46, y: 5 }, { id: 'B4', team: 'd', x: 54, y: 5, ball: true },
        ],
        steps: [
          { title: '2 V 2', text: ['*Two* greens, *two* blues.', 'Greens score at the *top*.'], looseBalls: [[54, 8.7]] },
          spread, both, passIt, score4, swap3,
          again(spread, W4, turn, rt3, 1.7), again(both, W4, turn, rt3, 1.4), again(passIt, W4, turn, rt3, 1.5), again(score4, W4, turn, rt3, 1.5),
        ],
        summary: ['*Spread out*.', 'Friend free? *Pass*.', 'Not free? *Turn* or *keep going*.'],
      }),
    ],
  });
})();
