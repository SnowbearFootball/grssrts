/*
 * SESSION (DRAFT): Dealing with Crosses (Goalkeeping · crosses)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved (index.html?drafts).
 *
 * Penalty box + a wide channel each side, goal at the top (same layout and zoom as Defending Crosses). 1: starting position,
 * call early, catch at the highest point. 2: catch it when you can, punch it (high, wide and far) when it's crowded.
 * 3: 2 v 2: KEEPER! (come and catch, throw out to the target) or AWAY! (stay, defender clears with his feet).
 * No heading: attackers finish and defenders clear with their feet (U12+ is fine; heading only within the FA limits).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). Laid out on a small box, then spread by the warp below.
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', SV = '#6b7280';
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.7 };
  const rt = o => Object.assign({ title: 'IN REAL TIME', text: ['The whole thing again at *match speed*.'], noArrows: true }, o,
    { timing: Object.assign({}, RT, o.timing || {}) });

  const common = {
    plain: true,
    goals: [[50, 'top']],
    goalScale: 1.9,
    marks: [{ x: 22, y: 0, w: 56, h: 23 }, { x: 37, y: 0, w: 26, h: 8 }],
    areas: [
      { x: 2, y: 1, w: 15, h: 44, fill: 'rgba(212,160,23,0.14)' },
      { x: 83, y: 1, w: 15, h: 44, fill: 'rgba(212,160,23,0.14)' },
    ],
    tagPlace: 'auto',
    teamColors: { s: SV },
    facing: { a: -1, d: 1, k: 1, s: -1 },
    legendTeams: [{ label: 'Crosser', color: SV }, { label: 'Attackers', color: G }, { label: 'Defenders', color: B }],
    keyPhrase: { big: 'CALL IT, ATTACK IT', small: 'Catch it at the highest point' },
  };

  // Zoom in on the box (as in defending-crosses.js): x 20..80, y 0..40 grow by S, the edges are squeezed.
  const S = 1.3;
  const X = x => { const d = x - 50, a = Math.abs(d); return 50 + Math.sign(d) * (a <= 30 ? a * S : 30 * S + (a - 30) * (50 - 30 * S) / 20); };
  const Y = y => (y <= 40 ? y * S : 40 * S + (y - 40) * (75 - 40 * S) / 35);
  const pt = p => [X(p[0]), Y(p[1])];
  const rect = r => { const x1 = X(r.x), y1 = Y(r.y), x2 = X(r.x + r.w), y2 = Y(r.y + r.h); return Object.assign({}, r, { x: x1, y: y1, w: x2 - x1, h: y2 - y1 }); };
  const warpStep = st => {
    const o = Object.assign({}, st);
    if (o.moves) o.moves = o.moves.map(m => Object.assign({}, m, m.to ? { to: pt(m.to) } : {}, m.path ? { path: m.path.map(pt) } : {}));
    if (o.ball && o.ball.to) o.ball = Object.assign({}, o.ball, { to: pt(o.ball.to) });
    return o;
  };
  const warp = c => Object.assign({}, c, {
    players: c.players.map(p => Object.assign({}, p, { x: X(p.x), y: Y(p.y) })),
    marks: (c.marks || []).map(rect), areas: (c.areas || []).map(rect),
    steps: c.steps.map(warpStep),
  });

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'gk-crosses',
    draft: true,
    title: 'Dealing with Crosses',
    subtitle: 'Call it, attack it, catch or punch',
    type: 'Technical',
    category: 'goalkeeping',
    topics: ['Crosses', 'Handling'],
    squad: [4, 10],
    thumb: 'assets/thumbs/gk-crosses.jpg',
    summary: 'Where to stand when the ball is wide, when to come and when to stay, and how to catch at the highest point or punch it high, wide and far.',
    keyPhrase: 'Call it, attack it',
    ages: { from: 12 },

    cards: [
      {
        title: 'Before the cross',
        lead: 'Ball wide: get your *starting position* and *open up*.',
        columns: [
          { heading: 'Where', items: ['Middle of the goal, *a little towards the back post*', '*1 or 2 yards* off your line', 'Ball near the byline? Move towards the *near post*'] },
          { heading: 'Body', items: ['*Open*: see the crosser and the box', 'On your toes, ready to go *forward*', 'Easier to move forward than back'] },
        ],
        phrase: { big: 'OPEN UP, SEE IT ALL', small: 'Crosser and box in view' },
      },
      {
        title: 'When it comes in',
        lead: 'Decide early, *call early*, then *attack it*.',
        columns: [
          { heading: 'Coming?', items: ['Call *"KEEPER!"* loud and early', 'Take off from one foot, *knee up* for protection', 'Catch at the *highest point*, then into your chest'] },
          { heading: 'Staying?', items: ['Call *"AWAY!"*: defenders clear it', 'Crowded or can\'t hold it? *Punch it*', 'Two fists: *high, wide and far*'] },
        ],
        phrase: { big: 'KEEPER! OR AWAY!', small: 'One call, early, loud' },
      },
    ],
    keywords: [
      { word: 'Starting position', meaning: 'Where the keeper stands before the cross: middle of the goal, a little towards the back post, a yard or two off the line.' },
      { word: 'Highest point', meaning: 'Catching the ball as high as you can reach, before an attacker can get to it.' },
      { word: '"Keeper!"', meaning: 'The call that tells everyone you are coming for the ball. Team-mates get out of the way.' },
      { word: '"Away!"', meaning: 'The call that tells defenders you are staying: they must clear it.' },
      { word: 'Punch', meaning: 'Hitting the ball away with one or two fists when you can\'t catch it safely.' },
    ],
    training: {
      area: 'Penalty box plus a 15-yard wide channel each side, about 25 yards out. A target player outside the box in clip 3.',
      players: 'Clip 1: keeper and a crosser. Clip 2: keeper, crossers both sides, 2 attackers, 1 defender. Clip 3: keeper, 2 v 2, crossers, a target.',
      equipment: 'A goal, cones, bibs, plenty of balls (light balls help younger keepers).',
      setup: [
        'Clip 1: the crosser dribbles down the channel. The keeper gets the starting position, calls early and catches.',
        'Clip 2: crosses from both sides. Space in front of you: catch it and throw it out to the other crosser. Crowded: punch it high, wide and far.',
        'Clip 3: 2 v 2. The keeper calls "KEEPER!" and catches, then throws to the target. Or calls "AWAY!" and a defender clears it with his feet.',
        'No heading: attackers finish and defenders clear with their feet. Heading for U12 and older only within the FA limits.',
        'Start with floated crosses at a nice height, then add pace, then add attackers.',
      ],
    },
    questions: [
      'Where were you standing before the cross? Why there?',
      'When did you call? Was it early enough?',
      'Where did you catch it: at the highest point?',
      'Why did you punch that one instead of catching it?',
      'Where did the punch go?',
    ],

    clips: [
      // ---------------- 1: starting position and catch ----------------
      Object.assign({}, common, {
        id: 'starting-position',
        video: 'videos/gk-crosses-1-starting-position.mp4',
        kicker: 'Clip 1 · keeper and a crosser',
        title: 'Starting Position',
        tagline: 'Open up, call early, catch it high.',
        intro: ['A crosser in the *wide channel*.', 'Get your *starting position*.', '*Call early*, catch it at the highest point.'],
        legendTeams: [{ label: 'Crosser', color: SV }, { label: 'Goalkeeper', color: '#2b2b2b' }],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 3.5 },
          { id: 'W', team: 's', label: 'W', x: 90, y: 36 },
        ],
        ball: { owner: 'W' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['A crosser in the *wide channel*.', 'Keeper in the middle of the goal.', 'Start with floated crosses at a nice height.'],
            tags: { gk: 'READY' },
          },
          {
            title: 'BALL WIDE: STARTING POSITION',
            text: ['Middle of the goal, *a little towards the back post*.', '*1 or 2 yards* off your line.', 'Body *open*: see the crosser and the box.'],
            tags: { gk: 'OPEN UP' }, timing: { move: 2.8 },
            moves: [{ id: 'W', to: [89, 18], start: 0, end: 0.9 }, { id: 'gk', to: [47.5, 5.5], start: 0.25, end: 0.9 }],
          },
          {
            title: 'CROSS: CALL EARLY',
            text: ['Judge the flight. Coming? Call *"KEEPER!"*', 'Loud and *early*.', 'Move *forward* to meet it.'],
            tags: { gk: 'KEEPER!' }, timing: { move: 2.2 },
            passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.75 }],
            moves: [{ id: 'gk', to: [54, 9], start: 0.25, end: 0.75 }],
          },
          {
            title: 'THE HIGHEST POINT',
            text: ['Take off from *one foot*, the other *knee up*: it protects you.', 'Catch it at the *highest point*, in front of your head.', 'Then *into your chest*.'],
            tags: { gk: 'HIGH POINT' },
          },
          rt({ timing: { move: 2.4 }, passes: [{ to: 'W', loft: 'float', start: 0.1, end: 0.7 }], moves: [{ id: 'W', to: [90, 34], start: 0, end: 0.7 }, { id: 'gk', to: [50, 3.5], start: 0.3, end: 1 }] }),
          rt({ timing: { move: 2.2 }, moves: [{ id: 'W', to: [89, 18], start: 0, end: 0.9 }, { id: 'gk', to: [47.5, 5.5], start: 0.25, end: 0.9 }] }),
          rt({ timing: { move: 1.8, hold: 1 }, passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.75 }], moves: [{ id: 'gk', to: [54, 9], start: 0.25, end: 0.75 }] }),
        ],
        summary: ['Ball wide: *middle, a little back post*, off your line.', 'Body *open*.', 'Call *"KEEPER!"* early.', 'Knee up, catch at the *highest point*.'],
      }),

      // ---------------- 2: catch or punch ----------------
      Object.assign({}, common, {
        id: 'catch-or-punch',
        video: 'videos/gk-crosses-2-catch-or-punch.mp4',
        kicker: 'Clip 2 · crosses from both sides',
        title: 'Catch or Punch',
        tagline: 'Catch it if you can. Punch it if you must.',
        intro: ['Crosses from *both sides*.', 'Space in front of you? *Catch it*.', 'Crowded? *Punch it* high, wide and far.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 3.5 },
          { id: 'D', team: 'd', label: 'CB', x: 52, y: 13 },
          { id: 'A1', team: 'a', label: 'ST', x: 42, y: 24 },
          { id: 'A2', team: 'a', label: 'ST', x: 60, y: 26 },
          { id: 'W', team: 's', label: 'W', x: 89, y: 20 },
          { id: 'W2', team: 's', label: 'W', x: 11, y: 24 },
        ],
        ball: { owner: 'W' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['A crosser *each side*.', 'Two attackers, one defender.', 'Attackers finish with their *feet*.'],
            tags: { gk: 'READY' },
          },
          {
            title: 'SPACE IN FRONT: CATCH IT',
            text: ['The cross floats into the space in front of you.', 'Call *"KEEPER!"*, attack it.', 'Catch it before they get there.'],
            tags: { gk: 'KEEPER!' }, timing: { move: 2.6 },
            passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.75 }],
            moves: [
              { id: 'gk', to: [53, 9.5], start: 0.25, end: 0.75 },
              { id: 'A1', to: [45, 13], start: 0.1, end: 0.9 }, { id: 'A2', to: [58, 16.5], start: 0.1, end: 0.9 },
              { id: 'D', to: [63, 11], start: 0.15, end: 0.85 },
            ],
          },
          {
            title: 'THROW IT OUT',
            text: ['Caught. *Throw it* to the other crosser.', 'Get back to your *starting position*.', 'Now the far post is on the *right*.'],
            tags: { gk: 'THROW IT' }, timing: { move: 2.6 },
            passes: [{ to: 'W2', loft: 'float', start: 0.05, end: 0.6 }],
            moves: [
              { id: 'gk', to: [52.5, 5.5], start: 0.4, end: 1 },
              { id: 'A1', to: [42, 24], start: 0.3, end: 1, arrow: false }, { id: 'A2', to: [58, 24], start: 0.3, end: 1, arrow: false },
              { id: 'D', to: [50, 14], start: 0.3, end: 1, arrow: false },
            ],
          },
          {
            title: 'CROWDED: PUNCH IT',
            text: ['This one drops into a *crowd*.', 'Can\'t catch it cleanly? *Punch it*.', 'Two fists together, through the *middle* of the ball.'],
            tags: { gk: 'PUNCH' }, timing: { move: 2.6 },
            passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.75 }],
            moves: [
              { id: 'gk', to: [49, 8], start: 0.3, end: 0.75 },
              { id: 'A1', to: [44.5, 10], start: 0.1, end: 0.85 }, { id: 'A2', to: [55.5, 10.5], start: 0.1, end: 0.85 },
              { id: 'D', to: [50.5, 14], start: 0.15, end: 0.85 },
            ],
          },
          {
            title: 'HIGH, WIDE AND FAR',
            text: ['Punch it *high, wide and far*.', 'Out of the danger area.', 'Then *back into position*.'],
            tags: { gk: 'PUNCH' }, timing: { move: 2 },
            ball: { to: [87, 38], loft: 'chip', start: 0, end: 0.6 },
            moves: [{ id: 'gk', to: [50, 3.5], start: 0.4, end: 1 }],
          },
          rt({ timing: { move: 2 }, ball: { pass: 'W', start: 0.3, end: 0.6 }, moves: [
            { id: 'W', to: [88, 34], start: 0, end: 0.6 },
            { id: 'A1', to: [42, 24], start: 0, end: 1 }, { id: 'A2', to: [60, 26], start: 0, end: 1 }, { id: 'D', to: [52, 13], start: 0, end: 1 },
          ] }),
          rt({ timing: { move: 1.8 }, moves: [{ id: 'W', to: [89, 20], start: 0, end: 0.9 }, { id: 'gk', to: [47.5, 5.5], start: 0.2, end: 0.9 }] }),
          rt({ timing: { move: 1.9, hold: 1 }, passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.75 }], moves: [
            { id: 'gk', to: [53, 9.5], start: 0.25, end: 0.75 },
            { id: 'A1', to: [45, 13], start: 0.1, end: 0.9 }, { id: 'A2', to: [58, 16.5], start: 0.1, end: 0.9 }, { id: 'D', to: [63, 11], start: 0.15, end: 0.85 },
          ] }),
        ],
        summary: ['Space in front: *catch it*.', 'Crowded: *punch it*, two fists.', 'Punches go *high, wide and far*.', 'Then *back into position*.'],
      }),

      // ---------------- 3: come or stay ----------------
      Object.assign({}, common, {
        id: 'come-or-stay',
        video: 'videos/gk-crosses-3-come-or-stay.mp4',
        kicker: 'Clip 3 · 2 v 2 + keeper',
        title: 'Keeper! or Away!',
        tagline: 'One call, early and loud.',
        intro: ['*2 v 2* in the box, crossers both sides.', 'Coming? *"KEEPER!"* Catch it, throw it out.', 'Staying? *"AWAY!"* Defender clears it.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 3.5 },
          { id: 'D1', team: 'd', label: 'CB', x: 45, y: 14 },
          { id: 'D2', team: 'd', label: 'CB', x: 57, y: 13 },
          { id: 'A1', team: 'a', label: 'ST', x: 42, y: 24 },
          { id: 'A2', team: 'a', label: 'ST', x: 60, y: 26 },
          { id: 'T', team: 'd', label: 'T', x: 50, y: 40 },
          { id: 'W', team: 's', label: 'W', x: 89, y: 20 },
          { id: 'W2', team: 's', label: 'W', x: 11, y: 26 },
        ],
        ball: { owner: 'W' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['*2 v 2* in the box, a crosser each side.', 'A *target* player out of the box.', 'The keeper makes *one call*.'],
            tags: { gk: 'READY', T: 'TARGET' },
          },
          {
            title: 'CLOSE TO GOAL: "KEEPER!"',
            text: ['The cross is close to goal. *Coming*.', 'Call *"KEEPER!"*: defenders get out of the way.', 'Catch it at the *highest point*.'],
            tags: { gk: 'KEEPER!' }, timing: { move: 2.6 },
            passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.75 }],
            moves: [
              { id: 'gk', to: [54, 9], start: 0.25, end: 0.75 },
              { id: 'A1', to: [47.5, 15.5], start: 0.1, end: 0.9 }, { id: 'A2', to: [60, 16], start: 0.1, end: 0.9 },
              { id: 'D1', to: [42, 11], start: 0.15, end: 0.85 }, { id: 'D2', to: [64, 11], start: 0.15, end: 0.85 },
            ],
          },
          {
            title: 'THROW IT OUT',
            text: ['Caught it? *Start the attack*.', 'Quick throw to the *target*.', 'He sets it wide for the next cross.'],
            tags: { gk: 'THROW IT', T: 'TARGET' }, timing: { move: 3 },
            passes: [{ to: 'T', loft: 'float', start: 0.05, end: 0.45 }, { to: 'W2', start: 0.6, end: 0.95 }],
            moves: [
              { id: 'gk', to: [52.5, 5.5], start: 0.5, end: 1 },
              { id: 'A1', to: [42, 24], start: 0.3, end: 1, arrow: false }, { id: 'A2', to: [58, 24], start: 0.3, end: 1, arrow: false },
              { id: 'D1', to: [44, 15], start: 0.3, end: 1, arrow: false }, { id: 'D2', to: [56, 14], start: 0.3, end: 1, arrow: false },
            ],
          },
          {
            title: 'AWAY FROM GOAL: "AWAY!"',
            text: ['A low, driven cross, *away from you*.', 'Can\'t get there first? *Stay*. Call *"AWAY!"*', 'The defender attacks it.'],
            tags: { gk: 'AWAY!', D2: 'CLEAR IT' }, timing: { move: 2.2 },
            passes: [{ to: 'D2', start: 0.05, end: 0.6 }],
            moves: [
              { id: 'D2', to: [55, 16.5], start: 0.1, end: 0.55, ease: 'out' }, { id: 'A2', to: [61, 20], start: 0.1, end: 0.7 },
              { id: 'A1', to: [48, 15], start: 0.1, end: 0.8 }, { id: 'D1', to: [42.5, 12], start: 0.15, end: 0.8 },
              { id: 'gk', to: [53, 5], start: 0.2, end: 0.6, arrow: false },
            ],
          },
          {
            title: 'CLEARED WITH HIS FEET',
            text: ['*High, wide and far*, with his feet.', 'Keeper stays *set*, ready for a shot.', 'Both lines step out.'],
            tags: { D2: 'CLEAR IT' }, timing: { move: 2.2 },
            ball: { to: [88, 40], loft: 'chip', start: 0, end: 0.6 },
            moves: [{ id: 'D1', to: [44, 19], start: 0.3, end: 1 }, { id: 'D2', to: [55, 21], start: 0.3, end: 1 }],
          },
          rt({ timing: { move: 2 }, ball: { pass: 'W', start: 0.3, end: 0.6 }, moves: [
            { id: 'W', to: [88, 34], start: 0, end: 0.6 },
            { id: 'A1', to: [42, 24], start: 0, end: 1 }, { id: 'A2', to: [60, 26], start: 0, end: 1 },
            { id: 'D1', to: [45, 14], start: 0, end: 1 }, { id: 'D2', to: [57, 13], start: 0, end: 1 }, { id: 'gk', to: [50, 3.5], start: 0, end: 0.8 },
          ] }),
          rt({ timing: { move: 1.8 }, moves: [{ id: 'W', to: [89, 20], start: 0, end: 0.9 }, { id: 'gk', to: [47.5, 5.5], start: 0.2, end: 0.9 }] }),
          rt({ timing: { move: 1.9 }, passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.75 }], moves: [
            { id: 'gk', to: [54, 9], start: 0.25, end: 0.75 },
            { id: 'A1', to: [47.5, 15.5], start: 0.1, end: 0.9 }, { id: 'A2', to: [60, 16], start: 0.1, end: 0.9 },
            { id: 'D1', to: [42, 11], start: 0.15, end: 0.85 }, { id: 'D2', to: [64, 11], start: 0.15, end: 0.85 },
          ] }),
          rt({ timing: { move: 1.6, hold: 1 }, passes: [{ to: 'T', loft: 'float', start: 0.05, end: 0.6 }] }),
        ],
        summary: ['Close to goal and you can get it first: *"KEEPER!"*', 'Catch it, *throw it out* quickly.', 'Can\'t get there first: *"AWAY!"*', 'Defender clears it *with his feet*.'],
      }),
    ].map(warp),
  });
})();
