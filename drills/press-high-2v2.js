/*
 * SESSION (DRAFT): 2 v 2: Press High (Defending · pressing in pairs)
 * From the owner's own plan "Game Like: 2 v 2" (U10+). draft: true keeps it off the site until approved (index.html?drafts#press-high-2v2).
 *
 * Narrow zone: the width of the 6-yard box, from the goal line out past the penalty box. Big goal + keeper at the top, two small
 * goals at the bottom. Press line = the edge of the penalty box. Greens (attackers) queue either side of the big goal with the
 * balls: play starts with their pass to the keeper, then 2 v 2; they score in the small goals. Reds (pairs) start between the
 * small goals, press high as a pair (press + cover, switch roles when the ball moves). Win it above the press line and score = 2
 * points; any other goal, either side = 1 point. Needs intensity.
 * Switch every 5 minutes: attackers become defenders and the other way round.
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
    subtitle: 'Defend as a pair, then 1 v 1',
    type: 'Game',
    category: 'defending',
    topics: ['Pressing', 'Tackling', 'Transition', 'Small-sided games'],
    squad: [9, 13],
    thumb: 'assets/thumbs/press-high-2v2.jpg',
    summary: 'A 2 v 2 pressing game in a narrow zone. Reds sprint out as a pair: one presses, one covers, never square, and they switch roles when the ball moves. Win it above the press line and score for 2 points. Any other goal is 1. Extension: 1 v 1, with a small goal and a dribble gate to defend.',
    keyPhrase: 'Press and cover',
    ages: { from: 10 },

    cards: [
      {
        title: 'Defend as a pair',
        lead: 'One *presses*, one *covers*. Ball moves? *Switch roles*.',
        columns: [
          { heading: 'Press', items: ['Go *as the ball travels*', 'Fast to get there, *slow down* at the end', '*Get low*, side on, block the way forward'] },
          { heading: 'Cover', items: ['*Behind* and to the *side*: never level', 'Caught *square*? One pass beats you both', 'See the *ball* and the *other attacker*', '*Talk*: "I\'m behind you!"'] },
        ],
        phrase: { big: 'PRESS AND COVER', small: 'Ball moves? Switch roles' },
      },
      {
        title: 'Intensity and points',
        lead: 'First pass to the keeper: *go!*',
        columns: [
          { heading: 'Intensity', items: ['*Sprint* out together', '*5 minutes*, then *switch* attackers and defenders', 'Win it? *Score quickly*'] },
          { heading: 'Points', items: ['Reds win it *above the press line* and score: *2 points*', 'Any other goal, either side: *1 point*'] },
        ],
        phrase: { big: 'WIN IT HIGH', small: 'Above the press line and score = 2' },
      },
      {
        title: '1 v 1: Two Targets to Defend',
        lead: 'He can *shoot* or *dribble*. Defend *both*. Keep it *quick*: rotate fast, and don\'t wait for the other side before restarting.',
        columns: [
          { heading: 'Shot at the small goal', items: ['Can come from *anywhere*, any time', 'Get *closer* to block it', 'On the line to the goal, *side on*, low'] },
          { heading: 'Dribble through the gate', items: ['*Don\'t over-commit* to the block', 'Be ready to *recover* across', 'Wait for the *heavy touch*, then win it'] },
        ],
        phrase: { big: 'DON\'T OVER-COMMIT', small: 'Block the shot, be ready to recover' },
      },
    ],
    keywords: [
      { word: 'Dribble gate', meaning: 'Two cones. The attacker scores by dribbling the ball through them, not passing it.' },
      { word: 'Press line', meaning: 'The edge of the penalty box. Win the ball between this line and the big goal, then score, for 2 points.' },
      { word: 'Press', meaning: 'Close down the player on the ball quickly, to win it or stop them going forward.' },
      { word: 'Cover', meaning: 'Support your partner from behind and to the side, ready if they are beaten or the ball is passed.' },
      { word: 'Square (flat)', meaning: 'Both defenders level, in a straight line across the pitch. One pass between them beats them both.' },
      { word: 'Switch roles', meaning: 'When the ball is passed, the covering player presses and the pressing player drops in to cover.' },
      { word: 'Goal-side', meaning: 'Between the ball and the goals you are defending.' },
    ],
    training: {
      area: 'A narrow zone, as wide as the 6-yard box (20 yards on a full-size pitch), from the goal line to about 15 yards past the penalty box. Smaller on a smaller pitch.',
      players: 'A keeper plus 8 to 12 players: greens in pairs either side of the big goal, reds in pairs between the small goals. The 1 v 1 needs two keepers.',
      equipment: 'One big goal, two small goals, cones for the zone and gates, bibs, plenty of balls. Extension: two more goals for the keepers.',
      setup: [
        'Mark the zone with cones, using the width of the 6-yard box. The press line is the edge of the penalty box.',
        'Greens wait either side of the big goal with the balls. Reds wait between the two small goals.',
        'A green passes to the keeper to start. Two greens come in, two reds sprint out: 2 v 2.',
        'Greens can use the keeper to make it 3 v 2. They try to score in either small goal. Reds press high and try to win it above the press line.',
        'Reds win it above the press line and score in the big goal: 2 points. Any other goal, for either side: 1 point.',
        'Ball dead? Next pairs go straight away. Keep the intensity high.',
        'Every 5 minutes everyone swaps: attackers become defenders and defenders become attackers.',
        'Extension, 1 v 1: two games side by side, one each side of the main goal, which isn\'t used. Each has a goal and keeper at the top, and a small goal with an angled dribble gate next to it at the bottom.',
        'The keeper plays to the attacker. He scores in the small goal, or by dribbling through the gate: both are worth 1 point. If the defender wins it, he scores past the keeper.',
        'Keep the 1 v 1 quick: rotate fast and keep both sides flowing. As soon as the ball is dead, the next pair goes. Don\'t wait for the other side before restarting.',
      ],
    },
    questions: [
      'When did you set off: when the ball left, or when it arrived?',
      'Who is pressing? Who is covering?',
      'The ball moved: did you switch roles?',
      'Where should the covering player stand? Why?',
      'Were you one up, one back, or caught square?',
      '1 v 1: how close did you get to block the shot? Could you still recover when he dribbled?',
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
          { title: 'THE SET-UP', text: ['*Narrow zone*: the width of the 6-yard box.', '*Greens* score in the small goals.', '*Reds* score in the big goal.', 'Greens can use the keeper: *3 v 2*.'] },
          {
            title: 'PASS TO THE KEEPER: GO!',
            text: ['A green passes to the *keeper*: that starts it.', 'Two greens come in to receive.', 'Reds *sprint out together*.'],
            tagPlace: 'auto', tags: { r1: 'GO!', r2: 'GO!' }, timing: { move: 3 },
            moves: [
              { id: 'g1', path: [[37, 8], [40, 18]], start: 0.15, end: 0.95 }, { id: 'g2', path: [[63, 9], [60, 21]], start: 0.05, end: 0.9 },
              { id: 'r1', to: [46, 38], start: 0.05, end: 1, ease: 'linear' }, { id: 'r2', to: [54, 43], start: 0.05, end: 1, ease: 'linear' },
            ],
            passes: [{ to: 'gk', start: 0, end: 0.3 }],
          },
          {
            title: 'PRESS AND COVER',
            text: ['Go *as the ball travels*.', 'First red *presses*: stop him going forward.', 'Second red *covers*: behind and to the side.'],
            tags: { r1: 'PRESS', r2: 'COVER' }, timing: { move: 2.8 },
            moves: [
              { id: 'r1', path: [[45, 31], [42.5, 23.5]], start: 0.05, end: 0.9, ease: 'out' },
              { id: 'r2', to: [50, 32], start: 0.1, end: 0.9 },
            ],
            passes: [{ to: 'g1', start: 0.02, end: 0.45 }],
          },
          {
            title: 'BALL MOVES: SWITCH ROLES',
            text: ['Ball goes across: *switch*.', 'Cover goes to *press*, as the ball travels.', 'Press drops in to *cover*: one up, one back.'],
            tags: { r2: 'PRESS', r1: 'COVER' }, timing: { move: 2.8 },
            moves: [
              { id: 'r2', path: [[55, 29], [58, 26]], start: 0.05, end: 0.85, ease: 'out' },
              { id: 'r1', to: [49.5, 33.5], start: 0.1, end: 0.9 },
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
              { id: 'g1', to: [40, 16.5], start: 0.3, end: 1, arrow: false }, { id: 'g2', to: [61, 20], start: 0.4, end: 1, arrow: false },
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
              { id: 'r3', to: [46, 43], start: 0.05, end: 1, ease: 'linear' }, { id: 'r4', to: [54, 38], start: 0.05, end: 1, ease: 'linear' },
            ].concat(JOG_BACK) }),
            rt(T, { timing: { move: 1.6 }, passes: [{ to: 'g4', start: 0, end: 0.45 }], moves: [
              { id: 'r4', path: [[55, 31], [57.5, 23.5]], start: 0, end: 0.95, ease: 'out' }, { id: 'r3', to: [50, 32], start: 0.05, end: 0.95 },
            ].concat(JOIN_QUEUE) }),
            rt(T, { timing: { move: 1.5 }, passes: [{ to: 'g3', start: 0, end: 0.5 }], moves: [
              { id: 'r3', path: [[45, 29], [42.5, 25.5]], start: 0, end: 0.9, ease: 'out' }, { id: 'r4', to: [51, 32], start: 0.05, end: 0.95 },
              { id: 'g4', to: [61, 21], start: 0.3, end: 1 },
            ] }),
            rt(T, { timing: { move: 1.2 }, ball: { pass: 'r4', start: 0.15, end: 0.75 }, moves: [{ id: 'r4', to: [52, 22.5], start: 0, end: 0.75 }, { id: 'r3', to: [45, 24], start: 0.3, end: 1 }] }),
            rt(T, { timing: { move: 0.9 }, moves: [
              { id: 'r4', to: [52, 17], ease: 'linear' }, { id: 'r3', to: [44.5, 18] }, { id: 'g4', to: [58, 19] }, { id: 'g3', to: [40, 19] }, { id: 'gk', to: [51, 9.5] },
            ] }),
            rt(T, { timing: { move: 1.3, hold: 1.6 }, ball: { to: [45.5, 2.8], start: 0, end: 0.4 }, moves: [{ id: 'gk', to: [48.5, 7.5], start: 0, end: 0.4 }, { id: 'r3', to: [44, 12], start: 0, end: 0.7 }] }),
          ])(['Next pairs, straight away: *full intensity*.', 'Press, cover, *switch*, win it, score.', '*2 points* again.']),
        ],
        summary: ['First pass: *sprint out together*.', 'One *presses*, one *covers*.', 'Ball moves? *Switch roles*.', 'Win it above the press line and score: *2 points*.', '*5 minutes*, then *switch* teams.'],
      }),

      // ---------------- 2: played through, 1 point ----------------
      Object.assign({}, common, {
        id: 'beaten-recover',
        video: 'videos/press-high-2v2-2.mp4',
        kicker: 'Clip 2 · One up, one back',
        title: 'Don\'t Get Caught Square',
        tagline: 'Flat and level? One pass between you beats you both.',
        intro: ['The danger: both reds *level*, in a flat line.', 'One pass *between them* and they\'re out.', 'Stay *one up, one back*.'],
        keyPhrase: { big: 'ONE UP, ONE BACK', small: 'Never flat, never square' },
        legendTeams: [{ label: 'Greens', color: G }, { label: 'Reds', color: R }],
        players: players('g4'),
        steps: [
          { title: 'THE SET-UP', text: ['Same game.', 'Greens can use the *keeper* to make it *3 v 2*.', 'Watch the reds\' *shape* as the ball moves.'] },
          {
            title: 'GO: PRESS HIGH',
            text: ['Pass to the keeper: reds *sprint out together*.'],
            tagPlace: 'auto', tags: { r1: 'GO!', r2: 'GO!' }, timing: { move: 3 },
            moves: [
              { id: 'g1', path: [[37, 9], [40, 22]], start: 0.15, end: 0.95 }, { id: 'g2', path: [[63, 9], [60, 19]], start: 0.05, end: 0.9 },
              { id: 'r1', to: [46, 43], start: 0.05, end: 1, ease: 'linear' }, { id: 'r2', to: [54, 38], start: 0.05, end: 1, ease: 'linear' },
            ],
            passes: [{ to: 'gk', start: 0, end: 0.3 }],
          },
          {
            title: 'GOOD: ONE UP, ONE BACK',
            text: ['One *presses*, one *covers* behind.', 'No way through the middle.'],
            tags: { r2: 'PRESS', r1: 'COVER' }, timing: { move: 2.6 },
            moves: [
              { id: 'r2', path: [[55, 31], [57.5, 24.5]], start: 0.05, end: 0.9, ease: 'out' }, { id: 'r1', to: [49.5, 33], start: 0.1, end: 0.9 },
            ],
            passes: [{ to: 'g2', start: 0.02, end: 0.45 }],
          },
          {
            title: '3 V 2 WITH THE KEEPER',
            text: ['Greens go *back to the keeper* and out the other side.', 'Cover goes to *press*...', '...but his partner *doesn\'t drop in*.'],
            tags: { r1: 'PRESS' }, timing: { move: 3.4 },
            moves: [
              { id: 'g1', to: [39, 20], start: 0.05, end: 0.6 }, { id: 'g2', to: [62, 22], start: 0.35, end: 0.9, arrow: false },
              { id: 'r1', path: [[44, 30], [40, 27]], start: 0.35, end: 0.98, ease: 'out' }, { id: 'r2', to: [57, 27], start: 0.4, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'gk', start: 0.02, end: 0.3 }, { to: 'g1', start: 0.4, end: 0.75 }],
          },
          {
            title: 'CAUGHT SQUARE',
            text: ['*Stop!* Both reds are *level*: a flat line.', 'Big *gap* between them, *nobody covering*.', 'This is the real danger.'],
            tags: { r1: 'SQUARE', r2: 'SQUARE' }, timing: { read: 3, hold: 2 },
            lines: [{ a: [40, 27], b: [57, 27] }],
            zones: [{ at: [48.5, 27], r: 5 }],
          },
          {
            title: 'PLAYED BETWEEN THEM',
            text: ['*One pass* beats them both.', 'Don\'t stand and watch: *sprint back*.'],
            tags: { r1: 'RECOVER', r2: 'RECOVER' }, timing: { move: 3.2 },
            moves: [
              { id: 'g2', path: [[64, 29], [59, 41]], start: 0, end: 0.68 },
              { id: 'r2', path: [[53, 37], [56.5, 48]], start: 0.45, end: 1 },
              { id: 'r1', path: [[41, 38], [46.5, 54]], start: 0.3, end: 1 },
            ],
            passes: [{ to: 'g2', start: 0.08, end: 0.62 }],
          },
          {
            title: 'FIX IT: ONE UP, ONE BACK',
            text: ['Get *goal-side*. Nearest red slows him down.', 'Partner drops *behind and to the side*.', '*Not level*: now there\'s no pass between them.'],
            tags: { r2: 'PRESS', r1: 'COVER' }, timing: { move: 2.8 }, face: { g2: [62, 70] },
            moves: [
              { id: 'g2', to: [62, 46.5], start: 0, end: 0.8 }, { id: 'r2', to: [59.5, 51.5], start: 0, end: 0.8 },
              { id: 'r1', to: [49.5, 58], start: 0, end: 0.9 }, { id: 'g1', path: [[37.5, 34], [40, 47]], start: 0, end: 0.95 },
            ],
          },
          {
            title: 'READ THE PASS: WON IT',
            text: ['No way through, so he passes *across*.', 'Cover *reads it* and steps in.', 'Below the press line: worth *1 point*.'],
            tags: { r1: 'WON IT!' }, timing: { move: 2 },
            moves: [{ id: 'r1', to: [50.5, 48.5], start: 0, end: 0.6, ease: 'out' }, { id: 'r2', to: [57, 47], start: 0.45, end: 1, arrow: false }],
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
            title: 'PLAY HIM IN: 1 POINT',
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
            title: '5 MINUTES UP: SWITCH',
            text: ['Every *5 minutes*, everyone swaps.', '*Attackers become defenders*, and the other way round.', 'Leave the balls by the big goal.'],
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
          // real time with the teams swapped: greens press, always staggered, and cut out the pass between them
          ...((T) => [
            rt(T, { ball: { give: 'r1' }, looseBalls: BALLS.slice(1), timing: { stepIn: 0.4, move: 2.8 }, passes: [{ to: 'gk', start: 0, end: 0.3 }],
              face: { r2: [63, 40], g1: [46.5, 5], g2: [53.5, 5] }, moves: [
              { id: 'r1', path: [[37, 8], [40, 18]], start: 0.15, end: 0.95 }, { id: 'r2', path: [[63, 9], [60, 22]], start: 0.05, end: 0.9 },
              { id: 'g1', to: [46, 38], start: 0.05, end: 1, ease: 'linear' }, { id: 'g2', to: [54, 43], start: 0.05, end: 1, ease: 'linear' },
              { id: 'r3', to: [37, 1.2], start: 0.5, end: 1 }, { id: 'r4', to: [63, 1.2], start: 0.5, end: 1 }, { id: 'r5', to: [31, 1.2], start: 0.55, end: 1 }, { id: 'r6', to: [69, 1.2], start: 0.55, end: 1 },
            ] }),
            rt(T, { timing: { move: 1.7 }, passes: [{ to: 'r1', start: 0, end: 0.45 }], moves: [
              { id: 'g1', path: [[45, 31], [42.5, 23.5]], start: 0, end: 0.95, ease: 'out' }, { id: 'g2', to: [50, 33], start: 0.05, end: 0.95 }, { id: 'r2', to: [61, 21], start: 0.2, end: 1 },
              { id: 'g3', to: [46.5, 66.3] }, { id: 'g4', to: [53.5, 66.3] }, { id: 'g5', to: [46.5, 70.8] }, { id: 'g6', to: [53.5, 70.8] },
            ] }),
            rt(T, { timing: { move: 2.2 }, passes: [{ to: 'gk', start: 0, end: 0.28 }, { to: 'r2', start: 0.36, end: 0.75 }], moves: [
              { id: 'g2', path: [[56, 31], [60.5, 27]], start: 0.25, end: 0.98, ease: 'out' }, { id: 'g1', to: [49.5, 35], start: 0, end: 0.7 }, { id: 'r1', to: [38, 21], start: 0.3, end: 1 },
            ] }),
            rt(T, { timing: { move: 1.4 }, ball: { pass: 'g1', start: 0.15, end: 0.7 }, moves: [
              { id: 'g1', to: [50, 32.5], start: 0.1, end: 0.7 }, { id: 'r1', path: [[36.5, 30], [41, 38]], start: 0, end: 1 }, { id: 'g2', to: [59, 25.5], start: 0.6, end: 1 },
            ] }),
            rt(T, { timing: { move: 1.6 }, passes: [{ to: 'g2', start: 0.1, end: 0.75 }], moves: [
              { id: 'g2', to: [54.5, 17.5], start: 0, end: 0.85 }, { id: 'g1', to: [48, 24], start: 0.2, end: 1 }, { id: 'r2', to: [60, 18.5], start: 0.3, end: 1 }, { id: 'r1', to: [43, 31], start: 0.2, end: 1 }, { id: 'gk', to: [51.5, 9.5], start: 0.2, end: 0.9 },
            ] }),
            rt(T, { timing: { move: 1.3, hold: 1.8 }, ball: { to: [46, 2.8], start: 0, end: 0.4 }, moves: [{ id: 'gk', to: [49, 7.5], start: 0, end: 0.4 }, { id: 'g1', to: [46.5, 15], start: 0, end: 0.8 }] }),
          ])(['Teams swapped: *greens press*, *reds attack*.', 'Keeper used, ball switched: still *one up, one back*.', 'Ball between them? *Cover cuts it out*: 2 points.']),
        ],
        summary: ['Never *level*, never *flat*.', 'One pass between you beats you *both*.', 'Ball moves? One goes, *one drops in behind*.', 'Beaten? *Sprint back*, then one up, one back.', '*5 minutes*, then *everyone swaps*.'],
      }),

      // ---------------- 3: extension, 1 v 1 with two threats ----------------
      // Owner's second drawing: main goal not used. A 1 v 1 each side of it: goal + keeper at the top, small goal at the bottom,
      // and an angled dribble gate (two cones) next to the small goal. Keeper plays to the attacker, who can shoot in the small goal
      // or dribble through the gate. Defender: block the shot first (danger from anywhere), then deal with the dribble.
      (() => {
        const m = ([x, y]) => [100 - x, y];
        const Q = { a: [[25.5, 1.2], [30, 1.2], [34.5, 1.2], [8, 1.2]], d: [[34, 62.5], [31, 67], [37, 67], [34, 71.5]] };
        const P = [{ id: 'gL', team: 'k', label: 'GK', x: 17, y: 8.5 }, { id: 'gR', team: 'k', label: 'GK', x: 83, y: 8.5, dim: true }];
        Q.a.forEach((q, i) => { P.push({ id: 'a' + (i + 1), team: 'a', x: q[0], y: q[1] }); P.push({ id: 'b' + (i + 1), team: 'a', x: m(q)[0], y: q[1], dim: true }); });
        Q.d.forEach((q, i) => { P.push({ id: 'd' + (i + 1), team: 'd', x: q[0], y: q[1] }); P.push({ id: 'e' + (i + 1), team: 'd', x: m(q)[0], y: q[1], dim: true }); });
        const side = f => [
          { a: f([3, 5]), b: f([3, 63]), dash: true }, { a: f([3, 63]), b: f([22, 63]) }, { a: f([33, 5]), b: f([33, 52]), dash: true },
          { a: f([22, 63]), b: f([33, 52]), dash: true, label: 'DRIBBLE' },
        ];
        const lit = {}; P.forEach(p => { if (p.dim) lit[p.id] = false; });
        const GOAL = [12, 63], GATE = [27.5, 57.5];
        const T = ['Each side runs on its own: *no waiting*.', 'Goal, gate or ball dead? *Next pair, go!*', '*Quick game*, fast rotation, keep it flowing.'];
        return Object.assign({}, common, {
          id: 'two-threats',
          video: 'videos/press-high-2v2-3.mp4',
          kicker: 'Clip 3 · Extension: 1 v 1',
          title: '1 v 1: Two Targets to Defend',
          tagline: 'He can shoot or dribble. Which is the bigger danger?',
          intro: ['*1 v 1*: attacker can *shoot* in the small goal...', '...or *dribble* through the gate.', '*Quick game*: each side runs on its own, no waiting.'],
          keyPhrase: { big: 'DON\'T OVER-COMMIT', small: 'Block the shot, be ready to recover' },
          legendTeams: [{ label: 'Attackers', color: G }, { label: 'Defenders', color: R }],
          miniGoals: [{ at: [17, 2.9], angle: 0, scale: 1.2 }, { at: [83, 2.9], angle: 0, scale: 1.2 }, { at: [12, 64.8], angle: 180 }, { at: [88, 64.8], angle: 180 }],
          marks: common.marks.concat([{ x: 43, y: 0.2, w: 14, h: 4.8 }]),
          areas: [],
          edges: side(p => p).concat(side(m)),
          players: P,
          ball: { owner: 'gL' }, ball2: { owner: 'gR' },
          steps: [
            { title: 'THE SET-UP', text: ['A *1 v 1* each side. The main goal isn\'t used.', '*Small goal* or *dribble gate*: both worth the same, *1 point*.', 'Defender wins it: score past the *keeper*.'], dim: lit },
            {
              title: 'KEEPER PLAYS IT OUT',
              text: ['We\'ll watch the *left side*.', 'Defender goes *as the ball travels*.', '*Curve* your run: get between ball and small goal.'],
              tagPlace: 'auto', tags: { d1: 'CLOSE DOWN' }, timing: { move: 3 }, dim: Object.keys(lit).reduce((o, k) => (o[k] = true, o), {}),
              moves: [
                { id: 'a1', path: [[24, 10], [18, 25]], start: 0, end: 0.75 },
                { id: 'd1', path: [[25, 50], [17.5, 36]], start: 0.15, end: 1, ease: 'out' },
              ],
              passes: [{ to: 'a1', start: 0.25, end: 0.75 }],
            },
            {
              title: 'TWO TARGETS',
              text: ['*Shot*: he can score from here, right now.', '*Dribble*: he has to run it all the way to the gate.', 'So the *shot* is the bigger danger.'],
              face: { a1: [16, 60] }, timing: { read: 3.4, hold: 2 },
              lines: [{ a: [17.6, 28], b: GOAL, label: 'SHOT', color: R, labelAt: [13.2, 54] }, { a: [18.6, 28], b: GATE, label: 'DRIBBLE', labelAt: [24.6, 47] }],
            },
            {
              title: 'BLOCK THE SHOT FIRST',
              text: ['Get *closer* when you\'re blocking the goal.', '*Slow down* at the end: low, side on.', '*Don\'t over-commit*: he might go for the gate.'],
              tags: { d1: 'BLOCK' }, timing: { move: 2.4 },
              moves: [{ id: 'd1', to: [16.8, 31], start: 0, end: 0.85, ease: 'out' }],
              lines: [{ a: [16.2, 35], b: GOAL, label: 'NO SHOT', color: '#6b7280', labelAt: [13.4, 53] }],
            },
            {
              title: 'NOW HE DRIBBLES',
              text: ['He goes for the *gate*: be ready to *recover*.', 'You didn\'t over-commit, so you can *get across*.', 'Back between him and the *gate*.'],
              tags: { d1: 'RECOVER' }, timing: { move: 3 }, face: { a1: [24, 60] },
              moves: [
                { id: 'a1', path: [[23, 29.5], [25, 40]], start: 0, end: 0.95 },
                { id: 'd1', path: [[19, 37], [24, 46]], start: 0.14, end: 1, ease: 'out' },
              ],
            },
            {
              title: 'BE PATIENT: WIN IT',
              text: ['*Don\'t dive in*. Make him take another touch.', 'Heavy touch? *Front foot*, win it.'],
              tags: { d1: 'WON IT!' }, timing: { move: 2 },
              moves: [{ id: 'a1', to: [27, 42], start: 0, end: 0.45, arrow: false }, { id: 'd1', to: [22.8, 42], start: 0.2, end: 0.6, ease: 'out' }],
              ball: { pass: 'd1', start: 0.2, end: 0.55, arrow: false },
            },
            {
              title: 'BREAK AND SCORE',
              text: ['Won it? *Go*, straight at the other goal.'],
              tags: { d1: 'GO!' }, timing: { move: 2.4 },
              moves: [{ id: 'd1', path: [[21, 32], [19, 21]], start: 0, end: 0.95 }, { id: 'a1', to: [25, 28], start: 0.2, end: 1, arrow: false }, { id: 'gL', to: [17.5, 9.5], start: 0.2, end: 0.9, arrow: false }],
            },
            {
              title: 'SHOOT',
              text: ['On target, past the *keeper*.', 'Next pair goes *straight away*.', '*Don\'t wait* for the other side.'],
              tags: { d1: 'SHOOT' }, shot: [13.5, 3], timing: { move: 1.7 },
              ball: { to: [13.5, 3], start: 0.05, end: 0.45 },
              moves: [{ id: 'gL', to: [16, 7.8], start: 0.05, end: 0.45, arrow: false }],
            },
            // the two sides are out of step on purpose: each restarts as soon as its own ball is dead
            rt(T, { dim: lit, timing: { stepIn: 0.4, move: 2.4 }, face: { b1: [80, 60] }, passes2: [{ to: 'b1', start: 0.2, end: 0.68 }], moves: [
              { id: 'a1', path: [[35.5, 18], [36, 8]] }, { id: 'd1', path: [[30, 24], [37, 34]] },
              { id: 'a2', to: [25.5, 1.2], start: 0.2, end: 0.8 }, { id: 'a3', to: [30, 1.2], start: 0.3, end: 0.9 },
              { id: 'd2', to: [34, 62.5], start: 0.2, end: 0.8 }, { id: 'd3', to: [31, 67], start: 0.3, end: 0.9 }, { id: 'd4', to: [37, 67], start: 0.4, end: 1 },
              { id: 'gL', to: [17, 8.5], start: 0, end: 0.7 },
              { id: 'b1', path: [[76, 10], [82, 24]], start: 0, end: 0.72 }, { id: 'e1', path: [[75, 50], [82.5, 34]], start: 0.12, end: 1, ease: 'out' },
            ] }),
            rt(T, { ball: { give: 'gL' }, collect: [], timing: { move: 2.6 }, face: { a2: [14, 60], b1: [76, 56] }, passes: [{ to: 'a2', start: 0.15, end: 0.62 }], moves: [
              { id: 'a1', to: [34.5, 1.2], end: 0.5 }, { id: 'd1', path: [[40, 50], [41, 70], [34, 71.5]], ease: 'linear' },
              { id: 'a2', path: [[23, 10], [17, 24]], start: 0, end: 0.65 }, { id: 'd2', path: [[25, 50], [16, 36]], start: 0.1, end: 1, ease: 'out' },
              { id: 'b1', path: [[85.5, 29], [80, 39]], start: 0, end: 1 }, { id: 'e1', path: [[85.5, 36], [84, 43]], start: 0.05, end: 1 },
              { id: 'b2', to: [74.5, 1.2], start: 0.1, end: 0.7 }, { id: 'b3', to: [70, 1.2], start: 0.2, end: 0.8 },
              { id: 'e2', to: [66, 62.5], start: 0.1, end: 0.7 }, { id: 'e4', to: [69, 67], start: 0.3, end: 0.9 },
            ] }),
            rt(T, { timing: { move: 1.6 }, face: { b1: [72, 66] }, moves: [
              { id: 'a2', to: [14.5, 27] }, { id: 'd2', to: [14.2, 32.5], start: 0, end: 0.9 },
              { id: 'b1', path: [[76, 47], [72, 58]] }, { id: 'e1', path: [[81, 48], [77, 54]] },
              { id: 'a3', to: [25.5, 1.2] }, { id: 'a1', to: [30, 1.2] }, { id: 'd3', to: [34, 62.5] },
            ] }),
            rt(T, { timing: { move: 1 }, ball: { pass: 'd2', start: 0.15, end: 0.5 }, moves: [
              { id: 'd2', to: [14.4, 31.5], start: 0, end: 0.4 }, { id: 'b1', to: [71.5, 61], start: 0, end: 0.6 }, { id: 'e1', to: [75, 56.5], start: 0, end: 0.8 },
            ] }),
            rt(T, { timing: { move: 2.3 }, ball2: { give: 'gR' }, looseBalls: [[71.8, 64]], face: { b2: [80, 60] }, passes2: [{ to: 'b2', start: 0.12, end: 0.65 }], moves: [
              { id: 'd2', path: [[18.5, 27], [18, 20]] }, { id: 'a2', to: [13.5, 23], start: 0.2, end: 1 }, { id: 'gL', to: [17.5, 9.5] },
              { id: 'b2', path: [[76, 10], [82, 24]], start: 0, end: 0.68 }, { id: 'e2', path: [[75, 50], [82.5, 35]], start: 0.08, end: 1, ease: 'out' },
              { id: 'b1', path: [[60, 50], [60, 26]] }, { id: 'e1', path: [[72, 60], [73, 71], [66, 71.5]] },
            ] }),
            rt(T, { timing: { move: 1.2 }, ball: { to: [20.8, 3], start: 0, end: 0.42 }, face: { b2: [76, 56] }, moves: [
              { id: 'gL', to: [18, 7.8], start: 0, end: 0.4 },
              { id: 'b2', to: [78, 30] }, { id: 'e2', to: [79.5, 36.5], start: 0.1, end: 1 }, { id: 'b1', to: [61, 9] },
            ] }),
            rt(T, { timing: { move: 2.6, hold: 1.4 }, ball: { give: 'gL' }, looseBalls: [[71.8, 64]], face: { a3: [16, 60] },
              passes: [{ to: 'a3', start: 0.3, end: 0.75 }], passes2: [{ to: 'e2', start: 0.1, end: 0.4 }], moves: [
                { id: 'gL', to: [17, 8.5], start: 0, end: 0.25 }, { id: 'd2', path: [[36, 25], [38, 42]], start: 0, end: 0.9 }, { id: 'a2', path: [[0.5, 18], [0.5, 8]], start: 0, end: 0.8 },
                { id: 'a3', path: [[24, 10], [18, 24]], start: 0.15, end: 0.8 }, { id: 'd3', path: [[25, 50], [17, 35]], start: 0.15, end: 1, ease: 'out' },
                { id: 'e2', path: [[82.8, 31], [82, 21]], start: 0.1, end: 1 }, { id: 'b2', to: [76.5, 26], start: 0.1, end: 1 }, { id: 'gR', to: [82.5, 9.5], start: 0.4, end: 1 }, { id: 'b1', to: [65.5, 1.2], start: 0, end: 0.6 },
              ] }),
          ],
          summary: ['Two targets: *small goal* or *gate*, 1 point each.', 'Get *closer* to block the goal.', '*Don\'t over-commit*: be ready to recover.', '*Quick game*: rotate fast, don\'t wait for the other side.'],
        });
      })(),
    ],
  });
})();
