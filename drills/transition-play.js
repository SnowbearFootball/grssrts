/*
 * SESSION (DRAFT): Transition Play (Defending · transition)
 * From the owner's own plan "Transition Play" (U12+). draft: true keeps it off the site until approved (index.html?drafts#transition-play).
 *
 * Area to suit numbers, age and ability. 4 attackers (in possession) v 4 defenders, 3 floaters: one at each end, one in the middle.
 * Get the ball from one end floater to the other = 1 point; it must go into the middle floater at least once. Max 2 touch.
 * Direction end to end. Defenders win it = they become the attackers straight away and try to score a point; the attackers
 * switch to defending quickly. 3 teams of 4: rotate roles (every team takes a turn as floaters).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). About 2 units a yard.
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', T = '#d4a017';
  const common = {
    plain: true,
    goals: [],
    areas: [{ x: 20, y: 17.5, w: 60, h: 40, fill: 'rgba(22,53,31,0.04)' }],
    dims: [
      { a: [20, 12.5], b: [80, 12.5], label: '30 yds' },
      { a: [6, 17.5], b: [6, 57.5], label: '20 yds' },
    ],
    teamColors: { f: T },
    legendTeams: [{ label: 'Greens', color: G }, { label: 'Blues', color: B }, { label: 'Floaters', color: T }],
    tagPlace: 'auto',
    keyPhrase: { big: 'SWITCH ON', small: 'Lose it? Defend straight away' },
  };
  const start = () => [
    { id: 'FL', team: 'f', label: 'F', x: 13, y: 37.5 },
    { id: 'FM', team: 'f', label: 'F', x: 50, y: 38 },
    { id: 'FR', team: 'f', label: 'F', x: 87, y: 37.5 },
    { id: 'A1', team: 'a', x: 32, y: 54 },
    { id: 'A2', team: 'a', x: 32, y: 21 },
    { id: 'A3', team: 'a', x: 68, y: 21 },
    { id: 'A4', team: 'a', x: 68, y: 54 },
    { id: 'D1', team: 'd', x: 36, y: 32 },
    { id: 'D2', team: 'd', x: 40, y: 46 },
    { id: 'D3', team: 'd', x: 60, y: 30 },
    { id: 'D4', team: 'd', x: 64, y: 44 },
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
    summary: 'Four attackers try to get the ball from one end floater to the other, through the middle floater, against four defenders. Win it and you attack straight away; lose it and you defend straight away. Quick passing, two touch, lots of movement.',
    keyPhrase: 'Switch on',
    ages: { from: 12 },

    cards: [
      {
        title: 'With the ball',
        lead: 'Move it *quickly*: *two touch* at most.',
        columns: [
          { heading: 'On the ball', items: ['*Head up* before it arrives', 'First touch sets up the pass', '*Two touch* at most: tempo'] },
          { heading: 'Off the ball', items: ['*Move* to find space for a pass', 'Find the *middle floater*', 'Get it *end to end*'] },
        ],
        phrase: { big: 'MOVE IT QUICKLY', small: 'Two touch, keep moving' },
      },
      {
        title: 'The moment it changes',
        lead: 'Lose it? *Defend straight away*. Win it? *Attack straight away*.',
        columns: [
          { heading: 'Lost it', items: ['*Switch on*: no stopping to complain', '*Recover* inside quickly', 'Nearest player *presses*'] },
          { heading: 'Won it', items: ['*Get wide* fast: make the area big', 'Play forward *quickly*, before they recover', 'Into the middle, then the far floater'] },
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
    ],
    training: {
      area: 'About 30 × 20 yards. Change the size to suit numbers, age and ability.',
      players: '12: three teams of 4. Attackers (4) on the outside, defenders (4) inside, floaters at each end and in the middle.',
      equipment: 'Cones, balls, bibs (three colours).',
      setup: [
        'The attackers have the ball. A point = getting it from one end floater to the other.',
        'The ball must go into the middle floater at least once. Two touch at most: it has to be quick.',
        'Point scored? Straight back the other way: direction is end to end.',
        'Defenders win it? They become the attackers straight away and try to score a point. The old attackers switch on and defend.',
        'Rotate the teams so everyone takes a turn as attackers, defenders and floaters. Change the numbers to fit your squad.',
      ],
    },
    questions: [
      'When we lost the ball, how quickly did we start defending?',
      'Won it: where did you go to make the area big?',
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
        tagline: 'End to end, through the middle. Two touch.',
        intro: ['*4 attackers* v *4 defenders*, *3 floaters*.', 'One end floater to the other = *a point*.', 'Through the *middle floater*. *Two touch*.'],
        keyPhrase: { big: 'MOVE IT QUICKLY', small: 'Two touch, keep moving' },
        players: start(),
        ball: { owner: 'FL' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['*Greens* have the ball, *blues* defend.', 'A *floater* at each end and one *in the middle*.', 'Floaters play for the team *with the ball*.'],
            tags: { FL: 'FLOATER', FM: 'FLOATER', FR: 'FLOATER' },
          },
          {
            title: 'FLOATER STARTS IT',
            text: ['End floater plays in.', 'Attacker *moves* to make space for the pass.'],
            tags: { A1: 'MOVE' }, timing: { move: 2.8 },
            moves: [
              { id: 'A1', to: [27, 50], start: 0, end: 0.4 },
              { id: 'D2', to: [35, 45], start: 0.4, end: 1, arrow: false },
              { id: 'D1', to: [33, 33], start: 0.4, end: 1, arrow: false },
            ],
            passes: [{ to: 'A1', start: 0.3, end: 0.75 }],
          },
          {
            title: 'TWO TOUCH, MOVE IT',
            text: ['*Two touch* at most.', 'Keep the ball *moving*: tempo.'],
            tags: { A1: 'TWO TOUCH', A2: 'MOVE' }, timing: { move: 2.8 },
            moves: [
              { id: 'A2', to: [27, 24], start: 0, end: 0.4 },
              { id: 'D1', to: [33, 31], start: 0.45, end: 1, arrow: false },
              { id: 'D2', to: [37, 42], start: 0.45, end: 1, arrow: false },
            ],
            passes: [{ to: 'A2', start: 0.25, end: 0.7 }],
          },
          {
            title: 'INTO THE MIDDLE',
            text: ['The ball *must* go into the *middle floater*.', 'Floater: *move* into a gap to get it.'],
            tags: { FM: 'FLOATER' }, timing: { move: 2.8 },
            moves: [
              { id: 'FM', to: [46, 27], start: 0, end: 0.4 },
              { id: 'D3', to: [56, 32], start: 0.5, end: 1, arrow: false },
            ],
            passes: [{ to: 'FM', start: 0.3, end: 0.75 }],
          },
          {
            title: 'OUT THE OTHER SIDE',
            text: ['Middle floater plays it *out*.', 'Attacker *moves* to receive.'],
            tags: { A3: 'MOVE' }, timing: { move: 2.8 },
            moves: [
              { id: 'A3', to: [71, 23], start: 0, end: 0.4 },
              { id: 'D3', to: [62, 30], start: 0.5, end: 1, arrow: false },
              { id: 'D4', to: [66, 42], start: 0.5, end: 1, arrow: false },
            ],
            passes: [{ to: 'A3', start: 0.25, end: 0.7 }],
          },
          {
            title: 'TO THE FAR FLOATER: POINT',
            text: ['*Two touch*, quick passes...', '...into the *far floater*.', 'That\'s *a point*.'],
            tags: { A4: 'TWO TOUCH', FR: 'SCORE' }, timing: { move: 3.2 },
            moves: [
              { id: 'A4', to: [73, 50], start: 0, end: 0.35 },
              { id: 'D4', to: [66, 46], start: 0.45, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'A4', start: 0.2, end: 0.5 }, { to: 'FR', start: 0.6, end: 0.9 }],
          },
          {
            title: 'STRAIGHT BACK THE OTHER WAY',
            text: ['Point scored? Go *straight back*.', 'Direction is *end to end*.'],
            tags: { FR: 'GO!' }, timing: { move: 2.6 },
            moves: [
              { id: 'A3', to: [70, 25], start: 0, end: 0.4 },
              { id: 'D3', to: [64, 32], start: 0.4, end: 1, arrow: false },
            ],
            passes: [{ to: 'A3', start: 0.3, end: 0.75 }],
          },
        ],
        summary: ['One end floater to the other = *a point*.', 'Always *through the middle floater*.', '*Two touch*, keep *moving*.'],
      }),

      // ---------------- 2: transition ----------------
      Object.assign({}, common, {
        id: 'win-it-switch-on',
        video: 'videos/transition-play-2.mp4',
        kicker: 'Clip 2',
        title: 'Win It, Switch On',
        tagline: 'Win it: attack. Lose it: defend. Straight away.',
        intro: ['Defenders *win it*: they *attack* straight away.', 'Attackers *switch on* and *defend*.', 'Quick! Before the other team is ready.'],
        keyPhrase: { big: 'SWITCH ON', small: 'Lose it? Defend straight away' },
        players: start().map(p => p.id === 'A2' ? Object.assign(p, { x: 28, y: 23 }) : p),
        ball: { owner: 'A2' },
        steps: [
          {
            title: 'GREENS ON THE BALL',
            text: ['Greens are looking for the *middle floater*.', 'Blues defend *inside*.'],
          },
          {
            title: 'BLUES WIN IT',
            text: ['Pass into the middle...', '...*cut out* by a blue.'],
            tags: { D1: 'WON IT!' }, timing: { move: 2.6 },
            moves: [{ id: 'D1', to: [39, 29], start: 0.1, end: 0.55 }],
            passes: [{ to: 'D1', start: 0.25, end: 0.6 }],
          },
          {
            title: 'SWITCH ROLES, QUICKLY',
            text: ['Blues *get wide* fast: make it big.', 'Greens *switch on*: *recover* inside.', 'No stopping!'],
            tags: { D2: 'GO WIDE', D3: 'GO WIDE', A1: 'RECOVER', A3: 'RECOVER' }, timing: { move: 3 },
            moves: [
              { id: 'D1', to: [36, 24], start: 0, end: 0.6, arrow: false },
              { id: 'D2', to: [32, 54], start: 0, end: 0.7 },
              { id: 'D3', to: [68, 21], start: 0, end: 0.7 },
              { id: 'D4', to: [68, 54], start: 0, end: 0.7 },
              { id: 'A1', to: [40, 45], start: 0.1, end: 0.85 },
              { id: 'A2', to: [33, 33], start: 0.1, end: 0.85 },
              { id: 'A3', to: [60, 40], start: 0.1, end: 0.85 },
              { id: 'A4', to: [62, 49], start: 0.1, end: 0.85 },
            ],
          },
          {
            title: 'PLAY IT QUICKLY',
            text: ['New attackers play it *quickly*...', '...into the *middle floater*...', '...and out *wide*.'],
            tags: { FM: 'FLOATER', D3: 'MOVE' }, timing: { move: 3.2 },
            moves: [
              { id: 'FM', to: [50, 32], start: 0, end: 0.3 },
              { id: 'D3', to: [71, 24], start: 0.35, end: 0.6 },
              { id: 'A3', to: [64, 33], start: 0.5, end: 1, arrow: false },
            ],
            passes: [{ to: 'FM', start: 0.15, end: 0.45 }, { to: 'D3', start: 0.55, end: 0.85 }],
          },
          {
            title: 'POINT, BEFORE THEY RECOVER',
            text: ['Into the *far floater*: *a point*.', 'Greens: too slow to switch on!', 'Lose it again? Blues *defend* straight away.'],
            tags: { FR: 'SCORE', A3: 'PRESS' }, timing: { move: 2.6 },
            moves: [{ id: 'A3', to: [65, 31], start: 0, end: 0.6 }],
            passes: [{ to: 'FR', start: 0.2, end: 0.6 }],
          },
        ],
        summary: ['Win it: *get wide* and *attack* straight away.', 'Lose it: *switch on*, *recover*, *press*.', 'Rotate: every team takes a turn as *floaters*.'],
      }),
    ],
  });
})();
