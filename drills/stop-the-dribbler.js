/*
 * SESSION (DRAFT): Stop the Dribbler (Defending · tackling, U7–U9)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved
 * (index.html?drafts#stop-the-dribbler).
 *
 * Fun, game-based defending for young players. 1: Hungry Sharks: everyone dribbles, two sharks knock balls out
 * (get close, get low, watch the ball, pounce on the big touch). 2: Guard the Gate: 1 v 1 to small goals, go as the
 * ball goes, stay between the ball and the goal, show him the line, pounce. 3: Help Your Mate: 2 v 2, one goes, one
 * helps; swap when the ball moves. No heading at these ages.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', COACH = '#6b7280';
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.7 };
  const rt = (o) => Object.assign({ title: 'IN REAL TIME', text: ['Now at *game speed*.'], noArrows: true }, o, { timing: Object.assign({}, RT, o.timing || {}) });

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'stop-the-dribbler',
    draft: true,
    title: 'Stop the Dribbler',
    subtitle: 'Get close, get low, pounce',
    type: 'Game',
    category: 'defending',
    topics: ['Tackling', 'Small-sided games'],
    squad: [6, 12],
    thumb: 'assets/thumbs/stop-the-dribbler.jpg',
    summary: 'Fun defending games for young players: Hungry Sharks, Guard the Gate (1 v 1) and Help Your Mate (2 v 2). Go as the ball goes, slow down, get low, watch the ball and pounce on the big touch.',
    keyPhrase: 'Watch the ball, then pounce',
    ages: { from: 7, to: 9 },

    cards: [
      {
        title: 'Be a good defender',
        lead: '*Get close*, *get low*, *watch the ball*.',
        columns: [
          { heading: 'Get there', items: ['Ball moves? *You move*', '*Slow down* when you get close', '*Little steps*, knees bent'] },
          { heading: 'Win it', items: ['Stay *between the ball and your goal*', 'Show him the *side line*', 'Big touch? *Pounce!*'] },
        ],
        phrase: { big: 'WATCH THE BALL', small: 'Then pounce' },
      },
      {
        title: 'Help your mate',
        lead: '*One goes*, *one helps*.',
        columns: [
          { heading: 'One goes', items: ['Closest player *goes* to the ball', 'Don\'t dive in: *be patient*'] },
          { heading: 'One helps', items: ['Stand *behind and to the side*', '*Shout*: "I\'m here!"', 'Ball moves? *Swap jobs*'] },
        ],
        phrase: { big: 'ONE GOES, ONE HELPS', small: 'Swap when the ball moves' },
      },
    ],
    keywords: [
      { word: 'Pounce', meaning: 'Win the ball quickly when the dribbler lets it get away from his feet.' },
      { word: 'Get low', meaning: 'Bend your knees so you can move quickly either way.' },
      { word: 'Big touch', meaning: 'When the dribbler kicks the ball too far in front of him.' },
      { word: 'Help', meaning: 'Standing behind and to the side of your team-mate, ready if he gets beaten.' },
    ],
    training: {
      area: 'Sharks: 20 × 20 yards. Guard the Gate: 15 × 10 yards. Help Your Mate: 20 × 15 yards.',
      players: 'Any number. Sharks: everyone with a ball, two sharks. Then pairs and small teams.',
      equipment: 'A ball each, cones, bibs, small goals.',
      setup: [
        'Hungry Sharks: everyone dribbles in the square. Two sharks try to knock balls out. Lose your ball? Fetch it, do 5 toe taps, and come back in. Change the sharks every minute.',
        'Guard the Gate: the defender passes to the attacker, then defends the small goal. Win it? Score in the other goal. Swap roles each go.',
        'Help Your Mate: 2 v 2 with a small goal each end. The coach plays it in. One goes, one helps. Win it and score.',
        'No heading at these ages (FA guidance).',
      ],
    },
    questions: [
      'When did you start running: when the ball moved, or later?',
      'Did you slow down when you got close?',
      'Where were you looking? The ball or his feet?',
      'When is the best time to pounce?',
      'Who helped? Where did they stand?',
    ],

    clips: [
      // ---------------- 1: hungry sharks ----------------
      {
        id: 'hungry-sharks',
        video: 'videos/stop-the-dribbler-1.mp4',
        kicker: 'Clip 1 · Warm-up game',
        title: 'Hungry Sharks',
        tagline: 'Get close, get low, watch the ball, pounce!',
        intro: ['Everyone *dribbles* with a ball.', 'Two *sharks* try to knock balls out.', 'Sharks: *watch the ball*, then *pounce*.'],
        keyPhrase: { big: 'WATCH THE BALL', small: 'Pounce on the big touch' },
        plain: true, goals: [],
        areas: [{ x: 20, y: 8, w: 60, h: 60 }],
        dims: [{ a: [20, 72], b: [80, 72], label: '20 yds' }],
        tagPlace: 'auto',
        legendTeams: [{ label: 'Dribblers', color: G }, { label: 'Sharks', color: B }],
        players: [
          { id: 'X1', team: 'a', x: 34, y: 22 }, { id: 'X2', team: 'a', x: 60, y: 18, ball: true },
          { id: 'X3', team: 'a', x: 70, y: 40, ball: true }, { id: 'X4', team: 'a', x: 52, y: 52 },
          { id: 'X5', team: 'a', x: 30, y: 50, ball: true }, { id: 'X6', team: 'a', x: 46, y: 34, ball: true },
          { id: 'S1', team: 'd', x: 12, y: 30 }, { id: 'S2', team: 'd', x: 88, y: 46 },
        ],
        ball: { owner: 'X1' },
        ball2: { owner: 'X4' },
        steps: [
          { title: 'THE SET-UP', text: ['Everyone has a *ball*.', 'Two *sharks* wait outside.', 'Coach shouts: "*Sharks in!*"'], tags: { S1: 'SHARK', S2: 'SHARK' } },
          {
            title: 'DRIBBLE, HEAD UP',
            text: ['Dribblers: keep it *close*, *head up*.', 'Sharks come in.'],
            tags: { X6: 'HEAD UP' }, timing: { move: 3 },
            moves: [
              { id: 'X1', to: [30, 30], start: 0, end: 1, arrow: false }, { id: 'X2', to: [66, 26], start: 0, end: 1, arrow: false },
              { id: 'X3', to: [64, 50], start: 0, end: 1, arrow: false }, { id: 'X4', to: [44, 56], start: 0, end: 1, arrow: false },
              { id: 'X5', to: [36, 42], start: 0, end: 1, arrow: false }, { id: 'X6', to: [54, 30], start: 0, end: 1, arrow: false },
              { id: 'S1', to: [24, 34], start: 0.2, end: 1 }, { id: 'S2', to: [74, 52], start: 0.2, end: 1 },
            ],
          },
          {
            title: 'SHARK: SLOW DOWN, GET LOW',
            text: ['Run to a dribbler, then *slow down*.', '*Little steps*. *Get low*.', '*Watch the ball*, not his feet.'],
            tags: { S1: 'GET LOW' }, timing: { move: 2.8 },
            moves: [
              { id: 'X1', to: [30, 40], start: 0, end: 1, arrow: false },
              { id: 'S1', to: [27, 45], start: 0, end: 0.9, ease: 'out' },
              { id: 'X5', to: [44, 46], start: 0, end: 1, arrow: false }, { id: 'X6', to: [58, 22], start: 0, end: 1, arrow: false },
              { id: 'X2', to: [70, 16], start: 0, end: 1, arrow: false }, { id: 'X3', to: [56, 56], start: 0, end: 1, arrow: false },
              { id: 'X4', to: [40, 60], start: 0, end: 1, arrow: false }, { id: 'S2', to: [62, 50], start: 0, end: 1, arrow: false },
            ],
          },
          {
            title: 'BIG TOUCH? POUNCE!',
            text: ['He kicks it *too far*.', '*Pounce!* Knock it out of the square.'],
            tags: { S1: 'POUNCE' }, timing: { move: 2.6 },
            moves: [{ id: 'S1', to: [33, 46], start: 0.25, end: 0.6, ease: 'out' }, { id: 'X1', to: [33, 41], start: 0, end: 0.4, arrow: false }],
            ball: { to: [14, 54], start: 0.45, end: 0.85 },
          },
          {
            title: 'FETCH IT, BACK IN',
            text: ['Lost your ball? *Fetch it*.', 'Do *5 toe taps*, then come back in.', 'Sharks: find the *next one*.'],
            timing: { move: 2.6 },
            moves: [{ id: 'X1', to: [16, 52], start: 0, end: 0.7 }, { id: 'S1', to: [44, 38], start: 0.2, end: 1 }],
          },
          rt({
            timing: { move: 2.2 },
            moves: [
              { id: 'X2', to: [62, 26], start: 0, end: 1 }, { id: 'X3', to: [66, 44], start: 0, end: 1 },
              { id: 'X4', to: [48, 58], start: 0, end: 1 }, { id: 'X5', to: [36, 52], start: 0, end: 1 }, { id: 'X6', to: [50, 18], start: 0, end: 1 },
              { id: 'S2', to: [50, 54], start: 0, end: 1 }, { id: 'S1', to: [55, 30], start: 0, end: 1 },
            ],
            ball: { pass: 'X1', start: 0, end: 0.2 },
          }),
          rt({
            timing: { move: 1.4 },
            moves: [{ id: 'S2', to: [49, 58], start: 0, end: 0.5 }, { id: 'X4', to: [53, 62], start: 0, end: 0.6 }, { id: 'X1', to: [24, 46], start: 0, end: 1 }],
            passes2: [{ to: 'S2', start: 0.3, end: 0.55 }],
          }),
          rt({
            timing: { move: 1.8, hold: 1 },
            moves: [
              { id: 'S2', to: [56, 40], start: 0, end: 1 }, { id: 'X1', to: [30, 36], start: 0, end: 1 },
              { id: 'X2', to: [68, 20], start: 0, end: 1 }, { id: 'X6', to: [44, 24], start: 0, end: 1 }, { id: 'X3', to: [70, 54], start: 0, end: 1 },
            ],
          }),
        ],
        summary: ['*Slow down* when you get close.', '*Get low*, little steps.', '*Watch the ball*.', 'Big touch? *Pounce!*'],
      },

      // ---------------- 2: guard the gate ----------------
      {
        id: 'guard-the-gate',
        video: 'videos/stop-the-dribbler-2.mp4',
        kicker: 'Clip 2 · 1 v 1',
        title: 'Guard the Gate',
        tagline: 'Stay between the ball and your goal.',
        intro: ['Defender *passes in*, then guards the goal.', 'Go *as the ball goes*.', 'Win it? *Score* in the other goal.'],
        keyPhrase: { big: 'GUARD THE GATE', small: 'Between the ball and your goal' },
        plain: true, goals: [],
        areas: [{ x: 22, y: 10, w: 56, h: 56 }],
        miniGoals: [{ at: [50, 67.5], angle: 180, scale: 0.9 }, { at: [50, 8.5], angle: 0, scale: 0.9 }],
        dims: [{ a: [16, 10], b: [16, 66], label: '15 yds' }],
        tagPlace: 'auto',
        facing: { a: 1, d: -1 },
        legendTeams: [{ label: 'Attackers', color: G }, { label: 'Defenders', color: B }],
        players: [
          { id: 'A1', team: 'a', x: 38, y: 15 }, { id: 'A2', team: 'a', x: 84, y: 14, dim: true },
          { id: 'D1', team: 'd', x: 60, y: 60 }, { id: 'D2', team: 'd', x: 84, y: 62, ball: true, dim: true },
        ],
        ball: { owner: 'D1' },
        steps: [
          { title: 'THE SET-UP', text: ['The attacker tries to score in the *bottom goal*.', 'The defender *guards* it.', 'Next pair waits outside.'], tags: { A1: 'ATTACKER', D1: 'DEFENDER' } },
          {
            title: 'GO AS THE BALL GOES',
            text: ['Pass it in, then *go!*', 'Don\'t wait for it to arrive.', '*Curve* your run: get in front of your goal.'],
            tags: { D1: 'GO!' }, timing: { move: 3 },
            moves: [{ id: 'D1', path: [[54, 50], [46, 42], [41, 34]], start: 0.12, end: 1 }, { id: 'A1', to: [38, 18], start: 0.3, end: 0.7, arrow: false }],
            passes: [{ to: 'A1', start: 0.02, end: 0.5 }],
          },
          {
            title: 'SLOW DOWN, GET LOW',
            text: ['*Slow down* when you get close.', '*Get low*, little steps.', '*Watch the ball*.'],
            tags: { D1: 'GET LOW' }, timing: { move: 2.4 },
            moves: [{ id: 'D1', to: [40, 31], start: 0, end: 0.8, ease: 'out' }, { id: 'A1', to: [40, 22], start: 0.1, end: 0.7 }],
          },
          {
            title: 'SHOW HIM THE LINE',
            text: ['Stand a little *sideways*.', 'Show him the *side line*, away from your goal.'],
            tags: { D1: 'SHOW' }, timing: { move: 2.8 },
            moves: [{ id: 'A1', to: [31, 30], start: 0, end: 0.8 }, { id: 'D1', to: [36, 37], start: 0.1, end: 0.9 }],
          },
          {
            title: 'BIG TOUCH? POUNCE!',
            text: ['Ball gets away from his feet...', '...*pounce!*'],
            tags: { D1: 'POUNCE' }, timing: { move: 2.2 },
            moves: [{ id: 'A1', to: [28, 36], start: 0, end: 0.4 }, { id: 'D1', to: [31, 41], start: 0.2, end: 0.6, ease: 'out' }],
            ball: { pass: 'D1', start: 0.3, end: 0.6, arrow: false },
          },
          {
            title: 'NOW SCORE!',
            text: ['Won it? *Dribble* and score in the *other goal*.'],
            tags: { D1: 'SCORE' }, timing: { move: 2.8 },
            moves: [{ id: 'D1', path: [[38, 30], [47, 20]], start: 0, end: 0.65 }, { id: 'A1', to: [34, 30], start: 0.2, end: 0.8, arrow: false }],
          },
          {
            title: 'SCORE',
            text: ['Then *swap*: the next pair goes.'],
            timing: { move: 1.4 },
            ball: { to: [50, 8.5], start: 0, end: 0.5 },
          },
          rt({
            ball: { give: 'D2' }, dim: { D2: false, A2: false }, timing: { move: 2 },
            moves: [
              { id: 'D2', to: [60, 60], start: 0, end: 0.8 }, { id: 'A2', to: [62, 15], start: 0, end: 0.8 },
              { id: 'D1', to: [84, 14], start: 0.1, end: 1 }, { id: 'A1', to: [84, 62], start: 0.1, end: 1 },
            ],
          }),
          rt({
            timing: { move: 2 },
            moves: [{ id: 'D2', path: [[58, 48], [60, 36]], start: 0.1, end: 1 }, { id: 'A2', to: [62, 22], start: 0.2, end: 0.8 }],
            passes: [{ to: 'A2', start: 0, end: 0.5 }],
          }),
          rt({
            timing: { move: 1.8 },
            moves: [{ id: 'A2', to: [70, 30], start: 0, end: 0.9 }, { id: 'D2', to: [64, 37], start: 0, end: 0.9 }],
          }),
          rt({
            timing: { move: 1.4, hold: 1 },
            moves: [{ id: 'A2', to: [73, 36], start: 0, end: 0.4 }, { id: 'D2', to: [68, 41], start: 0.2, end: 0.6 }],
            ball: { pass: 'D2', start: 0.3, end: 0.6 },
          }),
        ],
        summary: ['Go *as the ball goes*.', '*Slow down*, *get low*.', 'Show him the *side line*.', 'Big touch? *Pounce!* Then score.'],
      },

      // ---------------- 3: help your mate ----------------
      {
        id: 'help-your-mate',
        video: 'videos/stop-the-dribbler-3.mp4',
        kicker: 'Clip 3 · 2 v 2',
        title: 'Help Your Mate',
        tagline: 'One goes, one helps. Swap when the ball moves.',
        intro: ['*2 v 2*, a small goal each end.', 'Coach plays it in.', '*One goes*, *one helps*.'],
        keyPhrase: { big: 'ONE GOES, ONE HELPS', small: 'Swap when the ball moves' },
        plain: true, goals: [],
        areas: [{ x: 14, y: 10, w: 72, h: 56 }],
        miniGoals: [{ at: [50, 67.5], angle: 180, scale: 0.9 }, { at: [50, 8.5], angle: 0, scale: 0.9 }],
        dims: [{ a: [14, 71], b: [86, 71], label: '20 yds' }],
        tagPlace: 'auto',
        facing: { a: 1, d: -1, c: 'left' },
        teamColors: { c: COACH },
        legendTeams: [{ label: 'Attackers', color: G }, { label: 'Defenders', color: B }, { label: 'Coach', color: COACH }],
        players: [
          { id: 'G1', team: 'a', x: 34, y: 20 }, { id: 'G2', team: 'a', x: 64, y: 22 },
          { id: 'B1', team: 'd', x: 40, y: 56 }, { id: 'B2', team: 'd', x: 60, y: 56 },
          { id: 'C', team: 'c', label: 'C', x: 93, y: 34 }, { id: 'C2', team: 'c', label: 'C', x: 93, y: 46, ball: true, dim: true },
        ],
        ball: { owner: 'C' },
        steps: [
          { title: 'THE SET-UP', text: ['*2 v 2*, a small goal each end.', 'Greens attack the *bottom goal*.', 'Coach plays the ball in.'] },
          {
            title: 'ONE GOES, ONE HELPS',
            text: ['Closest blue *goes* as the ball goes.', 'The other *helps*: behind and to the side.', '*Shout*: "I\'m here!"'],
            tags: { B2: 'GO!', B1: 'HELP' }, timing: { move: 3 },
            moves: [
              { id: 'B2', path: [[62, 44], [63, 34]], start: 0.12, end: 0.95, ease: 'out' },
              { id: 'B1', to: [54, 44], start: 0.2, end: 0.95 },
              { id: 'G1', to: [36, 28], start: 0.3, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'G2', start: 0.02, end: 0.45 }],
          },
          {
            title: 'BALL MOVES: SWAP!',
            text: ['He passes across: *swap jobs*.', 'Helper now *goes*...', '...and the other drops back to *help*.'],
            tags: { B1: 'GO!', B2: 'HELP' }, timing: { move: 3 },
            moves: [
              { id: 'B1', path: [[46, 42], [40, 38]], start: 0.12, end: 0.95, ease: 'out' },
              { id: 'B2', to: [50, 46], start: 0.2, end: 0.95 },
              { id: 'G1', to: [38, 31], start: 0, end: 0.5, arrow: false },
            ],
            passes: [{ to: 'G1', start: 0.05, end: 0.45 }],
          },
          {
            title: 'HE GETS PAST? HELP IS THERE',
            text: ['He goes past the first blue...', '...straight into the *helper*.', '*Pounce!*'],
            tags: { B2: 'POUNCE' }, timing: { move: 2.6 },
            moves: [{ id: 'G1', to: [46, 44], start: 0, end: 0.6 }, { id: 'B2', to: [48, 50], start: 0.3, end: 0.75, ease: 'out' }, { id: 'B1', to: [42, 42], start: 0.2, end: 0.8, arrow: false }],
            ball: { pass: 'B2', start: 0.5, end: 0.8, arrow: false },
          },
          {
            title: 'WON IT? SCORE!',
            text: ['Pass to your mate...', '...and *score* in the top goal.'],
            tags: { B1: 'SCORE' }, timing: { move: 2.6 },
            moves: [{ id: 'B1', to: [46, 22], start: 0, end: 0.6 }, { id: 'G2', to: [58, 30], start: 0.2, end: 0.8, arrow: false }],
            passes: [{ to: 'B1', start: 0.2, end: 0.6 }],
          },
          {
            title: 'SCORE',
            text: ['Then the coach plays in the *next ball*.'],
            timing: { move: 1.4 },
            ball: { to: [50, 8.5], start: 0, end: 0.5 },
          },
          rt({
            ball: { give: 'C2' }, timing: { move: 2.2 },
            moves: [
              { id: 'B1', to: [42, 52], start: 0, end: 0.7 }, { id: 'B2', to: [60, 54], start: 0, end: 0.7 },
              { id: 'G1', to: [34, 22], start: 0, end: 0.7 }, { id: 'G2', to: [64, 22], start: 0, end: 0.7 },
            ],
          }),
          rt({
            moves: [
              { id: 'B1', path: [[40, 42], [37, 32]], start: 0.1, end: 0.95 }, { id: 'B2', to: [48, 42], start: 0.15, end: 0.95 },
            ],
            passes: [{ to: 'G1', start: 0, end: 0.5 }],
          }),
          rt({
            moves: [
              { id: 'B2', path: [[56, 36], [60, 32]], start: 0.1, end: 0.9 }, { id: 'B1', to: [48, 42], start: 0.15, end: 0.95 },
            ],
            passes: [{ to: 'G2', start: 0, end: 0.45 }],
          }),
          rt({
            timing: { move: 1.4, hold: 1 },
            moves: [{ id: 'G2', to: [62, 26], start: 0, end: 0.4 }, { id: 'B2', to: [62, 30], start: 0.1, end: 0.5 }],
            ball: { pass: 'B2', start: 0.2, end: 0.5 },
          }),
        ],
        summary: ['*One goes*, *one helps*.', 'Helper: *behind and to the side*.', 'Ball moves? *Swap jobs*.', 'Win it, then *score*.'],
      },
    ],
  });
})();
