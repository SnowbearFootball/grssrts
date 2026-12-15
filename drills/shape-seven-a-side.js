/*
 * SESSION (DRAFT): Shape: 7-a-Side (Defending · shape, U9–U10)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved
 * (index.html?drafts#shape-seven-a-side). Follows on from Shape: 5-a-Side (U8–U9) for the age group above.
 *
 * Our team (blue, 2-3-1) defends the bottom goal. 1: Move Together: ball wide = shift across, near wide player presses,
 * far wide player tucks in, striker screens the pass back; ball back = squeeze up. 2: Narrow and Short: spread out
 * leaves gaps to play through; close the gaps; forced wide = job done; press on the line. 3: Game: a 10 x 10 yd square in
 * the middle; receive in it and score in the same attack (no defender touch) = double. Stay compact; win it, break quickly.
 * Pitch units: x 0..100, y 0..75. Pitch drawn upright inside x 20..80.
 */
(function () {
  const B = '#3b9ae1', R = '#e5484d', COACH = '#6b7280';
  const L = 20, RR = 80, TOP = -2.2, BOT = 77.2, MID_Y = 37.5;
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.7 };
  const rt = (o) => Object.assign({ title: 'IN REAL TIME', text: ['Now at *game speed*.'], noArrows: true }, o, { timing: Object.assign({}, RT, o.timing || {}) });

  // our shapes (2-3-1)
  const MID = { gk: [50, 71.5], LD: [39, 59], RD: [61, 59], LM: [31, 46], CM: [50, 47], RM: [69, 46], ST: [50, 33] };
  const RIGHT = { gk: [53, 71.5], LD: [50, 58], RD: [63, 54], LM: [43, 46], CM: [58, 43], RM: [69, 33], ST: [56, 25] };
  const LEFT = { gk: [47, 71.5], LD: [37, 54], RD: [50, 58], LM: [31, 33], CM: [42, 43], RM: [57, 46], ST: [44, 25] };
  const HIGH = { gk: [50, 70], LD: [40, 55], RD: [60, 55], LM: [33, 42], CM: [50, 43], RM: [67, 42], ST: [50, 29] };
  const SPREAD = { gk: [50, 71.5], LD: [33, 63], RD: [67, 63], LM: [24, 44], CM: [50, 54], RM: [76, 44], ST: [50, 26] };
  const ids = ['gk', 'LD', 'RD', 'LM', 'CM', 'RM', 'ST'];
  const shapeMoves = (S, opts) => ids.map(id => Object.assign({ id, to: S[id], start: 0.15, end: 0.95 }, (opts && opts[id]) || {}, id === 'gk' ? { arrow: false } : {}));
  const ours = S => [
    { id: 'gk', team: 'k', label: 'GK', x: S.gk[0], y: S.gk[1] },
    { id: 'LD', team: 'd', label: 'LD', x: S.LD[0], y: S.LD[1] }, { id: 'RD', team: 'd', label: 'RD', x: S.RD[0], y: S.RD[1] },
    { id: 'LM', team: 'd', label: 'LM', x: S.LM[0], y: S.LM[1] }, { id: 'CM', team: 'd', label: 'CM', x: S.CM[0], y: S.CM[1] },
    { id: 'RM', team: 'd', label: 'RM', x: S.RM[0], y: S.RM[1] }, { id: 'ST', team: 'd', label: 'ST', x: S.ST[0], y: S.ST[1] },
  ];
  const theirs = () => [
    { id: 'ok', team: 'k2', label: 'GK', x: 50, y: 3.5 },
    // their 2-3-1: two defenders (O1 has the ball, O6), three midfielders (O2, O4, O3), a striker (O5)
    { id: 'O1', team: 'r', x: 43, y: 13 }, { id: 'O6', team: 'r', x: 58, y: 13 },
    { id: 'O2', team: 'r', x: 28, y: 24 }, { id: 'O4', team: 'r', x: 40, y: 37 }, { id: 'O3', team: 'r', x: 72, y: 24 },
    { id: 'O5', team: 'r', x: 57, y: 64 },
  ];

  const common = {
    plain: true,
    marks: [
      { x: L, y: TOP, w: RR - L, h: BOT - TOP },
      { x: L, y: MID_Y, w: RR - L, h: 0 },
      { x: 36, y: TOP, w: 28, h: 11 }, { x: 36, y: BOT - 11, w: 28, h: 11 },
    ],
    goals: [[50, 'top'], [50, 'bottom']],
    teamColors: { r: R, k2: '#2b2b2b', c: COACH },
    facing: { d: -1, k: -1, r: 1, k2: 1, c: 'left' },
    tagPlace: 'auto',
    legendTeams: [{ label: 'Our team (defending)', color: B }, { label: 'Opponents', color: R }],
    keyPhrase: { big: 'MOVE TOGETHER', small: 'Ball moves, we all move' },
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'shape-seven-a-side',
    draft: true,
    title: 'Shape: 7-a-Side',
    subtitle: 'Move together, stay compact',
    type: 'Tactical',
    category: 'defending',
    topics: ['Shape', 'Small-sided games'],
    squad: [7, 14],
    thumb: 'assets/thumbs/shape-seven-a-side.jpg',
    summary: 'Defending shape for 7-a-side (2-3-1): the whole team moves across with the ball, the far side tucks in, the striker screens. Stay narrow and short so they can\'t play through the middle; forcing play wide is a job done.',
    keyPhrase: 'Ball moves, we all move',
    ages: { from: 9, to: 10 },

    cards: [
      {
        title: 'Move together',
        lead: '*Ball moves, we all move*.',
        columns: [
          { heading: 'Ball wide', items: ['Near wide player *presses*', 'Far wide player *tucks in*, not past the middle', 'Striker *blocks the pass back*', 'Defenders *slide across*'] },
          { heading: 'Ball back', items: ['*Squeeze up* together', 'Back to the middle shape', 'Keeper moves with the ball'] },
        ],
        phrase: { big: 'MOVE TOGETHER', small: 'Like we\'re tied with string' },
      },
      {
        title: 'Narrow and short',
        lead: '*No gaps* in the middle.',
        columns: [
          { heading: 'Stay compact', items: ['Close to your team-mates', 'Too wide or too far apart? *Gaps*', 'Block the pass *through the middle*'] },
          { heading: 'Force it wide', items: ['They go wide? *Job done*', 'Press on the *line*: it\'s a defender', 'Win it? *Break quickly*'] },
        ],
        phrase: { big: 'NARROW AND SHORT', small: 'Wide is fine. Through us isn\'t.' },
      },
    ],
    keywords: [
      { word: 'Shape', meaning: 'Where everyone stands so the team works together.' },
      { word: '2-3-1', meaning: 'Two defenders, three midfielders and a striker, plus the keeper.' },
      { word: 'Tuck in', meaning: 'Move in towards the middle when the ball is on the other side.' },
      { word: 'Compact', meaning: 'Close together, short and narrow, so there are no gaps to play through.' },
      { word: 'Screen', meaning: 'Stand in the way of a pass so it can\'t be played.' },
    ],
    training: {
      area: '7-a-side pitch (about 50 × 35 yards). Clip 3: a 10 × 10 yard square in the middle of the pitch, marked with cones.',
      players: '7 v 7 (or the numbers you have, with a coach passing for the other team in clips 1 and 2).',
      equipment: 'Cones, bibs, balls, two goals.',
      setup: [
        'Clip 1: the coach (or the other team) passes it around. Our team moves together: ball wide, the near wide player presses, the far one tucks in; ball back, squeeze up.',
        'Clip 2: start spread out and see the gaps. Close them: narrow and short. When they go wide, that is a job done: press on the line.',
        'Clip 3: a game with a 10 × 10 yard square in the middle of the pitch. If a player receives the ball inside the square (a pass or a dribble in) and his team scores in that same attack, with no touch from the other team, the goal counts double. One pass in is enough. If the defending team touches the ball, it is a normal goal again. So the defending team must stay compact and shut the square.',
        'No heading at these ages (FA guidance).',
      ],
    },
    questions: [
      'The ball went wide. Who moved?',
      'Far wide player: where did you go? Did you go past the middle?',
      'Where were the gaps when we were spread out?',
      'Is it bad if they go wide? Why not?',
      'Striker: whose pass did you block?',
    ],

    clips: [
      // ---------------- 1: move together ----------------
      Object.assign({}, common, {
        id: 'move-together',
        video: 'videos/shape-seven-a-side-1.mp4',
        kicker: 'Clip 1 · Shape',
        title: 'Move Together',
        tagline: 'Ball moves, we all move.',
        intro: ['*7 v 7*. Our team (blue): *2-3-1*, defending the *bottom goal*.', 'Ball goes wide: *shift across*.', 'Ball comes back: *squeeze up*.'],
        players: ours(MID).concat(theirs()),
        ball: { owner: 'O1' },
        steps: [
          { title: 'THE SET-UP', text: ['*7 v 7*: both teams play *2-3-1*.', 'Two defenders, three midfielders, a striker.', 'Reds have the ball.'] },
          {
            title: 'BALL WIDE: SHIFT ACROSS',
            text: ['Near wide player *presses*.', 'Everyone *slides across*.', 'Far wide player *tucks in*, not past the middle.'],
            tags: { RM: 'PRESS', LM: 'TUCK IN', ST: 'SCREEN' }, timing: { move: 3.2 },
            moves: shapeMoves(RIGHT, { RM: { ease: 'out' } }),
            passes: [{ to: 'O3', start: 0.02, end: 0.45 }],
          },
          {
            title: 'BALL BACK: SQUEEZE UP',
            text: ['They pass it back.', '*Squeeze up* together.', 'Back to the middle shape.'],
            tags: { CM: 'STEP UP', LD: 'STEP UP', RD: 'STEP UP' }, timing: { move: 3 },
            moves: shapeMoves(HIGH),
            passes: [{ to: 'O1', start: 0.02, end: 0.45 }],
          },
          {
            title: 'OTHER SIDE: SAME AGAIN',
            text: ['Ball to the *other side*.', 'Now LM *presses*, RM *tucks in*.', 'Like we\'re tied with *string*.'],
            tags: { LM: 'PRESS', RM: 'TUCK IN', ST: 'SCREEN' }, timing: { move: 3.2 },
            moves: shapeMoves(LEFT, { LM: { ease: 'out' } }),
            passes: [{ to: 'O2', start: 0.02, end: 0.45 }],
          },
          rt({ moves: shapeMoves(HIGH, { gk: { start: 0 } }), passes: [{ to: 'O1', start: 0, end: 0.4 }] }),
          rt({ moves: shapeMoves(RIGHT), passes: [{ to: 'O3', start: 0, end: 0.4 }] }),
          rt({ timing: { move: 1.7, hold: 1 }, moves: shapeMoves(HIGH), passes: [{ to: 'O1', start: 0, end: 0.4 }] }),
        ],
        summary: ['Ball wide: near player *presses*, everyone *slides*.', 'Far wide player *tucks in*, not past the middle.', 'Striker *screens* the pass back.', 'Ball back: *squeeze up*.'],
      }),

      // ---------------- 2: narrow and short ----------------
      Object.assign({}, common, {
        id: 'narrow-and-short',
        video: 'videos/shape-seven-a-side-2.mp4',
        kicker: 'Clip 2 · Shape',
        title: 'Narrow and Short',
        tagline: 'No gaps in the middle. Wide is fine.',
        intro: ['Spread out? They play *through the gaps*.', 'Stay *narrow and short*.', 'Forced wide? *Job done*.'],
        keyPhrase: { big: 'NARROW AND SHORT', small: 'Wide is fine. Through us isn\'t.' },
        players: ours(SPREAD).concat(theirs()).concat([{ id: 'C', team: 'c', label: 'C', x: 88, y: 20, ball: true }, { id: 'C2', team: 'c', label: 'C', x: 88, y: 28, ball: true, dim: true }]),
        ball: { owner: 'O1' },
        steps: [
          {
            title: 'TOO SPREAD OUT',
            text: ['Too *wide* and too *far apart*...', '...leaves *gaps* in the middle.'],
            tags: { LM: 'TOO WIDE', RM: 'TOO WIDE' },
            zones: [{ at: [40, 37], r: 7 }, { at: [57, 63], r: 6 }],
          },
          {
            title: 'THEY PLAY THROUGH US',
            text: ['A pass *through the gap*...', '...then another, and we\'re in trouble.'],
            tags: { O4: 'GAP' }, timing: { move: 3 },
            moves: [{ id: 'O5', to: [55, 62], start: 0.5, end: 0.9, arrow: false }],
            passes: [{ to: 'O4', start: 0.05, end: 0.45 }, { to: 'O5', start: 0.55, end: 0.95 }],
          },
          {
            title: 'CLOSE THE GAPS',
            text: ['Start again: come in *closer*.', '*Narrow* and *short*: no gaps.', 'The pass through is *blocked*.'],
            tags: { CM: 'COMPACT', LM: 'TUCK IN', RM: 'TUCK IN' }, timing: { move: 3.2 },
            ball: { give: 'C' },
            moves: shapeMoves(HIGH).concat([{ id: 'O5', to: [57, 64], start: 0, end: 0.5, arrow: false }]),
            passes: [{ to: 'O1', start: 0.05, end: 0.5 }],
            lanes: [{ from: 'O1', to: 'O4', blocked: true }],
          },
          {
            title: 'FORCED WIDE: JOB DONE',
            text: ['No way through, so they go *wide*.', 'That\'s fine: *job done*.', 'Now *move together*.'],
            tags: { RM: 'PRESS', LM: 'TUCK IN', ST: 'SCREEN' }, timing: { move: 3.2 },
            moves: shapeMoves(RIGHT, { RM: { to: [70, 30], ease: 'out' } }),
            passes: [{ to: 'O3', start: 0.02, end: 0.45 }],
          },
          {
            title: 'PRESS ON THE LINE: WIN IT',
            text: ['The *line* is like an extra defender.', 'Show him down the line...', '...*win it*.'],
            tags: { RM: 'WON IT!' }, timing: { move: 2.6 },
            moves: [{ id: 'O3', to: [76, 30], start: 0, end: 0.5, arrow: false }, { id: 'RM', to: [73, 33], start: 0.15, end: 0.6, ease: 'out' }, { id: 'RD', to: [66, 47], start: 0.2, end: 0.9 }],
            ball: { pass: 'RM', start: 0.3, end: 0.6, arrow: false },
          },
          rt({
            ball: { give: 'C2' }, timing: { move: 2 },
            moves: shapeMoves(SPREAD).concat([{ id: 'O3', to: [72, 24], start: 0, end: 1 }]),
            passes: [{ to: 'O1', start: 0.1, end: 0.6 }],
          }),
          rt({ moves: shapeMoves(HIGH), passes: [{ to: 'O4', start: 0, end: 0.3 }, { to: 'O1', start: 0.45, end: 0.75 }] }),
          rt({ moves: shapeMoves(LEFT, { LM: { to: [30, 30] } }), passes: [{ to: 'O2', start: 0, end: 0.4 }] }),
          rt({
            timing: { move: 1.4, hold: 1 },
            moves: [{ id: 'O2', to: [24, 30], start: 0, end: 0.5 }, { id: 'LM', to: [27, 33], start: 0.1, end: 0.6 }],
            ball: { pass: 'LM', start: 0.3, end: 0.6 },
          }),
        ],
        summary: ['Spread out = *gaps* in the middle.', 'Stay *narrow* and *short*.', 'Forced wide? *Job done*.', 'Use the *line*: press and win it.'],
      }),

      // ---------------- 3: game ----------------
      Object.assign({}, common, {
        id: 'middle-counts-double',
        video: 'videos/shape-seven-a-side-3.mp4',
        kicker: 'Clip 3 · Game: 7 v 7',
        title: 'Shut the Middle',
        tagline: 'A goal through the middle counts double.',
        intro: ['*7 v 7*. A *square* in the middle of the pitch.', 'Receive in the square, then score: *double*.', 'So stay *compact*: make them go wide.'],
        keyPhrase: { big: 'SHUT THE MIDDLE', small: 'Make them go wide' },
        areas: [{ x: 40, y: 27.5, w: 20, h: 20, fill: 'rgba(217,98,43,0.14)' }],
        players: ours(HIGH).concat(theirs()).concat([{ id: 'C', team: 'c', label: 'C', x: 88, y: 20, ball: true }]),
        ball: { owner: 'O1' },
        steps: [
          { title: 'THE SET-UP', text: ['*7 v 7*, a *square* in the middle.', 'Red *receives in the square* and scores...', '...in the *same attack*: *double*.', 'A blue touch? Back to a *normal goal*.'] },
          {
            title: 'THEY LOOK FOR THE MIDDLE',
            text: ['They want a pass *into the square*.', '*Narrow and short*: shut it.', 'Striker and CM *screen* the square.'],
            tags: { ST: 'SCREEN', CM: 'COMPACT' }, timing: { move: 2.6 },
            lanes: [{ from: 'O1', to: 'O4', blocked: true }],
            moves: [{ id: 'ST', to: [48, 25], start: 0.1, end: 0.8 }, { id: 'CM', to: [46, 40], start: 0.1, end: 0.8 }, { id: 'O4', to: [44, 35], start: 0, end: 0.6, arrow: false }],
          },
          {
            title: 'THEY GO WIDE: MOVE TOGETHER',
            text: ['No way through: they go *wide*.', 'LM *presses*, CM *covers*.', 'Everyone *slides across*.'],
            tags: { LM: 'PRESS', CM: 'COVER', RM: 'TUCK IN' }, timing: { move: 3.2 },
            moves: shapeMoves(LEFT, { LM: { to: [30, 31], ease: 'out' } }),
            passes: [{ to: 'O2', start: 0.02, end: 0.45 }],
          },
          {
            title: 'WIN IT',
            text: ['Trap him by the *line*.', '*Win it*.'],
            tags: { LM: 'WON IT!' }, timing: { move: 2.4 },
            moves: [{ id: 'O2', to: [24, 30], start: 0, end: 0.5, arrow: false }, { id: 'LM', to: [27, 33], start: 0.15, end: 0.6, ease: 'out' }],
            ball: { pass: 'LM', start: 0.3, end: 0.6, arrow: false },
          },
          {
            title: 'BREAK QUICKLY',
            text: ['Won it? *Go quickly*.', 'Find the striker, *shoot*.'],
            tags: { ST: 'SHOOT' }, timing: { move: 2.6 },
            moves: [{ id: 'ST', to: [48, 19], start: 0, end: 0.6 }, { id: 'O1', to: [44, 15], start: 0.2, end: 0.7, arrow: false }, { id: 'O6', to: [53, 15], start: 0.2, end: 0.7, arrow: false }],
            passes: [{ to: 'ST', start: 0.1, end: 0.55 }],
          },
          {
            title: 'GOAL',
            text: ['On target.'],
            timing: { move: 1.6 },
            ball: { to: [51.5, -2.5], start: 0.05, end: 0.45 },
            moves: [{ id: 'ok', to: [47, 3.5], start: 0.05, end: 0.45, arrow: false }],
          },
          rt({
            ball: { give: 'C' }, timing: { move: 2.2 },
            moves: shapeMoves(HIGH, { gk: { start: 0 } }).concat([
              { id: 'O1', to: [43, 13], start: 0, end: 0.8 }, { id: 'O6', to: [58, 13], start: 0, end: 0.8 }, { id: 'O2', to: [28, 24], start: 0, end: 0.8 }, { id: 'ok', to: [50, 3.5], start: 0, end: 0.5 },
            ]),
            passes: [{ to: 'O1', start: 0.2, end: 0.7 }],
          }),
          rt({ moves: shapeMoves(RIGHT, { RM: { to: [70, 30] } }), passes: [{ to: 'O3', start: 0, end: 0.4 }] }),
          rt({
            timing: { move: 1.4 },
            moves: [{ id: 'O3', to: [76, 30], start: 0, end: 0.5 }, { id: 'RM', to: [73, 33], start: 0.1, end: 0.6 }],
            ball: { pass: 'RM', start: 0.3, end: 0.6 },
          }),
          rt({ timing: { move: 1.6 }, moves: [{ id: 'ST', to: [54, 20], start: 0, end: 0.7 }, { id: 'O6', to: [60, 16], start: 0.2, end: 0.8 }], passes: [{ to: 'ST', start: 0.1, end: 0.6 }] }),
          rt({ timing: { move: 1.2, hold: 1 }, ball: { to: [48.5, -2.5], start: 0.05, end: 0.5 }, moves: [{ id: 'ok', to: [53, 3.5], start: 0.05, end: 0.5 }] }),
        ],
        summary: ['Receive in the square, then score = *double*.', 'So: *narrow and short*, *screen* the square.', 'Make them go *wide*, then *move together*.', 'Win it? *Break quickly*.'],
      }),
    ],
  });
})();
