/*
 * SESSION (DRAFT): 1 v 1s and Sweeping (Goalkeeping · positioning)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved (index.html?drafts).
 *
 * Our goal at the bottom, penalty box marked. 1: an attacker runs through: come out while the ball is away from his feet,
 * set as he's about to touch it, stay big. 2: close in, he tries to go round: spread yourself, hands first. 3: high line:
 * keeper starts off the line; a ball over the top outside the box: sweep it (feet), inside the box: pick it up.
 * Scale: about 1.25 units a yard. Penalty box x 22.5..77.5, y 52.5..75; goal line y 75.
 */
(function () {
  const B = '#3b9ae1', R = '#e5484d';
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.5 };
  const rt = o => Object.assign({ title: 'IN REAL TIME', text: ['The whole thing again at *match speed*.'], noArrows: true }, o,
    { timing: Object.assign({}, RT, o.timing || {}) });

  const common = {
    plain: true,
    goals: [[50, 'bottom']],
    goalScale: 1.3,
    marks: [{ x: 22.5, y: 52.5, w: 55, h: 22.5 }, { x: 37.5, y: 67.5, w: 25, h: 7.5 }],
    teamColors: { b: B, r: R },
    facing: { b: -1, r: 1, k: -1 },
    tagPlace: 'auto',
    legendTeams: [{ label: 'Attacker', color: R }, { label: 'Goalkeeper', color: '#2b2b2b' }],
    keyPhrase: { big: 'CLOSE IN, SET, STAY BIG', small: 'Move when the ball is away from his feet' },
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'gk-one-v-one',
    draft: true,
    title: '1 v 1s and Sweeping',
    subtitle: 'Close the angle, stay big, sweep up',
    type: 'Technical',
    category: 'goalkeeping',
    topics: ['Positioning', 'Shot-stopping'],
    squad: [3, 8],
    thumb: 'assets/thumbs/gk-one-v-one.jpg',
    summary: 'When to come off your line: close the angle while the ball is away from his feet, set and stay big, spread yourself when he tries to go round, and sweep up balls over the top.',
    keyPhrase: 'Close in, set, stay big',
    ages: { from: 12 },

    cards: [
      {
        title: 'Through on goal',
        lead: 'Move when the ball is *away from his feet*. *Set* when he is about to touch it.',
        columns: [
          { heading: 'Close the angle', items: ['Come out *on the ball line*', 'Every step makes the goal look *smaller*', 'Big touch? *Go*. Ball close to him? *Set*'] },
          { heading: 'Stay big', items: ['*Stay on your feet* as long as you can', 'Hands low and wide, *be patient*', 'Make *him* decide first'] },
        ],
        phrase: { big: 'MAKE HIM DECIDE', small: 'Don\'t dive in early' },
      },
      {
        title: 'Spread and sweep',
        lead: 'Close in, *spread yourself*. Ball over the top? *Get there first*.',
        columns: [
          { heading: 'Spread', items: ['Go down *sideways*, a long barrier', '*Hands first* towards the ball', 'Protect your face, *block* with your body'] },
          { heading: 'Sweep', items: ['Ball far away: start *off your line*', 'Over the top, outside the box: *feet*, clear it', 'Inside the box: *pick it up*'] },
        ],
        phrase: { big: 'GET THERE FIRST', small: 'Read it early, go early' },
      },
    ],
    keywords: [
      { word: 'Close the angle', meaning: 'Coming towards the attacker on the ball line, so the goal he can see gets smaller.' },
      { word: 'Set', meaning: 'Still and balanced just before he shoots, so you can move either way.' },
      { word: 'Spread', meaning: 'Going down sideways close to the attacker, making a long barrier with your body to block the shot.' },
      { word: 'Sweeper keeper', meaning: 'A keeper who starts off the line and comes out to deal with balls played behind the defence.' },
      { word: 'Starting position', meaning: 'Where the keeper stands before the danger: further off the line when the ball is far away.' },
    ],
    training: {
      area: 'Penalty box and about 35 yards in front of it.',
      players: 'Keeper, 2 or 3 attackers taking turns, a defender and a passer for clip 3.',
      equipment: 'A goal, plenty of balls, cones, bibs.',
      setup: [
        'Clip 1: an attacker runs at goal from 30 yards. Keeper comes out while the ball is away from his feet and sets when he is about to touch it.',
        'Clip 2: start closer. The attacker tries to go round the keeper. Keeper spreads, hands first, and smothers or blocks.',
        'Clip 3: a defender holds a high line. A passer plays it over the top. Outside the box the keeper clears it with his feet; inside he picks it up.',
        'Safety: go down sideways with your hands leading. Never head first at an attacker\'s feet. Attackers: no late challenges on the keeper.',
        'Attackers take turns; give the keeper time to reset between goes.',
      ],
    },
    questions: [
      'When did you come out? Where was the ball?',
      'Were you set when he shot?',
      'Did you stay on your feet, or go down too early?',
      'When you went down, what led the way: hands or head?',
      'Ball over the top: inside the box or outside? So hands or feet?',
    ],

    clips: [
      // ---------------- 1: close the angle ----------------
      Object.assign({}, common, {
        id: 'close-the-angle',
        video: 'videos/gk-one-v-one-1-close-the-angle.mp4',
        kicker: 'Clip 1 · 1 v keeper',
        title: 'Close the Angle',
        tagline: 'Go when the ball is away from his feet. Set before he shoots.',
        intro: ['An attacker *runs at goal*.', 'Come out *while the ball is away* from his feet.', '*Set* and *stay big* before he shoots.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 71 },
          { id: 'A', team: 'r', label: 'ST', x: 50, y: 14 },
        ],
        ball: { owner: 'A' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['An attacker *30 yards* out runs at goal.', 'Keeper starts near the line.', 'Every step out makes the goal look *smaller*.'],
            tags: { gk: 'READY' },
          },
          {
            title: 'BIG TOUCH: GO',
            text: ['He knocks it *ahead* of himself.', 'The ball is *away from his feet*: he can\'t shoot.', '*Come out* fast, on the ball line.'],
            tags: { gk: 'CLOSE IN' }, timing: { move: 2.2 },
            ball: { to: [48, 40], start: 0, end: 0.6 },
            moves: [{ id: 'A', to: [49, 34], start: 0.05, end: 1 }, { id: 'gk', to: [49.5, 61], start: 0.1, end: 0.85 }],
          },
          {
            title: 'HE GETS TO IT: SET',
            text: ['He is about to *touch it* again.', '*Stop and set*. Feet apart, hands low and wide.', '*Stay big*. Stay on your feet.'],
            tags: { gk: 'SET' }, timing: { move: 1.6 },
            ball: { pass: 'A', start: 0.4, end: 0.8 },
            moves: [{ id: 'A', to: [48, 40], start: 0, end: 0.75 }, { id: 'gk', to: [49.3, 60], start: 0, end: 0.4, arrow: false }],
          },
          {
            title: 'ANOTHER TOUCH: CLOSER',
            text: ['Ball out of his feet *again*: close in again.', 'Just a few steps. Then *set*.', 'Be *patient*: make him decide.'],
            tags: { gk: 'CLOSE IN' }, timing: { move: 1.8 },
            ball: { to: [48, 46], start: 0, end: 0.5 },
            moves: [{ id: 'A', to: [48, 45], start: 0.05, end: 0.95 }, { id: 'gk', to: [48.8, 56], start: 0.05, end: 0.7 }],
          },
          {
            title: 'SHOT: SAVE',
            text: ['There is hardly any goal to aim at.', 'Big and set: *block* it.', 'Hold on, or push it wide.'],
            tags: { gk: 'SAVE' }, timing: { move: 1.4 },
            ball: { pass: 'gk', start: 0.2, end: 0.55 },
            moves: [{ id: 'A', to: [48, 46.5], start: 0, end: 0.3, arrow: false }],
          },
          rt({ timing: { move: 2.6 }, ball: { pass: 'A', start: 0.05, end: 0.5 }, moves: [{ id: 'A', to: [42, 14], start: 0.1, end: 1 }, { id: 'gk', to: [50, 71], start: 0.3, end: 1 }] }),
          rt({ timing: { move: 1.6 }, ball: { to: [43, 40], start: 0, end: 0.6 }, moves: [{ id: 'A', to: [43, 34], start: 0.05, end: 1 }, { id: 'gk', to: [48.5, 61], start: 0.1, end: 0.85 }] }),
          rt({ timing: { move: 1.1 }, ball: { pass: 'A', start: 0.3, end: 0.8 }, moves: [{ id: 'A', to: [43, 40], start: 0, end: 0.75 }] }),
          rt({ timing: { move: 1.3 }, ball: { to: [44, 46], start: 0, end: 0.5 }, moves: [{ id: 'A', to: [44, 45], start: 0.05, end: 0.95 }, { id: 'gk', to: [47.5, 56], start: 0.05, end: 0.7 }] }),
          rt({ timing: { move: 1.2, hold: 1 }, ball: { pass: 'gk', start: 0.2, end: 0.55 } }),
        ],
        summary: ['Ball *away from his feet*: come out.', 'He\'s about to touch it: *set*.', '*Stay big*, stay on your feet.', 'Make *him* decide.'],
      }),

      // ---------------- 2: spread yourself ----------------
      Object.assign({}, common, {
        id: 'spread',
        video: 'videos/gk-one-v-one-2-spread.mp4',
        kicker: 'Clip 2 · close range',
        title: 'Spread Yourself',
        tagline: 'Sideways, long, hands first.',
        intro: ['The attacker is *close*.', 'He tries to *go round* you.', '*Spread yourself*: sideways, hands first.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 64 },
          { id: 'A', team: 'r', label: 'ST', x: 52, y: 40 },
        ],
        ball: { owner: 'A' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['The attacker starts *close*, about 15 yards out.', 'Keeper has already come off his line.', 'He will try to *take you on*.'],
            tags: { gk: 'SET' },
          },
          {
            title: 'CLOSE IN',
            text: ['He touches it forward. *Close in*.', 'Stay on your feet, *hands low*.', 'Don\'t dive in. Wait for *his* move.'],
            tags: { gk: 'CLOSE IN' }, timing: { move: 1.8 },
            moves: [{ id: 'A', to: [51, 49], start: 0, end: 0.9 }, { id: 'gk', to: [50.5, 58], start: 0.1, end: 0.8 }],
          },
          {
            title: 'HE GOES ROUND: SPREAD',
            text: ['He shifts it to go *round* you.', 'Go down *sideways*: a long barrier.', '*Hands first* to the ball, face protected.'],
            tags: { gk: 'SPREAD' }, timing: { move: 1.6 },
            ball: { pass: 'gk', start: 0.25, end: 0.6 },
            moves: [{ id: 'A', to: [41.5, 51], start: 0, end: 0.6 }, { id: 'gk', to: [45, 56.5], start: 0.15, end: 0.6, ease: 'out' }],
          },
          {
            title: 'SMOTHER IT',
            text: ['Hands on the ball: *smother* it.', 'Curl round it, *into your chest*.', 'Never head first at his feet.'],
            tags: { gk: 'SAVE' },
          },
          rt({ timing: { move: 2.6 }, ball: { pass: 'A', start: 0.05, end: 0.5 }, moves: [{ id: 'A', to: [48, 40], start: 0.2, end: 1 }, { id: 'gk', to: [50, 64], start: 0.3, end: 1 }] }),
          rt({ timing: { move: 1.3 }, moves: [{ id: 'A', to: [49, 49], start: 0, end: 0.9 }, { id: 'gk', to: [49.5, 58], start: 0.1, end: 0.8 }] }),
          rt({ timing: { move: 1.2, hold: 1 }, ball: { pass: 'gk', start: 0.25, end: 0.6 }, moves: [{ id: 'A', to: [58.5, 51], start: 0, end: 0.6 }, { id: 'gk', to: [55, 56.5], start: 0.15, end: 0.6, ease: 'out' }] }),
        ],
        summary: ['*Close in*, stay on your feet.', 'Wait for *his* move.', 'Go down *sideways*, hands first.', '*Smother* it. Never head first.'],
      }),

      // ---------------- 3: sweep up ----------------
      Object.assign({}, common, {
        id: 'sweep-up',
        video: 'videos/gk-one-v-one-3-sweep-up.mp4',
        kicker: 'Clip 3 · balls over the top',
        title: 'Sweep Up',
        tagline: 'Outside the box: feet. Inside: hands.',
        intro: ['Our defender holds a *high line*.', 'Ball far away? Keeper starts *off the line*.', 'Ball over the top? *Get there first*.'],
        legendTeams: [{ label: 'Defender', color: B }, { label: 'Attackers', color: R }],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 58 },
          { id: 'CB', team: 'b', label: 'CB', x: 50, y: 36 },
          { id: 'ST', team: 'r', label: 'ST', x: 44, y: 33 },
          { id: 'M', team: 'r', label: 'M', x: 54, y: 8 },
          { id: 'M2', team: 'r', label: 'M', x: 62, y: 7, ball: true },
        ],
        ball: { owner: 'M' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['Our defender holds a *high line*.', 'Ball far away: keeper starts *off the line*.', 'Near the edge of the box, ready to *sweep*.'],
            tags: { gk: 'READY', CB: 'STEP UP' },
          },
          {
            title: 'OVER THE TOP',
            text: ['A ball *over the top*. The striker runs.', 'Read it *early*: it will land *outside* the box.', '*Go*. Get there first.'],
            tags: { gk: 'SWEEP', ST: 'RUN' }, timing: { move: 2.8 },
            ball: { to: [60, 47], loft: 'float', start: 0, end: 0.7 },
            moves: [
              { id: 'ST', to: [53, 42.5], start: 0.15, end: 1 }, { id: 'CB', to: [44, 40], start: 0.25, end: 1 },
              { id: 'gk', to: [62, 50], start: 0.2, end: 0.82 },
            ],
          },
          {
            title: 'OUTSIDE THE BOX: FEET',
            text: ['Outside the box: *no hands*.', 'Clear it *high and wide*.', 'Or pass it to a team-mate if it\'s on.'],
            tags: { gk: 'CLEAR IT' }, timing: { move: 1.8 },
            ball: { to: [96, 30], loft: 'chip', start: 0, end: 0.6 },
          },
          {
            title: 'BACK INTO POSITION',
            text: ['*Get back* fast.', 'Defender pushes back up.', 'Ready for the next one.'],
            tags: { gk: 'GET UP!' }, timing: { move: 2.2 },
            ball: { give: 'M2' },
            moves: [
              { id: 'gk', to: [50, 58], start: 0, end: 0.8 }, { id: 'CB', to: [48, 36], start: 0.1, end: 0.9 },
              { id: 'ST', to: [44, 33], start: 0.1, end: 1, arrow: false },
            ],
          },
          {
            title: 'INSIDE THE BOX: HANDS',
            text: ['This one runs *into the box*.', 'Inside the box: *pick it up*.', 'Get there *before* the striker.'],
            tags: { gk: 'SWEEP', ST: 'RUN' }, timing: { move: 2.8 },
            ball: { pass: 'gk', start: 0, end: 0.75 },
            moves: [
              { id: 'ST', to: [45, 50], start: 0.15, end: 1 }, { id: 'CB', to: [39, 44], start: 0.25, end: 1 },
              { id: 'gk', to: [54, 58], start: 0.35, end: 0.75 },
            ],
          },
          rt({ timing: { move: 2.6 }, passes: [{ to: 'M', loft: 'float', start: 0.05, end: 0.6 }], moves: [
            { id: 'gk', to: [50, 58], start: 0.1, end: 0.8 }, { id: 'CB', to: [50, 36], start: 0.1, end: 1 }, { id: 'ST', to: [44, 33], start: 0.1, end: 1 },
          ] }),
          rt({ timing: { move: 1.9 }, ball: { to: [60, 47], loft: 'float', start: 0, end: 0.7 }, moves: [
            { id: 'ST', to: [53, 42.5], start: 0.15, end: 1 }, { id: 'CB', to: [44, 40], start: 0.25, end: 1 }, { id: 'gk', to: [62, 50], start: 0.2, end: 0.82 },
          ] }),
          rt({ timing: { move: 1.3, hold: 1 }, ball: { to: [96, 30], loft: 'chip', start: 0, end: 0.6 } }),
        ],
        summary: ['Ball far away: start *off your line*.', 'Read it early, *go early*.', 'Outside the box: *feet*. Clear it.', 'Inside the box: *pick it up*.'],
      }),
    ],
  });
})();
