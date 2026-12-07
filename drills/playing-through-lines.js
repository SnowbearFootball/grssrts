/*
 * SESSION (DRAFT): Playing Through the Lines (Attacking · passing)
 * From the owner's own session plan (U15+). draft: true keeps it off the site until approved (index.html?drafts#playing-through-lines).
 *
 * Full width of the final third (40 to 45 yds), laid sideways: start on the left, the striker on the right.
 * Three lines of cones 15 yds apart (a short central line, a wide line split in two, another short central line),
 * like the opposition's lines. Players: CB at the start (queue behind), a 6 between lines 1 and 2, a full-back each side,
 * a winger each side and an 8 between lines 2 and 3, a striker at the far end.
 * Clip 1 (as drawn): CB into the 6, out to the full-back, up the line to the winger, in to the striker. Alternate sides.
 * Clip 2: through the middle: CB into the 6, half turn, split the line into the 8, through the last line to the striker.
 * Follow your pass every time; the striker leaves the ball by the end cone and joins the queue.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  // Cone lines (x) and their cones (y)
  const L1 = 28, L2 = 50, L3 = 72;
  const CENTRAL = [29.5, 37.5, 45.5];
  const WIDE = [8, 15, 22, 53, 60, 67];

  // Fixed spots. m = false: the move goes down the bottom side; m = true: the top side (mirrored).
  const P = m => (x, y) => [x, m ? 75 - y : y];
  const S = {
    CB: [10, 37.5], SIX: [41, 37.5], EIGHT: [62, 37.5], ST: [91, 37.5],
    Q: [[5, 44], [5, 49.5]],
  };

  const base = {
    plain: true,
    turnToPass: true,
    goals: [],
    playerScale: 0.9,
    facing: { a: 'right' },
    cones: [{ at: [6, 37.5] }, { at: [97, 37.5] }]
      .concat(CENTRAL.map(y => ({ at: [L1, y] })))
      .concat(WIDE.map(y => ({ at: [L2, y] })))
      .concat(CENTRAL.map(y => ({ at: [L3, y] }))),
    dims: [
      { a: [S.CB[0], 73.5], b: [L1, 73.5], label: '15 yds' },
      { a: [L1, 73.5], b: [L2, 73.5], label: '15 yds' },
      { a: [L2, 73.5], b: [L3, 73.5], label: '15 yds' },
      { a: [L3, 73.5], b: [S.ST[0], 73.5], label: '15 yds' },
    ],
    legendTeams: [{ label: 'Players', color: '#2fbf7f' }],
    players: [
      { id: 'p1', team: 'a', x: S.CB[0], y: S.CB[1] },
      { id: 'p2', team: 'a', x: S.SIX[0], y: S.SIX[1] },
      { id: 'p3', team: 'a', x: 24, y: 64 },          // full-back, bottom
      { id: 'p4', team: 'a', x: 24, y: 11 },          // full-back, top
      { id: 'p5', team: 'a', x: 61, y: 64 },          // winger, bottom
      { id: 'p6', team: 'a', x: 61, y: 11 },          // winger, top
      { id: 'p7', team: 'a', x: S.EIGHT[0], y: S.EIGHT[1] },
      { id: 'p8', team: 'a', x: S.ST[0], y: S.ST[1] },
      { id: 'p9', team: 'a', x: S.Q[0][0], y: S.Q[0][1], ball: true, dim: true },
      { id: 'p10', team: 'a', x: S.Q[1][0], y: S.Q[1][1], ball: true, dim: true },
    ],
    ball: { owner: 'p1' },
    keyPhrase: { big: 'PLAY THROUGH', small: 'Find the gap, receive between the lines' },
  };

  const fast = mv => ({ stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: mv });

  // Turn a step into a real-time step: no arrows, no labels, the pass goes as the step starts and the step
  // ends as the ball arrives (runs squeezed into the same window), so the next pass follows straight on.
  function realTime(s, mv, rtText) {
    const b = s.passes && s.passes[0];
    if (b) {
      const s0 = b.start || 0, e0 = b.end != null ? b.end : 1;
      const map = t => Math.max(0, Math.min(1, (t - s0) / (e0 - s0) * 0.95));
      const re = o => Object.assign({}, o, { start: map(o.start || 0), end: Math.max(map(o.end != null ? o.end : 1), map(o.start || 0) + 0.2) });
      if (s.passes) s.passes = s.passes.map(re);
      if (s.ball && s.ball.to) s.ball = re(s.ball);
      s.moves = (s.moves || []).map(re);
    }
    s.moves = (s.moves || []).map(x => Object.assign({}, x, { arrow: false }));
    delete s.tags; delete s.timing;
    return Object.assign({ title: 'IN REAL TIME', text: rtText, noArrows: true, timing: fast(mv) }, s);
  }

  // The striker's jog back to the queue: round the side the ball went down, outside the cone lines.
  function backToQueue(m, from, y) {
    const p = P(m);
    return [p(from[0] - 6, y), p(30, y), m ? [8, 22] : [12, 54], m ? [2, 32] : [9, 52], S.Q[1]];
  }

  function makeStep(rt, txt, rtText) {
    return (title, k, s, mv) => rt ? realTime(s, mv, rtText) : Object.assign({ title, text: txt[k] || [] }, s);
  }

  function rotate(m, r, txt, rt, rtText, ballAt, back, firstMoves) {
    const step = makeStep(rt, txt, rtText);
    return step('FOLLOW YOUR PASS', 'rotate', {
      tags: { [firstMoves[0].id]: 'FOLLOW' },
      timing: { move: 3 },
      dim: { [r.Q1]: false },
      ball: { to: ballAt, start: 0, end: 0.25 },
      moves: firstMoves.concat([
        { id: r.E, path: back, start: 0.2, end: 1, arrow: false },
        { id: r.Q1, to: S.CB, start: 0.1, end: 0.6 },
        { id: r.Q2, to: S.Q[0], start: 0.2, end: 0.6, arrow: false },
      ]),
    }, 2.2);
  }

  // Clip 1: one go round the outside. r = { A: CB, B: 6, C: full-back, D: winger, E: striker, Q1, Q2 }.
  function outside(m, r, txt, opts) {
    const p = P(m), rt = !txt, step = makeStep(rt, txt, opts.rtText);
    const SIXr = p(38, 42), FBr = p(22, 61), FBspot = p(24, 64), Wr = p(60, 55.5), Wspot = p(61, 64), STr = p(88, 42);
    const steps = [];
    steps.push(step('INTO THE 6', 'six', Object.assign({
      tags: { [r.A]: 'FIRM', [r.B]: 'CHECK OFF' },
      face: { [r.B]: FBr },
      moves: [{ id: r.B, path: [p(44, 34.5), SIXr], start: 0, end: 0.5 }],
      passes: [{ to: r.B, start: 0.42, end: 0.8 }],
    }, opts.give ? { ball: { give: r.A }, dim: { [r.A]: false } } : {}), 1.0));

    steps.push(step('OUT TO THE FULL-BACK', 'fb', {
      tags: { [r.B]: 'BACK FOOT', [r.C]: 'SHOW SHORT' },
      face: { [r.C]: Wr },
      moves: [
        { id: r.C, to: FBr, start: 0, end: 0.55 },
        { id: r.A, path: [p(20, 41.5), p(30, 41.5)], start: 0.35, end: 1, arrow: false },
      ],
      passes: [{ to: r.C, start: 0.25, end: 0.7 }],
    }, 1.0));

    steps.push(step('UP THE LINE', 'up', {
      tags: { [r.C]: 'SPLIT', [r.D]: 'CHECK OFF' },
      face: { [r.D]: STr },
      moves: [
        { id: r.D, path: [p(64, 67), Wr], start: 0, end: 0.55 },
        { id: r.B, to: p(31, 54), start: 0.4, end: 1, arrow: false },
        { id: r.A, to: S.SIX, start: 0.35, end: 1, arrow: false },
      ],
      passes: [{ to: r.D, start: 0.42, end: 0.85 }],
    }, 1.1));

    steps.push(step('IN TO THE STRIKER', 'st', {
      tags: { [r.D]: 'NICE WEIGHT', [r.E]: 'TIME IT' },
      moves: [
        { id: r.E, path: [p(93, 33.5), STr], start: 0, end: 0.55 },
        { id: r.C, to: Wspot, start: 0.4, end: 1, arrow: false },
        { id: r.B, to: FBspot, start: 0.5, end: 1, arrow: false },
      ],
      passes: [{ to: r.E, start: 0.42, end: 0.85 }],
    }, 1.1));

    if (opts.rotate) {
      steps.push(rotate(m, r, txt, rt, opts.rtText, p(96, 45), backToQueue(m, STr, 50), [
        { id: r.D, to: S.ST, start: 0.05, end: 0.75 },
      ]));
    } else if (rt) steps[steps.length - 1].timing.hold = 2;
    return steps;
  }

  // Clip 2: one go through the middle. r = { A: CB, B: 6, C: 8, E: striker, Q1, Q2 }.
  function middle(m, r, txt, opts) {
    const p = P(m), rt = !txt, step = makeStep(rt, txt, opts.rtText);
    const SIXr = p(38, 42), EIGHTr = p(60, 35), STr = p(88, 31);
    const steps = [];
    steps.push(step('INTO THE 6', 'six', Object.assign({
      tags: { [r.A]: 'FIRM', [r.B]: 'HALF TURN' },
      face: { [r.B]: EIGHTr },
      moves: [{ id: r.B, path: [p(44, 34.5), SIXr], start: 0, end: 0.5 }],
      passes: [{ to: r.B, start: 0.42, end: 0.8 }],
    }, opts.give ? { ball: { give: r.A }, dim: { [r.A]: false } } : {}), 1.0));

    steps.push(step('SPLIT THE LINE', 'split', {
      tags: { [r.B]: 'SPLIT', [r.C]: 'CHECK OFF' },
      face: { [r.C]: STr },
      moves: [
        { id: r.C, path: [p(65, 40.5), EIGHTr], start: 0, end: 0.55 },
        { id: r.A, path: [p(20, 41.5), p(30, 41.5)], start: 0.4, end: 1, arrow: false },
      ],
      passes: [{ to: r.C, start: 0.42, end: 0.85 }],
    }, 1.1));

    steps.push(step('THROUGH THE LAST LINE', 'st', {
      tags: { [r.C]: 'OPEN UP', [r.E]: 'TIME IT' },
      moves: [
        { id: r.E, path: [p(93, 40), STr], start: 0, end: 0.55 },
        { id: r.B, to: p(50, 42), start: 0.35, end: 1, arrow: false },
        { id: r.A, to: S.SIX, start: 0.45, end: 1, arrow: false },
      ],
      passes: [{ to: r.E, start: 0.42, end: 0.85 }],
    }, 1.1));

    if (opts.rotate) {
      steps.push(rotate(m, r, txt, rt, opts.rtText, p(96, 28), backToQueue(m, STr, 25), [
        { id: r.C, path: [p(72, 33.5), S.ST], start: 0.05, end: 0.75 },
        { id: r.B, to: S.EIGHT, start: 0.1, end: 0.6, arrow: false },
      ]));
    } else if (rt) steps[steps.length - 1].timing.hold = 2;
    return steps;
  }

  // Clip 1 roles. After each go: CB → 6, 6 → full-back, full-back → winger, winger → striker, striker → queue.
  const O1 = { A: 'p1', B: 'p2', C: 'p3', D: 'p5', E: 'p8', Q1: 'p9', Q2: 'p10' };
  const O2 = { A: 'p9', B: 'p1', C: 'p4', D: 'p6', E: 'p5', Q1: 'p10', Q2: 'p8' };
  const O3 = { A: 'p10', B: 'p9', C: 'p2', D: 'p3', E: 'p6', Q1: 'p8', Q2: 'p5' };
  // Clip 2 roles. After each go: CB → 6, 6 → 8, 8 → striker, striker → queue.
  const M1 = { A: 'p1', B: 'p2', C: 'p7', E: 'p8', Q1: 'p9', Q2: 'p10' };
  const M2 = { A: 'p9', B: 'p1', C: 'p2', E: 'p7', Q1: 'p10', Q2: 'p8' };
  const M3 = { A: 'p10', B: 'p9', C: 'p1', E: 'p2', Q1: 'p8', Q2: 'p7' };

  const RT1 = ['Now *in real time*: two more goes,', '*switching sides* each time.', '*Follow your pass*. Keep it moving.'];
  const RT2 = ['Now *in real time*: two more goes.', 'Mix up *which side* the 6 receives on.', '*Follow your pass*.'];

  const setupText = [
    'Full width of the final third (*40 to 45 yds*).',
    'Three *lines of cones*, 15 yds apart: the other team\'s lines.',
    'A *6* and an *8* between the lines, *full-backs* and *wingers* each side, a *striker* at the end.',
  ];

  const outsideText = {
    six: ['The CB plays it *firm* into the 6,', 'through the *gap* in the first line.', 'The 6 *checks off*, then shows in the gap.'],
    fb: ['Back-foot touch, and the 6 plays it *out wide*.', 'The full-back *shows short* for it.', 'The CB *follows the pass* into the 6\'s spot.'],
    up: ['The full-back plays it *up the line*:', '*split* the gap in the middle line.', 'The winger *checks off*, then shows *between the lines*.'],
    st: ['The winger plays it *in to the striker*.', '*Nice weight*, on the side away from the last line.', 'Striker: *time it*, show for it.'],
    rotate: ['*Follow your pass*: CB → 6, 6 → full-back,', 'full-back → winger, winger → striker.', 'The striker leaves the ball and *joins the queue*.', 'Next go: *the other side*.'],
  };

  const middleText = {
    six: ['The CB plays it *firm* into the 6.', 'The 6 shows in the gap, *half turned*:', 'body open, ready to *play forward*.'],
    split: ['The 6 *splits the middle line*: into the 8.', 'The 8 *checks off*, then shows *between the lines*.', 'The CB *follows the pass*.'],
    st: ['The 8 *opens up* and plays *through the last line*', 'into the striker, through the *gap*.', 'Striker: *time it*. The 6 follows the pass.'],
    rotate: ['*Follow your pass*: CB → 6, 6 → 8, 8 → striker.', 'The striker leaves the ball and *joins the queue*.', 'Next go, the 6 receives on *the other side*.'],
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'playing-through-lines',
    draft: true,
    title: 'Playing Through the Lines',
    subtitle: 'Find the gap, receive between the lines',
    type: 'Technical',
    category: 'attacking',
    topics: ['Passing', 'Build-up play'],
    squad: [10, 14],
    thumb: 'assets/thumbs/playing-through-lines.jpg',
    summary: 'A passing pattern through three lines of cones across the final third: into the 6, wide and up the line, or straight through the middle, and in to the striker.',
    keyPhrase: 'Play through',
    ages: { from: 15 },

    cards: [
      {
        title: 'Find the gap',
        lead: 'Each line of cones is a line of *opponents*. Play *through* it, not round the back.',
        columns: [
          { heading: 'On the ball', items: ['*Firm* pass through the gap', 'Ball on the side *away from the cones*', 'Head up: *see the next pass* early'] },
          { heading: 'Off the ball', items: ['*Check off* a couple of yards, then show', 'Stand *in the gap*, between the lines', '*Follow your pass*'] },
        ],
        phrase: { big: 'PLAY THROUGH', small: 'Find the gap, receive between the lines' },
      },
      {
        title: 'Receive to play forward',
        lead: 'Get your body *open* before the ball arrives.',
        columns: [
          { heading: 'Body shape', items: ['*Half turned*: see the passer and the next player', '*Back-foot* first touch', 'Touch *forward* when you can'] },
          { heading: 'Decisions', items: ['Round the outside, or *through the middle*?', 'Play what\'s *on*', 'Quick: *one or two touches*'] },
        ],
        phrase: { big: 'OPEN UP', small: 'See it before you get it' },
      },
    ],

    keywords: [
      { word: 'Lines', meaning: 'The other team\'s rows of players (forwards, midfield, defence). Here, rows of cones.' },
      { word: 'Between the lines', meaning: 'The space behind one line and in front of the next, where you can turn and play forward.' },
      { word: 'Split the line', meaning: 'A pass through the gap between two players (cones) in a line.' },
      { word: 'Half turned', meaning: 'Body open, side on, so you can see the passer and the space in front of you.' },
      { word: 'Check off', meaning: 'A couple of yards away from where you want the ball, then a sharp move back to make space.' },
    ],

    training: {
      area: 'Full width of the final third (40 to 45 yds), about 60 yds long. Three lines of cones 15 yds apart.',
      players: '10 to 14: CB (with a queue behind), a 6, an 8, a full-back and a winger each side, a striker.',
      equipment: 'About 14 cones, a ball each in the queue.',
      setup: [
        'Line 1: three cones in the middle, 15 yds in front of the CB. Line 2: full width, three cones each side. Line 3: three cones in the middle.',
        'The 6 stands between lines 1 and 2; the 8 and the wingers between lines 2 and 3; the full-backs wide, level with line 1.',
        'Round the outside: CB into the 6, out to the full-back, up the line to the winger, in to the striker.',
        'Through the middle: CB into the 6, half turn, split the middle line into the 8, through the last line to the striker.',
        'Follow your pass. The striker leaves the ball and joins the queue. Switch sides each go.',
      ],
    },

    questions: [
      'Where was the gap? Did your pass go through it?',
      'Before you got the ball, could you see the next player?',
      'Did your first touch let you play forward?',
      'When is it on to go through the middle, and when do we go round the outside?',
    ],

    clips: [
      Object.assign({}, base, {
        id: 'round-the-outside',
        video: 'videos/playing-through-lines-1.mp4',
        kicker: 'Clip 1 · find the gap',
        title: 'Round the Outside',
        tagline: 'Into the 6, out wide, up the line, in to the striker.',
        intro: ['Each line of cones is a line of *opponents*.', 'Play *through the gaps*: into the 6, out wide,', 'up the line and *in to the striker*.'],
        steps: [{ title: 'THE SET-UP', text: setupText }]
          .concat(outside(false, O1, outsideText, { rotate: true }))
          .concat(outside(true, O2, null, { give: true, rotate: true, rtText: RT1 }))
          .concat(outside(false, O3, null, { give: true, rtText: RT1 })),
        summary: ['*Firm* passes through the *gaps*.', 'Check off, then show *between the lines*.', 'Back-foot touch, ball away from the cones.', '*Follow your pass*, switch sides.'],
      }),
      Object.assign({}, base, {
        id: 'through-the-middle',
        video: 'videos/playing-through-lines-2.mp4',
        kicker: 'Clip 2 · play forward',
        title: 'Through the Middle',
        tagline: 'Into the 6, split the line, through to the striker.',
        intro: ['Now go *straight through* the middle.', 'The 6 receives *half turned*,', 'splits the line into the 8, and *through* to the striker.'],
        steps: [{ title: 'THE SET-UP', text: setupText }]
          .concat(middle(false, M1, middleText, { rotate: true }))
          .concat(middle(true, M2, null, { give: true, rotate: true, rtText: RT2 }))
          .concat(middle(false, M3, null, { give: true, rtText: RT2 })),
        summary: ['Receive *half turned*, body open.', '*Split the line* into the 8.', 'Through the last line, *in to the striker*.', '*Follow your pass*.'],
      }),
    ],
  });
})();
