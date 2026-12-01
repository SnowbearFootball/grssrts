/*
 * SESSION (DRAFT): Combination Play: 4 v 4 in the Box (Attacking · game)
 * From the owner's own plan. draft: true keeps it off the site until approved (index.html?drafts#combine-to-shoot).
 *
 * U15+. Change the size to suit the age group and numbers (smaller for younger groups). 1 GK, 3 teams of 4. A 5 yd channel around the 18 yd box.
 * 4 v 4 in the box: small combinations to open up shooting angles. The 4 feeders in the channel play for the team with the
 * ball: two touch, 2 seconds, feed it back in quickly. Win it? You must play out to a feeder before you can score.
 * 3 minute bursts: winners stay on, losers swap with the feeders.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). Scale about 1.7 units a yard.
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', Y = '#d4a017';
  // 18 yd box 44 yds wide: x 12.6..87.4, y 0..30.6. 6 yd box 20 x 6: x 33..67, y 0..10.2. 5 yd channel: 8.5 units.
  const BOX = { x: 12.6, y: 0, w: 74.8, h: 30.6 };
  const CH = 8.5;
  const channelFill = 'rgba(212,160,23,0.14)';
  const common = {
    plain: true,
    playerScale: 0.75,
    tagPlace: 'auto',
    goals: [[50, 'top']],
    goalScale: 1.5,
    marks: [BOX, { x: 33, y: 0, w: 34, h: 10.2 }],
    areas: [
      { x: BOX.x - CH, y: 0, w: CH, h: BOX.h, fill: channelFill },
      { x: BOX.x + BOX.w, y: 0, w: CH, h: BOX.h, fill: channelFill },
      { x: BOX.x - CH, y: BOX.h, w: BOX.w + 2 * CH, h: CH, fill: channelFill },
    ],
    dims: [
      { a: [BOX.x + BOX.w, 44], b: [BOX.x + BOX.w + CH, 44], label: '5 yds' },
      { a: [BOX.x, 44], b: [BOX.x + BOX.w, 44], label: '44 yds' },
      { a: [98, 0], b: [98, BOX.h], label: '18 yds' },
    ],
    teamColors: { f1: Y, f2: Y, f3: Y },
    facing: { a: -1, d: 1, f1: 'right', f2: -1, f3: 'left' },
    keyPhrase: { big: 'COMBINE TO OPEN THE ANGLE', small: 'Set, bounce, one-two, shoot' },
  };
  const channelLabels = [
    { x: BOX.x - CH, y: BOX.h, w: BOX.w + 2 * CH, h: CH, color: Y, label: '5 YD CHANNEL: FEEDERS', labelAt: [34, BOX.h + CH / 2], soft: true },
  ];
  const gk = { id: 'gk', team: 'k', label: 'GK', x: 50, y: 3.5 };
  const feeders = [
    { id: 'F1', team: 'f1', label: 'F', x: 8.3, y: 18 },
    { id: 'F2', team: 'f2', label: 'F', x: 10, y: 34.8 },
    { id: 'F3', team: 'f2', label: 'F', x: 62, y: 34.8 },
    { id: 'F4', team: 'f3', label: 'F', x: 91.7, y: 18 },
  ];

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'combine-to-shoot',
    draft: true,
    title: 'Combination Play: 4 v 4 in the Box',
    subtitle: 'Quick combinations to open up a shot, with feeders round the edge',
    type: 'Game',
    category: 'attacking',
    topics: ['Combination play', 'Shooting', 'Small-sided games'],
    squad: [13, 13],
    thumb: 'assets/thumbs/combine-to-shoot.jpg',
    summary: 'Combination play at speed: 4 v 4 in the 18 yard box with a keeper and four feeders in a 5 yard channel round the edge. Small combinations open up shooting angles; win it and you must play out to a feeder first. 3 minute bursts, winners stay on.',
    keyPhrase: 'Combine to open the angle',
    ages: { from: 15 },

    cards: [
      {
        title: 'In the box',
        lead: '*Small combinations* open up the *shooting angle*.',
        columns: [
          { heading: 'On the ball', items: ['*Set it*, *bounce it*, *one-two*', 'Use a *feeder* when it is tight', 'See the angle? *Shoot*: on target'] },
          { heading: 'Off the ball', items: ['*Double movement* to lose your man', 'Run into the *space* a defender leaves', '*Follow up* every shot'] },
        ],
        phrase: { big: 'COMBINE TO OPEN THE ANGLE', small: 'Set, bounce, one-two, shoot' },
      },
      {
        title: 'Feeders and transition',
        lead: 'Feeders: *two touch*, *2 seconds*. Back in *quickly*.',
        columns: [
          { heading: 'Feeders', items: ['Play for the team *with the ball*', '*Move* along the channel to give an angle', 'Feed it in *timed* with a run'] },
          { heading: 'Win it', items: ['*No shot yet*: play out to a feeder first', 'Then *combine* and shoot', 'Lost it? *Recover* goal-side, fast'] },
        ],
        phrase: { big: 'WIN IT, PLAY OUT', small: 'Out to a feeder before you can score' },
      },
      {
        title: 'Look for variety',
        lead: 'Don\'t repeat the same move: *mix it up*.',
        columns: [
          { heading: 'Passes and movement', items: ['*Passes*: set, bounce, one-two, through ball', '*Movements*: double movement, spin, near and far post runs'] },
          { heading: 'Finishing', items: ['*First time* or a touch first', '*Placed*, *power* or *side foot*'] },
        ],
        phrase: { big: 'MIX IT UP', small: 'Passes, movements, finishes' },
      },
    ],

    keywords: [
      { word: 'Feeder', meaning: 'A player in the channel round the box who plays for the team with the ball.' },
      { word: 'Combination play', meaning: 'Two or three players linking with quick passes (set, bounce, one-two) to get past defenders.' },
      { word: 'Shooting angle', meaning: 'A clear line to the goal that the keeper and defenders aren\'t blocking.' },
      { word: 'Set', meaning: 'A short pass back to a team-mate facing the goal, so they can strike it.' },
      { word: 'Double movement', meaning: 'Go one way, then the other, to lose your defender.' },
      { word: 'Transition', meaning: 'The moment the ball changes team: switch from defending to attacking, or back.' },
    ],

    training: {
      area: 'The penalty box (44 yards wide, 18 yards deep) with a 5 yard channel round the three open sides (coned). Change the size to suit the age group and numbers: smaller for younger groups or fewer players.',
      players: '13: a keeper and three teams of 4.',
      equipment: 'A goal, cones, bibs in three colours, plenty of balls.',
      setup: [
        '4 v 4 in the box, one goal and a keeper. Both teams attack the same goal.',
        'Change the size to suit the age group and numbers: smaller for younger groups or fewer players.',
        'Look for variety: different passes (set, bounce, one-two, through ball), movements (double movement, spin, near and far post runs) and finishes (first time, placed, power, side foot).',
        'The third team are feeders in the channel, one on each side and two along the top. They play for the team with the ball.',
        'Feeders: two touch, 2 seconds, then feed it back in as quickly as possible.',
        'In the box: small combinations (set, bounce, one-two) to work a shooting angle.',
        'Win the ball? You can\'t just win it in the 6 yard box and shoot. Play out to a feeder first, then combine and score.',
        'Play 3 minute bursts, flat out. Winners stay on; the losers swap with the feeders.',
      ],
    },

    questions: [
      'What combination got you the shooting angle?',
      'Can you find a different pass, run or finish next time?',
      'When was it right to use a feeder?',
      'Feeders: were you quick enough? Did you time it with a run?',
      'You won it: who did you play out to? How fast did you get it back in?',
      'Lost it: how quickly did you get goal-side?',
    ],

    clips: [
      // ---------------- 1: combine through a feeder ----------------
      Object.assign({}, common, {
        id: 'feed-it-back-in',
        video: 'videos/combine-to-shoot-1.mp4',
        kicker: 'Clip 1',
        title: 'Combine to Shoot',
        tagline: 'Feeder, set, shoot: open up the angle',
        intro: ['*4 v 4* in the box, a keeper in goal.', '*Feeders* round the edge play for the team *with the ball*.', 'Small *combinations* open up the shot.'],
        legendTeams: [{ label: 'Greens', color: G }, { label: 'Blues', color: B }, { label: 'Feeders', color: Y }],
        players: [gk].concat(feeders, [
          { id: 'G1', team: 'a', x: 26, y: 25 }, { id: 'G2', team: 'a', x: 46, y: 26 },
          { id: 'G3', team: 'a', x: 38, y: 14 }, { id: 'G4', team: 'a', x: 68, y: 15 },
          { id: 'B1', team: 'd', x: 29, y: 18 }, { id: 'B2', team: 'd', x: 49, y: 20 },
          { id: 'B3', team: 'd', x: 43, y: 8.5 }, { id: 'B4', team: 'd', x: 65, y: 9 },
        ]),
        ball: { owner: 'G2' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['*4 v 4* in the penalty box.', '*Feeders* in a 5 yard channel round the edge.', 'Change the size to suit *age and numbers*.', 'Fast and *game like*: everyone moving.'],
            tags: { F1: 'FEEDER', F3: 'FEEDER', F4: 'FEEDER' },
            halves: channelLabels,
          },
          {
            title: 'TIGHT? USE A FEEDER',
            text: ['Greens have it, but it\'s *tight*.', 'Feeders *move along* the channel to show.', 'Out to the feeder.'],
            tags: { B2: 'PRESS', F3: 'SHOW' }, timing: { move: 2.8 },
            moves: [
              { id: 'B2', to: [48.5, 22.5], start: 0, end: 0.4, arrow: false },
              { id: 'F3', to: [58, 34.8], start: 0, end: 0.4 },
              { id: 'F1', to: [8.3, 22], start: 0, end: 0.6, arrow: false },
              { id: 'F2', to: [16, 34.8], start: 0, end: 0.6, arrow: false },
              { id: 'F4', to: [91.7, 22], start: 0, end: 0.6, arrow: false },
              { id: 'G1', to: [24, 21], start: 0.1, end: 0.8, arrow: false },
              { id: 'G3', to: [36, 16], start: 0.1, end: 0.8, arrow: false },
              { id: 'G4', to: [70, 12], start: 0.1, end: 0.8, arrow: false },
              { id: 'B1', to: [27, 16.5], start: 0.2, end: 0.9, arrow: false },
              { id: 'B3', to: [41, 10], start: 0.2, end: 0.9, arrow: false },
              { id: 'B4', to: [67, 7.5], start: 0.2, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'F3', start: 0.35, end: 0.75 }],
          },
          {
            title: 'TWO TOUCH, BACK IN',
            text: ['Feeder: *two touch*, *2 seconds*.', 'Striker: *double movement* to get free.', 'Feed it in *quickly*.'],
            tags: { F3: 'TWO TOUCH', G4: 'DOUBLE MOVE' }, timing: { move: 3 },
            moves: [
              { id: 'F3', to: [55, 34.8], start: 0, end: 0.3 },
              { id: 'G4', path: [[72, 9], [67, 20]], start: 0.05, end: 0.72 },
              { id: 'B4', to: [64, 15], start: 0.35, end: 0.85, arrow: false },
              { id: 'G2', to: [48, 26], start: 0.1, end: 0.7, arrow: false },
              { id: 'B2', to: [60, 21], start: 0.5, end: 1, arrow: false },
              { id: 'G1', to: [30, 24], start: 0.1, end: 0.8, arrow: false },
              { id: 'B1', to: [30, 18.5], start: 0.2, end: 0.9, arrow: false },
              { id: 'G3', to: [37, 14], start: 0.2, end: 0.8, arrow: false },
              { id: 'F1', to: [8.3, 19], start: 0, end: 0.6, arrow: false },
              { id: 'F4', to: [91.7, 19], start: 0, end: 0.6, arrow: false },
            ],
            passes: [{ to: 'G4', start: 0.48, end: 0.8 }],
          },
          {
            title: 'SET IT',
            text: ['His defender *steps out* to press the striker.', '*Set it* first time, into the *space he left*.', 'The *angle* opens up.'],
            tags: { G4: 'SET', G2: 'RUN ONTO IT', G3: 'BACK POST' }, timing: { move: 2.8 },
            moves: [
              { id: 'G2', path: [[50, 25], [52, 21]], start: 0, end: 0.6 },
              { id: 'G3', to: [35, 8], start: 0, end: 0.7 },
              { id: 'B3', to: [39, 11], start: 0.2, end: 0.8, arrow: false },
              { id: 'B2', to: [59, 20], start: 0.6, end: 1, arrow: false },
              { id: 'G1', to: [34, 23], start: 0.1, end: 0.8, arrow: false },
              { id: 'F3', to: [58, 34.8], start: 0.2, end: 0.8, arrow: false },
              { id: 'F4', to: [91.7, 16], start: 0.2, end: 0.8, arrow: false },
            ],
            passes: [{ to: 'G2', start: 0.5, end: 0.8 }],
          },
          {
            title: 'FIRST TIME, ON TARGET',
            text: ['*First time*, low into the corner.', '*On target*.', 'Team-mate *follows up*.'],
            tags: { G2: 'FIRST TIME', G1: 'FOLLOW UP' }, timing: { move: 2.4 },
            shot: [55.5, -2],
            ball: { to: [55.5, -2], start: 0.05, end: 0.35 },
            moves: [
              { id: 'gk', to: [47, 4], start: 0.05, end: 0.35, arrow: false },
              { id: 'G1', to: [43, 16], start: 0.2, end: 0.9 },
              { id: 'B1', to: [32, 13], start: 0.2, end: 0.9, arrow: false },
              { id: 'G4', to: [62, 11], start: 0.2, end: 0.9, arrow: false },
            ],
          },
        ],
        summary: ['Tight? Use a *feeder*.', 'Feeders: *move*, *two touch*, back in *quickly*.', '*Set*, *bounce*, *one-two*: open the angle.', '*First time*, on target, *follow up*.'],
      }),

      // ---------------- 2: win it, play out ----------------
      Object.assign({}, common, {
        id: 'win-it-play-out',
        video: 'videos/combine-to-shoot-2.mp4',
        kicker: 'Clip 2',
        title: 'Win It, Play Out',
        tagline: 'Out to a feeder first, then combine and shoot',
        intro: ['Won the ball? *No shot yet*.', 'Play out to a *feeder* first.', 'Then *combine* and shoot.'],
        keyPhrase: { big: 'WIN IT, PLAY OUT', small: 'Out to a feeder before you can score' },
        facing: Object.assign({}, common.facing, { d: -1 }),
        legendTeams: [{ label: 'Greens', color: G }, { label: 'Blues', color: B }, { label: 'Feeders', color: Y }],
        players: [gk].concat(feeders, [
          { id: 'G1', team: 'a', x: 29, y: 23.5 }, { id: 'G2', team: 'a', x: 48, y: 25 },
          { id: 'G3', team: 'a', x: 60, y: 12 }, { id: 'G4', team: 'a', x: 72, y: 22 },
          { id: 'B1', team: 'd', x: 32, y: 14 }, { id: 'B2', team: 'd', x: 45, y: 17 },
          { id: 'B3', team: 'd', x: 52, y: 9.5 }, { id: 'B4', team: 'd', x: 67, y: 15 },
        ]),
        ball: { owner: 'G1' },
        steps: [
          {
            title: 'GREENS ATTACK',
            text: ['Greens have the ball.', 'Blues *defend* the goal.'],
            halves: channelLabels,
          },
          {
            title: 'PRESS, WIN IT',
            text: ['Blues *press* and *win it*.', 'Close to goal, but...'],
            tags: { B1: 'PRESS' }, timing: { move: 2.6 },
            moves: [
              { id: 'B1', to: [30, 19], start: 0, end: 0.45 },
              { id: 'G1', to: [28, 24.5], start: 0, end: 0.4, arrow: false },
              { id: 'G2', to: [44, 27], start: 0, end: 0.6, arrow: false },
              { id: 'G3', to: [58, 15], start: 0, end: 0.6, arrow: false },
              { id: 'G4', to: [70, 25], start: 0, end: 0.6, arrow: false },
              { id: 'B2', to: [43, 20], start: 0.1, end: 0.7, arrow: false },
              { id: 'B3', to: [51, 11], start: 0.1, end: 0.7, arrow: false },
              { id: 'B4', to: [65, 18.5], start: 0.1, end: 0.7, arrow: false },
              { id: 'F1', to: [8.3, 21], start: 0.3, end: 0.9, arrow: false },
              { id: 'F2', to: [14, 34.8], start: 0.3, end: 0.9, arrow: false },
            ],
            ball: { pass: 'B1', start: 0.45, end: 0.65, arrow: false },
          },
          {
            title: 'NO SHOT YET: PLAY OUT',
            text: ['*Can\'t shoot yet*.', 'Play out to a *feeder* first.', 'Greens: *recover* goal-side, fast.'],
            tags: { B1: 'PLAY OUT', G2: 'RECOVER' }, timing: { move: 3 },
            passes: [{ to: 'F1', start: 0.1, end: 0.45 }],
            moves: [
              { id: 'G2', path: [[48, 19], [41, 10]], start: 0.1, end: 0.8 },
              { id: 'G1', path: [[24, 19], [24, 13]], start: 0.2, end: 0.85, arrow: false },
              { id: 'G4', to: [65, 17], start: 0.2, end: 0.85, arrow: false },
              { id: 'G3', to: [57, 11], start: 0.2, end: 0.85, arrow: false },
              { id: 'B1', to: [31, 24], start: 0.45, end: 0.95, arrow: false },
              { id: 'B2', to: [40, 25], start: 0.2, end: 0.85 },
              { id: 'B3', to: [52, 12], start: 0.2, end: 0.85, arrow: false },
              { id: 'B4', to: [70, 24], start: 0.2, end: 0.85, arrow: false },
            ],
          },
          {
            title: 'TWO TOUCH, BACK IN',
            text: ['Feeder: *two touch*, *2 seconds*.', 'Into a blue *in space*.', 'Team-mate *shows short*.'],
            tags: { F1: 'TWO TOUCH', B3: 'SHOW SHORT' }, timing: { move: 3 },
            moves: [
              { id: 'F1', to: [8.3, 24], start: 0, end: 0.3 },
              { id: 'B2', to: [38, 26], start: 0.1, end: 0.6, arrow: false },
              { id: 'B3', to: [52, 17], start: 0.1, end: 0.7 },
              { id: 'G3', to: [59, 13], start: 0.35, end: 0.85, arrow: false },
              { id: 'G2', to: [42, 13], start: 0.3, end: 0.9, arrow: false },
              { id: 'G1', to: [28, 17], start: 0.3, end: 0.9, arrow: false },
              { id: 'G4', to: [64, 19], start: 0.3, end: 0.9, arrow: false },
              { id: 'B4', to: [72, 20], start: 0.2, end: 0.8, arrow: false },
              { id: 'F3', to: [56, 34.8], start: 0.2, end: 0.8, arrow: false },
            ],
            passes: [{ to: 'B2', start: 0.45, end: 0.85 }],
          },
          {
            title: 'ONE-TWO',
            text: ['Pass and *go*.', 'Bounced back *first time*, into the run.'],
            tags: { B2: 'ONE-TWO', B3: 'BOUNCE' }, timing: { move: 3 },
            moves: [
              { id: 'B2', path: [[41, 25], [43, 21]], start: 0.25, end: 0.8 },
              { id: 'G2', to: [40, 15], start: 0.3, end: 0.9, arrow: false },
              { id: 'G3', to: [59, 15], start: 0.1, end: 0.6, arrow: false },
              { id: 'G1', to: [33, 18], start: 0.3, end: 0.9, arrow: false },
              { id: 'B1', to: [33, 25], start: 0.2, end: 0.8, arrow: false },
              { id: 'F1', to: [8.3, 20], start: 0.3, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'B3', start: 0, end: 0.3 }, { to: 'B2', start: 0.5, end: 0.8 }],
          },
          {
            title: 'NOW SHOOT',
            text: ['The angle is open: *shoot*.', 'Low into the far corner, *on target*.', 'Team-mates *follow up*.'],
            tags: { B2: 'SHOOT', B4: 'FOLLOW UP' }, timing: { move: 2.4 },
            shot: [55.5, -2],
            ball: { to: [55.5, -2], start: 0.05, end: 0.35 },
            moves: [
              { id: 'gk', to: [47, 4], start: 0.05, end: 0.35, arrow: false },
              { id: 'B4', to: [63, 9], start: 0.15, end: 0.9 },
              { id: 'B1', to: [36, 23], start: 0.15, end: 0.9, arrow: false },
            ],
          },
        ],
        summary: ['Won it? *No shot yet*.', 'Play out to a *feeder* first.', 'Back in *quickly*, then *combine* and shoot.', 'Lost it? *Recover* goal-side, fast.'],
      }),

      // ---------------- 3: winners stay on ----------------
      Object.assign({}, common, {
        id: 'winners-stay-on',
        video: 'videos/combine-to-shoot-3.mp4',
        kicker: 'Clip 3',
        title: 'Winners Stay On',
        tagline: '3 minute bursts, flat out',
        intro: ['Play *3 minute* bursts, flat out.', '*Winners stay on*.', 'Losers swap with the *feeders*.'],
        keyPhrase: { big: 'WINNERS STAY ON', small: '3 minutes, flat out' },
        legendTeams: [{ label: 'Greens', color: G }, { label: 'Blues', color: B }, { label: 'Yellows', color: Y }],
        players: [gk].concat(feeders, [
          { id: 'G1', team: 'a', x: 26, y: 24 }, { id: 'G2', team: 'a', x: 44, y: 25 },
          { id: 'G3', team: 'a', x: 50, y: 17 }, { id: 'G4', team: 'a', x: 70, y: 15 },
          { id: 'B1', team: 'd', x: 29, y: 17 }, { id: 'B2', team: 'd', x: 38, y: 13 },
          { id: 'B3', team: 'd', x: 46, y: 11 }, { id: 'B4', team: 'd', x: 72, y: 9 },
        ]),
        ball: { owner: 'G4' },
        steps: [
          {
            title: '3 MINUTE BURSTS',
            text: ['Greens v blues, *flat out*.', 'Yellows *feed*.', 'Most goals in 3 minutes wins.'],
            halves: channelLabels,
          },
          {
            title: 'OUT WIDE',
            text: ['Feeder *moves* to show.', 'Out to the *feeder*, then *move*.'],
            tags: { F4: 'SHOW' }, timing: { move: 2.6 },
            moves: [
              { id: 'F4', to: [91.7, 21], start: 0, end: 0.45 },
              { id: 'G4', to: [74, 20], start: 0.5, end: 1, arrow: false },
              { id: 'B4', to: [79, 14], start: 0.3, end: 0.9, arrow: false },
              { id: 'G3', to: [52, 15], start: 0.1, end: 0.8, arrow: false },
              { id: 'G2', to: [47, 22], start: 0.1, end: 0.8, arrow: false },
              { id: 'B3', to: [48, 12], start: 0.2, end: 0.9, arrow: false },
              { id: 'B2', to: [40, 15], start: 0.2, end: 0.9, arrow: false },
              { id: 'G1', to: [30, 22], start: 0.1, end: 0.8, arrow: false },
              { id: 'B1', to: [32, 18], start: 0.2, end: 0.9, arrow: false },
              { id: 'F3', to: [70, 34.8], start: 0.2, end: 0.8, arrow: false },
            ],
            passes: [{ to: 'F4', start: 0.15, end: 0.5 }],
          },
          {
            title: 'NEAR POST',
            text: ['Feeder: *two touch*, in *quickly*.', 'Attack the *near post*.', 'Team-mate gets to the *back post*.'],
            tags: { F4: 'TWO TOUCH', G3: 'NEAR POST', G1: 'BACK POST' }, timing: { move: 3 },
            moves: [
              { id: 'F4', to: [91.7, 23], start: 0, end: 0.3 },
              { id: 'G3', path: [[56, 14], [59, 9]], start: 0.15, end: 0.8 },
              { id: 'B3', to: [54, 12.5], start: 0.35, end: 0.85, arrow: false },
              { id: 'G1', to: [38, 9], start: 0.15, end: 0.85 },
              { id: 'B1', to: [33, 14.5], start: 0.3, end: 0.9, arrow: false },
              { id: 'G2', to: [50, 20], start: 0.2, end: 0.8, arrow: false },
              { id: 'B2', to: [44, 16], start: 0.3, end: 0.9, arrow: false },
              { id: 'G4', to: [70, 22], start: 0.2, end: 0.8, arrow: false },
            ],
            passes: [{ to: 'G3', start: 0.45, end: 0.8 }],
          },
          {
            title: 'FIRST TIME',
            text: ['*First time*, before the keeper sets.', '*On target*.'],
            tags: { G3: 'FIRST TIME' }, timing: { move: 2 },
            shot: [46, -2],
            ball: { to: [46, -2], start: 0.05, end: 0.32 },
            moves: [
              { id: 'gk', to: [55, 4], start: 0.05, end: 0.32, arrow: false },
              { id: 'G2', to: [48, 18], start: 0.1, end: 0.8, arrow: false },
            ],
          },
          {
            title: 'TIME UP: SWAP',
            text: ['3 minutes up: greens won.', '*Winners stay on*.', 'Blues swap with the *feeders*.'],
            tags: { G4: 'STAY ON', B2: 'SWAP', F3: 'SWAP' }, timing: { move: 3.6 },
            moves: [
              { id: 'B1', to: [8.3, 10], start: 0, end: 0.7 },
              { id: 'B2', to: [30, 34.8], start: 0, end: 0.7 },
              { id: 'B3', to: [72, 34.8], start: 0, end: 0.7 },
              { id: 'B4', to: [91.7, 9], start: 0, end: 0.7 },
              { id: 'F1', to: [22, 14], start: 0.3, end: 1, arrow: false },
              { id: 'F2', to: [30, 24], start: 0.3, end: 1, arrow: false },
              { id: 'F3', to: [58, 24], start: 0.3, end: 1, arrow: false },
              { id: 'F4', to: [78, 20], start: 0.3, end: 1, arrow: false },
              { id: 'G1', to: [36, 17], start: 0.2, end: 0.9, arrow: false },
              { id: 'G2', to: [46, 26], start: 0.2, end: 0.9, arrow: false },
              { id: 'G3', to: [62, 13], start: 0.2, end: 0.9, arrow: false },
              { id: 'G4', to: [70, 17], start: 0.2, end: 0.9, arrow: false },
              { id: 'gk', to: [50, 3.5], start: 0, end: 0.4, arrow: false },
            ],
          },
          {
            title: 'GO AGAIN',
            text: ['Greens v *yellows*.', 'Blues now *feed*: move, two touch, 2 seconds.', 'Another *3 minutes*.'],
            tags: { B1: 'FEEDER', B4: 'FEEDER' }, timing: { move: 2.6 },
            moves: [
              { id: 'B1', to: [8.3, 16], start: 0, end: 0.7, arrow: false },
              { id: 'B2', to: [24, 34.8], start: 0, end: 0.7, arrow: false },
              { id: 'B3', to: [66, 34.8], start: 0, end: 0.7, arrow: false },
              { id: 'B4', to: [91.7, 14], start: 0, end: 0.7, arrow: false },
              { id: 'F1', to: [24, 11], start: 0.1, end: 0.8, arrow: false },
              { id: 'F3', to: [56, 20], start: 0.1, end: 0.8, arrow: false },
              { id: 'G2', to: [44, 23], start: 0.1, end: 0.8, arrow: false },
            ],
          },
        ],
        summary: ['*3 minute* bursts, flat out.', '*Winners stay on*.', 'Losers swap with the *feeders*.', 'Look for *variety*: passes, movements, finishes.'],
      }),
    ],
  });
})();
