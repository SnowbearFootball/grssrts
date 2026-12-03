/*
 * SESSION (DRAFT): Warm-Up: Weave, Meet, Sprint (Attacking · warm-up)
 * From the owner's own plan (U11 warm-up). draft: true keeps it off the site until approved (index.html?drafts#warm-up-weave-sprint).
 *
 * Pairs. Each pair has four lanes: one partner starts at the left end, one at the right end. Both weave in and out of the cones
 * to the middle and meet. Rock, paper, scissors: the winner picks the exercise. Then each sprints out down the sprint lane on the
 * far side (they swap ends) and slows down between the two end cones (the decelerate line).
 * Clip 1: no ball, winner picks one: squat jumps, lateral lunges, lateral hops.
 * Clip 2: add a ball, winner picks two: medicine-ball toss, throw-in lunge, one-leg stand.
 * Clip 3: dribble in and out, then drive to the finish with longer touches.
 * Clip 4: dribble in and out, a skill (shoulder drop, step over, stop-start, inside-outside), drive to the finish.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). Each pair's lanes are offset 33 units down.
 */
(function () {
  const G = '#2fbf7f', B = '#3b82f6', RED = '#e5484d';
  const OFF = [0, 33];                          // pair 1, pair 2
  const sh = (pts, o) => pts.map(p => [p[0], p[1] + o]);
  const at = (p, o) => [p[0], p[1] + o];

  // ---- lane layout (pair 1; pair 2 is 33 lower)
  // left weave lane y 12, right sprint lane y 17, left sprint lane y 27, right weave lane y 32
  const cones = [];
  OFF.forEach(o => {
    [18, 25, 32, 39].forEach(x => cones.push({ at: [x, 12 + o] }));             // left weave cones
    [61, 68, 75, 82].forEach(x => cones.push({ at: [x, 32 + o] }));             // right weave cones
    // end gates: slow down between the inner and outer pair of red cones (the decelerate line)
    const gate = (x, y) => { cones.push({ at: [x, y - 3 + o], color: RED }); cones.push({ at: [x, y + 3 + o], color: RED }); };
    [12, 27].forEach(y => { gate(3, y); gate(11, y); });
    [17, 32].forEach(y => { gate(89, y); gate(97, y); });
  });

  const START = { A: [7, 12], B: [93, 32] };
  const MEET = { A: [50, 17.5], B: [50, 26.5] };      // arrive in the middle
  const CLOSE = { A: [50, 19.5], B: [50, 24.5] };     // face to face
  const WEAVE_A = [[13, 12], [18, 14.6], [21.5, 12], [25, 9.4], [28.5, 12], [32, 14.6], [35.5, 12], [39, 9.4], [43, 12]];
  const WEAVE_B = [[87, 32], [82, 29.4], [78.5, 32], [75, 34.6], [71.5, 32], [68, 29.4], [64.5, 32], [61, 34.6], [57, 32]];
  const FIN = { A: [93, 17], B: [7, 27] };            // stop between the end cones (swapped ends)

  const players = [];
  OFF.forEach((o, i) => {
    players.push({ id: 'A' + (i + 1), team: 'a', x: START.A[0], y: START.A[1] + o });
    players.push({ id: 'B' + (i + 1), team: 'd', x: START.B[0], y: START.B[1] + o });
  });
  const withBalls = players.map(p => Object.assign({}, p, { ball: true }));

  const common = {
    plain: true, goals: [], cones,
    teamColors: { a: G, d: B },
    facing: { a: 'right', d: 'left' },
    legendTeams: [{ label: 'Start left', color: G }, { label: 'Start right', color: B }],
    timing: { move: 2.6 },
    keyPhrase: { big: 'SPRINT, THEN SLOW DOWN', small: 'Stop between the end cones' },
  };

  // ---- helpers to build a step's moves for both pairs
  const both = fn => OFF.flatMap((o, i) => fn(o, String(i + 1)));
  const tagsFor = (a, b) => ({ A1: a, B1: b, A2: a, B2: b });

  const weaveIn = (extra = {}) => Object.assign({
    title: 'WEAVE IN', text: ['Weave *in and out* of the cones...', '...to meet your partner *in the middle*.', 'Quick feet, *small steps*.'],
    tags: tagsFor('WEAVE', 'WEAVE'), timing: { move: 3.4 },
    moves: both((o, n) => [
      { id: 'A' + n, path: sh([...WEAVE_A, [47, 15.5], MEET.A], o), ease: 'linear' },
      { id: 'B' + n, path: sh([...WEAVE_B, [53, 28.5], MEET.B], o), ease: 'linear' },
    ]),
  }, extra);

  const rps = {
    title: 'ROCK, PAPER, SCISSORS', text: ['Face your partner.', '*Rock, paper, scissors*...', '...the *winner* decides the exercise.'],
    tags: { A1: 'ROCK PAPER SCISSORS', A2: 'ROCK PAPER SCISSORS' }, timing: { move: 1.2 },
    moves: both((o, n) => [
      { id: 'A' + n, to: at(CLOSE.A, o), arrow: false },
      { id: 'B' + n, to: at(CLOSE.B, o), arrow: false },
    ]),
  };

  const sprintOut = {
    title: 'SPRINT OUT', text: ['Turn and *sprint* to the other end...', '...down the *sprint lane*.', 'You swap ends with your partner.'],
    tags: tagsFor('SPRINT', 'SPRINT'), timing: { move: 1.8 },
    moves: both((o, n) => [
      { id: 'A' + n, path: sh([[54, 17], [88, 17]], o), ease: 'in' },
      { id: 'B' + n, path: sh([[46, 27], [12, 27]], o), ease: 'in' },
    ]),
  };
  const decel = {
    title: 'SLOW DOWN', text: ['*Decelerate* between the end cones.', 'Short steps, *bend the knees*...', '...stop *under control*.'],
    tags: tagsFor('SLOW DOWN', 'SLOW DOWN'), timing: { move: 1.2 },
    moves: both((o, n) => [
      { id: 'A' + n, to: at(FIN.A, o), ease: 'out' },
      { id: 'B' + n, to: at(FIN.B, o), ease: 'out' },
    ]),
  };

  // next go is the other way: each jogs across to the weave lane at the end they finished
  const across = (text) => ({
    title: 'NEXT GO: THE OTHER WAY', text: text || ['Jog across to the *weave lane*.', 'Next go, you *start from this end*.'],
    timing: { move: 1.6 },
    moves: both((o, n) => [
      { id: 'A' + n, to: at(START.B, o) },
      { id: 'B' + n, to: at(START.A, o) },
    ]),
  });

  // the same steps played straight through at match speed (no arrows or labels), the other way: green and blue swap roles
  const SWAP = { A1: 'B1', B1: 'A1', A2: 'B2', B2: 'A2' };
  function realTime(steps, text) {
    const out = steps.map(st => {
      const c = {
        title: 'IN REAL TIME', text, noArrows: true,
        timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: Math.max(0.8, (st.timing && st.timing.move || 2) * 0.6) },
      };
      if (st.moves) c.moves = st.moves.map(m => Object.assign({}, m, { id: SWAP[m.id], arrow: false }));
      ['passes', 'passes2'].forEach(k => { if (st[k]) c[k] = st[k].map(ps => Object.assign({}, ps, { to: SWAP[ps.to] })); });
      return c;
    });
    out[out.length - 1].timing.hold = 2;
    return out;
  }

  // ===================== clip 1: no ball =====================
  const hops = {
    title: 'WINNER PICKS ONE', text: ['*Squat jumps*, *lateral lunges*', 'or *lateral hops*.', 'Here: lateral hops, side to side.'],
    tags: tagsFor('LATERAL HOPS', 'LATERAL HOPS'), timing: { move: 2.2 },
    moves: both((o, n) => [
      { id: 'A' + n, path: sh([[48.5, 19.5], [51.5, 19.5], [48.5, 19.5], [51.5, 19.5], CLOSE.A], o), arrow: false, ease: 'linear' },
      { id: 'B' + n, path: sh([[48.5, 24.5], [51.5, 24.5], [48.5, 24.5], [51.5, 24.5], CLOSE.B], o), arrow: false, ease: 'linear' },
    ]),
  };
  const c1 = [weaveIn(), rps, hops, sprintOut, decel];

  // ===================== clip 2: add a ball =====================
  const toss = {
    title: 'WINNER PICKS TWO', text: ['*Medicine-ball toss*: two hands,', 'from the chest, *catch and back*.'],
    tags: tagsFor('TOSS', 'CATCH'), timing: { move: 2.2 },
    passes: [{ to: 'B1', start: 0.05, end: 0.45, loft: 'float' }, { to: 'A1', start: 0.55, end: 0.95, loft: 'float' }],
    passes2: [{ to: 'B2', start: 0.05, end: 0.45, loft: 'float' }, { to: 'A2', start: 0.55, end: 0.95, loft: 'float' }],
  };
  const lunge = {
    title: 'THROW-IN LUNGE', text: ['*Lunge* forward as you throw...', '...ball from *behind your head*.', 'Partner catches and *lunges back*.'],
    tags: tagsFor('LUNGE', 'LUNGE'), timing: { move: 2.6 },
    passes: [{ to: 'B1', start: 0.15, end: 0.45, loft: 'float' }, { to: 'A1', start: 0.65, end: 0.95, loft: 'float' }],
    passes2: [{ to: 'B2', start: 0.15, end: 0.45, loft: 'float' }, { to: 'A2', start: 0.65, end: 0.95, loft: 'float' }],
    moves: both((o, n) => [
      { id: 'A' + n, path: sh([[50, 20.8], CLOSE.A], o), end: 0.45, arrow: false },
      { id: 'B' + n, path: sh([[50, 23.2], CLOSE.B], o), start: 0.5, end: 0.95, arrow: false },
    ]),
  };
  const oneLeg = {
    title: 'OR: ONE-LEG STAND', text: ['Or catch it on *one leg*.', 'Hold your *balance*, then swap legs.'],
    tags: tagsFor('ONE LEG', 'ONE LEG'), timing: { move: 1.8 },
    passes: [{ to: 'B1', start: 0.1, end: 0.5 }], passes2: [{ to: 'B2', start: 0.1, end: 0.5 }],
  };
  const c2 = [
    weaveIn({ text: ['Bring a *ball* with you.', 'Weave *in and out* to the middle.'] }),
    rps, toss, lunge, oneLeg,
    Object.assign({}, sprintOut, { text: ['*Sprint* out to the other end.', 'Whoever has the ball *carries it*.'] }),
    decel,
  ];

  // ===================== clip 3: dribble and drive =====================
  const dribbleIn = (extra = {}) => Object.assign({
    title: 'DRIBBLE IN AND OUT', text: ['*Small touches*, in and out', 'of the cones. Ball *close*.', '*Head up* between touches.'],
    tags: tagsFor('CLOSE CONTROL', 'CLOSE CONTROL'), timing: { move: 3.6 },
    moves: both((o, n) => [
      { id: 'A' + n, path: sh([...WEAVE_A, [45, 13.5]], o), ease: 'linear' },
      { id: 'B' + n, path: sh([...WEAVE_B, [55, 30.5]], o), ease: 'linear' },
    ]),
  }, extra);
  const drive = {
    title: 'DRIVE TO THE FINISH', text: ['Out of the cones: *drive*!', '*Longer touches*, sprint after it.', 'Laces, toe down.'],
    tags: tagsFor('LONGER TOUCHES', 'LONGER TOUCHES'), timing: { move: 2.2 },
    moves: both((o, n) => [
      { id: 'A' + n, path: sh([[52, 17], [88, 17]], o), ease: 'in' },
      { id: 'B' + n, path: sh([[48, 27], [12, 27]], o), ease: 'in' },
    ]),
  };
  const stopBall = Object.assign({}, decel, {
    title: 'SLOW DOWN', text: ['*Slow down* between the end cones.', 'Stop the ball *under control*.'],
  });
  const c3 = [dribbleIn(), drive, stopBall];

  // ===================== clip 4: dribble, skill, drive =====================
  const SKILL = { A1: 'STEP OVER', B1: 'SHOULDER DROP', A2: 'INSIDE-OUTSIDE', B2: 'STOP-START' };
  const skill = {
    title: 'SKILL', text: ['End of the cones: *a skill*.', 'Shoulder drop, step over,', 'stop-start or *inside-outside*.'],
    tags: SKILL, timing: { move: 1.8 },
    moves: [
      { id: 'A1', path: [[47, 12], [49, 16], [52, 17]], ease: 'linear' },                       // step over: fake up, go
      { id: 'B1', path: [[53, 32], [51, 28.5], [48, 27]], ease: 'linear' },                     // shoulder drop
      { id: 'A2', path: sh([[48, 15.5], [49, 12.5], [52, 17]], OFF[1]), ease: 'linear' },       // inside-outside
      { id: 'B2', path: sh([[52, 29], [51.5, 28.5], [48, 27]], OFF[1]), ease: 'inOut' },        // stop-start
    ],
  };
  const drive4 = Object.assign({}, drive, {
    title: 'DRIVE TO THE FINISH', text: ['Then *explode*: change of pace.', '*Longer touches* to the end.'],
    moves: both((o, n) => [
      { id: 'A' + n, to: at([88, 17], o), ease: 'in' },
      { id: 'B' + n, to: at([12, 27], o), ease: 'in' },
    ]),
  });
  const c4 = [dribbleIn({ text: ['*Dribble* in and out again.', 'Ball close, *head up*.'] }), skill, drive4, stopBall];

  const setUp = text => ({ title: 'THE SET-UP', text });

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'warm-up-weave-sprint',
    draft: true,
    title: 'Warm-Up: Weave, Meet, Sprint',
    subtitle: 'A partner warm-up: weave, compete, sprint, then add a ball',
    type: 'Technical',
    category: 'attacking',
    topics: ['Warm-ups', 'Dribbling'],
    squad: [6, 16],
    thumb: 'assets/thumbs/warm-up-weave-sprint.jpg',
    summary: 'A pairs warm-up: weave in, rock, paper, scissors for the exercise, sprint out and slow down, then the same with a ball.',
    keyPhrase: 'Sprint, then slow down',
    ages: { from: 9 },

    cards: [
      { title: 'Warm up with a purpose', lead: 'Quick feet, a bit of *fun*, then *sprint* and *slow down* safely.',
        columns: [
          { heading: 'Without the ball', items: ['Weave in and out with small, quick steps', 'Winner of rock, paper, scissors picks the exercise', 'Sprint out, then decelerate between the end cones'] },
          { heading: 'With the ball', items: ['Medicine-ball toss, throw-in lunge, one-leg stand', 'Dribble in and out: ball close, head up', 'A skill, then drive with longer touches'] },
        ],
        phrase: { big: 'SPRINT, THEN SLOW DOWN', small: 'Short steps, bend the knees, stop under control' } },
    ],
    keywords: [
      { word: 'Decelerate', meaning: 'Slow down quickly and safely: short steps, knees bent, low.' },
      { word: 'Lateral', meaning: 'Sideways.' },
      { word: 'Drive', meaning: 'Run with the ball at speed, pushing it further ahead with longer touches.' },
    ],
    training: {
      area: 'About 40 x 25 yards per two pairs (adjust for space)',
      players: 'In pairs: one partner at each end',
      equipment: 'Cones (4 per weave lane, 2 at each end of every lane), a ball per pair, then a ball each',
      setup: [
        'Four lanes per pair: a weave lane and a sprint lane at each end.',
        'Both weave to the middle and meet. Rock, paper, scissors: the winner picks the exercise.',
        'Sprint out on the far side and slow down between the end cones.',
        'Add a ball: throws in the middle, then dribble in and out, a skill, and drive to the finish.',
      ],
    },
    questions: ['Why do we practise slowing down, not just sprinting?', 'When would you use longer touches in a game?', 'Which skill works best for you, and why?'],

    clips: [
      Object.assign({}, common, {
        id: 'weave-meet-sprint',
        video: 'videos/warm-up-weave-sprint-1.mp4',
        kicker: 'Clip 1',
        title: 'Weave, Meet, Sprint',
        tagline: 'Rock, paper, scissors decides the exercise',
        intro: ['Partners start at *opposite ends*.', 'Weave in, meet, *winner picks*.', 'Sprint out and *slow down*.'],
        players,
        steps: [
          setUp(['Two pairs: *green* starts left, *blue* starts right.', 'Each has a *weave lane* and a *sprint lane*.', '*Red cones*: slow down between them.']),
          ...c1, across(),
          ...realTime(c1, ['The next go at *full speed*,', 'the *other way*.']),
        ],
        summary: ['Quick feet through the cones', 'Winner picks: jumps, lunges or hops', 'Sprint, then *slow down* under control'],
      }),
      Object.assign({}, common, {
        id: 'add-a-ball',
        video: 'videos/warm-up-weave-sprint-2.mp4',
        kicker: 'Clip 2',
        title: 'Add a Ball',
        tagline: 'Winner picks two exercises with the ball',
        intro: ['Same pattern, *one ball* per pair.', 'Winner picks *two*:', 'toss, throw-in lunge, one-leg stand.'],
        players, ball: { owner: 'A1' }, ball2: { owner: 'A2' },
        steps: [
          setUp(['Same lanes. *Green* brings the ball.', 'Rock, paper, scissors again:', 'the *winner picks two*.']),
          ...c2, across(['Jog across to the *weave lane*.', 'Whoever has the ball *brings it*.']),
          ...realTime(c2, ['The next go at *full speed*,', 'the *other way*.']),
        ],
        summary: ['Medicine-ball toss: chest, catch, back', 'Throw-in lunge: *behind the head*', 'One-leg stand: *balance*'],
      }),
      Object.assign({}, common, {
        id: 'dribble-and-drive',
        video: 'videos/warm-up-weave-sprint-3.mp4',
        kicker: 'Clip 3',
        title: 'Dribble and Drive',
        tagline: 'In and out of the cones, then drive to the finish',
        intro: ['Now a *ball each*.', 'Dribble *in and out*...', '...then *drive* with longer touches.'],
        players: withBalls,
        steps: [
          setUp(['A *ball each* now.', 'Dribble through the weave lane...', '...then drive down the *sprint lane*.']),
          ...c3, across(),
          ...realTime(c3, ['The next go at *full speed*,', 'the *other way*.']),
        ],
        summary: ['Small touches through the cones', '*Longer touches* to drive', 'Stop the ball *under control*'],
      }),
      Object.assign({}, common, {
        id: 'dribble-skill-drive',
        video: 'videos/warm-up-weave-sprint-4.mp4',
        kicker: 'Clip 4',
        title: 'Dribble, Skill, Drive',
        tagline: 'A skill at the end of the cones, then explode',
        intro: ['Dribble *in and out*.', 'A *skill* at the end of the cones...', '...then *drive* to the finish.'],
        players: withBalls,
        steps: [
          setUp(['A *ball each*.', 'Pick a *skill* for the end of the cones.', 'Try a different one *each go*.']),
          ...c4, across(['Jog across to the *weave lane*.', 'Next go: *a different skill*.']),
          ...realTime(c4, ['The next go at *full speed*,', 'the *other way*.']),
        ],
        summary: ['Shoulder drop, step over, stop-start, inside-outside', '*Change of pace* after the skill', 'Drive, then *slow down*'],
      }),
    ],
  });
})();
