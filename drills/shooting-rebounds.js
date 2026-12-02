/*
 * SESSION (DRAFT): Shooting and Rebounds (Attacking · technical)
 * From the owner's own plan "Shooting and rebound drill" (U8+).
 *
 * Four front cones (1 to 4) and four back cones (5 to 8) for waiting players. Two pairs: cones 1 & 3, cones 2 & 4.
 * Pair 1: pass 1 (1 to 3), good first touch, shot; the passer follows in for the rebound. Out the way.
 * Pair 2: pass 2 (longer, 2 to the winger at 4). Winger crosses or shoots depending on the pass and touch; the other player
 *   shoots if the cross comes in, or follows in for the rebound if the winger shoots. Out the way.
 * Then the next four step up from the back cones. Rotate roles and cones so everyone does every job.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). Goal at the top.
 */
(function () {
  // cones (front 1-4, back 5-8) and the spot a player stands beside each one
  const CONES = { 1: [16, 30], 2: [34, 42], 3: [56, 42], 4: [82, 30], 5: [16, 60], 6: [34, 60], 7: [56, 60], 8: [82, 60] };
  const F = { 1: [19, 31.5], 2: [37, 43.5], 3: [59, 43.5], 4: [85, 31.5] };          // front spots
  const B = { 5: [19, 61.5], 6: [37, 61.5], 7: [59, 61.5], 8: [85, 61.5] };          // back cone (next in)
  const S = { 5: [19, 68], 6: [37, 68], 7: [59, 68], 8: [85, 68] };                  // behind them (back of the queue)
  const GK = [50, 4.5];

  const players = [
    { id: 'gk', team: 'k', label: 'GK', x: GK[0], y: GK[1] },
    { id: 'p1', team: 'a', x: F[1][0], y: F[1][1], ball: true },
    { id: 'p2', team: 'a', x: F[2][0], y: F[2][1], ball: true },
    { id: 'p3', team: 'a', x: F[3][0], y: F[3][1] },
    { id: 'p4', team: 'a', x: F[4][0], y: F[4][1] },
    { id: 'w5', team: 'a', x: B[5][0], y: B[5][1], ball: true },
    { id: 'w6', team: 'a', x: B[6][0], y: B[6][1], ball: true },
    { id: 'w7', team: 'a', x: B[7][0], y: B[7][1] },
    { id: 'w8', team: 'a', x: B[8][0], y: B[8][1] },
  ];

  // ---- pair 1 (cones 1 & 3): pass, first touch, shot. The passer follows in as the shot travels.
  function pair1(p, s, rebound) {
    const steps = [
      {
        title: 'PASS 1', text: ['*Nice pass* from cone 1 to cone 3.', 'Along the ground, *nice weight*.'],
        tags: { [p]: 'NICE WEIGHT', [s]: 'OPEN UP' }, timing: { move: 2.2 },
        passes: [{ to: s, start: 0.05, end: 0.7 }],
      },
      {
        title: 'GOOD FIRST TOUCH', text: ['*First touch* out of your feet...', '...*towards goal*, ready to shoot.', 'Passer: *ready* to follow it in.'],
        tags: { [s]: 'FIRST TOUCH', [p]: 'READY' }, timing: { move: 1.6 },
        moves: [{ id: s, to: [54, 34], end: 0.8, arrow: false }],
      },
      rebound ? {
        title: 'SHOOT, FOLLOW IT IN', text: ['*Shoot*: hit the target.', 'As the ball travels, the passer *follows it in*.', 'The keeper *saves* it...'],
        tags: { [s]: 'SHOOT', [p]: 'FOLLOW UP', gk: 'SAVE' }, shot: [48.5, -2], timing: { move: 2.6 },
        ball: { pass: 'gk', start: 0.05, end: 0.35 },
        moves: [
          { id: 'gk', to: [47.5, 5.5], start: 0.1, end: 0.35, arrow: false },
          { id: p, path: [[30, 22], [43, 13]], start: 0.05, end: 1, ease: 'linear' },
        ],
      } : {
        title: 'SHOOT, FOLLOW IT IN', text: ['*Shoot*: hit the target.', 'As the ball travels, the passer *follows it in*.'],
        tags: { [s]: 'SHOOT', [p]: 'FOLLOW UP' }, shot: [48.5, -2], timing: { move: 2.4 },
        ball: { to: [48.5, -2.5], start: 0.05, end: 0.35 },
        moves: [
          { id: 'gk', to: [53, 5], start: 0.1, end: 0.4, arrow: false },
          { id: p, path: [[30, 22], [43, 13]], start: 0.05, end: 1, ease: 'linear' },
        ],
      },
    ];
    if (rebound) {
      steps.push(
        {
          title: 'REBOUND', text: ['...it *drops loose*.', 'The passer is *there first*.'],
          tags: { [p]: 'REBOUND' }, timing: { move: 1.4 },
          passes: [{ to: p, start: 0, end: 0.5 }],
          moves: [{ id: p, to: [45, 11], end: 0.5, arrow: false }],
        },
        {
          title: 'SCORE', text: ['*Tuck it away*.'],
          tags: { [p]: 'SCORE' }, shot: [51.5, -2], timing: { move: 1.4 },
          ball: { to: [51.5, -2.5], start: 0.05, end: 0.4 },
          moves: [{ id: 'gk', to: [46, 6], start: 0.1, end: 0.4, arrow: false }],
        },
      );
    }
    return steps;
  }

  // ---- pair 2 (cones 2 & 4): longer pass down the line, touch down the line, cross; partner moves onto the cross
  function pair2(q, w) {
    return [
      {
        title: 'PASS 2', text: ['A *longer pass* from cone 2...', '...into the winger\'s path, *down the line*.'],
        tags: { [q]: 'LONG PASS', [w]: 'RUN ONTO IT' }, timing: { move: 2.8 },
        passes: [{ to: w, start: 0.1, end: 0.65 }],
        moves: [
          { id: w, to: [85, 20], start: 0.05, end: 0.7 },
          { id: q, to: [43, 31], start: 0.55, end: 1, ease: 'in' },
        ],
      },
      {
        title: 'TOUCH DOWN THE LINE', text: ['Good touch *down the line*.', 'Partner *times it*: don\'t get ahead of the ball.', 'Under-hit pass, or touch goes inside? *Shoot*, and partner follows in.'],
        tags: { [w]: 'FIRST TOUCH', [q]: 'TIME IT' }, timing: { move: 2 },
        moves: [
          { id: w, to: [84, 11], end: 0.8, arrow: false },
          { id: q, to: [45, 24], end: 1, ease: 'linear' },
          { id: 'gk', to: [54, 5], start: 0.3, end: 0.8, arrow: false },
        ],
      },
      {
        title: 'CROSS', text: ['Winger *crosses* it in...', '...partner *moves onto it* as it comes.'],
        tags: { [w]: 'CROSS', [q]: 'RUN ONTO IT' }, timing: { move: 2 },
        passes: [{ to: q, start: 0.2, end: 0.75 }],
        moves: [{ id: q, to: [50, 13], start: 0.1, end: 0.75, ease: 'linear' }],
      },
      {
        title: 'SHOOT', text: ['*First time*, on target.'],
        tags: { [q]: 'SHOOT' }, shot: [47.5, -2], timing: { move: 1.4 },
        ball: { to: [47.5, -2.5], start: 0.05, end: 0.35 },
        moves: [{ id: 'gk', to: [55, 5], start: 0.1, end: 0.4, arrow: false }],
      },
    ];
  }

  // out the way: away from goal on your side, back to your own cone
  const exit1 = (p, s, toP, toS) => ({
    title: 'OUT THE WAY', text: ['*Out the way*: away from goal...', '...on *your side* of the pitch.', 'Back to *your cone*. Then pair 2 goes.'],
    tags: { [p]: 'OUT THE WAY', [s]: 'OUT THE WAY' }, timing: { move: 3 },
    moves: [
      { id: p, path: [[28, 14], [6, 24], [6, 62], toP], end: 1, ease: 'linear' },
      { id: s, path: [[66, 40], [68, 54], [66, 68], toS], start: 0.05, end: 1, ease: 'linear' },
    ],
  });

  // the same steps played straight through at match speed (no arrows or labels)
  function realTime(steps, text) {
    const out = steps.map(st => {
      const c = {
        title: 'IN REAL TIME', text, noArrows: true,
        timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: Math.max(0.9, (st.timing && st.timing.move || 2) * 0.6) },
      };
      if (st.moves) c.moves = st.moves.map(m => Object.assign({}, m, { arrow: false }));
      if (st.passes) c.passes = st.passes;
      if (st.ball) c.ball = st.ball;
      return c;
    });
    out[out.length - 1].timing.hold = 2;
    return out;
  }

  const reset = {
    title: 'RESET', text: ['Pair 2: *out the way*, back to your cone.', 'The *next four* step up.', '*Rotate* roles and cones each go.'],
    tags: { p2: 'OUT THE WAY', p4: 'OUT THE WAY', w5: 'STEP UP', w6: 'STEP UP', w7: 'STEP UP', w8: 'STEP UP' }, timing: { move: 3.4 },
    ball: { give: 'w5' },
    moves: [
      { id: 'p2', path: [[46, 22], [47, 54], B[6]], end: 1, ease: 'linear' },
      { id: 'p4', path: [[94, 20], [94, 54], B[8]], start: 0.05, end: 1, ease: 'linear' },
      { id: 'w5', to: F[1], start: 0.3, end: 0.8 }, { id: 'w6', to: F[2], start: 0.3, end: 0.8 },
      { id: 'w7', to: F[3], start: 0.3, end: 0.8 }, { id: 'w8', to: F[4], start: 0.3, end: 0.8 },
      { id: 'p1', to: B[5], start: 0.55, end: 0.9, arrow: false }, { id: 'p3', to: B[7], start: 0.55, end: 0.9, arrow: false },
    ],
  };
  const pair2Go = Object.assign({}, pair2('p2', 'p4')[0], { ball: { give: 'p2' } });
  const explain = [{ title: 'THE SET-UP', text: ['*Front cones* 1 to 4: two pairs.', 'Pair 1: cones *1 & 3*. Pair 2: cones *2 & 4*.', '*Back cones*: wait your turn.'] }]
    .concat(pair1('p1', 'p3', true), [exit1('p1', 'p3', S[5], S[7]), pair2Go], pair2('p2', 'p4').slice(1), [reset]);

  // next four in real time: pair 1, out the way, pair 2, out the way
  const rtPair2Go = Object.assign({}, pair2('w6', 'w8')[0], { ball: { give: 'w6' } });
  const rtExit2 = {
    timing: { move: 3 },
    moves: [
      { id: 'w6', path: [[46, 22], [47, 58], S[6]], end: 1, ease: 'linear' },
      { id: 'w8', path: [[94, 20], [94, 60], S[8]], start: 0.05, end: 1, ease: 'linear' },
    ],
  };
  const rt = realTime(pair1('w5', 'w7', false).concat([exit1('w5', 'w7', S[5], S[7]), rtPair2Go], pair2('w6', 'w8').slice(1), [rtExit2]),
    ['Now *in real time*.', 'Pair 1, *out the way*...', '...then pair 2. Then *reset*.']);

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'shooting-rebounds',
    draft: true,
    title: 'Shooting and Rebounds',
    subtitle: 'Pass, touch, shoot, and always follow it in',
    type: 'Technical',
    category: 'attacking',
    topics: ['Shooting', 'Crossing', 'Passing'],
    squad: [8, 12],
    thumb: 'assets/thumbs/shooting-rebounds.jpg',
    summary: 'Pair 1 (cones 1 & 3): pass, first touch, shot, and the passer follows it in for the rebound. Out the way, then pair 2 (cones 2 & 4): a longer pass down the line and the winger crosses for the partner. Then the next four step up. Rotate so everyone does every job.',
    keyPhrase: 'Shoot, then follow it in',
    ages: { from: 8 },

    cards: [
      {
        title: 'Pass, touch, shoot',
        lead: 'A *nice pass*, a *good first touch*, then *hit the target*.',
        columns: [
          { heading: 'The pass', items: ['Along the ground, *nice weight*', 'Longer pass to the winger: *into their path*'] },
          { heading: 'The touch and shot', items: ['First touch *out of your feet*, towards goal', 'Shots *on target*: make the keeper work'] },
        ],
        phrase: { big: 'SHOOT, THEN FOLLOW IT IN', small: 'Someone is always ready for the rebound' },
      },
      {
        title: 'Cross or shoot?',
        lead: 'The winger decides from the *pass and the touch*.',
        columns: [
          { heading: 'Winger', items: ['Ideally a touch *down the line*: *cross* it in', 'Pass under-hit, or touch takes you inside: *shoot*'] },
          { heading: 'Partner', items: ['Cross coming: *attack it*, shoot first time', 'Winger shoots: *follow it in* for the rebound', 'Then *out the way*: away from goal, back to your cone'] },
        ],
        phrase: { big: 'CROSS OR SHOOT?', small: 'The pass and the touch decide' },
      },
    ],
    keywords: [
      { word: 'Rebound', meaning: 'The ball bouncing back off the keeper or the post after a shot.' },
      { word: 'Follow it in', meaning: 'Run in after the shot, ready to score if it comes loose.' },
      { word: 'Winger', meaning: 'The player out wide (cone 4) who crosses or shoots.' },
    ],
    training: {
      area: 'Edge of the box and a goal (adjust the distances for age)',
      players: '8 or more (two pairs at the front cones, the rest waiting) + a keeper',
      equipment: '8 cones, a goal, a ball for each passer',
      setup: [
        'Front cones 1 to 4, back cones 5 to 8 behind them for waiting players.',
        'Pair 1 (cones 1 & 3): pass, touch, shoot; the passer follows it in. Out the way.',
        'Pair 2 (cones 2 & 4): longer pass to the winger, who crosses or shoots. Partner finishes or follows in. Out the way.',
        'Next four step up. Rotate roles and cones so everyone does every job.',
      ],
    },
    questions: [
      'Where should your first touch go before you shoot?',
      'Winger: when do you cross and when do you shoot?',
      'Why do we follow every shot in?',
      'Where do you go once you have had your go?',
    ],

    clips: [
      {
        id: 'shooting-rebounds',
        video: 'videos/shooting-rebounds-1.mp4',
        kicker: 'The drill',
        title: 'Shoot and Follow It In',
        tagline: 'Pair 1, out the way, pair 2, then reset',
        intro: ['Pair 1: pass, touch, *shoot*. Passer *follows it in*.', 'Pair 2: longer pass, winger *crosses*.', '*Out the way*, then the next four go.'],
        plain: true,
        turnToPass: true,
        goals: [[50, 'top']],
        goalScale: 1.8,
        cones: Object.keys(CONES).map(k => ({ at: CONES[k], label: k })),
        facing: { a: -1, k: 1 },
        legendTeams: [{ label: 'Players', color: '#2fbf7f' }, { label: 'Keeper', color: '#2b2b2b' }],
        keyPhrase: { big: 'SHOOT, THEN FOLLOW IT IN', small: 'On target, and someone is always ready for the rebound' },
        players,
        ball: { owner: 'p1' },
        steps: explain.concat(rt),
        summary: ['*Nice pass*, good *first touch*, shot on target.', 'Follow it in *as the ball travels*.', '*Out the way*, back to your cone.'],
      },
    ],
  });
})();
