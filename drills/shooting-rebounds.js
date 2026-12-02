/*
 * SESSION (DRAFT): Shooting and Rebounds (Attacking · technical)
 * From the owner's own plan "Shooting and rebound drill" (U8+).
 *
 * Four front cones (1 to 4) and four back cones (5 to 8) for waiting players. Two pairs: cones 1 & 3, cones 2 & 4.
 * Pair 1: pass 1 (1 to 3), good first touch, shot; the passer follows in for the rebound. Out the way.
 * Pair 2: pass 2 (longer, 2 to the winger at 4). Winger crosses or shoots depending on the pass and touch; the other player
 *   shoots if the cross comes in, or follows in for the rebound if the winger shoots. Out the way.
 * Then the next four step up from the back cones. Rotate roles and cones so everyone does every job
 *   (guess: join a different back cone each time: 1 → 6, 3 → 5, 2 → 8, 4 → 7).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). Goal at the top.
 */
(function () {
  // cones (front 1-4, back 5-8) and the spot a player stands beside each one
  const CONES = { 1: [22, 32], 2: [36, 40], 3: [52, 42], 4: [77, 28], 5: [22, 56], 6: [36, 60], 7: [52, 62], 8: [77, 56] };
  const F = { 1: [25, 33.5], 2: [39, 41.5], 3: [55, 43.5], 4: [80, 29.5] };          // front spots
  const B = { 5: [25, 57.5], 6: [39, 61.5], 7: [55, 63.5], 8: [80, 57.5] };          // back cone (first in the queue)
  const S = { 5: [25, 64], 6: [39, 68], 7: [55, 70], 8: [80, 64] };                  // behind them (joining the queue)
  const GK = [50, 4.5];

  const common = {
    plain: true,
    turnToPass: true,
    goals: [[50, 'top']],
    goalScale: 1.8,
    cones: Object.keys(CONES).map(k => ({ at: CONES[k], label: k })),
    facing: { a: -1, k: 1 },
    legendTeams: [{ label: 'Players', color: '#2fbf7f' }, { label: 'Keeper', color: '#2b2b2b' }],
    keyPhrase: { big: 'SHOOT, THEN FOLLOW IT IN', small: 'On target, and someone is always ready for the rebound' },
  };

  // who stands where at the start of every clip
  function players(dimIds) {
    const dim = id => (dimIds || []).includes(id);
    return [
      { id: 'gk', team: 'k', label: 'GK', x: GK[0], y: GK[1] },
      { id: 'p1', team: 'a', x: F[1][0], y: F[1][1], ball: true, dim: dim('p1') },
      { id: 'p2', team: 'a', x: F[2][0], y: F[2][1], ball: true, dim: dim('p2') },
      { id: 'p3', team: 'a', x: F[3][0], y: F[3][1], dim: dim('p3') },
      { id: 'p4', team: 'a', x: F[4][0], y: F[4][1], dim: dim('p4') },
      { id: 'w5', team: 'a', x: B[5][0], y: B[5][1], ball: true, dim: dim('w5') },
      { id: 'w6', team: 'a', x: B[6][0], y: B[6][1], ball: true, dim: dim('w6') },
      { id: 'w7', team: 'a', x: B[7][0], y: B[7][1], dim: dim('w7') },
      { id: 'w8', team: 'a', x: B[8][0], y: B[8][1], dim: dim('w8') },
    ];
  }

  // ---- pair 1 (cones 1 & 3): pass, first touch, shot; passer follows in. rebound = true: saved, passer scores the rebound
  function pair1(p, s, rebound) {
    const steps = [
      {
        title: 'PASS 1', text: ['*Nice pass* from cone 1 to cone 3.', 'Along the ground, *nice weight*.', 'Then *follow it in*.'],
        tags: { p: 'NICE WEIGHT', s: 'OPEN UP' }, timing: { move: 2.6 },
        passes: [{ to: s, start: 0.05, end: 0.5 }],
        moves: [{ id: p, path: [[32, 25], [40, 18]], start: 0.45, end: 1, ease: 'in' }],
      },
      {
        title: 'GOOD FIRST TOUCH', text: ['*First touch* out of your feet...', '...*towards goal*, ready to shoot.'],
        tags: { s: 'FIRST TOUCH', p: 'FOLLOW UP' }, timing: { move: 1.8 },
        moves: [
          { id: s, to: [53, 34], end: 0.8, arrow: false },
          { id: p, to: [43, 14], end: 1, ease: 'linear' },
        ],
      },
      rebound ? {
        title: 'SHOOT', text: ['*Shoot*: hit the target.', 'The keeper *saves* it...'],
        tags: { s: 'SHOOT', gk: 'SAVE' }, shot: [48.5, -2], timing: { move: 1.8 },
        ball: { pass: 'gk', start: 0.1, end: 0.45 },
        moves: [
          { id: 'gk', to: [47.5, 5.5], start: 0.15, end: 0.45, arrow: false },
          { id: p, to: [44, 12], end: 0.8, arrow: false },
        ],
      } : {
        title: 'SHOOT', text: ['*Shoot*: hit the target.'],
        tags: { s: 'SHOOT', p: 'FOLLOW UP' }, shot: [48.5, -2], timing: { move: 1.8 },
        ball: { to: [48.5, -2.5], start: 0.1, end: 0.45 },
        moves: [
          { id: 'gk', to: [53, 5], start: 0.2, end: 0.5, arrow: false },
          { id: p, to: [44, 12], end: 0.8, arrow: false },
        ],
      },
    ];
    if (rebound) {
      steps.push(
        {
          title: 'REBOUND', text: ['...and it *drops loose*.', 'The passer has *followed it in*.'],
          tags: { p: 'REBOUND' }, timing: { move: 1.4 },
          passes: [{ to: p, start: 0, end: 0.5 }],
          moves: [{ id: p, to: [45, 11], end: 0.5, arrow: false }],
        },
        {
          title: 'SCORE', text: ['*Tuck it away*.'],
          tags: { p: 'SCORE' }, shot: [51.5, -2], timing: { move: 1.4 },
          ball: { to: [51.5, -2.5], start: 0.05, end: 0.4 },
          moves: [{ id: 'gk', to: [46, 6], start: 0.1, end: 0.4, arrow: false }],
        },
      );
    }
    return steps;
  }

  // ---- pair 2 (cones 2 & 4): longer pass to the winger; cross = partner finishes, shot = partner follows in for the rebound
  function pair2(q, w, cross) {
    const steps = [];
    if (cross) {
      steps.push(
        {
          title: 'PASS 2', text: ['A *longer pass* from cone 2...', '...into the winger\'s path, *down the line*.'],
          tags: { q: 'LONG PASS', w: 'RUN ONTO IT' }, timing: { move: 2.8 },
          passes: [{ to: w, start: 0.1, end: 0.65 }],
          moves: [
            { id: w, to: [80, 19], start: 0.05, end: 0.7 },
            { id: q, path: [[44, 32], [47, 24]], start: 0.45, end: 1, ease: 'in' },
          ],
        },
        {
          title: 'GOOD TOUCH', text: ['A good touch *down the line*.', 'Partner *gets into the box*.'],
          tags: { w: 'FIRST TOUCH', q: 'IN THE BOX' }, timing: { move: 1.8 },
          moves: [
            { id: w, to: [79, 12], end: 0.8, arrow: false },
            { id: q, to: [49, 17], end: 1, ease: 'linear' },
            { id: 'gk', to: [53, 5], start: 0.3, end: 0.8, arrow: false },
          ],
        },
        {
          title: 'CROSS', text: ['Winger *crosses* it in...', '...partner *attacks the ball*.'],
          tags: { w: 'CROSS', q: 'FIRST TIME' }, timing: { move: 1.8 },
          passes: [{ to: q, start: 0.15, end: 0.65 }],
          moves: [{ id: q, to: [51, 12], end: 0.65, arrow: false }],
        },
        {
          title: 'SHOOT', text: ['*First time*, on target.'],
          tags: { q: 'SHOOT' }, shot: [48, -2], timing: { move: 1.4 },
          ball: { to: [48, -2.5], start: 0.05, end: 0.35 },
          moves: [{ id: 'gk', to: [55, 5], start: 0.1, end: 0.4, arrow: false }],
        },
      );
    } else {
      steps.push(
        {
          title: 'PASS 2', text: ['A *longer pass* from cone 2...', '...the winger takes it *coming inside*.'],
          tags: { q: 'LONG PASS', w: 'RUN ONTO IT' }, timing: { move: 2.8 },
          passes: [{ to: w, start: 0.1, end: 0.65 }],
          moves: [
            { id: w, to: [76, 23], start: 0.05, end: 0.7 },
            { id: q, path: [[44, 32], [46, 24]], start: 0.45, end: 1, ease: 'in' },
          ],
        },
        {
          title: 'TOUCH INSIDE', text: ['Touch takes the winger *towards goal*...', '...so the winger *shoots*.', 'Partner *follows in*.'],
          tags: { w: 'FIRST TOUCH', q: 'FOLLOW UP' }, timing: { move: 1.8 },
          moves: [
            { id: w, to: [68, 18], end: 0.8, arrow: false },
            { id: q, to: [47, 15], end: 1, ease: 'linear' },
            { id: 'gk', to: [52.5, 5], start: 0.3, end: 0.8, arrow: false },
          ],
        },
        {
          title: 'SHOOT', text: ['Winger *shoots*: on target.', 'The keeper *saves* it...'],
          tags: { w: 'SHOOT', gk: 'SAVE' }, shot: [49, -2], timing: { move: 1.8 },
          ball: { pass: 'gk', start: 0.1, end: 0.45 },
          moves: [
            { id: 'gk', to: [50.5, 5.5], start: 0.15, end: 0.45, arrow: false },
            { id: q, to: [46, 12], end: 0.8, arrow: false },
          ],
        },
        {
          title: 'REBOUND', text: ['...it *drops loose*.', 'Partner is *there first*.'],
          tags: { q: 'REBOUND' }, timing: { move: 1.4 },
          passes: [{ to: q, start: 0, end: 0.5 }],
          moves: [{ id: q, to: [46, 11], end: 0.5, arrow: false }],
        },
        {
          title: 'SCORE', text: ['*Tuck it away*.'],
          tags: { q: 'SCORE' }, shot: [48, -2], timing: { move: 1.4 },
          ball: { to: [48, -2.5], start: 0.05, end: 0.4 },
          moves: [{ id: 'gk', to: [53.5, 6], start: 0.1, end: 0.4, arrow: false }],
        },
      );
    }
    return steps;
  }

  // swap the placeholder ids (p, s, q, w) in tags for the real players
  function bind(steps, map) {
    return steps.map(st => {
      const c = Object.assign({}, st);
      if (st.tags) { c.tags = {}; Object.keys(st.tags).forEach(k => { c.tags[map[k] || k] = st.tags[k]; }); }
      return c;
    });
  }

  // the same steps played straight through at match speed (no arrows or labels)
  const RT_TEXT = ['Now *in real time*.', 'Shoot, *follow it in*...', '...then *out the way*.'];
  function realTime(steps, text) {
    const out = steps.map(st => {
      const c = {
        title: 'IN REAL TIME', text: text || RT_TEXT, noArrows: true,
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

  // out the way round the outside, join a different back cone; the next players step up
  function exitPair1(p, s, next) {
    const st = {
      title: 'OUT THE WAY', text: ['*Out the way* round the outside.', 'Join a *different* back cone.', 'Next pair *steps up*.'],
      tags: { [s]: 'OUT THE WAY', [p]: 'OUT THE WAY' }, timing: { move: 3.2 },
      moves: [
        { id: p, path: [[24, 9], [8, 22], [8, 62], [20, 72], S[6]], end: 1, ease: 'linear' },
        { id: s, path: [[44, 24], [12, 24], [12, 52], S[5]], start: 0.05, end: 1, ease: 'linear' },
      ],
    };
    if (next) {
      st.ball = { give: next[0] };
      st.tags[next[0]] = 'STEP UP'; st.tags[next[1]] = 'STEP UP';
      st.moves.push({ id: next[0], to: F[1], start: 0.35, end: 0.9 }, { id: next[1], to: F[3], start: 0.35, end: 0.9 });
    }
    return st;
  }
  function exitPair2(q, w, next) {
    const st = {
      title: 'OUT THE WAY', text: ['*Out the way* round the outside.', 'Join a *different* back cone.', 'Next pair *steps up*.'],
      tags: { [q]: 'OUT THE WAY', [w]: 'OUT THE WAY' }, timing: { move: 3.2 },
      moves: [
        { id: q, path: [[66, 8], [90, 14], [90, 50], S[8]], end: 1, ease: 'linear' },
        { id: w, path: [[94, 20], [94, 66], [72, 73], S[7]], start: 0.05, end: 1, ease: 'linear' },
      ],
    };
    if (next) {
      st.ball = { give: next[0] };
      st.tags[next[0]] = 'STEP UP'; st.tags[next[1]] = 'STEP UP';
      st.moves.push({ id: next[0], to: F[2], start: 0.35, end: 0.9 }, { id: next[1], to: F[4], start: 0.35, end: 0.9 });
    }
    return st;
  }

  const SETUP1 = { title: 'THE SET-UP', text: ['*Front cones* 1 to 4: two pairs.', 'Cones *1 & 3*, cones *2 & 4*.', '*Back cones*: wait your turn.'] };

  // clip 1: pair 1
  const c1 = bind(pair1('p1', 'p3', true), { p: 'p1', s: 'p3' });
  const c1rt = realTime(bind(pair1('w5', 'w7', false), {}));
  // clip 2: pair 2, the cross
  const c2 = bind(pair2('p2', 'p4', true), { q: 'p2', w: 'p4' });
  const c2rt = realTime(bind(pair2('w6', 'w8', true), {}), ['Now *in real time*.', 'Good pass, good touch, *cross*...', '...partner *finishes*.']);
  // clip 3: pair 2, the winger shoots
  const c3 = bind(pair2('p2', 'p4', false), { q: 'p2', w: 'p4' });
  const c3rt = realTime(bind(pair2('w6', 'w8', false), {}), ['Now *in real time*.', 'Winger *shoots*...', '...partner *follows it in*.']);
  // clip 4: the whole go, then the next four in real time
  const g1 = bind(pair1('p1', 'p3', false), { p: 'p1', s: 'p3' });
  const g2 = bind(pair2('p2', 'p4', true), { q: 'p2', w: 'p4' });
  const nextFour = {
    title: 'NEXT FOUR', text: ['Both pairs *out the way*.', 'The *next four* step up.', 'Back cones are full again.'],
    tags: { w5: 'STEP UP', w6: 'STEP UP', w7: 'STEP UP', w8: 'STEP UP' }, timing: { move: 3.2 },
    ball: { give: 'w5' },
    moves: [
      { id: 'p2', path: [[66, 8], [90, 14], [90, 46], B[8]], end: 1, ease: 'linear', arrow: false },
      { id: 'p4', path: [[94, 20], [94, 66], [70, 70], B[7]], start: 0.05, end: 1, ease: 'linear', arrow: false },
      { id: 'p1', to: B[6], start: 0.55, end: 0.9, arrow: false }, { id: 'p3', to: B[5], start: 0.55, end: 0.9, arrow: false },
      { id: 'w5', to: F[1], start: 0.3, end: 0.85 }, { id: 'w6', to: F[2], start: 0.3, end: 0.85 },
      { id: 'w7', to: F[3], start: 0.3, end: 0.85 }, { id: 'w8', to: F[4], start: 0.3, end: 0.85 },
    ],
  };
  const exit1Flow = Object.assign(exitPair1('p1', 'p3'), {
    title: 'PAIR 1 OUT, PAIR 2 GO', text: ['Pair 1: *out the way*.', 'Pair 2 goes *straight away*.'],
    tags: { p1: 'OUT THE WAY', p3: 'OUT THE WAY', p2: 'LONG PASS', p4: 'RUN ONTO IT' }, timing: { move: 3.2 },
  });
  // pair 2's pass happens while pair 1 clear out: merge the first pair-2 step into the exit
  exit1Flow.ball = { give: 'p2' };
  exit1Flow.passes = g2[0].passes.map(x => Object.assign({}, x, { start: 0.3, end: 0.75 }));
  exit1Flow.moves = exit1Flow.moves.concat(g2[0].moves.map(m => Object.assign({}, m, { start: (m.start || 0) * 0.5 + 0.3, end: Math.min(1, (m.end || 1) * 0.6 + 0.35) })));
  const rotate = {
    title: 'ROTATE', text: ['Everyone joined a *different* cone.', 'Next go: a *different job*.', 'Pass, shoot, cross, *rebound*.'],
  };
  // next four in real time: pair 1 (shot saved, rebound), then pair 2 (winger shoots, rebound)
  const r1 = bind(pair1('w5', 'w7', true), {});
  const r2 = bind(pair2('w6', 'w8', false), {});
  const r1exit = exitPair1('w5', 'w7');
  // w5/w7 head back towards the back cones while w6 plays the long pass (spots are free: p1/p3 moved behind)
  r1exit.moves = [
    { id: 'w5', path: [[24, 9], [8, 22], [8, 62], [20, 72], [30, 73]], end: 1, ease: 'linear' },
    { id: 'w7', path: [[34, 26], [14, 30], [14, 50], [16, 70]], start: 0.05, end: 1, ease: 'linear' },
  ];
  r1exit.ball = { give: 'w6' };
  r1exit.passes = r2[0].passes.map(x => Object.assign({}, x, { start: 0.3, end: 0.75 }));
  r1exit.moves = r1exit.moves.concat(r2[0].moves.map(m => Object.assign({}, m, { start: (m.start || 0) * 0.5 + 0.3, end: Math.min(1, (m.end || 1) * 0.6 + 0.35) })));
  const c4rt = realTime(r1.concat([r1exit], r2.slice(1)), ['Now *in real time*.', 'The next four: pair 1...', '...then *straight away* pair 2.']);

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
    summary: 'Two pairs take turns: a pass, a good first touch and a shot, then a longer pass to a winger who crosses or shoots. Whoever is not shooting follows it in for the rebound, then out the way so the next four can go. Rotate so everyone does every job.',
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
          { heading: 'Winger', items: ['Touch *down the line*: *cross* it in', 'Touch *towards goal*: *shoot*'] },
          { heading: 'Partner', items: ['Cross coming: *attack it*, shoot first time', 'Winger shoots: *follow it in* for the rebound', 'Then *out the way* for the next four'] },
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
      Object.assign({}, common, {
        id: 'pass-touch-shoot',
        video: 'videos/shooting-rebounds-1.mp4',
        kicker: 'Clip 1',
        title: 'Pass, Touch, Shoot',
        tagline: 'Cones 1 & 3: shoot, and follow it in',
        intro: ['A *nice pass*, a *good first touch*...', '...and a shot *on target*.', 'The passer *follows it in* for the rebound.'],
        players: players(['p2', 'p4', 'w6', 'w8']),
        ball: { owner: 'p1' },
        steps: [SETUP1].concat(c1, [exitPair1('p1', 'p3', ['w5', 'w7'])], c1rt),
        summary: ['*Nice pass*, good *first touch*.', 'Shoot *on target*.', '*Follow it in*, then out the way.'],
      }),
      Object.assign({}, common, {
        id: 'wide-pass-cross',
        video: 'videos/shooting-rebounds-2.mp4',
        kicker: 'Clip 2',
        title: 'Wide Pass: Cross It',
        tagline: 'Cones 2 & 4: a longer pass to the winger',
        intro: ['A *longer pass* out to the winger.', 'Touch *down the line*: *cross* it in.', 'Partner *attacks the cross*.'],
        players: players(['p1', 'p3', 'w5', 'w7']),
        ball: { owner: 'p2' },
        steps: [SETUP1].concat(c2, [exitPair2('p2', 'p4', ['w6', 'w8'])], c2rt),
        summary: ['A *longer pass* into the winger\'s path.', 'Good touch down the line: *cross*.', 'Partner *finishes* first time.'],
      }),
      Object.assign({}, common, {
        id: 'wide-pass-shoot',
        video: 'videos/shooting-rebounds-3.mp4',
        kicker: 'Clip 3',
        title: 'Wide Pass: Winger Shoots',
        tagline: 'Touch towards goal? Shoot. Partner follows in',
        intro: ['The pass and touch take the winger *inside*.', 'So the winger *shoots*.', 'Partner *follows it in* for the rebound.'],
        players: players(['p1', 'p3', 'w5', 'w7']),
        ball: { owner: 'p2' },
        steps: [SETUP1].concat(c3, [exitPair2('p2', 'p4', ['w6', 'w8'])], c3rt),
        summary: ['The *pass and touch* decide.', 'Winger shoots *on target*.', 'Partner *follows it in*.'],
      }),
      Object.assign({}, common, {
        id: 'whole-go-rotate',
        video: 'videos/shooting-rebounds-4.mp4',
        kicker: 'Clip 4',
        title: 'The Whole Go',
        tagline: 'Both pairs, then the next four step up',
        intro: ['Pair 1, then *straight away* pair 2.', 'Out the way: the *next four* step up.', '*Rotate* so everyone does every job.'],
        players: players([]),
        ball: { owner: 'p1' },
        steps: [SETUP1].concat(g1, [exit1Flow], g2.slice(1), [nextFour, rotate], c4rt),
        summary: ['Pair 1, then *pair 2*.', '*Out the way*, next four step up.', '*Rotate*: try every job.'],
      }),
    ],
  });
})();
