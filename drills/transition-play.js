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
    summary: 'Four attackers outside a narrow box play across it, using the floaters, to get the ball from one end floater to the other. Defenders win it? They drive out and attack; the attackers switch on and defend the box. Quick passing, two touch, lots of movement.',
    keyPhrase: 'Switch on',
    ages: { from: 12 },

    cards: [
      {
        title: 'With the ball',
        lead: 'Move it *quickly*: *two touch* at most.',
        columns: [
          { heading: 'On the ball', items: ['*Head up* before it arrives', 'First touch sets up the pass', '*Two touch* at most: tempo'] },
          { heading: 'Off the ball', items: ['*Move* along the outside to open a passing line', 'Play *across the box*', 'Use the *middle floater*: get it *end to end*'] },
        ],
        phrase: { big: 'MOVE IT QUICKLY', small: 'Two touch, keep moving' },
      },
      {
        title: 'The moment it changes',
        lead: 'Lose it? *Defend straight away*. Win it? *Attack straight away*.',
        columns: [
          { heading: 'Lost it', items: ['*Switch on*: no stopping to complain', 'Get *into the box* quickly', 'Nearest player *presses*'] },
          { heading: 'Won it', items: ['*Drive out* of the box with the ball', 'Team-mates *get out* to the sides fast', 'Play it *quickly*, before they are set'] },
        ],
        phrase: { big: 'SWITCH ON', small: 'Lose it? Defend straight away' },
      },
    ],
    keywords: [
      { word: 'Transition', meaning: 'The moment the ball changes team: attackers become defenders and defenders become attackers.' },
      { word: 'Floater', meaning: 'A player who plays for whichever team has the ball.' },
      { word: 'Two touch', meaning: 'One touch to control, one to pass. No more.' },
      { word: 'Tempo', meaning: 'How quickly the ball is moved.' },
      { word: 'Recover', meaning: 'Running back quickly into a good defending position.' },
      { word: 'Drive out', meaning: 'Running with the ball out of a crowded area into space.' },
    ],
    training: {
      area: 'A narrow box, about 25 × 10 yards. Change the size to suit numbers, age and ability.',
      players: '12: three teams of 4. Attackers (4) outside the box on the long sides, defenders (4) inside, floaters at each end and in the middle of the box.',
      equipment: 'Cones, balls, bibs (three colours).',
      setup: [
        'Attackers stay outside the box, two on each long side, and play across it. A point = getting it from one end floater to the other.',
        'The ball must go into the middle floater at least once. Two touch at most: it has to be quick.',
        'Point scored? Straight back the other way: direction is end to end.',
        'Defenders win it? They drive out of the box with the ball and become the attackers. The old attackers quickly get into the box and defend.',
        'Rotate the teams so everyone takes a turn as attackers, defenders and floaters. Change the numbers to fit your squad.',
      ],
    },
    questions: [
      'When we lost the ball, how quickly did we start defending?',
      'Won it: how quickly did you drive out and get to the sides?',
      'How did you get the ball into the middle floater?',
      'Did two touch make you look up earlier?',
    ],

    clips: [
      // ---------------- 1: the game ----------------
      Object.assign({}, common, {
        id: 'floater-to-floater',
        video: 'videos/transition-play-1.mp4',
        kicker: 'Clip 1',
        title: 'Floater to Floater',
        tagline: 'Play across the box, end to end. Two touch.',
        intro: ['*Attackers* stay *outside* the box. *Defenders* inside.', 'One end floater to the other = *a point*.', 'Through the *middle floater*. *Two touch*.'],
        keyPhrase: { big: 'MOVE IT QUICKLY', small: 'Two touch, keep moving' },
        players: start(),
        ball: { owner: 'FL' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['A narrow box, about *10 yards* wide.', '*Greens* stay *outside*, *blues* defend *inside*.', 'Floaters play for the team *with the ball*.'],
            tags: { FL: 'FLOATER', FM: 'FLOATER', FR: 'FLOATER' },
          },
          {
            title: 'FLOATER STARTS IT',
            text: ['End floater plays in.', 'Attacker *moves* along the outside...', '...to open up the pass.'],
            tags: { A1: 'MOVE' }, timing: { move: 2.8 },
            moves: [
              { id: 'A1', to: [26, 58], start: 0, end: 0.4 },
              { id: 'D2', to: [33, 46], start: 0.4, end: 1, arrow: false },
            ],
            passes: [{ to: 'A1', start: 0.3, end: 0.75 }],
          },
          {
            title: 'ACROSS THE BOX',
            text: ['*Two touch* at most.', 'Play *across the box*, past the defenders.'],
            tags: { A1: 'TWO TOUCH', A2: 'MOVE' }, timing: { move: 2.8 },
            moves: [
              { id: 'A2', to: [27, 17], start: 0, end: 0.4 },
              { id: 'D1', to: [32, 29], start: 0.5, end: 1, arrow: false },
              { id: 'D2', to: [35, 44], start: 0.5, end: 1, arrow: false },
            ],
            passes: [{ to: 'A2', start: 0.25, end: 0.7 }],
          },
          {
            title: 'INTO THE MIDDLE',
            text: ['The ball *must* go into the *middle floater*.', 'Floater: *move* into a gap to get it.'],
            tags: { FM: 'FLOATER' }, timing: { move: 2.8 },
            moves: [
              { id: 'FM', to: [45, 32], start: 0, end: 0.4 },
              { id: 'D3', to: [58, 32], start: 0.5, end: 1, arrow: false },
            ],
            passes: [{ to: 'FM', start: 0.3, end: 0.75 }],
          },
          {
            title: 'OUT THE OTHER SIDE',
            text: ['Middle floater plays it *out*.', 'Attacker *moves* along the outside to receive.'],
            tags: { A3: 'MOVE' }, timing: { move: 2.8 },
            moves: [
              { id: 'A3', to: [73, 17], start: 0, end: 0.4 },
              { id: 'D3', to: [63, 28], start: 0.5, end: 1, arrow: false },
              { id: 'D4', to: [65, 45], start: 0.5, end: 1, arrow: false },
            ],
            passes: [{ to: 'A3', start: 0.25, end: 0.7 }],
          },
          {
            title: 'TO THE FAR FLOATER: POINT',
            text: ['Back *across the box*...', '...into the *far floater*.', 'That\'s *a point*.'],
            tags: { A4: 'TWO TOUCH', FR: 'SCORE' }, timing: { move: 3.2 },
            moves: [
              { id: 'A4', to: [74, 58], start: 0, end: 0.35 },
              { id: 'D4', to: [69, 46], start: 0.45, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'A4', start: 0.2, end: 0.5 }, { to: 'FR', start: 0.6, end: 0.9 }],
          },
          {
            title: 'STRAIGHT BACK THE OTHER WAY',
            text: ['Point scored? Go *straight back*.', 'Direction is *end to end*.'],
            tags: { FR: 'GO!' }, timing: { move: 2.6 },
            moves: [
              { id: 'A3', to: [72, 17], start: 0, end: 0.4 },
              { id: 'D3', to: [66, 30], start: 0.4, end: 1, arrow: false },
            ],
            passes: [{ to: 'A3', start: 0.3, end: 0.75 }],
          },
        ],
        summary: ['Attackers stay *outside* and play *across the box*.', 'Always *through the middle floater*.', '*Two touch*, keep *moving*.'],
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
            title: 'GREENS ON THE BALL',
            text: ['Greens are looking for the *middle floater*.', 'Blues defend *inside* the box.'],
          },
          {
            title: 'BLUES WIN IT',
            text: ['Pass into the middle...', '...*cut out* by a blue.'],
            tags: { D1: 'WON IT!' }, timing: { move: 2.6 },
            moves: [{ id: 'D1', to: [37, 28], start: 0.1, end: 0.55 }],
            passes: [{ to: 'D1', start: 0.25, end: 0.6 }],
          },
          {
            title: 'DRIVE OUT, SWITCH ON',
            text: ['Blue *drives out* of the box with the ball.', 'Team-mates *get out* to the sides.', 'Greens *switch on*: *into the box*.'],
            tags: { D1: 'DRIVE', D4: 'GO WIDE', A2: 'RECOVER', A4: 'RECOVER' }, timing: { move: 3 },
            moves: [
              { id: 'D1', to: [40, 17], start: 0, end: 0.6 },
              { id: 'D2', to: [28, 58], start: 0.05, end: 0.7 },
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
