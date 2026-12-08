/*
 * SESSION (DRAFT): Play Through the Middle (Attacking · playing through the centre, transition)
 * From the owner's own plan (U15+). draft: true keeps it off the site until approved (index.html?drafts#play-through-middle).
 *
 * About 40 yds wide: an 18 yd end zone at each end (goal in each) and a 10 yd middle zone. In the middle zone a 20 yd central
 * channel (cones); the two shaded side zones are either side of it.
 * Greens (8): 3 in each end zone + 2 in the middle. Reds (4) in the middle zone: 2 press the end with the ball (either end),
 * the other 2 block the lanes. Greens play through the central channel to the other end = 1 point, then play back the other way.
 * Through a shaded side zone is allowed but is no point. Reds win it = score in either goal, quickly. Greens who lose it react
 * straight away to stop the goal threat. Vary the size for age and numbers.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). About 1.6 units a yard.
 */
(function () {
  const GREEN = '#2fbf7f', RED = '#e5484d';

  const START = {
    t1: [28, 19], t2: [50, 20], t3: [72, 19],
    m1: [40, 37], m2: [61, 36.5],
    b1: [28, 61], b2: [50, 57], b3: [72, 61],
    o1: [42, 31.5], o2: [58, 31], o3: [55, 41.5], o4: [44, 43],
  };
  const players = () => Object.keys(START).map(id => ({
    id, team: id[0] === 'o' ? 'r' : 'g', x: START[id][0], y: START[id][1],
  }));
  // real-time copy of the explained steps: no arrows, labels or lines, quicker
  const realTime = (steps, last) => steps.map((st, i) => {
    const d = st.timing || {};
    return {
      title: 'IN REAL TIME', text: last, noArrows: true,
      timing: { stepIn: 0.01, arrows: 0, read: 0, hold: i === steps.length - 1 ? 2 : 0, move: (d.move || 2.6) * 0.6 },
      moves: (st.moves || []).map(m => Object.assign({}, m, { arrow: false })),
      passes: st.passes,
      ball: st.ball,
    };
  });

  const common = {
    plain: true,
    goals: [[50, 'top'], [50, 'bottom']],
    areas: [
      { x: 18, y: 0.7, w: 64, h: 73.6, fill: 'rgba(22,53,31,0.03)' },
      { x: 18, y: 29.5, w: 16, h: 16, fill: 'rgba(22,53,31,0.13)' },
      { x: 66, y: 29.5, w: 16, h: 16, fill: 'rgba(22,53,31,0.13)' },
      { x: 34, y: 29.5, w: 32, h: 16, fill: 'rgba(240,205,110,0.32)' },
    ],
    marks: [{ x: 36, y: 0.7, w: 28, h: 10 }, { x: 36, y: 64.3, w: 28, h: 10 }],
    dims: [
      { a: [88, 0.7], b: [88, 29.5], label: '18 yds' },
      { a: [88, 29.5], b: [88, 45.5], label: '10 yds' },
      { a: [88, 45.5], b: [88, 74.3], label: '18 yds' },
      { a: [34, 47.8], b: [66, 47.8], label: '20 yds' },
    ],
    playerScale: 0.85,
    turnToPass: true,
    tagPlace: 'auto',
    teamColors: { g: GREEN, r: RED },
    facing: { g: 1, r: -1 },
    legendTeams: [{ label: 'Greens: play through', color: GREEN }, { label: 'Reds: win it', color: RED }],
    keyPhrase: { big: 'THROUGH THE MIDDLE', small: 'Sharp passes, sharp movement.' },
    players: players(),
    ball: { owner: 't2' },
  };

  // ---------- reds press the top end ----------
  const pressTop = {
    title: 'REDS PRESS', text: ['Two reds *press* the end with the ball.', 'The other two *block the lanes* in the middle.'],
    tags: { o1: 'PRESS', o2: 'PRESS', o3: 'BLOCK', o4: 'BLOCK' }, timing: { move: 3 },
    moves: [
      { id: 'o2', to: [54, 24], start: 0, end: 0.55 },
      { id: 'o1', to: [38, 24.5], start: 0, end: 0.8 },
      { id: 'o3', to: [52, 37.5], start: 0.1, end: 0.6, arrow: false },
      { id: 'o4', to: [46.5, 40.5], start: 0.1, end: 0.6, arrow: false },
      { id: 't1', to: [26, 22], start: 0.2, end: 0.6, arrow: false },
    ],
    passes: [{ to: 't1', start: 0.4, end: 0.65 }],
  };

  // ---------- clip 1: a point each way ----------
  const c1 = [
    pressTop,
    {
      title: 'SHARP PASSING', text: ['Move it *quickly*: drag the press across.', 'Middle players: *check away, then show*.'],
      tags: { m2: 'DOUBLE MOVE', t2: 'MOVE IT' }, timing: { move: 3.2 },
      passes: [{ to: 't2', start: 0, end: 0.25 }, { to: 't3', start: 0.35, end: 0.6 }],
      moves: [
        { id: 't2', to: [48, 18], start: 0, end: 0.25, arrow: false },
        { id: 'o1', to: [45, 22.5], start: 0.2, end: 0.75, arrow: false },
        { id: 'o2', to: [63, 23.5], start: 0.35, end: 0.9, arrow: false },
        { id: 'm2', path: [[64, 34], [57, 39.5]], start: 0.35, end: 0.9 },
        { id: 'o3', to: [50, 39], start: 0.5, arrow: false },
      ],
    },
    {
      title: 'PLAY THROUGH', text: ['Into the middle *on an angle*.', '*Open up*, play it through to the other end.', 'Through the middle: *1 point*.'],
      tags: { m2: 'OPEN UP', b2: '1 POINT' }, timing: { move: 3 },
      passes: [{ to: 'm2', start: 0, end: 0.3 }, { to: 'b2', start: 0.48, end: 0.8 }],
      moves: [
        { id: 'b2', to: [52, 54], start: 0.15, end: 0.5 },
        { id: 'o3', to: [53.5, 41.5], start: 0.25, end: 0.6, arrow: false },
        { id: 't3', to: [69, 22], start: 0.1, arrow: false },
      ],
    },
    {
      title: 'NOW PLAY BACK', text: ['Now *back the other way*.', 'Two reds press the bottom, *two block* the middle.'],
      tags: { o3: 'PRESS', o4: 'PRESS', o1: 'BLOCK', o2: 'BLOCK' }, timing: { move: 3 },
      moves: [
        { id: 'o3', to: [55, 51], start: 0, end: 0.6 },
        { id: 'o4', to: [34, 55], start: 0.1, end: 0.8 },
        { id: 'o1', to: [44, 35], start: 0, end: 0.7 },
        { id: 'o2', to: [57, 34], start: 0, end: 0.7 },
        { id: 'b2', to: [49, 55], start: 0, end: 0.35, arrow: false },
        { id: 't1', to: START.t1, start: 0.2, arrow: false },
        { id: 't2', to: START.t2, start: 0.2, arrow: false },
        { id: 't3', to: START.t3, start: 0.2, arrow: false },
        { id: 'm2', to: [61, 37.5], start: 0.2, arrow: false },
      ],
      passes: [{ to: 'b1', start: 0.35, end: 0.6 }],
    },
    {
      title: 'UP, BACK, THROUGH', text: ['Into the middle, *set it back*...', '...and a firm pass *splits the two*.', 'To the top end: *1 point*.'],
      tags: { m1: 'BOUNCE', b2: 'FIRM', t2: '1 POINT' }, timing: { move: 3.6 },
      passes: [{ to: 'm1', start: 0.05, end: 0.28 }, { to: 'b2', start: 0.36, end: 0.55 }, { to: 't2', start: 0.65, end: 0.95 }],
      moves: [
        { id: 'm1', to: [38, 41], start: 0, end: 0.22 },
        { id: 'b2', to: [47, 54], start: 0.2, end: 0.5, arrow: false },
        { id: 't2', to: [49, 24], start: 0.5, end: 0.85 },
        { id: 'o4', to: [32, 58], start: 0, end: 0.3, arrow: false },
        { id: 'o3', to: [52, 52], start: 0.3, end: 0.6, arrow: false },
        { id: 'o1', to: [42, 38], start: 0.1, end: 0.4, arrow: false },
      ],
    },
  ];

  // ---------- clip 2: reds win it and score ----------
  const c2 = [
    pressTop,
    {
      title: 'REDS WIN IT', text: ['A forced pass into the middle.', 'The blocker *reads it* and wins it.'],
      tags: { o4: 'WON IT!' }, timing: { move: 2.6 },
      moves: [{ id: 'o4', to: [36, 31.5], start: 0.05, end: 0.5, arrow: false }],
      passes: [{ to: 'o4', start: 0.15, end: 0.5 }],
    },
    {
      title: 'SCORE QUICKLY', text: ['Win it? Score in *either goal*.', 'Top goal is close, greens are out of shape: *go now*.', 'Greens: *react*, press the ball, get back.'],
      tags: { o2: 'RUN', t1: 'CLOSE DOWN', t2: 'RECOVER' }, timing: { move: 2.8 },
      passes: [{ to: 'o2', start: 0.3, end: 0.65 }],
      moves: [
        { id: 'o2', to: [57, 14], start: 0, end: 0.62 },
        { id: 't1', to: [31, 28], start: 0.1, end: 0.7 },
        { id: 't2', to: [45.5, 9], start: 0.1, end: 0.9 },
        { id: 't3', to: [64, 13], start: 0.2, end: 0.9, arrow: false },
        { id: 'o1', to: [43, 16], start: 0.2, end: 0.9, arrow: false },
        { id: 'm1', to: [42, 30], start: 0.2, arrow: false },
      ],
    },
    {
      title: 'SHOOT', text: ['First touch, *shot on target*.', 'Before they get back.'],
      tags: { o2: 'SHOOT' }, shot: [52.5, -2], timing: { move: 2.2 },
      ball: { to: [52.5, -2.5], start: 0.15, end: 0.45 },
      moves: [{ id: 't2', to: [47.5, 6.5], start: 0.1, end: 0.45, arrow: false }],
    },
  ];

  // ---------- clip 3: greens lose it and react ----------
  const c3 = [
    {
      title: 'REDS PRESS', text: ['Greens have it at the *bottom*.', 'Two reds press, *two block* the middle.'],
      tags: { o3: 'PRESS', o4: 'PRESS', o1: 'BLOCK', o2: 'BLOCK' }, timing: { move: 3 },
      moves: [
        { id: 'o4', to: [44, 52], start: 0, end: 0.5 },
        { id: 'o3', to: [63, 54], start: 0, end: 0.85 },
        { id: 'o1', to: [45, 36], start: 0, end: 0.6 },
        { id: 'o2', to: [57, 35], start: 0, end: 0.6 },
        { id: 'b3', to: [70, 60], start: 0.2, end: 0.6, arrow: false },
      ],
      passes: [{ to: 'b3', start: 0.4, end: 0.65 }],
    },
    {
      title: 'REDS WIN IT', text: ['A rushed pass into the middle.', 'The blocker *steps across* and wins it.'],
      tags: { o2: 'WON IT!' }, timing: { move: 2.6 },
      moves: [{ id: 'o2', to: [62.5, 42], start: 0.05, end: 0.5, arrow: false }],
      passes: [{ to: 'o2', start: 0.15, end: 0.5 }],
    },
    {
      title: 'REACT!', text: ['Lost it? *React straight away*.', 'Nearest two *press the ball*.', 'The rest get *goal-side*: both goals.'],
      tags: { m2: 'CLOSE DOWN', b3: 'CLOSE DOWN', t2: 'GOAL-SIDE', b2: 'GOAL-SIDE' }, timing: { move: 2.8 },
      moves: [
        { id: 'm2', to: [59.5, 38], start: 0, end: 0.5 },
        { id: 'b3', to: [65, 47.5], start: 0, end: 0.6 },
        { id: 't2', to: [51, 13], start: 0, end: 0.8 },
        { id: 'b2', to: [50, 65], start: 0, end: 0.8 },
        { id: 'b1', to: [38, 62], start: 0.1, arrow: false },
        { id: 't3', to: [64, 21], start: 0.1, arrow: false },
        { id: 'o1', to: [47, 42.5], start: 0.1, end: 0.7, arrow: false },
        { id: 'o3', to: [58, 48], start: 0.1, arrow: false },
      ],
    },
    {
      title: 'WIN IT BACK', text: ['No way through: a *rushed pass*.', 'Step in and *nick it*.'],
      tags: { m1: 'NICK IT' }, timing: { move: 2.6 },
      moves: [{ id: 'm1', path: [[47, 37.5], [54, 40.5]], start: 0, end: 0.48 }],
      passes: [{ to: 'm1', start: 0.18, end: 0.48 }],
    },
    {
      title: 'GO AGAIN', text: ['Won it back: *play forward* again.', 'Through the middle, *sharp*.'],
      tags: { t2: 'SHOW' }, timing: { move: 2.6 },
      moves: [
        { id: 't2', to: [49, 22], start: 0, end: 0.5 },
        { id: 'm2', to: [64, 33], start: 0.1, arrow: false },
        { id: 'o2', to: [58, 37], start: 0.4, arrow: false },
      ],
      passes: [{ to: 't2', start: 0.4, end: 0.75 }],
    },
  ];

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'play-through-middle',
    draft: true,
    title: 'Play Through the Middle',
    subtitle: 'Play through the centre, react when you lose it',
    type: 'Tactical',
    category: 'attacking',
    topics: ['Passing', 'Combination play', 'Counter-attacks', 'Small-sided games'],
    squad: [12, 14],
    thumb: 'assets/thumbs/play-through-middle.jpg',
    summary: 'Greens play through a central channel from one end zone to the other for a point. Reds press and block; win it and they score in either goal.',
    keyPhrase: 'Through the middle',
    ages: { from: 15 },

    cards: [
      { title: 'Greens (on the ball)', lead: 'Play *through the middle*, sharp.',
        columns: [
          { heading: 'Play through', items: ['*Sharp passing*: one and two touch', 'Middle players check away, then show', 'Pass on angles, open up, back foot', 'Through the middle to the other end = *1 point*'] },
          { heading: 'Lose it?', items: ['*React straight away*', 'Nearest two press the ball', 'Everyone else gets *goal-side*', 'Win it back, play forward again'] },
        ],
        phrase: { big: 'THROUGH THE MIDDLE', small: 'Sharp passes, sharp movement' } },
      { title: 'Reds (out of possession)', lead: 'Press, block, *score quickly*.',
        columns: [
          { heading: 'Without the ball', items: ['Two *press* the end with the ball', 'Two *block the lanes* in the middle', 'Swap jobs as the ball moves end to end'] },
          { heading: 'Win it', items: ['Score in *either goal*', 'Go for the one that\'s open', 'Quickly, before they get back'] },
        ],
        phrase: { big: 'WIN IT, GO', small: 'Either goal, quickly' } },
    ],
    keywords: [
      { word: 'Central channel', meaning: 'The 20 yd gap in the middle zone. Play through it for a point.' },
      { word: 'Block the lane', meaning: 'Stand in the line of the pass so it can\'t go through.' },
      { word: 'Transition', meaning: 'The moment the ball changes team. React first.' },
      { word: 'Goal-side', meaning: 'Between the ball and your goal.' },
    ],
    training: {
      area: 'About 40 yds wide: an 18 yd end zone with a goal at each end and a 10 yd middle zone. A 20 yd central channel coned in the middle zone. Vary the size by age and numbers.',
      players: '8 greens (3 in each end zone, 2 in the middle) and 4 reds in the middle zone (12 in total).',
      equipment: 'Cones for the zones and the channel, bibs in 2 colours, 2 goals, plenty of balls.',
      setup: [
        'Greens play through the central channel from one end zone to the other = 1 point. Then play back the other way.',
        'Two reds press the end with the ball (either end); the other two block the lanes in the middle.',
        'Greens can pass through the shaded side zones, but it doesn\'t count as a point.',
        'Reds win it = score in either goal, quickly. The greens who lose it react straight away to stop the goal threat.',
      ],
    },
    questions: [
      'Where is the gap between the two blockers?',
      'When should the middle player show for it?',
      'Which way are you facing when you receive in the middle?',
      'Reds: you\'ve won it. Which goal is open?',
      'Greens: you\'ve lost it. Who presses, and who gets back?',
    ],

    clips: [
      Object.assign({}, common, {
        id: 'through-the-middle', video: 'videos/play-through-middle-1.mp4', kicker: 'Clip 1',
        title: 'Through the Middle',
        tagline: 'End to end through the central channel.',
        intro: ['Greens play through the *central channel* for a point.', 'Two reds press, *two block the lanes*.', 'Then *play back* the other way.'],
        steps: [{ title: 'THE SET-UP', text: ['*3 greens* each end, *2 in the middle*, 4 reds.', 'Through the *central channel* to the other end = *1 point*.', 'Through a shaded side zone: allowed, *no point*.'] }]
          .concat(c1, realTime(c1, ['Sharp passing, *through the middle*, both ways.'])),
        summary: ['*Sharp passing*: move the press.', 'Middle players *check away, then show*.', 'Through the middle = *1 point*, then back.'],
      }),
      Object.assign({}, common, {
        id: 'win-it-score', video: 'videos/play-through-middle-2.mp4', kicker: 'Clip 2',
        title: 'Win It, Score Quickly',
        tagline: 'Reds win it and go for either goal.',
        intro: ['Reds win it? Score in *either goal*.', 'Go for the one that\'s *open*.', '*Quickly*, before they get back.'],
        steps: [{ title: 'THE SET-UP', text: ['Greens play through. *Reds press and block*.', 'Reds win it: *score in either goal*.'] }]
          .concat(c2, realTime(c2, ['Win it, *go quickly*, shot on target.'])),
        summary: ['Block the lanes, *read the pass*.', 'Win it: *either goal*, the open one.', 'Shoot *before they recover*.'],
      }),
      Object.assign({}, common, {
        id: 'lose-it-react', video: 'videos/play-through-middle-3.mp4', kicker: 'Clip 3',
        title: 'Lose It? React!',
        tagline: 'Stop the goal threat straight away.',
        intro: ['Greens lose it in the middle.', 'Nearest two *press the ball*.', 'Everyone else gets *goal-side*.'],
        ball: { owner: 'b2' },
        facing: { g: -1, r: 1 },
        steps: [{ title: 'THE SET-UP', text: ['This time greens have it at the *bottom*.', 'Playing *up the pitch*.'] }]
          .concat(c3, realTime(c3, ['Lose it, *react*, win it back, go again.'])),
        summary: ['Lose it? *React straight away*.', 'Two press, the rest get *goal-side*.', 'Win it back and *play forward*.'],
      }),
    ],
  });
})();
