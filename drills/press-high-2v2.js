/*
 * SESSION (DRAFT): 2 v 2: Press High (Defending · pressing in pairs)
 * From the owner's own plan "Game Like: 2 v 2" (U10+). draft: true keeps it off the site until approved (index.html?drafts#press-high-2v2).
 *
 * Narrow zone: the width of the 6-yard box, from the goal line out past the penalty box. Big goal + keeper at the top, two small
 * goals at the bottom. Press line = the edge of the penalty box. Greens (attackers) queue either side of the big goal with the
 * balls: play starts with their pass to the keeper, then 2 v 2; they score in the small goals. Reds (pairs) start between the
 * small goals, press high as a pair (press + cover, switch roles when the ball moves). Win it above the press line and score = 2
 * points; any other goal, either side = 1 point. Needs intensity.
 * Switch every 2 minutes: attackers become defenders and the other way round.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). About 1.7 units a yard; goal line at y 5.
 */
(function () {
  const G = '#2fbf7f', R = '#e5484d';
  const L = 33, RT_X = 67, TOP = 5, LINE = 35.6, BOT = 63;   // the narrow zone and the press line

  // `spare`: the player in the next pair who does not bring a ball (one ball per pair)
  const players = (spare) => [
    { id: 'gk', team: 'k', label: 'GK', x: 50, y: 8.5 },
    { id: 'g1', team: 'a', x: 37, y: 1.2, ball: true }, { id: 'g2', team: 'a', x: 63, y: 1.2 },
    { id: 'g3', team: 'a', x: 31, y: 1.2, ball: true }, { id: 'g4', team: 'a', x: 69, y: 1.2, ball: true },
    { id: 'g5', team: 'a', x: 25, y: 1.2, ball: true }, { id: 'g6', team: 'a', x: 75, y: 1.2, ball: true },
    { id: 'r1', team: 'd', x: 46.5, y: 66.3 }, { id: 'r2', team: 'd', x: 53.5, y: 66.3 },
    { id: 'r3', team: 'd', x: 46.5, y: 70.8 }, { id: 'r4', team: 'd', x: 53.5, y: 70.8 },
    { id: 'r5', team: 'd', x: 46.5, y: 75.3 }, { id: 'r6', team: 'd', x: 53.5, y: 75.3 },
  ].map(p => (p.id === spare ? Object.assign(p, { ball: false }) : p));
  const rt = (text, o) => Object.assign({ title: 'IN REAL TIME', text, noArrows: true }, o,
    { timing: Object.assign({ stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.6 }, o.timing || {}) });

  const common = {
    plain: true,
    goals: [],
    miniGoals: [{ at: [50, 2.6], angle: 0, scale: 1.55 }, { at: [38, 64.8], angle: 180 }, { at: [62, 64.8], angle: 180 }],
    marks: [
      { x: 3, y: TOP, w: 94, h: 0 },
      { x: 12.5, y: TOP, w: 75, h: 30.6 },
      { x: L, y: TOP, w: 34, h: 10.2 },
      { cx: 50, cy: 25.4, r: 17, a0: 0.644, a1: 2.498 },
      { cx: 50, cy: 25.4, r: 0.4 },
    ],
    areas: [
      { x: L, y: TOP, w: 34, h: LINE - TOP, fill: 'rgba(217,98,43,0.12)' },
      { x: L, y: LINE, w: 34, h: BOT - LINE },
      { x: L, y: LINE - 0.4, w: 34, h: 0.8, fill: R, cone: R },
    ],
    edges: [{ a: [L, LINE], b: [RT_X, LINE], label: 'PRESS LINE', labelAt: 1.24 }],
    playerScale: 0.85,
    turnToPass: true,
    tagPlace: 'team',
    teamColors: { a: G, d: R },
    facing: { a: 1, d: -1, k: 1 },
    legendTeams: [{ label: 'Greens (attack)', color: G }, { label: 'Reds (press)', color: R }],
    ball: { owner: 'g1' },
  };

  // off they go at the end of a turn: out of the zone at the sides, never back through the middle
  const NEXT_UP = [
    { id: 'g3', to: [37, 1.2], start: 0.3, end: 0.9 }, { id: 'g4', to: [63, 1.2], start: 0.3, end: 0.9 },
    { id: 'g5', to: [31, 1.2], start: 0.4, end: 1 }, { id: 'g6', to: [69, 1.2], start: 0.4, end: 1 },
    { id: 'r3', to: [46.5, 66.3], start: 0.2, end: 0.8 }, { id: 'r4', to: [53.5, 66.3], start: 0.2, end: 0.8 },
    { id: 'r5', to: [46.5, 70.8], start: 0.3, end: 0.9 }, { id: 'r6', to: [53.5, 70.8], start: 0.3, end: 0.9 },
    { id: 'gk', to: [50, 8.5], start: 0.1, end: 0.8 },
  ];
  const BALLS = [[37, 4], [30, 3.6], [24.5, 4], [70, 3.6], [75.5, 4]];   // spares by the big goal after a switch
  const JOG_BACK = [
    { id: 'g1', to: [25, 1.2] }, { id: 'g2', to: [75, 1.2] },
    { id: 'r1', to: [28, 60], ease: 'linear' }, { id: 'r2', to: [72, 60], ease: 'linear' },
  ];
  const JOIN_QUEUE = [{ id: 'r1', path: [[29, 72], [46.5, 75.3]] }, { id: 'r2', path: [[71, 72], [53.5, 75.3]] }];

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'press-high-2v2',
    draft: true,
    title: '2 v 2: Press High',
    subtitle: 'Defend as a pair, win it above the press line',
    type: 'Game',
    category: 'defending',
    topics: ['Pressing', 'Transition', 'Small-sided games'],
    squad: [9, 13],
    thumb: 'assets/thumbs/press-high-2v2.jpg',
    summary: 'A 2 v 2 pressing game in a narrow zone. Reds sprint out as a pair: one presses, one covers, and they switch roles when the ball moves. Win it above the press line and score for 2 points. Any other goal is 1.',
    keyPhrase: 'Press and cover',
    ages: { from: 10 },

    cards: [
      {
        title: 'Defend as a pair',
        lead: 'One *presses*, one *covers*. Ball moves? *Switch roles*.',
        columns: [
          { heading: 'Press', items: ['Go *as the ball travels*', 'Fast to get there, *slow down* at the end', '*Get low*, side on, block the way forward'] },
          { heading: 'Cover', items: ['*Behind* and to the *side*', 'See the *ball* and the *other attacker*', '*Talk*: "I\'m behind you!"'] },
        ],
        phrase: { big: 'PRESS AND COVER', small: 'Ball moves? Switch roles' },
      },
      {
        title: 'Intensity and points',
        lead: 'First pass to the keeper: *go!*',
        columns: [
          { heading: 'Intensity', items: ['*Sprint* out together', '*2 minutes*, then *switch* attackers and defenders', 'Win it? *Score quickly*'] },
          { heading: 'Points', items: ['Reds win it *above the press line* and score: *2 points*', 'Any other goal, either side: *1 point*'] },
        ],
        phrase: { big: 'WIN IT HIGH', small: 'Above the press line and score = 2' },
      },
    ],
    keywords: [
      { word: 'Press line', meaning: 'The edge of the penalty box. Win the ball between this line and the big goal, then score, for 2 points.' },
      { word: 'Press', meaning: 'Close down the player on the ball quickly, to win it or stop them going forward.' },
      { word: 'Cover', meaning: 'Support your partner from behind and to the side, ready if they are beaten or the ball is passed.' },
      { word: 'Switch roles', meaning: 'When the ball is passed, the covering player presses and the pressing player drops in to cover.' },
      { word: 'Goal-side', meaning: 'Between the ball and the goals you are defending.' },
    ],
    training: {
      area: 'A narrow zone, as wide as the 6-yard box (20 yards on a full-size pitch), from the goal line to about 15 yards past the penalty box. Smaller on a smaller pitch.',
      players: 'A keeper plus 8 to 12 players: greens in pairs either side of the big goal, reds in pairs between the small goals.',
      equipment: 'One big goal, two small goals, cones for the zone, bibs, plenty of balls.',
      setup: [
        'Mark the zone with cones, using the width of the 6-yard box. The press line is the edge of the penalty box.',
        'Greens wait either side of the big goal with the balls. Reds wait between the two small goals.',
        'A green passes to the keeper to start. Two greens come in, two reds sprint out: 2 v 2.',
        'Greens try to score in either small goal. Reds press high and try to win it above the press line.',
        'Reds win it above the press line and score in the big goal: 2 points. Any other goal, for either side: 1 point.',
        'Ball dead? Next pairs go straight away. Keep the intensity high.',
        'Every 2 minutes, switch: attackers become defenders and defenders become attackers.',
      ],
    },
    questions: [
      'When did you set off: when the ball left, or when it arrived?',
      'Who is pressing? Who is covering?',
      'The ball moved: did you switch roles?',
      'Where should the covering player stand? Why?',
      'You won it high: how quickly did you score?',
    ],

    clips: [
      // ---------------- 1: win it high, 2 points ----------------
      Object.assign({}, common, {
        id: 'win-it-above-the-line',
        video: 'videos/press-high-2v2-1.mp4',
        kicker: 'Clip 1 · 2 points',
        title: 'Win It High',
        tagline: 'Press as a pair. Win it above the press line and score.',
        intro: ['Reds *sprint out as a pair*.', 'One *presses*, one *covers*. Ball moves? *Switch*.', 'Win it above the press line and score: *2 points*.'],
        keyPhrase: { big: 'PRESS AND COVER', small: 'Ball moves? Switch roles' },
        players: players('g3'),
        steps: [
          { title: 'THE SET-UP', text: ['*Narrow zone*: the width of the 6-yard box.', '*Greens* score in the small goals.', '*Reds* score in the big goal.'] },
          {
            title: 'PASS TO THE KEEPER: GO!',
            text: ['A green passes to the *keeper*: that starts it.', 'Two greens come in to receive.', 'Reds *sprint out together*.'],
            tagPlace: 'auto', tags: { r1: 'GO!', r2: 'GO!' }, timing: { move: 3 },
            moves: [
              { id: 'g1', path: [[37, 8], [40, 18]], start: 0.15, end: 0.95 }, { id: 'g2', path: [[63, 9], [60, 21]], start: 0.05, end: 0.9 },
              { id: 'r1', to: [46, 39], start: 0.05, end: 1, ease: 'linear' }, { id: 'r2', to: [54, 40], start: 0.05, end: 1, ease: 'linear' },
            ],
            passes: [{ to: 'gk', start: 0, end: 0.3 }],
          },
          {
            title: 'PRESS AND COVER',
            text: ['Go *as the ball travels*.', 'First red *presses*: stop him going forward.', 'Second red *covers*: behind and to the side.'],
            tags: { r1: 'PRESS', r2: 'COVER' }, timing: { move: 2.8 },
            moves: [
              { id: 'r1', path: [[45, 31], [42.5, 23.5]], start: 0.05, end: 0.9, ease: 'out' },
              { id: 'r2', to: [50, 31], start: 0.1, end: 0.9 },
            ],
            passes: [{ to: 'g1', start: 0.02, end: 0.45 }],
          },
          {
            title: 'BALL MOVES: SWITCH ROLES',
            text: ['Ball goes across: *switch*.', 'Cover goes to *press*, as the ball travels.', 'Press drops in to *cover*. *Talk!*'],
            tags: { r2: 'PRESS', r1: 'COVER' }, timing: { move: 2.8 },
            moves: [
              { id: 'r2', path: [[55, 29], [58, 26]], start: 0.05, end: 0.85, ease: 'out' },
              { id: 'r1', to: [49.5, 30], start: 0.1, end: 0.9 },
              { id: 'g1', to: [40, 21], start: 0.4, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'g2', start: 0.02, end: 0.45 }],
          },
          {
            title: 'WON IT ABOVE THE LINE',
            text: ['*Get low*, be patient. Heavy touch? *Win it*.', 'Above the press line: *2 points* if you score.'],
            tags: { r2: 'WON IT!' }, timing: { move: 2 },
            moves: [
              { id: 'g2', to: [62, 24], start: 0, end: 0.4, arrow: false }, { id: 'r2', to: [58, 23.5], start: 0.15, end: 0.6, ease: 'out' },
              { id: 'r1', to: [49, 27], start: 0.4, end: 1, arrow: false },
            ],
            ball: { pass: 'r2', start: 0.2, end: 0.55, arrow: false },
          },
          {
            title: 'SCORE QUICKLY',
            text: ['Don\'t stop. Partner *breaks forward*.', 'Pass in front of him.'],
            tags: { r1: 'RUN' }, timing: { move: 2.2 },
            moves: [
              { id: 'r1', to: [47.5, 17], start: 0, end: 0.8 },
              { id: 'g1', to: [42.5, 19.5], start: 0.3, end: 1, arrow: false }, { id: 'g2', to: [61, 20], start: 0.4, end: 1, arrow: false },
              { id: 'gk', to: [49, 9.5], start: 0.2, end: 0.8, arrow: false },
            ],
            passes: [{ to: 'r1', start: 0.2, end: 0.8 }],
          },
          {
            title: 'SHOOT: 2 POINTS',
            text: ['*Shoot* before they get back.', 'Won high and scored: *2 points*.'],
            tags: { r1: '2 POINTS' }, shot: [54.5, 3], timing: { move: 2 },
            ball: { to: [54.5, 2.8], start: 0.1, end: 0.45 },
            moves: [{ id: 'gk', to: [51, 7.5], start: 0.1, end: 0.45, arrow: false }, { id: 'r2', to: [57, 15], start: 0, end: 0.7, arrow: false }],
          },
          ...((T) => [
            rt(T, { timing: { move: 2.4 }, moves: [
              { id: 'g1', to: [29, 10] }, { id: 'g2', to: [71, 10] }, { id: 'r1', path: [[36, 21], [28, 32]] }, { id: 'r2', path: [[66, 21], [72, 30]] },
            ].concat(NEXT_UP) }),
            rt(T, { collect: ['g1'], ball: { give: 'g4' }, timing: { move: 2.8 }, passes: [{ to: 'gk', start: 0, end: 0.3 }], moves: [
              { id: 'g4', path: [[63, 8], [60, 18]], start: 0.15, end: 0.95 }, { id: 'g3', path: [[37, 9], [40, 21]], start: 0.05, end: 0.9 },
              { id: 'r3', to: [46, 40], start: 0.05, end: 1, ease: 'linear' }, { id: 'r4', to: [54, 39], start: 0.05, end: 1, ease: 'linear' },
            ].concat(JOG_BACK) }),
            rt(T, { timing: { move: 1.6 }, passes: [{ to: 'g4', start: 0, end: 0.45 }], moves: [
              { id: 'r4', path: [[55, 31], [57.5, 23.5]], start: 0, end: 0.95, ease: 'out' }, { id: 'r3', to: [50, 31], start: 0.05, end: 0.95 },
            ].concat(JOIN_QUEUE) }),
            rt(T, { timing: { move: 1.5 }, passes: [{ to: 'g3', start: 0, end: 0.5 }], moves: [
              { id: 'r3', path: [[45, 29], [42.5, 26]], start: 0, end: 0.9, ease: 'out' }, { id: 'r4', to: [51, 28], start: 0.05, end: 0.95 },
              { id: 'g4', to: [61, 21], start: 0.3, end: 1 },
            ] }),
            rt(T, { timing: { move: 0.9 }, ball: { pass: 'r4', start: 0, end: 0.7 }, moves: [{ id: 'r4', to: [52, 22.5], start: 0, end: 0.75 }, { id: 'r3', to: [45, 24], start: 0.3, end: 1 }] }),
            rt(T, { timing: { move: 0.9 }, moves: [
              { id: 'r4', to: [52, 17], ease: 'linear' }, { id: 'r3', to: [44.5, 18] }, { id: 'g4', to: [58, 19] }, { id: 'g3', to: [40, 19] }, { id: 'gk', to: [51, 9.5] },
            ] }),
            rt(T, { timing: { move: 1.3, hold: 1.6 }, ball: { to: [45.5, 2.8], start: 0, end: 0.4 }, moves: [{ id: 'gk', to: [48.5, 7.5], start: 0, end: 0.4 }, { id: 'r3', to: [44, 12], start: 0, end: 0.7 }] }),
          ])(['Next pairs, straight away: *full intensity*.', 'Press, cover, *switch*, win it, score.', '*2 points* again.']),
        ],
        summary: ['First pass: *sprint out together*.', 'One *presses*, one *covers*.', 'Ball moves? *Switch roles*.', 'Win it above the press line and score: *2 points*.', '*2 minutes*, then *switch* teams.'],
      }),

      // ---------------- 2: played through, 1 point ----------------
      Object.assign({}, common, {
        id: 'beaten-recover',
        video: 'videos/press-high-2v2-2.mp4',
        kicker: 'Clip 2 · 1 point',
        title: 'Played Through? Recover',
        tagline: 'Win it below the press line: a goal is 1 point.',
        intro: ['Greens play *past the press line*.', 'Reds *sprint back* goal-side, still a pair.', 'From here a goal is *1 point*, either side.'],
        keyPhrase: { big: 'GET GOAL-SIDE', small: 'Then press and cover again' },
        legendTeams: [{ label: 'Greens', color: G }, { label: 'Reds', color: R }],
        players: players('g4'),
        steps: [
          { title: 'THE SET-UP', text: ['Same game. This time the greens *beat the press*.', 'Any goal that isn\'t from a high win: *1 point*.'] },
          {
            title: 'GO: PRESS HIGH',
            text: ['Pass to the keeper: reds *sprint out together*.'],
            tagPlace: 'auto', tags: { r1: 'GO!', r2: 'GO!' }, timing: { move: 3 },
            moves: [
              { id: 'g1', path: [[37, 9], [40, 22]], start: 0.15, end: 0.95 }, { id: 'g2', path: [[63, 9], [60, 19]], start: 0.05, end: 0.9 },
              { id: 'r1', to: [46, 40], start: 0.05, end: 1, ease: 'linear' }, { id: 'r2', to: [54, 39], start: 0.05, end: 1, ease: 'linear' },
            ],
            passes: [{ to: 'gk', start: 0, end: 0.3 }],
          },
          {
            title: 'PRESS AND COVER',
            text: ['One *presses*, one *covers*.', 'As the ball travels.'],
            tags: { r2: 'PRESS', r1: 'COVER' }, timing: { move: 2.6 },
            moves: [
              { id: 'r2', path: [[55, 31], [57.5, 24.5]], start: 0.05, end: 0.9, ease: 'out' }, { id: 'r1', to: [49.5, 32], start: 0.1, end: 0.9 },
              { id: 'g1', to: [39, 26], start: 0.3, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'g2', start: 0.02, end: 0.45 }],
          },
          {
            title: 'ONE-TWO: PLAYED THROUGH',
            text: ['Ball moves, cover goes to press: too late.', 'A quick *one-two* and they\'re past the *press line*.', 'Don\'t stand and watch: *sprint back*.'],
            tags: { g1: 'ONE-TWO', r2: 'RECOVER', r1: 'RECOVER' }, timing: { move: 3.4 },
            moves: [
              { id: 'g2', path: [[64.5, 25], [63.5, 42]], start: 0.05, end: 0.85 },
              { id: 'r1', path: [[43.5, 24.5], [47, 44]], start: 0.02, end: 1 },
              { id: 'r2', path: [[57, 34], [57, 48]], start: 0.42, end: 1 },
            ],
            passes: [{ to: 'g1', start: 0.02, end: 0.28 }, { to: 'g2', start: 0.34, end: 0.8 }],
          },
          {
            title: 'GOAL-SIDE, THEN SLOW HIM DOWN',
            text: ['Get *goal-side* of the ball.', 'Slow him down, *block the small goal*.', 'Partner gets back to *cover*.'],
            tags: { r2: 'GOAL-SIDE', r1: 'COVER' }, timing: { move: 2.8 },
            moves: [
              { id: 'g2', to: [62.5, 47.5], start: 0, end: 0.8 }, { id: 'r2', to: [59.5, 53], start: 0, end: 0.8 },
              { id: 'r1', to: [47, 54], start: 0, end: 0.9 }, { id: 'g1', path: [[37.5, 36], [40, 47]], start: 0, end: 0.95 },
            ],
          },
          {
            title: 'READ THE PASS: WON IT',
            text: ['No way through, so he passes *across*.', 'Cover *reads it* and steps in.', 'Below the press line: worth *1 point*.'],
            tags: { r1: 'WON IT!' }, timing: { move: 2 },
            moves: [{ id: 'r1', to: [50.5, 48.5], start: 0.05, end: 0.6, ease: 'out' }, { id: 'r2', to: [57, 47], start: 0.45, end: 1, arrow: false }],
            ball: { pass: 'r1', start: 0.1, end: 0.6, arrow: false },
          },
          {
            title: 'BREAK QUICKLY',
            text: ['*Drive* at the big goal.', 'Partner *runs* to help.'],
            tags: { r2: 'RUN' }, timing: { move: 2.8 },
            moves: [
              { id: 'r1', to: [47, 31], start: 0, end: 0.9 }, { id: 'r2', to: [57, 26], start: 0, end: 0.95 },
              { id: 'g1', to: [41.5, 36], start: 0.15, end: 1, arrow: false }, { id: 'g2', to: [62, 34], start: 0.2, end: 1, arrow: false },
            ],
          },
          {
            title: 'PASS AND SHOOT: 1 POINT',
            text: ['Pass into his run, *shoot* on target.', '*1 point*.'],
            tags: { r2: '1 POINT' }, timing: { move: 2.2 },
            passes: [{ to: 'r2', start: 0.02, end: 0.6 }],
            moves: [{ id: 'r2', to: [54, 18], start: 0, end: 0.75 }, { id: 'r1', to: [46, 23], start: 0.2, end: 1, arrow: false }, { id: 'gk', to: [51.5, 9.5], start: 0.2, end: 0.8, arrow: false }],
          },
          {
            title: 'FINISH',
            text: ['On target.'],
            tags: { r2: 'SHOOT' }, shot: [46, 3], timing: { move: 1.7 },
            ball: { to: [46, 2.8], start: 0.05, end: 0.42 },
            moves: [{ id: 'gk', to: [49, 7.5], start: 0.05, end: 0.42, arrow: false }],
          },
          {
            title: '2 MINUTES UP: SWITCH',
            text: ['Every *2 minutes*, swap teams.', '*Attackers become defenders*, and the other way round.', 'Leave the balls by the big goal.'],
            timing: { move: 5 }, looseBalls: BALLS,
            moves: [
              { id: 'g5', path: [[20, 14], [20, 66], [30, 75.3], [46.5, 75.3]], start: 0.12, end: 1 },
              { id: 'g6', path: [[80, 14], [80, 66], [70, 75.3], [53.5, 75.3]], start: 0.12, end: 1 },
              { id: 'g3', path: [[23.5, 14], [23.5, 64], [33, 70.8], [46.5, 70.8]], start: 0.05, end: 0.95, arrow: false },
              { id: 'g4', path: [[76.5, 14], [76.5, 64], [67, 70.8], [53.5, 70.8]], start: 0.05, end: 0.95, arrow: false },
              { id: 'g1', path: [[46.5, 55], [46.5, 66.3]], start: 0.35, end: 0.85, arrow: false },
              { id: 'g2', path: [[53.5, 55], [53.5, 66.3]], start: 0.35, end: 0.85, arrow: false },
              { id: 'r3', path: [[33, 70.8], [29, 62], [29, 12], [31, 1.2]], start: 0, end: 0.88 },
              { id: 'r4', path: [[67, 70.8], [71, 62], [71, 12], [69, 1.2]], start: 0, end: 0.88 },
              { id: 'r5', path: [[31, 75.3], [26, 64], [26, 12], [25, 1.2]], start: 0.02, end: 0.92, arrow: false },
              { id: 'r6', path: [[69, 75.3], [74, 64], [74, 12], [75, 1.2]], start: 0.02, end: 0.92, arrow: false },
              { id: 'r1', path: [[37, 12], [37, 1.2]], start: 0.1, end: 0.6, arrow: false },
              { id: 'r2', path: [[63, 12], [63, 1.2]], start: 0.1, end: 0.6, arrow: false },
              { id: 'gk', to: [50, 8.5], start: 0.1, end: 0.6, arrow: false },
            ],
          },
          // real time with the teams swapped: reds attack the small goals, greens press
          ...((T) => [
            rt(T, { ball: { give: 'r1' }, looseBalls: BALLS.slice(1), timing: { stepIn: 0.4, move: 2.8 }, passes: [{ to: 'gk', start: 0, end: 0.3 }],
              face: { r2: [63, 40], g1: [46.5, 5], g2: [53.5, 5] }, moves: [
              { id: 'r1', path: [[37, 8], [40, 18]], start: 0.15, end: 0.95 }, { id: 'r2', path: [[63, 9], [60, 23]], start: 0.05, end: 0.9 },
              { id: 'g1', to: [46, 39], start: 0.05, end: 1, ease: 'linear' }, { id: 'g2', to: [54, 40], start: 0.05, end: 1, ease: 'linear' },
              { id: 'r3', to: [37, 1.2], start: 0.5, end: 1 }, { id: 'r4', to: [63, 1.2], start: 0.5, end: 1 }, { id: 'r5', to: [31, 1.2], start: 0.55, end: 1 }, { id: 'r6', to: [69, 1.2], start: 0.55, end: 1 },
            ] }),
            rt(T, { timing: { move: 1.6 }, passes: [{ to: 'r1', start: 0, end: 0.45 }], moves: [
              { id: 'g1', path: [[45, 31], [42.5, 23.5]], start: 0, end: 0.95, ease: 'out' }, { id: 'g2', to: [51, 32], start: 0.05, end: 0.95 }, { id: 'r2', to: [61, 27], start: 0.2, end: 1 },
              { id: 'g3', to: [46.5, 66.3] }, { id: 'g4', to: [53.5, 66.3] }, { id: 'g5', to: [46.5, 70.8] }, { id: 'g6', to: [53.5, 70.8] },
            ] }),
            rt(T, { timing: { move: 2.4 }, passes: [{ to: 'r2', start: 0, end: 0.28 }, { to: 'r1', start: 0.34, end: 0.8 }], moves: [
              { id: 'r1', path: [[35.5, 24], [37, 43]], start: 0.05, end: 0.85 }, { id: 'g2', path: [[56.5, 25.5], [53, 45]], start: 0.02, end: 1 }, { id: 'g1', path: [[43, 34], [43, 49]], start: 0.42, end: 1 },
            ] }),
            rt(T, { timing: { move: 1.7 }, moves: [
              { id: 'r1', path: [[37, 47], [36.5, 50.5]] }, { id: 'g1', to: [40.5, 55] }, { id: 'g2', to: [49, 53.5] }, { id: 'r2', path: [[62, 40], [61, 49]] },
            ] }),
            rt(T, { timing: { move: 1.2 }, passes: [{ to: 'r2', start: 0, end: 0.75 }], moves: [{ id: 'r2', to: [62, 55], start: 0, end: 0.8 }, { id: 'g2', to: [55, 57.5], start: 0.1, end: 1 }] }),
            rt(T, { timing: { move: 1, hold: 1.8 }, ball: { to: [62.3, 65], start: 0, end: 0.45 }, moves: [{ id: 'g2', to: [57.5, 59], start: 0, end: 0.5 }] }),
          ])(['Teams swapped: *greens press*, *reds attack*.', 'Reds play through and *move it* quickly.', 'Small goal: *1 point*.']),
        ],
        summary: ['Played through? *Sprint back* goal-side.', 'Slow them down, *press and cover* again.', 'Win it below the line and score: *1 point*.', '*2 minutes*, then *switch*: attackers become defenders.'],
      }),
    ],
  });
})();
