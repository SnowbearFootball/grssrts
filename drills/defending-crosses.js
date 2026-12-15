/*
 * SESSION (DRAFT): Defending Crosses (Defending · crosses)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved
 * (index.html?drafts#defending-crosses).
 *
 * Penalty box + a wide channel each side, goal + keeper. 1: 2 v 2 + a crosser: first contact is ours, clear it high,
 * wide and far, step out together. 2: 3 v 3, crossers both sides: near post / middle / far post, goal side, see ball
 * and player, keeper's call, low cross cleared with the feet. 3: 6 v 6 game: wingers can't be tackled in the channels;
 * win the cross, clear it with a purpose and break out to two small goals.
 * U14+: heading in training follows the FA limits (U14–U16: one heading session a week, up to 10 headers each).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). Our defenders (blue) defend the top goal.
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', COACH = '#6b7280';
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.7 };
  const rt = (o) => Object.assign({ title: 'IN REAL TIME', text: ['The whole thing again at *match speed*.'], noArrows: true, timing: Object.assign({}, RT, o.timing || {}) }, o, { timing: Object.assign({}, RT, o.timing || {}) });

  const box = [
    { x: 22, y: 0, w: 56, h: 23 },     // penalty box
    { x: 37, y: 0, w: 26, h: 8 },      // six-yard box
  ];
  const channels = [
    { x: 2, y: 1, w: 15, h: 44, fill: 'rgba(212,160,23,0.14)' },
    { x: 83, y: 1, w: 15, h: 44, fill: 'rgba(212,160,23,0.14)' },
  ];
  const common = {
    plain: true,
    goals: [[50, 'top']],
    goalScale: 1.9,
    marks: box,
    areas: channels,
    tagPlace: 'auto',
    facing: { a: -1, d: 1, k: 1 },
    legendTeams: [{ label: 'Attackers', color: G }, { label: 'Defenders', color: B }],
    keyPhrase: { big: 'FIRST CONTACT IS OURS', small: 'Clear it high, wide and far' },
  };

  // Zoom in on the box: everything was laid out on a small box; this spreads the box area out (x 20..80, y 0..40
  // grow by S) and squeezes the edges, so players and labels have room.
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
    miniGoals: (c.miniGoals || []).map(g => Object.assign({}, g, { at: pt(g.at) })),
    steps: c.steps.map(warpStep),
  });

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'defending-crosses',
    draft: true,
    title: 'Defending Crosses',
    subtitle: 'First contact is ours',
    type: 'Technical',
    category: 'defending',
    topics: ['Crosses', 'Shape'],
    squad: [6, 14],
    thumb: 'assets/thumbs/defending-crosses.jpg',
    summary: 'Defend crosses from wide channels: goal side, see ball and player, attack the ball, clear it high, wide and far, then step out together. Builds to a 6 v 6 where winning the cross starts a break out.',
    keyPhrase: 'First contact is ours',
    ages: { from: 14 },

    cards: [
      {
        title: 'Before the cross',
        lead: 'Get *goal side* and *see ball and player*.',
        columns: [
          { heading: 'Body', items: ['*Half turned*: ball and runner in view', '*Goal side* of your runner', 'On your toes, ready to move *forward*'] },
          { heading: 'Jobs', items: ['*Near post*, *middle*, *far post*', 'Runners cross over? *Talk*: who has who', 'Keeper *calls early*: "Keeper!" or "Away!"'] },
        ],
        phrase: { big: 'SEE BALL AND PLAYER', small: 'Goal side, half turned' },
      },
      {
        title: 'When it comes in',
        lead: '*First contact is ours*.',
        columns: [
          { heading: 'Attack it', items: ['Move *forward* onto the ball, in front of the striker', 'Low cross: *clear with your feet*', 'High, wide and far: *out of danger*'] },
          { heading: 'After', items: ['Team-mate free? *Clear it with a purpose*', '*Step out together*: the line moves up', 'Win it: *break out* quickly'] },
        ],
        phrase: { big: 'HIGH, WIDE AND FAR', small: 'Then step out together' },
      },
    ],
    keywords: [
      { word: 'Goal side', meaning: 'Between your attacker and the goal.' },
      { word: 'Half turned', meaning: 'Standing side on so you can see the ball and your runner at the same time.' },
      { word: 'First contact', meaning: 'Getting to the ball first, before the striker.' },
      { word: 'High, wide and far', meaning: 'Where a clearance should go when there is no pass on: up in the air, towards the touchline, a long way from goal.' },
      { word: 'Step out', meaning: 'The defenders move up together after a clearance, so attackers are left behind.' },
    ],
    training: {
      area: 'Penalty box plus a 15-yard wide channel on each side, up to about 25 yards out. Clip 3 adds two small goals about 40 yards out.',
      players: 'Clip 1: keeper, 2 v 2 and a line of crossers. Clip 2: keeper, 3 v 3 and crossers on both sides. Clip 3: 6 v 6.',
      equipment: 'Full-size goal, two small goals, cones, bibs, plenty of balls (light balls for any heading).',
      setup: [
        'Clip 1: a crosser dribbles down the channel and crosses. Two defenders against two strikers. First contact is ours: clear it high, wide and far, then step out together.',
        'Clip 2: 3 v 3 in the box. Crosses come from both sides, one at a time. Defenders take the near post, middle and far post, stay goal side and talk when runners cross over. Keeper calls early.',
        'Clip 3: 6 v 6. Wingers in the channels cannot be tackled. When the defending team wins the cross, they clear it with a purpose and break out to score in either small goal.',
        'Heading: U14 to U16, one heading session a week at most, up to 10 headers each (FA guidance). Use light balls, and clear low crosses with your feet.',
      ],
    },
    questions: [
      'Could you see the ball and your runner at the same time?',
      'Who got to the ball first? Why?',
      'Where did your clearance go? High, wide and far?',
      'Did the line step out together after the clearance?',
      'When the runners crossed over, who talked?',
    ],

    clips: [
      // ---------------- 1: 2 v 2 ----------------
      Object.assign({}, common, {
        id: 'attack-the-ball',
        video: 'videos/defending-crosses-1.mp4',
        kicker: 'Clip 1 · 2 v 2',
        title: 'Attack the Ball',
        tagline: 'First contact is ours. Clear it, then step out.',
        intro: ['A crosser in the *wide channel*.', '*2 v 2* in the box, plus a keeper.', '*First contact is ours*.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 3.5 },
          { id: 'D1', team: 'd', label: 'CB', x: 45, y: 15 }, { id: 'D2', team: 'd', label: 'CB', x: 56, y: 14 },
          { id: 'A1', team: 'a', label: 'ST', x: 41, y: 26 }, { id: 'A2', team: 'a', label: 'ST', x: 59, y: 28 },
          { id: 'W', team: 'a', label: 'W', x: 88, y: 34 },
          { id: 'W2', team: 'a', label: 'W', x: 93, y: 47, ball: true, dim: true },
        ],
        ball: { owner: 'W' },
        steps: [
          { title: 'THE SET-UP', text: ['A crosser in the *wide channel*.', 'Two defenders, two strikers, a *keeper*.', 'Next crosser waits with a ball.'], tags: { D1: 'DEFENDER', D2: 'DEFENDER' } },
          {
            title: 'GOAL SIDE, SEE BOTH',
            text: ['Ball goes down the channel.', 'Drop *goal side*, *half turned*.', '*See ball and player*.'],
            tags: { D1: 'SEE BOTH', D2: 'SEE BOTH' }, timing: { move: 3 },
            moves: [
              { id: 'W', to: [89, 16], start: 0, end: 0.9 },
              { id: 'D1', to: [46, 11], start: 0.15, end: 0.9 }, { id: 'D2', to: [54, 10], start: 0.15, end: 0.9 },
              { id: 'A1', to: [45, 19], start: 0.1, end: 0.9 }, { id: 'A2', to: [57, 20], start: 0.1, end: 0.9 },
              { id: 'gk', to: [52, 4], start: 0.3, end: 0.9, arrow: false },
            ],
          },
          {
            title: 'ATTACK THE BALL',
            text: ['Cross comes in: *move forward* onto it.', 'Get *in front* of the striker.', '*First contact is ours*.'],
            tags: { D2: 'IN FRONT', A2: 'NEAR POST' }, timing: { move: 2.8 },
            moves: [
              { id: 'A2', to: [56, 12], start: 0.05, end: 0.7 }, { id: 'A1', to: [44, 12], start: 0.05, end: 0.75 },
              { id: 'D2', to: [58, 8], start: 0.15, end: 0.65, ease: 'out' }, { id: 'D1', to: [45, 8], start: 0.15, end: 0.75 },
            ],
            passes: [{ to: 'D2', loft: 'float', start: 0.15, end: 0.7 }],
          },
          {
            title: 'HIGH, WIDE AND FAR',
            text: ['No pass on? *High, wide and far*.', 'Low cross? *Clear it with your feet*.', 'Never across your own goal.'],
            tags: { D2: 'CLEAR IT' }, timing: { move: 2.2 },
            ball: { to: [97, 60], loft: 'chip', start: 0.05, end: 0.65 },
          },
          {
            title: 'STEP OUT TOGETHER',
            text: ['Ball cleared: *step out together*.', 'Leave the strikers behind.', 'Keeper back to the middle.'],
            tags: { D1: 'STEP UP', D2: 'STEP UP' }, timing: { move: 2.6 },
            moves: [
              { id: 'D1', to: [44, 24], start: 0, end: 0.8 }, { id: 'D2', to: [56, 24], start: 0, end: 0.8 },
              { id: 'gk', to: [50, 5], start: 0.1, end: 0.6, arrow: false },
              { id: 'A1', to: [42, 29], start: 0.2, end: 0.9, arrow: false }, { id: 'A2', to: [60, 31], start: 0.2, end: 0.9, arrow: false },
              { id: 'W', to: [94, 54], start: 0.1, end: 1, arrow: false },
            ],
          },
          rt({
            ball: { give: 'W2' }, dim: { W2: false },
            moves: [
              { id: 'W2', path: [[90, 32], [89, 16]], start: 0, end: 0.95 },
              { id: 'D1', to: [46, 11], start: 0.1, end: 0.9 }, { id: 'D2', to: [54, 10], start: 0.1, end: 0.9 },
              { id: 'A1', to: [45, 19], start: 0.05, end: 0.9 }, { id: 'A2', to: [57, 20], start: 0.05, end: 0.9 },
              { id: 'gk', to: [52, 4], start: 0.2, end: 0.9 },
            ],
          }),
          rt({
            timing: { move: 1.5 },
            moves: [
              { id: 'A1', to: [55, 11], start: 0, end: 0.8 }, { id: 'A2', to: [46, 13], start: 0, end: 0.8 },
              { id: 'D1', to: [45, 8.5], start: 0.15, end: 0.7, ease: 'out' }, { id: 'D2', to: [56, 7.5], start: 0.1, end: 0.8 },
            ],
            passes: [{ to: 'D1', loft: 'float', start: 0.1, end: 0.75 }],
          }),
          rt({ timing: { move: 1.1 }, ball: { to: [4, 52], loft: 'chip', start: 0, end: 0.9 } }),
          rt({
            timing: { move: 1.6, hold: 1 },
            moves: [
              { id: 'D1', to: [44, 24], start: 0, end: 0.9 }, { id: 'D2', to: [56, 24], start: 0, end: 0.9 },
              { id: 'gk', to: [50, 5], start: 0, end: 0.6 },
              { id: 'A1', to: [44, 29], start: 0.1, end: 1 }, { id: 'A2', to: [58, 30], start: 0.1, end: 1 },
              { id: 'W2', to: [93, 40], start: 0.1, end: 1 },
            ],
          }),
        ],
        summary: ['*Goal side*, *see ball and player*.', 'Attack the ball: *first contact is ours*.', 'Clear it *high, wide and far*.', 'Then *step out together*.'],
      }),

      // ---------------- 2: 3 v 3, both sides ----------------
      Object.assign({}, common, {
        id: 'near-post-far-post',
        video: 'videos/defending-crosses-2.mp4',
        kicker: 'Clip 2 · 3 v 3',
        title: 'Near Post, Far Post',
        tagline: 'Know your job. Talk when the runners cross over.',
        intro: ['*3 v 3* in the box, crosses from *both sides*.', '*Near post*, *middle*, *far post*.', 'Keeper *calls early*.'],
        keyPhrase: { big: 'KNOW YOUR JOB', small: 'Near post, middle, far post' },
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 3.5 },
          { id: 'D1', team: 'd', x: 40, y: 14 }, { id: 'D2', team: 'd', x: 50, y: 16 }, { id: 'D3', team: 'd', x: 60, y: 14 },
          { id: 'A1', team: 'a', x: 38, y: 27 }, { id: 'A2', team: 'a', x: 50, y: 29 }, { id: 'A3', team: 'a', x: 62, y: 27 },
          { id: 'WR', team: 'a', label: 'W', x: 88, y: 34 },
          { id: 'WL', team: 'a', label: 'W', x: 12, y: 34, ball: true },
          { id: 'WR2', team: 'a', label: 'W', x: 93, y: 47, ball: true, dim: true },
        ],
        ball: { owner: 'WR' },
        steps: [
          { title: 'THE SET-UP', text: ['*3 v 3* in the box, a *keeper*.', 'A crosser in *each channel*.', 'Crosses come in *one side at a time*.'] },
          {
            title: 'KNOW YOUR JOB',
            text: ['Ball on the right: *near post*, *middle*, *far post*.', '*Goal side*, half turned.', '*See ball and player*.'],
            tags: { D3: 'NEAR POST', D2: 'SEE BOTH', D1: 'FAR POST' }, timing: { move: 3 },
            moves: [
              { id: 'WR', to: [89, 17], start: 0, end: 0.9 },
              { id: 'D3', to: [57, 8.5], start: 0.15, end: 0.9 }, { id: 'D2', to: [50, 12], start: 0.15, end: 0.9 }, { id: 'D1', to: [43, 10.5], start: 0.15, end: 0.9 },
              { id: 'A1', to: [42, 20], start: 0.1, end: 0.9 }, { id: 'A2', to: [50, 22], start: 0.1, end: 0.9 }, { id: 'A3', to: [58, 20], start: 0.1, end: 0.9 },
              { id: 'gk', to: [52.5, 4], start: 0.3, end: 0.9, arrow: false },
            ],
          },
          {
            title: 'THEY CROSS OVER: TALK',
            text: ['Runners *cross over*: who has who?', '*Talk*: "Yours!", "Mine!"', 'Stay *goal side* of your runner.'],
            tags: { D2: 'TALK' }, timing: { move: 2.8 },
            moves: [
              { id: 'A1', path: [[48, 17], [55, 12]], start: 0, end: 0.85 }, { id: 'A3', path: [[52, 17], [45, 13.5]], start: 0, end: 0.85 },
              { id: 'D3', to: [55.5, 9], start: 0.3, end: 0.9 }, { id: 'D1', to: [45, 10], start: 0.3, end: 0.9 },
              { id: 'A2', to: [50, 18], start: 0.2, end: 0.8, arrow: false },
            ],
          },
          {
            title: 'KEEPER\'S BALL',
            text: ['Ball floats between keeper and defenders.', 'Keeper *calls early*: "*Keeper!*"', 'Defenders *get out of the way*.'],
            tags: { gk: 'KEEPER!' }, timing: { move: 2.6 },
            moves: [{ id: 'gk', to: [53, 8], start: 0.35, end: 0.8, ease: 'out' }, { id: 'D3', to: [58, 11], start: 0.4, end: 0.9, arrow: false }],
            passes: [{ to: 'gk', loft: 'float', start: 0.1, end: 0.8 }],
          },
          {
            title: 'OTHER SIDE: JOBS SWAP',
            text: ['Ball on the *left* now.', 'Near post and far post *swap sides*.', 'Middle stays in the *middle*.'],
            tags: { D1: 'NEAR POST', D3: 'FAR POST', D2: 'SEE BOTH' }, timing: { move: 3 },
            ball: { give: 'WL' },
            moves: [
              { id: 'gk', to: [47.5, 4], start: 0.1, end: 0.6, arrow: false },
              { id: 'WL', to: [11, 17], start: 0, end: 0.9 },
              { id: 'D1', to: [43, 8.5], start: 0.15, end: 0.9 }, { id: 'D2', to: [50, 12], start: 0.15, end: 0.9 }, { id: 'D3', to: [57, 10.5], start: 0.15, end: 0.9 },
              { id: 'A1', to: [42, 20], start: 0.1, end: 0.9, arrow: false }, { id: 'A2', to: [50, 22], start: 0.1, end: 0.9, arrow: false }, { id: 'A3', to: [58, 20], start: 0.1, end: 0.9, arrow: false },
            ],
          },
          {
            title: 'LOW CROSS: GET IN FRONT',
            text: ['A *low, driven* cross to the near post.', 'Near-post defender *gets in front*...', '...and clears it with his *feet*.'],
            tags: { D1: 'IN FRONT', A1: 'NEAR POST' }, timing: { move: 2.4 },
            moves: [{ id: 'A1', to: [44.5, 12], start: 0, end: 0.6 }, { id: 'D1', to: [44, 9], start: 0.1, end: 0.5, ease: 'out' }],
            passes: [{ to: 'D1', start: 0.2, end: 0.55 }],
          },
          {
            title: 'CLEAR IT, STEP OUT',
            text: ['*High, wide and far*.', 'Then *step out together*.'],
            tags: { D1: 'CLEAR IT' }, timing: { move: 2.6 },
            ball: { to: [3, 56], loft: 'chip', start: 0, end: 0.5 },
            moves: [
              { id: 'D1', to: [40, 23], start: 0.35, end: 1 }, { id: 'D2', to: [50, 24], start: 0.35, end: 1 }, { id: 'D3', to: [60, 23], start: 0.35, end: 1 },
              { id: 'A1', to: [40, 28], start: 0.45, end: 1, arrow: false }, { id: 'A2', to: [50, 30], start: 0.45, end: 1, arrow: false }, { id: 'A3', to: [60, 28], start: 0.45, end: 1, arrow: false },
            ],
          },
          rt({
            ball: { give: 'WR2' }, dim: { WR2: false },
            moves: [
              { id: 'WR2', path: [[90, 32], [89, 17]], start: 0, end: 0.95 },
              { id: 'D3', to: [57, 8.5], start: 0.1, end: 0.9 }, { id: 'D2', to: [50, 12], start: 0.1, end: 0.9 }, { id: 'D1', to: [43, 10.5], start: 0.1, end: 0.9 },
              { id: 'A1', to: [42, 20], start: 0.05, end: 0.9 }, { id: 'A2', to: [50, 22], start: 0.05, end: 0.9 }, { id: 'A3', to: [58, 20], start: 0.05, end: 0.9 },
              { id: 'gk', to: [52.5, 4], start: 0.2, end: 0.9 },
            ],
          }),
          rt({
            timing: { move: 1.5 },
            moves: [
              { id: 'A2', to: [50, 13], start: 0, end: 0.8 }, { id: 'A1', to: [55, 12.5], start: 0, end: 0.8 }, { id: 'A3', to: [45, 13], start: 0, end: 0.8 },
              { id: 'D2', to: [50.5, 9.5], start: 0.1, end: 0.7, ease: 'out' },
            ],
            passes: [{ to: 'D2', loft: 'float', start: 0.1, end: 0.75 }],
          }),
          rt({ timing: { move: 1.1 }, ball: { to: [96, 58], loft: 'chip', start: 0, end: 0.9 } }),
          rt({
            timing: { move: 1.6, hold: 1 },
            moves: [
              { id: 'D1', to: [40, 23], start: 0, end: 0.9 }, { id: 'D2', to: [50, 24], start: 0, end: 0.9 }, { id: 'D3', to: [60, 23], start: 0, end: 0.9 },
              { id: 'gk', to: [50, 4], start: 0, end: 0.6 },
              { id: 'A1', to: [42, 29], start: 0.1, end: 1 }, { id: 'A2', to: [50, 30], start: 0.1, end: 1 }, { id: 'A3', to: [58, 29], start: 0.1, end: 1 },
            ],
          }),
        ],
        summary: ['*Near post*, *middle*, *far post*: know your job.', 'Runners cross over? *Talk*.', 'Keeper *calls early*.', 'Low cross: *in front*, clear with your *feet*.'],
      }),

      // ---------------- 3: 6 v 6 game ----------------
      Object.assign({}, common, {
        id: 'clear-and-break',
        video: 'videos/defending-crosses-3.mp4',
        kicker: 'Clip 3 · Game: 6 v 6',
        title: 'Clear and Break',
        tagline: 'Win the cross, clear it with a purpose, break out.',
        intro: ['*6 v 6*. Wingers in the channels *can\'t be tackled*.', 'Blues win the cross and *break out*...', '...to score in either *small goal*.'],
        keyPhrase: { big: 'CLEAR IT WITH A PURPOSE', small: 'Find a blue, then break out' },
        marks: box.concat([{ x: 2, y: 62, w: 96, h: 0 }]),
        miniGoals: [{ at: [30, 71], angle: 180, scale: 0.9 }, { at: [70, 71], angle: 180, scale: 0.9 }],
        teamColors: { c: COACH },
        legendTeams: [{ label: 'Attackers', color: G }, { label: 'Defenders (break out)', color: B }],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 3.5 },
          { id: 'D1', team: 'd', x: 42, y: 16 }, { id: 'D2', team: 'd', x: 50, y: 18 }, { id: 'D3', team: 'd', x: 58, y: 16 },
          { id: 'M1', team: 'd', x: 38, y: 33 }, { id: 'M2', team: 'd', x: 62, y: 33 },
          { id: 'A1', team: 'a', label: 'ST', x: 44, y: 27 }, { id: 'A2', team: 'a', label: 'ST', x: 56, y: 28 },
          { id: 'C1', team: 'a', label: 'CM', x: 40, y: 42 }, { id: 'C2', team: 'a', label: 'CM', x: 60, y: 43 },
          { id: 'WL', team: 'a', label: 'W', x: 10, y: 30 }, { id: 'WR', team: 'a', label: 'W', x: 90, y: 30 },
          { id: 'c', team: 'c', label: 'C', x: 95, y: 66, ball: true },
        ],
        ball: { owner: 'C2' },
        steps: [
          { title: 'THE SET-UP', text: ['*6 v 6*: greens attack the big goal.', 'Wingers in the channels *can\'t be tackled*.', 'Blues win it: *break out* to a small goal.'] },
          {
            title: 'BALL WIDE: GET SET',
            text: ['Ball goes wide: drop *goal side*.', '*See ball and player*.', 'One blue guards the *edge of the box*.'],
            tags: { D2: 'SEE BOTH', M2: 'EDGE OF BOX' }, timing: { move: 3 },
            moves: [
              { id: 'WR', to: [89, 18], start: 0.35, end: 1 },
              { id: 'D1', to: [44, 11], start: 0.2, end: 0.9 }, { id: 'D2', to: [50, 12], start: 0.2, end: 0.9 }, { id: 'D3', to: [56, 9.5], start: 0.2, end: 0.9 },
              { id: 'M1', to: [44, 26], start: 0.2, end: 0.9 }, { id: 'M2', to: [57, 27], start: 0.2, end: 0.9 },
              { id: 'A1', to: [46, 20], start: 0.1, end: 0.9 }, { id: 'A2', to: [55, 21], start: 0.1, end: 0.9 },
              { id: 'C1', to: [44, 32], start: 0.1, end: 0.9, arrow: false }, { id: 'C2', to: [62, 34], start: 0.3, end: 0.9, arrow: false },
              { id: 'gk', to: [52.5, 4], start: 0.4, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'WR', start: 0.05, end: 0.4 }],
          },
          {
            title: 'THEY ATTACK IT AS A TEAM',
            text: ['Strikers *cross over*, a CM arrives.', 'Far winger sweeps the *back post*.', 'Blues: *track your runner*, attack the ball.'],
            tags: { D2: 'IN FRONT', M1: 'TIGHT' }, timing: { move: 3 },
            moves: [
              { id: 'A1', to: [55, 12], start: 0, end: 0.75 }, { id: 'A2', to: [46, 13], start: 0, end: 0.75 },
              { id: 'WL', path: [[18, 22], [33, 14]], start: 0, end: 0.85 }, { id: 'C1', to: [48, 21], start: 0, end: 0.8 },
              { id: 'D3', to: [55, 9], start: 0.2, end: 0.8 }, { id: 'D1', to: [45, 10], start: 0.2, end: 0.8 },
              { id: 'M1', to: [47, 19], start: 0.2, end: 0.85 }, { id: 'D2', to: [51, 10.5], start: 0.35, end: 0.75, ease: 'out' },
            ],
            passes: [{ to: 'D2', loft: 'float', start: 0.25, end: 0.75 }],
          },
          {
            title: 'CLEAR IT WITH A PURPOSE',
            text: ['A blue is free? *Clear it to him*.', 'Nobody free? *High, wide and far*.'],
            tags: { D2: 'CLEAR IT', M2: 'BREAK OUT' }, timing: { move: 2.6 },
            moves: [{ id: 'M2', to: [68, 36], start: 0, end: 0.7 }],
            passes: [{ to: 'M2', loft: 'chip', start: 0.1, end: 0.75 }],
          },
          {
            title: 'BREAK OUT, STEP OUT',
            text: ['*Drive* into the space.', 'A team-mate *supports*.', 'Back line *steps out together*.'],
            tags: { M2: 'DRIVE', M1: 'SUPPORT', D2: 'STEP UP' }, timing: { move: 3 },
            moves: [
              { id: 'M2', path: [[70, 46], [68, 56]], start: 0, end: 0.95 }, { id: 'M1', path: [[46, 38], [52, 55]], start: 0.05, end: 0.95 },
              { id: 'D1', to: [42, 25], start: 0.1, end: 0.9 }, { id: 'D2', to: [50, 26], start: 0.1, end: 0.9 }, { id: 'D3', to: [58, 25], start: 0.1, end: 0.9 },
              { id: 'C2', to: [64, 50], start: 0.15, end: 0.95, arrow: false }, { id: 'C1', to: [50, 34], start: 0.2, end: 0.95, arrow: false },
              { id: 'A1', to: [56, 22], start: 0.3, end: 1, arrow: false }, { id: 'A2', to: [46, 22], start: 0.3, end: 1, arrow: false },
              { id: 'WL', to: [12, 30], start: 0.3, end: 1, arrow: false },
              { id: 'gk', to: [50, 5], start: 0.2, end: 0.7, arrow: false },
            ],
          },
          {
            title: 'FIND THE FREE MAN',
            text: ['Defender comes across? *Pass* to the free man.'],
            tags: { M1: 'FREE MAN' }, timing: { move: 2 },
            moves: [{ id: 'C2', to: [66, 56], start: 0, end: 0.5, arrow: false }, { id: 'M1', to: [48, 59], start: 0, end: 0.6 }],
            passes: [{ to: 'M1', start: 0.15, end: 0.6 }],
          },
          {
            title: 'SCORE',
            text: ['Into the *small goal*.', 'Quick: before they recover.'],
            tags: { M1: 'SCORE' }, timing: { move: 1.8 },
            ball: { to: [30, 71.5], start: 0.1, end: 0.6 },
          },
          rt({
            ball: { give: 'c' }, timing: { move: 2.2 },
            moves: [
              { id: 'M1', to: [38, 33], start: 0, end: 1 }, { id: 'M2', to: [62, 33], start: 0, end: 1 },
              { id: 'D1', to: [44, 11], start: 0.2, end: 1 }, { id: 'D2', to: [50, 12], start: 0.2, end: 1 }, { id: 'D3', to: [56, 10], start: 0.2, end: 1 },
              { id: 'C2', to: [58, 40], start: 0, end: 0.9 }, { id: 'C1', to: [36, 40], start: 0, end: 0.6 },
              { id: 'WL', to: [11, 18], start: 0.5, end: 1 }, { id: 'A1', to: [46, 20], start: 0, end: 0.9 }, { id: 'A2', to: [55, 21], start: 0, end: 0.9 },
              { id: 'gk', to: [47.5, 4], start: 0.5, end: 1 },
            ],
            passes: [{ to: 'C1', start: 0.05, end: 0.5 }, { to: 'WL', start: 0.62, end: 0.95 }],
          }),
          rt({
            timing: { move: 1.4 },
            moves: [
              { id: 'A2', to: [45, 12], start: 0, end: 0.8 }, { id: 'A1', to: [54, 13], start: 0, end: 0.8 },
              { id: 'D1', to: [44, 9], start: 0.1, end: 0.55, ease: 'out' }, { id: 'D3', to: [55, 10], start: 0.1, end: 0.8 },
              { id: 'M1', to: [32, 30], start: 0.2, end: 1 },
            ],
            passes: [{ to: 'D1', start: 0.15, end: 0.55 }],
          }),
          rt({
            timing: { move: 1.3 },
            moves: [{ id: 'M1', to: [30, 40], start: 0, end: 1 }],
            passes: [{ to: 'M1', loft: 'chip', start: 0, end: 0.8 }],
          }),
          rt({
            timing: { move: 2, hold: 1 },
            moves: [
              { id: 'M1', to: [32, 58], start: 0, end: 0.75 },
              { id: 'D1', to: [42, 25], start: 0, end: 0.9 }, { id: 'D2', to: [50, 26], start: 0, end: 0.9 }, { id: 'D3', to: [58, 25], start: 0, end: 0.9 },
              { id: 'C1', to: [36, 52], start: 0, end: 0.9 },
            ],
            ball: { to: [29.5, 71.5], start: 0.78, end: 1 },
          }),
        ],
        summary: ['Ball wide: *goal side*, *see ball and player*.', 'Track your runner, *attack the ball*.', 'Blue free? *Clear it with a purpose*.', 'Then *break out* and *step out together*.'],
      }),
    ].map(warp),
  });
})();
