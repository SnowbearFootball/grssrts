/*
 * SESSION (DRAFT): Transition Play (Defending · transition)
 * From the owner's own plan "Transition Play" (U12+). draft: true keeps it off the site until approved (index.html?drafts#transition-play).
 *
 * A narrow box (about 25 x 10 yds; to suit numbers, age and ability). 4 attackers stay OUTSIDE the box, on its long sides, and play
 * across it; 4 defenders inside; 3 floaters: one at each end, one in the middle of the box.
 * Get the ball from one end floater to the other = 1 point; it must go into the middle floater at least once. Max 2 touch.
 * Direction end to end. Defenders win it = they drive out of the box with the ball and become the attackers; the attackers
 * quickly transition into the box and defend. 3 teams of 4: rotate roles (every team takes a turn as floaters).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). About 2 units a yard.
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', T = '#d4a017';
  const common = {
    plain: true,
    goals: [],
    areas: [{ x: 15, y: 23.5, w: 70, h: 28, fill: 'rgba(22,53,31,0.04)' }],
    dims: [
      { a: [15, 9], b: [85, 9], label: 'about 25 yds' },
      { a: [3.5, 23.5], b: [3.5, 51.5], label: '10 yds' },
    ],
    teamColors: { f: T },
    legendTeams: [{ label: 'Greens', color: G }, { label: 'Blues', color: B }, { label: 'Floaters', color: T }],
    tagPlace: 'auto',
    keyPhrase: { big: 'SWITCH ON', small: 'Lose it? Defend straight away' },
  };
  const start = () => [
    { id: 'FL', team: 'f', label: 'F', x: 10, y: 37.5 },
    { id: 'FM', team: 'f', label: 'F', x: 50, y: 37.5 },
    { id: 'FR', team: 'f', label: 'F', x: 90, y: 37.5 },
    { id: 'A1', team: 'a', x: 32, y: 58 },
    { id: 'A2', team: 'a', x: 32, y: 17 },
    { id: 'A3', team: 'a', x: 68, y: 17 },
    { id: 'A4', team: 'a', x: 68, y: 58 },
    { id: 'D1', team: 'd', x: 33, y: 31 },
    { id: 'D2', team: 'd', x: 38, y: 45 },
    { id: 'D3', team: 'd', x: 62, y: 30 },
    { id: 'D4', team: 'd', x: 66, y: 44 },
  ];

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'transition-play',
    draft: true,
    title: 'Transition Play',
    subtitle: 'Win it, lose it: switch on straight away',
    type: 'Tactical',
    category: 'defending',
    topics: ['Transition', 'Small-sided games'],
    squad: [11, 16],
    thumb: 'assets/thumbs/transition-play.jpg',
    summary: 'Four attackers outside a narrow box play across it, through the middle floater, to get the ball from one end floater to the other. Defenders work hard to cut off the passing lanes and force an error; win it and they drive out and attack. Sharp one and two touch passing, good movement, wait for the killer pass.',
    keyPhrase: 'Switch on',
    ages: { from: 12 },

    cards: [
      {
        title: 'With the ball',
        lead: '*Sharp* passes, *one and two touch*. Play with *intent and purpose*.',
        columns: [
          { heading: 'On the ball', items: ['*Head up* before it arrives', '*One or two touch*: tempo', 'Lane blocked? Don\'t force it: *move it on*'] },
          { heading: 'Off the ball', items: ['*Move* along your line to make an *angle*', '*Little movements* create better passing angles', 'Wait for the *killer pass* to open up', 'Into the *middle floater*, then *any route*'] },
        ],
        phrase: { big: 'MOVE IT QUICKLY', small: 'Two touch, keep moving' },
      },
      {
        title: 'The moment it changes',
        lead: 'Lose it? *Defend straight away*. Win it? *Attack straight away*.',
        columns: [
          { heading: 'Lost it', items: ['*Switch on*: no stopping to complain', 'Get *into the box* quickly', '*Cut off the passing lanes*, force an error'] },
          { heading: 'Won it', items: ['*Drive out* of the box with the ball', 'Team-mates *get out* to the sides fast', 'Play it *quickly*, before they are set'] },
        ],
        phrase: { big: 'SWITCH ON', small: 'Lose it? Defend straight away' },
      },
    ],
    keywords: [
      { word: 'Transition', meaning: 'The moment the ball changes team: attackers become defenders and defenders become attackers.' },
      { word: 'Floater', meaning: 'A player who plays for whichever team has the ball.' },
      { word: 'Two touch', meaning: 'One touch to control, one to pass. No more.' },
      { word: 'Killer pass', meaning: 'The pass that opens up the game, here into the middle floater or the far floater. Wait for it, then play it.' },
      { word: 'Angle', meaning: 'Moving a few steps so there is a clear line for the pass, not straight behind a defender.' },
      { word: 'Passing lane', meaning: 'The line the ball travels along. A defender standing in it blocks the pass.' },
      { word: 'Tempo', meaning: 'How quickly the ball is moved.' },
      { word: 'Recover', meaning: 'Running back quickly into a good defending position.' },
      { word: 'Drive out', meaning: 'Running with the ball out of a crowded area into space.' },
    ],
    training: {
      area: 'A narrow box, about 25 × 10 yards. Change the size of the box to suit the number of players, their age and ability: see what works.',
      players: '12: three teams of 4. Attackers (4) outside the box on the long sides, defenders (4) inside, floaters at each end and in the middle of the box. You can add a 2nd floater in the middle.',
      equipment: 'Cones, balls, bibs (three colours).',
      setup: [
        'Attackers stay outside the box, two on each long side, and play across it. A point = getting it from one end floater to the other.',
        'The ball must go into the middle floater at least once. After that, any route: the middle floater can turn and play straight to the far floater, bounce it off an outside player, or an outside player can play it straight in. Not everyone has to touch it.',
        'Attackers: sharp passes, one and two touch, good movement, and wait for the killer pass to open up. Play with intent and purpose.',
        'Defenders: work hard to cut off the passing lanes and force an error.',
        'Everyone moves to make angles: the end floaters move along their line, the attackers along the outside of the box. Little movements create better passing angles.',
        'Point scored? Straight back the other way: direction is end to end.',
        'Defenders win it? They drive out of the box with the ball and become the attackers. The old attackers quickly get into the box and defend.',
        'Rotate the teams so everyone takes a turn as attackers, defenders and floaters. Change the numbers to fit your squad: you can add a 2nd floater in the middle.',
      ],
    },
    questions: [
      'When we lost the ball, how quickly did we start defending?',
      'Won it: how quickly did you drive out and get to the sides?',
      'How did you get the ball into the middle floater?',
      'What small movement opened up a better angle for the pass?',
      'Did two touch make you look up earlier?',
      'Defenders: which passing lanes did you cut off? How did you force the error?',
    ],

    clips: [
      // ---------------- 1: the game ----------------
      Object.assign({}, common, {
        id: 'floater-to-floater',
        video: 'videos/transition-play-1.mp4',
        kicker: 'Clip 1',
        title: 'Floater to Floater',
        tagline: 'Sharp passes. Wait for the killer pass.',
        intro: ['*Attackers* outside the box, *defenders* inside.', 'One end floater to the other = *a point*.', 'Must go into the *middle floater*. Any route after that.'],
        keyPhrase: { big: 'PLAY WITH INTENT', small: 'Sharp passes, wait for the killer pass' },
        players: start().map(p => ({ D1: { x: 27, y: 37 }, D3: { x: 62, y: 28 }, D4: { x: 66, y: 46 } })[p.id] ? Object.assign(p, ({ D1: { x: 27, y: 37 }, D3: { x: 62, y: 28 }, D4: { x: 66, y: 46 } })[p.id]) : p),
        ball: { owner: 'FL' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['A narrow box, about *10 yards* wide.', 'Must go into the *middle floater*.', 'Not everyone has to touch it: *any route*.'],
            tags: { FL: 'FLOATER', FM: 'FLOATER', FR: 'FLOATER' },
          },
          {
            title: 'LANE BLOCKED',
            text: ['Defender *blocks* the pass to the middle.', 'Don\'t force it.', '*Sharp* pass to the outside.'],
            tags: { D1: 'BLOCK', A1: 'MOVE' }, timing: { move: 2.8 },
            lanes: [{ from: 'FL', to: 'FM', blocked: true }],
            moves: [
              { id: 'A1', to: [26, 58], start: 0, end: 0.4 },
              { id: 'D1', to: [31, 44], start: 0.45, end: 1, arrow: false },
            ],
            passes: [{ to: 'A1', start: 0.3, end: 0.7 }],
          },
          {
            title: 'MOVE IT QUICKLY',
            text: ['*First time*, across the box.', 'Defenders have to *shift*...', '...and a *gap opens*.'],
            tags: { A1: 'FIRST TIME', A2: 'MOVE' }, timing: { move: 2.8 },
            moves: [
              { id: 'A2', to: [27, 17], start: 0, end: 0.35 },
              { id: 'D1', to: [30, 28], start: 0.45, end: 1, arrow: false },
              { id: 'D2', to: [39, 47], start: 0.45, end: 1, arrow: false },
            ],
            passes: [{ to: 'A2', start: 0.15, end: 0.55 }],
          },
          {
            title: 'THE KILLER PASS',
            text: ['Gap open: play it *now*.', 'Into the *middle floater*.'],
            tags: { A2: 'KILLER PASS', FM: 'FLOATER' }, timing: { move: 2.6 },
            moves: [{ id: 'FM', to: [45, 35], start: 0, end: 0.35 }],
            passes: [{ to: 'FM', start: 0.25, end: 0.65 }],
          },
          {
            title: 'TURN, PLAY IT UP',
            text: ['Middle floater *turns*...', '...and plays *straight to the far floater*.', 'That\'s *a point*.'],
            tags: { FM: 'TURN', FR: 'SCORE' }, timing: { move: 2.8 },
            moves: [
              { id: 'D3', to: [63, 31], start: 0.4, end: 1, arrow: false },
              { id: 'D4', to: [66, 43], start: 0.4, end: 1, arrow: false },
            ],
            passes: [{ to: 'FR', start: 0.15, end: 0.6 }],
          },
          {
            title: 'BACK THE OTHER WAY',
            text: ['Straight back *into the middle*.', 'Middle floater *moves* to get it.'],
            tags: { FR: 'GO!', FM: 'MOVE' }, timing: { move: 2.6 },
            moves: [
              { id: 'FM', to: [52, 38], start: 0, end: 0.35 },
              { id: 'D1', to: [32, 40], start: 0.5, end: 1, arrow: false },
            ],
            passes: [{ to: 'FM', start: 0.25, end: 0.7 }],
          },
          {
            title: 'BOUNCE, THEN STRAIGHT IN',
            text: ['Middle floater *bounces it* out...', '...outside player goes *first time*...', '...straight to the end floater. *Point*.'],
            tags: { FM: 'BOUNCE', A3: 'FIRST TIME', FL: 'SCORE' }, timing: { move: 3.2 },
            moves: [{ id: 'A3', to: [62, 17], start: 0, end: 0.3 }],
            passes: [{ to: 'A3', start: 0.15, end: 0.45 }, { to: 'FL', start: 0.55, end: 0.95 }],
          },
        ],
        summary: ['*Sharp* passes, *one and two touch*.', '*Move* and *wait* for the killer pass.', 'Through the *middle floater*, then *any route*.'],
      }),

      // ---------------- 2: transition ----------------
      Object.assign({}, common, {
        id: 'win-it-switch-on',
        video: 'videos/transition-play-2.mp4',
        kicker: 'Clip 2',
        title: 'Win It, Switch On',
        tagline: 'Win it: drive out and attack. Lose it: get in and defend.',
        intro: ['Defenders *win it*: *drive out* with the ball.', 'They become the *attackers*.', 'Attackers *switch on*: into the box and *defend*.'],
        keyPhrase: { big: 'SWITCH ON', small: 'Lose it? Defend straight away' },
        players: start().map(p => p.id === 'A2' ? Object.assign(p, { x: 28 }) : p),
        ball: { owner: 'A2' },
        steps: [
          {
            title: 'CUT OFF THE LANES',
            text: ['Blues *work hard* to *block* the passing lanes.', 'Make it hard to find the *middle floater*.'],
            tags: { D1: 'BLOCK', D3: 'BLOCK' }, timing: { move: 2.4 },
            lanes: [{ from: 'A2', to: 'FL', blocked: true }],
            moves: [
              { id: 'D1', to: [22, 25], start: 0, end: 0.6, arrow: false },
              { id: 'D3', to: [58, 29], start: 0, end: 0.6, arrow: false },
              { id: 'D2', to: [36, 40], start: 0, end: 0.6, arrow: false },
            ],
          },
          {
            title: 'FORCE AN ERROR',
            text: ['Greens *force* the pass into the middle...', '...*cut out* by a blue.'],
            tags: { D2: 'WON IT!' }, timing: { move: 2.6 },
            moves: [{ id: 'D2', to: [38, 32], start: 0.1, end: 0.55 }],
            passes: [{ to: 'D2', start: 0.25, end: 0.6 }],
          },
          {
            title: 'DRIVE OUT, SWITCH ON',
            text: ['Blue *drives out* of the box with the ball.', 'Team-mates *get out* to the sides.', 'Greens *switch on*: *into the box*.'],
            tags: { D2: 'DRIVE', D4: 'GO WIDE', A2: 'RECOVER', A4: 'RECOVER' }, timing: { move: 3 },
            moves: [
              { id: 'D2', to: [42, 17], start: 0, end: 0.6 },
              { id: 'D1', to: [28, 58], start: 0.05, end: 0.7 },
              { id: 'D3', to: [72, 17], start: 0.05, end: 0.7 },
              { id: 'D4', to: [72, 58], start: 0.05, end: 0.7 },
              { id: 'A2', to: [33, 31], start: 0.1, end: 0.85 },
              { id: 'A1', to: [40, 44], start: 0.1, end: 0.85 },
              { id: 'A3', to: [58, 35], start: 0.1, end: 0.85 },
              { id: 'A4', to: [64, 45], start: 0.1, end: 0.85 },
            ],
          },
          {
            title: 'PLAY IT QUICKLY',
            text: ['New attackers play it *quickly*...', '...into the *middle floater*...', '...and out the other side.'],
            tags: { FM: 'FLOATER', D3: 'MOVE' }, timing: { move: 3.2 },
            moves: [
              { id: 'FM', to: [48, 33], start: 0, end: 0.3 },
              { id: 'D3', to: [74, 17], start: 0.35, end: 0.6 },
              { id: 'A3', to: [64, 30], start: 0.5, end: 1, arrow: false },
            ],
            passes: [{ to: 'FM', start: 0.15, end: 0.45 }, { to: 'D3', start: 0.55, end: 0.85 }],
          },
          {
            title: 'POINT, BEFORE THEY ARE SET',
            text: ['Into the *far floater*: *a point*.', 'Greens: too slow to switch on!', 'Lose it again? Blues get *into the box*.'],
            tags: { FR: 'SCORE', A3: 'PRESS' }, timing: { move: 2.6 },
            moves: [{ id: 'A3', to: [69, 27], start: 0, end: 0.6 }],
            passes: [{ to: 'FR', start: 0.2, end: 0.6 }],
          },
        ],
        summary: ['Win it: *drive out* and *attack* straight away.', 'Lose it: *switch on*, get *into the box*, *press*.', 'Rotate: every team takes a turn as *floaters*.'],
      }),
    ],
  });
})();
