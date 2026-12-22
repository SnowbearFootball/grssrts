/*
 * SESSION (DRAFT): Dribble Home (Attacking · dribbling, U6–U8)
 * Newly written for GRSS | RTS (not from another provider).
 *
 * A ball each in a 20 yd square with a coloured "home" (5 yd box) in every corner. 1: Home Time (dribble about, coach
 * calls, dribble into a home, foot on the ball; a different home every time). 2: Shut the Door (two guards with no ball
 * shut a home by standing in it: look up, turn away, find an open one, 1 point a home; guards keep moving
 * and can tackle outside the homes: win the ball = swap jobs; foot on the ball in a home = safe).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). 3 units = 1 yard.
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1';
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 2.2 };
  // everyone keeps dribbling in real time, so moves run straight through (linear) unless a player is stopping in a home
  const rt = (text, moves, timing) => ({
    title: 'IN REAL TIME', text, noArrows: true, timing: Object.assign({}, RT, timing || {}),
    moves: Object.keys(moves).map(id => ({ id, path: moves[id], start: 0, end: 1, ease: timing && timing.stop ? 'out' : 'linear' })),
  });
  // everyone moves; only the ids in `show` get an arrow
  const all = (moves, show, end) => Object.keys(moves).map(id => ({ id, path: moves[id], start: 0, end: end || 0.95, arrow: show === 'all' || show.includes(id) ? undefined : false }));

  const home = (x, y, c, fill) => ({ x, y, w: 16, h: 16, cone: c, fill });
  const common = {
    plain: true, goals: [],
    areas: [
      { x: 20, y: 8, w: 60, h: 58 },
      home(20, 8, '#d92f3a', 'rgba(217,47,58,0.22)'),       // red, top left
      home(64, 8, '#e0b400', 'rgba(240,200,30,0.34)'),      // yellow, top right
      home(20, 50, '#8a4fc7', 'rgba(138,79,199,0.22)'),     // purple, bottom left
      home(64, 50, '#f07f1a', 'rgba(240,127,26,0.28)'),     // orange, bottom right
    ],
    dims: [{ a: [20, 71], b: [80, 71], label: '20 yds' }, { a: [85, 8], b: [85, 24], label: '5 yds' }],
    tagPlace: 'auto',
    ballAhead: true,
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'dribble-home',
    draft: true,
    title: 'Dribble Home',
    subtitle: 'Little touches, head up, find a home',
    type: 'Game',
    category: 'attacking',
    topics: ['Dribbling'],
    squad: [6, 12],
    thumb: 'assets/thumbs/dribble-home.jpg',
    summary: 'A fun dribbling game for the youngest players, with a ball each. Dribble about, look up and find a home. Then guards shut some of the doors: turn away and find an open one.',
    keyPhrase: 'Head up, find a home',
    ages: { from: 6, to: 8 },

    cards: [
      {
        title: 'Dribble home',
        lead: '*Little touches*. *Head up*.',
        columns: [
          { heading: 'On the way', items: ['Keep the ball *close*', 'Use *both feet*', '*Look up* to find a home'] },
          { heading: 'When you get there', items: ['*Slow down*', '*Stop* the ball: foot on top', 'Next time, find a *different home*'] },
        ],
        phrase: { big: 'HEAD UP', small: 'Find a home' },
      },
      {
        title: 'Is the door shut?',
        lead: 'A guard in the home? It\'s *shut*.',
        columns: [
          { heading: 'Dribblers', items: ['*Look* before you go', 'Shut? *Turn away*', 'Open? *Go!* You\'re *safe* at home'] },
          { heading: 'Guards', items: ['Stand in a home to *shut it*', 'Count to *5*, then *move*', 'Come out and *tackle*. Win it? *Swap jobs*'] },
        ],
        phrase: { big: 'SHUT? TURN AWAY', small: 'Find an open home' },
      },
    ],
    keywords: [
      { word: 'Home', meaning: 'A coloured box in the corner of the square.' },
      { word: 'Little touches', meaning: 'Small taps, so the ball stays close to your feet.' },
      { word: 'Head up', meaning: 'Look around you while you dribble, not just at the ball.' },
      { word: 'Shut', meaning: 'A guard is standing in that home, so you can\'t use it.' },
      { word: 'Safe', meaning: 'Your foot is on the ball in a home, so a guard can\'t tackle you.' },
    ],
    training: {
      area: 'A 20 × 20 yard square, with a 5 yard box (a home) in each corner. Make it bigger for more players.',
      players: '6 to 12, with a ball each. In Shut the Door, two are guards without a ball.',
      equipment: 'A ball each, cones in four colours, two bibs.',
      setup: [
        'Home Time: everyone dribbles in the square. Shout "Home time!" and they dribble into a home and stop the ball. A different home every time.',
        'Shut the Door: two guards shut a home by standing in it. They count to 5, then move to another one.',
        'Guards can come out and tackle. Win the ball? Swap jobs (and the bib). Foot on the ball in a home = safe.',
        'Stop the ball in an open home = 1 point. How many in one minute? Then pick two new guards.',
        'Easier: bigger homes, one guard, or no tackling to start with. Harder: weaker foot only, or three guards.',
        'More fun: call a colour, or call two colours so it doesn\'t get too crowded.',
      ],
    },
    questions: [
      'How did you know which home was open?',
      'Were your touches little or big?',
      'What did you do when the door was shut?',
      'Which part of your foot did you use to turn?',
      'Can you do it with your other foot?',
    ],

    clips: [
      // ---------------- 1: home time ----------------
      Object.assign({}, common, {
        id: 'home-time',
        video: 'videos/dribble-home-1.mp4',
        kicker: 'Clip 1',
        title: 'Home Time',
        tagline: 'Little touches, head up, find a home.',
        intro: ['Everyone has a *ball*.', 'Four *homes*, one in each corner.', 'Coach shouts: "*Home time!*"'],
        keyPhrase: { big: 'HEAD UP', small: 'Find a home' },
        legendTeams: [{ label: 'Dribblers', color: G }],
        players: [
          { id: 'P1', team: 'a', x: 42, y: 29 }, { id: 'P2', team: 'a', x: 54, y: 26, ball: true },
          { id: 'P3', team: 'a', x: 62, y: 37, ball: true }, { id: 'P4', team: 'a', x: 55, y: 46, ball: true },
          { id: 'P5', team: 'a', x: 42, y: 47, ball: true }, { id: 'P6', team: 'a', x: 49, y: 36, ball: true },
        ],
        ball: { owner: 'P1' },
        steps: [
          { title: 'THE SET-UP', text: ['A *ball each*, in the middle.', 'Each coloured box is a *home*.'] },
          {
            title: 'OUT TO PLAY',
            text: ['*Dribble* anywhere you like.', '*Little touches*: keep it close.', '*Head up*: don\'t bump!'],
            tags: { P3: 'HEAD UP' }, tagPlace: 'below', timing: { move: 3.4 },
            moves: all({ P1: [[44, 23], [52, 17]], P2: [[57, 25], [59, 29]], P3: [[66, 32], [70, 36]], P4: [[56, 53], [50, 57]], P5: [[36, 45], [30, 40]], P6: [[46, 35], [44, 31]] }, ['P1', 'P3', 'P4', 'P5']),
          },
          {
            title: '"HOME TIME!"',
            text: ['Coach shouts: "*Home time!*"', '*Look up*. Where\'s a home?', '*Dribble* into it.'],
            tags: { P4: 'DRIBBLE' }, tagPlace: 'below', timing: { move: 3.4 },
            moves: all({ P1: [[31, 13]], P6: [[33, 22]], P2: [[70, 18]], P3: [[71, 54]], P4: [[32, 61]], P5: [[27, 53]] }, 'all'),
          },
          {
            title: 'FOOT ON THE BALL',
            text: ['*Slow down* as you get there.', '*Stop* the ball: foot on top.', 'You\'re *home!*'],
            tags: { P2: 'STOP', P3: 'STOP' },
          },
          {
            title: 'OUT AGAIN',
            text: ['Coach shouts: "*Out to play!*"', 'Try your *other foot* too.'],
            timing: { move: 3 },
            moves: all({ P1: [[41, 13], [50, 15]], P6: [[45, 32]], P2: [[60, 26]], P3: [[64, 42]], P4: [[45, 55]], P5: [[33, 40]] }, 'all'),
          },
          {
            title: 'FIND A DIFFERENT HOME',
            text: ['"*Home time!*"', 'Not the *same home* as last time.', '*Look up* and find a new one.'],
            tags: { P4: 'HEAD UP' }, timing: { move: 3.6 },
            moves: all({ P1: [[68, 12]], P2: [[33, 12]], P3: [[73, 22]], P4: [[68, 61]], P5: [[30, 21]], P6: [[33, 54]] }, 'all'),
          },
          rt(['Now at *game speed*.', '*Out to play*...'], { P1: [[56, 18]], P2: [[46, 15]], P3: [[66, 34]], P4: [[56, 54]], P5: [[36, 34]], P6: [[42, 47]] }),
          rt(['Now at *game speed*.', '*Out to play*...'], { P1: [[60, 28]], P2: [[54, 12]], P3: [[60, 42]], P4: [[46, 58]], P5: [[42, 27]], P6: [[34, 43]] }, { move: 1.5 }),
          rt(['"*Home time!*"', 'A *different home*, foot on the ball.'], { P1: [[74, 53]], P2: [[69, 13]], P3: [[68, 61]], P4: [[31, 60]], P5: [[71, 22]], P6: [[28, 20]] }, { move: 2.4, hold: 1.2, stop: true }),
        ],
        summary: ['*Little touches*.', '*Head up*.', '*Stop* it with your foot on top.', 'A *different home* every time.'],
      }),

      // ---------------- 2: shut the door ----------------
      Object.assign({}, common, {
        id: 'shut-the-door',
        video: 'videos/dribble-home-2.mp4',
        kicker: 'Clip 2',
        title: 'Shut the Door',
        tagline: 'Door shut? Turn away and find an open one.',
        intro: ['Two *guards*, no ball.', 'A guard in a home *shuts the door*.', 'Guards can *tackle* too!'],
        keyPhrase: { big: 'SHUT? TURN AWAY', small: 'Find an open home' },
        legendTeams: [{ label: 'Dribblers', color: G }, { label: 'Guards', color: B }],
        players: [
          { id: 'P1', team: 'a', x: 50, y: 37, ball: true }, { id: 'P2', team: 'a', x: 62, y: 33 },
          { id: 'P3', team: 'a', x: 40, y: 45, ball: true }, { id: 'P4', team: 'a', x: 57, y: 48, ball: true },
          { id: 'B1', team: 'd', x: 28, y: 16 }, { id: 'B2', team: 'd', x: 72, y: 58 },
        ],
        ball: { owner: 'P2' },   // the ball that gets won
        steps: [
          { title: 'THE SET-UP', text: ['A guard stands in a home: it\'s *shut*.', 'Red and orange are *shut*.', 'Yellow and purple are *open*.'], tags: { B1: 'SHUT', B2: 'SHUT' } },
          {
            title: 'LOOK UP',
            text: ['Dribbling to a home? *Look first*.', 'Uh oh, a guard. It\'s *shut!*'],
            tags: { P1: 'HEAD UP', B1: 'SHUT', B2: 'SHUT' }, tagPlace: 'below', timing: { move: 2.8 },
            moves: all({ P1: [[42, 27]], P2: [[58, 27]], P3: [[45, 53]], P4: [[56, 42]], B1: [[31, 19]] }, ['P1']),
          },
          {
            title: 'TURN AWAY',
            text: ['*Turn* and dribble away.', 'Find an *open* home.', '*Go, go, go!*'],
            tags: { P1: 'TURN', B1: 'SHUT', B2: 'SHUT' }, tagPlace: 'below', timing: { move: 3.6 },
            moves: all({ P1: [[45, 23], [54, 18], [69, 15]], P2: [[62, 36]], P3: [[31, 58]], P4: [[49, 38]] }, ['P1', 'P3']),
          },
          {
            title: 'STOP IT: 1 POINT',
            text: ['*Foot on the ball* in an open home.', 'That\'s *1 point*, and you\'re *safe*.', 'Next, find a *different home*.'],
            tags: { P1: '1 POINT', P3: '1 POINT' },
          },
          {
            title: 'GUARDS CAN TACKLE',
            text: ['Not home yet? *Watch out!*', 'A guard can come out and *tackle*.', 'Keep the ball *close*.'],
            tags: { B2: 'GO!' }, tagPlace: 'below', timing: { move: 2.8 },
            moves: [
              { id: 'P2', to: [63, 42], start: 0, end: 0.6 }, { id: 'B2', to: [65, 50], start: 0.15, end: 0.65, ease: 'out' },
              { id: 'P4', to: [44, 36], start: 0, end: 0.9, arrow: false },
            ],
            ball: { pass: 'B2', start: 0.55, end: 0.75, arrow: false },
          },
          {
            title: 'WON IT? SWAP JOBS',
            text: ['The guard is now a *dribbler*.', 'Lost it? Now you\'re a *guard*.', 'Go and *shut a door!*'],
            tags: { P2: 'GO!' }, team: { B2: 'a', P2: 'd' }, timing: { move: 3 },
            moves: [
              { id: 'B2', path: [[58, 48], [57, 39]], start: 0, end: 0.9 }, { id: 'P2', path: [[70, 46], [72, 57]], start: 0.1, end: 0.95 },
              { id: 'P4', to: [45, 32], start: 0, end: 0.9, arrow: false },
            ],
          },
          {
            title: 'GUARDS MOVE',
            text: ['Guards count to *5*, then *move*.', 'They shut a *different* door.'],
            tags: { B1: 'GO!', P2: 'GO!' }, timing: { move: 3.4 },
            moves: [
              { id: 'P1', path: [[66, 25], [60, 29]], start: 0, end: 0.7, arrow: false }, { id: 'P3', path: [[36, 49], [40, 44]], start: 0, end: 0.7, arrow: false },
              { id: 'B2', to: [66, 44], start: 0, end: 0.9, arrow: false }, { id: 'P4', to: [42, 33], start: 0, end: 0.9, arrow: false },
              { id: 'B1', path: [[50, 13], [71, 16]], start: 0.15, end: 1 }, { id: 'P2', path: [[50, 61], [29, 58]], start: 0.15, end: 1 },
            ],
          },
          {
            title: 'WHICH ARE OPEN NOW?',
            text: ['Yellow and purple are *shut*.', 'So red and orange are *open*.', 'Keep *looking up*.'],
            tags: { B1: 'SHUT', P2: 'SHUT' }, timing: { move: 3.2 },
            moves: [
              { id: 'P4', to: [32, 13], start: 0, end: 0.85 }, { id: 'P3', to: [29, 21], start: 0.1, end: 0.95 },
              { id: 'B2', to: [69, 61], start: 0, end: 0.75 }, { id: 'P1', to: [74, 53], start: 0.1, end: 0.95 },
            ],
          },
          rt(['Now at *game speed*.', '*Look up*: which are open?'], { P4: [[46, 17]], P3: [[42, 30]], B2: [[55, 56]], P1: [[60, 42]], B1: [[75, 34], [73, 57]], P2: [[25, 38], [28, 17]] }),
          rt(['Find an *open home*.', '*Foot on the ball*: 1 point.'], { P4: [[69, 13]], P1: [[72, 21]], B2: [[32, 61]], P3: [[29, 53]] }, { move: 2.2, stop: true }),
          rt(['Guards *move*...', '...so *look again*.'], { P4: [[55, 17]], P1: [[60, 32]], B2: [[46, 56]], P3: [[41, 43]], B1: [[76, 36], [73, 17]], P2: [[24, 36], [27, 58]] }),
          Object.assign(rt(['*Tackle!* The guard wins it.', '*Swap jobs* and keep playing.'], { P4: [[50, 20]], P1: [[64, 38]], B2: [[45, 60]], P3: [[39, 37]], P2: [[37.5, 60]] }, { move: 1.5 }),
            { ball: { pass: 'P2', start: 0.75, end: 0.95, arrow: false } }),
          Object.assign(rt(['How many homes in *one minute?*', 'Then pick *two new guards*.'], { P4: [[32, 13]], P3: [[29, 21]], P2: [[30, 57]], P1: [[73, 55]], B2: [[56, 51]] }, { move: 2.2, hold: 1.2, stop: true }),
            { team: { P2: 'a', B2: 'd' } }),
        ],
        summary: ['*Look up* before you go.', 'Shut? *Turn away*.', 'Open? *Dribble in*, foot on the ball.', 'Guards: *tackle!* Win it, *swap jobs*.'],
      }),
    ],
  });
})();
