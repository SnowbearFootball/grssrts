/*
 * SESSION: Diving and Getting Back Up (Goalkeeping · shot-stopping)
 * Newly written for GRSS | RTS (not from another provider).
 *
 * Close-up of one goal (at the bottom), like Set Position & Shot-Stopping. 1: step, then dive, low shots both sides.
 * 2: harder shots: can't hold it, push it wide into a safe zone (an attacker follows in for rebounds).
 * 3: second save: the follow-up attacker gets to the rebound; the keeper gets up, covers the near post, saves again.
 * Scale: 1 yard ≈ 4.4 units. Goal line y 75.7, posts x 32.4 and 67.6.
 */
(function () {
  const ARC = { cx: 50, cy: 75.7, rx: 17.6, ry: 11 };
  const NEAR_POST = 0.7;
  const aimFor = b => [+(ARC.cx + NEAR_POST * Math.sin(Math.atan2(b[0] - ARC.cx, ARC.cy - b[1])) * ARC.rx).toFixed(1), ARC.cy];
  const onArc = b => {
    const aim = aimFor(b);
    let d = [aim[0] - b[0], aim[1] - b[1]];
    const n = Math.hypot(d[0], d[1]); d = [d[0] / n, d[1] / n];
    const ox = (b[0] - ARC.cx) / ARC.rx, oy = (b[1] - ARC.cy) / ARC.ry, ux = d[0] / ARC.rx, uy = d[1] / ARC.ry;
    const A = ux * ux + uy * uy, B = 2 * (ox * ux + oy * uy), Cc = ox * ox + oy * oy - 1;
    const t = (-B - Math.sqrt(B * B - 4 * A * Cc)) / (2 * A);
    return [+(b[0] + t * d[0]).toFixed(1), +(b[1] + t * d[1]).toFixed(1)];
  };
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.6 };
  const rt = o => Object.assign({ title: 'IN REAL TIME', text: ['The whole thing again at *match speed*.'], noArrows: true }, o,
    { timing: Object.assign({}, RT, o.timing || {}) });

  const SAFE = 'rgba(47,191,127,0.16)';
  const common = {
    goals: [[50, 'bottom']],
    goalScale: 4,
    marks: [{ x: 6, y: 49.3, w: 88, h: 26.4 }],
    arc: ARC,
    facing: { a: 1, k: -1 },
    legendTeams: [{ label: 'Server', color: '#2fbf7f' }, { label: 'Goalkeeper', color: '#2b2b2b' }],
    keyPhrase: { big: 'STEP, DIVE, GET UP', small: 'Hands first, land on your side' },
  };
  const C = onArc([50, 32]);
  const DL = [39, 69.5], DR = [61, 69.5];      // where the keeper dives to (low corners, within reach)

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'gk-diving',
    title: 'Diving and Getting Back Up',
    subtitle: 'Step, dive, get up, set again',
    type: 'Technical',
    category: 'goalkeeping',
    topics: ['Shot-stopping'],
    squad: [2, 6],
    thumb: 'assets/thumbs/gk-diving.jpg',
    summary: 'Low dives to the corners: step across first, dive hands first, land on your side. Can\'t hold it? Strong arms and hands: push it away from goal, never back into the striker. Then get up fast for the second save.',
    keyPhrase: 'Step, dive, get up',
    ages: { from: 9 },

    cards: [
      {
        title: 'The dive',
        lead: '*Step* first, then *dive*. Hands lead the way.',
        columns: [
          { heading: 'Step', items: ['From the *set* position', 'A short step with the foot *nearest the ball*', 'Push off that foot, low and sideways'] },
          { heading: 'Dive and land', items: ['*Hands first*, out in front of your body', 'Land on your *side*: never your stomach', 'Ball pinned: one hand behind, one on top'] },
        ],
        phrase: { big: 'STEP, THEN DIVE', small: 'Sideways, not backwards' },
      },
      {
        title: 'After the save',
        lead: 'One save is never the end.',
        columns: [
          { heading: "Can't hold it?", items: ['*Strong arms, strong hands*: firm wrists', 'Push it *away from goal*: wide, round the post', '*Never back into* the striker following in'] },
          { heading: 'Get up', items: ['*Get up fast*: feet first', 'Find the *new ball line*', 'Near post covered, *set*, save again'] },
        ],
        phrase: { big: 'GET UP, SET AGAIN', small: 'Be ready for the rebound' },
      },
    ],
    keywords: [
      { word: 'Power step', meaning: 'A short step with the foot nearest the ball, to push off into the dive.' },
      { word: 'Collapse dive', meaning: 'A low dive for shots close to the body: the legs go from under you and you fall sideways onto the ball.' },
      { word: 'Parry', meaning: 'Pushing the ball away when you can\'t catch it.' },
      { word: 'Safe zone', meaning: 'Wide of the goal, away from attackers. Where a parry should go.' },
      { word: 'Follow up', meaning: 'An attacker running in after a shot, hoping for a rebound.' },
    ],
    training: {
      area: 'One goal and the 6-yard box. Shooting spots 10 to 12 yards out. Safe zones coned off each side of the goal.',
      players: '1 or 2 keepers, 1 or 2 servers, 1 attacker following in (clips 2 and 3).',
      equipment: 'A goal, plenty of balls, cones. A soft surface (grass) for diving; mats help when learning.',
      setup: [
        'Clip 1: low shots within reach, one side then the other. Step, dive, hold it, roll it back, get up.',
        'Learning to dive? Start on your knees, then from a crouch, then standing.',
        'Clip 2: harder shots to the corners. If you can\'t hold it, push it wide into a safe zone. An attacker follows in for rebounds.',
        'Clip 3: the attacker gets to the rebound and shoots. Keeper gets up, covers the near post, sets, saves again.',
        'Short sets (4 to 6 dives) then rest. Swap keepers. Quality over number.',
      ],
    },
    questions: [
      'Which foot did you step with first?',
      'Did your hands go first?',
      'What did you land on?',
      'You couldn\'t hold it. Where did it go?',
      'After the save, how quickly were you set again?',
    ],

    clips: [
      // ---------------- 1: step and dive ----------------
      Object.assign({}, common, {
        id: 'step-and-dive',
        video: 'videos/gk-diving-1-step-and-dive.mp4',
        kicker: 'Clip 1 · 1 server',
        title: 'Step and Dive',
        tagline: 'Step first, hands first, land on your side.',
        intro: ['One server, *10 yards* out.', 'Low shots, *within reach*.', '*Step*, dive, then *get up*.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: C[0], y: C[1] },
          { id: 's1', team: 'a', x: 50, y: 32 },
        ],
        ball: { owner: 's1' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['A server *10 yards* out.', 'Shots *low*, just out of reach of standing still.', 'Keeper at the *top of the arc*.'],
            tags: { gk: 'READY' },
          },
          {
            title: 'SET',
            text: ['The server takes a touch.', '*Set*: still and balanced, weight forward.', 'Hands low and ready.'],
            tags: { gk: 'SET' }, timing: { move: 1.4 },
            moves: [{ id: 's1', to: [50, 34], arrow: false }],
          },
          {
            title: 'STEP, THEN DIVE',
            text: ['A short *step* with the foot nearest the ball.', 'Dive *sideways*, hands first.', 'Land on your *side*, ball pinned: one hand behind, one on top.'],
            tags: { gk: 'DIVE' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', start: 0.05, end: 0.5 }],
            moves: [{ id: 'gk', to: DL, start: 0.12, end: 0.48, ease: 'out' }],
          },
          {
            title: 'GET UP, ROLL IT BACK',
            text: ['Ball into your chest.', '*Get up fast*, feet first.', 'Roll it back, back to the *middle*.'],
            tags: { gk: 'GET UP!' }, timing: { move: 2.4 },
            passes: [{ to: 's1', start: 0.15, end: 0.55 }],
            moves: [{ id: 'gk', to: C, start: 0.25, end: 0.9 }],
          },
          {
            title: 'NOW THE OTHER SIDE',
            text: ['*Set*, then the shot goes the other way.', 'Step with the *other* foot.', 'Work *both sides* equally.'],
            tags: { gk: 'DIVE' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', start: 0.1, end: 0.55 }],
            moves: [{ id: 'gk', to: DR, start: 0.17, end: 0.53, ease: 'out' }],
          },
          rt({ timing: { move: 2 }, passes: [{ to: 's1', start: 0.05, end: 0.5 }], moves: [{ id: 'gk', to: C, start: 0.1, end: 0.75 }] }),
          rt({ timing: { move: 1.3 }, passes: [{ to: 'gk', start: 0.1, end: 0.6 }], moves: [{ id: 'gk', to: DL, start: 0.18, end: 0.58, ease: 'out' }] }),
          rt({ timing: { move: 2 }, passes: [{ to: 's1', start: 0.05, end: 0.5 }], moves: [{ id: 'gk', to: C, start: 0.1, end: 0.75 }] }),
          rt({ timing: { move: 1.3, hold: 1 }, passes: [{ to: 'gk', start: 0.1, end: 0.6 }], moves: [{ id: 'gk', to: DR, start: 0.18, end: 0.58, ease: 'out' }] }),
        ],
        summary: ['*Set*, then a short *step* with the near foot.', 'Dive *sideways*, hands first.', 'Land on your *side*, ball pinned.', '*Get up fast* and back to the middle.'],
      }),

      // ---------------- 2: push it wide ----------------
      Object.assign({}, common, {
        id: 'push-it-wide',
        video: 'videos/gk-diving-2-push-it-wide.mp4',
        kicker: 'Clip 2 · safe zones',
        title: 'Push It Wide',
        tagline: "Can't hold it? Wide, never the middle.",
        intro: ['Harder shots to the *corners*.', 'Can\'t hold it? *Push it wide*.', 'An attacker *follows in* for rebounds.'],
        areas: [{ x: 7, y: 56, w: 17, h: 18, fill: SAFE }, { x: 76, y: 56, w: 17, h: 18, fill: SAFE }],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: C[0], y: C[1] },
          { id: 's1', team: 'a', x: 46, y: 32 },
          { id: 's2', team: 'a', x: 56, y: 30, ball: true },
          { id: 'A', team: 'a', label: 'ST', x: 50, y: 44 },
        ],
        ball: { owner: 's1' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['Shaded areas each side of the goal: the *safe zones*.', 'An attacker waits to *follow in*.', 'Shots are *harder*, into the corners.'],
            tags: { gk: 'READY', A: 'FOLLOW UP' },
          },
          {
            title: 'HARD SHOT: DIVE',
            text: ['*Set*, step, dive.', 'The attacker *follows in* as the shot goes.', 'Too hard to hold?'],
            tags: { gk: 'DIVE', A: 'FOLLOW UP' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', start: 0.05, end: 0.45 }],
            moves: [{ id: 'gk', to: DL, start: 0.1, end: 0.43, ease: 'out' }, { id: 'A', to: [48, 56], start: 0.15, end: 0.95 }],
          },
          {
            title: 'PUSH IT WIDE',
            text: ['*Strong arms, strong hands*: firm wrists, palms through the ball.', 'Push it *away from goal*, into the *safe zone*.', '*Never back into* the striker following in.'],
            tags: { gk: 'PUSH IT WIDE' }, timing: { move: 1.6 },
            ball: { to: [15, 66], start: 0, end: 0.55 },
          },
          {
            title: 'GET UP, BACK TO THE MIDDLE',
            text: ['Safe. Nobody can score from there.', '*Get up fast*, back to the middle.', 'Next ball is coming.'],
            tags: { gk: 'GET UP!' }, timing: { move: 2.2 },
            moves: [{ id: 'gk', to: C, start: 0.1, end: 0.8 }, { id: 'A', to: [50, 44], start: 0.2, end: 1, arrow: false }],
          },
          rt({ timing: { move: 1.2 }, ball: { give: 's2' }, moves: [{ id: 's2', to: [55, 33] }] }),
          rt({ timing: { move: 1.5 }, passes: [{ to: 'gk', start: 0.05, end: 0.45 }], moves: [{ id: 'gk', to: DR, start: 0.1, end: 0.43, ease: 'out' }, { id: 'A', to: [52, 56], start: 0.15, end: 0.95 }] }),
          rt({ timing: { move: 2, hold: 1 }, ball: { to: [85, 66], start: 0, end: 0.4 }, moves: [{ id: 'gk', to: C, start: 0.45, end: 1 }] }),
        ],
        summary: ['Can\'t hold it? *Strong arms, strong hands*.', 'Push it *away from goal*, into the safe zone.', '*Never back into* the following striker.', '*Get up fast* for the next one.'],
      }),

      // ---------------- 3: second save ----------------
      Object.assign({}, common, {
        id: 'second-save',
        video: 'videos/gk-diving-3-second-save.mp4',
        kicker: 'Clip 3 · keeper v 2',
        title: 'Get Up, Second Save',
        tagline: 'The rebound is a new shot. Be set for it.',
        intro: ['A shooter and an attacker *following in*.', 'Save, push it wide, *get up*.', 'Cover the *near post* and save again.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: C[0], y: C[1] },
          { id: 's1', team: 'a', x: 50, y: 32 },
          { id: 'A', team: 'a', label: 'ST', x: 38, y: 44 },
        ],
        ball: { owner: 's1' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['A shooter in the middle.', 'An attacker ready to *follow in*.', 'If he gets the rebound, he shoots.'],
            tags: { gk: 'READY', A: 'FOLLOW UP' },
          },
          {
            title: 'FIRST SAVE',
            text: ['*Set*, step, dive.', 'The attacker *follows in* as the shot goes.'],
            tags: { gk: 'DIVE', A: 'FOLLOW UP' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', start: 0.05, end: 0.45 }],
            moves: [{ id: 'gk', to: DL, start: 0.1, end: 0.43, ease: 'out' }, { id: 'A', to: [34, 52], start: 0.15, end: 0.95 }],
          },
          {
            title: 'PUSH IT WIDE',
            text: ['Can\'t hold it: *strong arms and hands*, push it *wide*.', 'Away from goal, *not back into him*.', 'He has to chase it. The angle is *tight*.'],
            tags: { gk: 'PUSH IT WIDE', A: 'POUNCE' }, timing: { move: 1.8 },
            ball: { to: [18, 60], start: 0, end: 0.5 },
            moves: [{ id: 'A', to: [20, 57], start: 0.3, end: 1 }],
          },
          {
            title: 'GET UP: NEAR POST',
            text: ['*Get up fast*, feet first.', 'New ball line: the angle is tight, so *cover the near post*.', 'Big and *set* before he shoots.'],
            tags: { gk: 'GET UP!' }, timing: { move: 1.8 },
            shot: aimFor([20, 59]),
            ball: { pass: 'A', start: 0, end: 0.3 },
            moves: [{ id: 'gk', to: onArc([20, 59]), start: 0.05, end: 0.75, ease: 'out' }],
          },
          {
            title: 'SECOND SAVE',
            text: ['*Set*, body behind the ball.', 'This time *hold on to it*.'],
            tags: { gk: 'SAVE' }, timing: { move: 1.6 },
            passes: [{ to: 'gk', start: 0.05, end: 0.4 }],
          },
          rt({ timing: { move: 2.6 }, passes: [{ to: 's1', start: 0, end: 0.5 }], moves: [{ id: 'gk', to: C, start: 0.1, end: 0.7 }, { id: 'A', to: [62, 44], start: 0, end: 1 }] }),
          rt({ timing: { move: 1.5 }, passes: [{ to: 'gk', start: 0.05, end: 0.45 }], moves: [{ id: 'gk', to: DR, start: 0.1, end: 0.43, ease: 'out' }, { id: 'A', to: [66, 52], start: 0.15, end: 0.95 }] }),
          rt({ timing: { move: 1.4 }, ball: { to: [82, 60], start: 0, end: 0.5 }, moves: [{ id: 'A', to: [80, 57], start: 0.3, end: 1 }] }),
          rt({ timing: { move: 1.4 }, ball: { pass: 'A', start: 0, end: 0.3 }, moves: [{ id: 'gk', to: onArc([80, 59]), start: 0.05, end: 0.75, ease: 'out' }] }),
          rt({ timing: { move: 1.3, hold: 1 }, passes: [{ to: 'gk', start: 0.05, end: 0.45 }] }),
        ],
        summary: ['A save is never the end: *expect the rebound*.', '*Strong hands*: push it wide, away from him. *Get up fast*.', 'Tight angle: *cover the near post*.', '*Set* again before the second shot.'],
      }),
    ],
  });
})();
