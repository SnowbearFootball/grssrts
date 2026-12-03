/*
 * SESSION (DRAFT): Up, Back, Through: Variation (Attacking · passing)
 * From the owner's own session plan (U11).
 *
 * Whole pitch, laid sideways: start at the left goal, shoot at the right goal (keeper added).
 * Cones A (by the left goal), B (edge of the box), C (wide, just past halfway), D (other wing, on halfway).
 * Up: A plays up to B (who checks off then shows). Back: B soft set into A's path. Through: A plays the long pass
 * to C, who checks off and drops into space at halfway. B runs up the middle as the ball travels; C plays it into B;
 * D times a curved run and B plays the through ball into the shooting zone; D shoots on target.
 * Switch sides every go: A plays to C, D makes the run; next go A plays to D and C makes the run (C and D take turns).
 * Rotate: A → B, B → the shooter's cone, the shooter fetches the ball and joins the queue; the next in the queue is A.
 * Clip 1: the pattern (weight of pass), real time = the next go on the other side.
 * Clip 2: the go to D's side (timing of the runs), real time = back to C's side.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  const ZONE = 'rgba(217,98,43,0.13)';

  // m = false: A plays to C (bottom wing), D (top wing) makes the run. m = true: A plays to D, C makes the run.
  // S.C = the server's spot, S.D = the runner's spot (both mirror with m). A, B and the queue stay put.
  function layout(m) {
    const P = (x, y) => [x, m ? 75 - y : y];
    const S = {
      A: [9, 37.5], B: [27, 37.5], C: P(55, 63.5), D: P(55, 11.5),
      Q: [[3, 47], [3, 52], [3, 57]],
    };
    return { P, S };
  }

  function clipBase(m) {
    const { P, S } = layout(m);
    return {
      plain: true,
      turnToPass: true,
      goals: [[37.5, 'left'], [37.5, 'right']],
      goalScale: 1.2,
      playerScale: 0.9,
      facing: { a: 'right', k: 'left' },
      marks: [
        { x: 50, y: 0, w: 0, h: 75 },
        { x: 0, y: 16, w: 17, h: 43 }, { x: 0, y: 28, w: 6, h: 19 },
        { x: 83, y: 16, w: 17, h: 43 }, { x: 94, y: 28, w: 6, h: 19 },
      ],
      areas: [{ x: 66, y: 14, w: 22, h: 47, fill: ZONE }],
      cones: [
        { at: [6, 42.5], label: 'A' }, { at: [27, 32], label: 'B' },
        { at: [59, 68], label: 'C' }, { at: [59, 7], label: 'D' },
      ],
      legendTeams: [{ label: 'Players', color: '#2fbf7f' }, { label: 'Shooting zone', color: '#d9622b' }],
      players: [
        { id: 'gk', team: 'k', label: 'GK', x: 97, y: 37.5 },
        { id: 'p1', team: 'a', x: S.A[0], y: S.A[1] },
        { id: 'p2', team: 'a', x: S.B[0], y: S.B[1] },
        { id: 'p3', team: 'a', x: S.C[0], y: S.C[1] },
        { id: 'p4', team: 'a', x: S.D[0], y: S.D[1] },
        { id: 'p5', team: 'a', x: S.Q[0][0], y: S.Q[0][1], ball: true, dim: true },
        { id: 'p6', team: 'a', x: S.Q[1][0], y: S.Q[1][1], ball: true, dim: true },
      ],
      ball: { owner: 'p1' },
      keyPhrase: { big: 'UP, BACK, THROUGH', small: 'Weight of pass. Time your run' },
    };
  }

  // One go of the pattern. r = { A, B, C, D, Q1, Q2 } player ids; txt = step texts (or null for real time).
  function go(m, r, txt, opts) {
    const { P, S } = layout(m);
    const rt = !txt;
    const T = (k, fallback) => (txt && txt[k]) || fallback || [];
    const fast = mv => ({ stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: mv });
    const step = (title, k, s, mv) => {
      if (rt) {
        // real time: no waiting. The pass goes as the step starts and the step ends as the ball arrives,
        // so the receiver plays it on straight away; runs are squeezed into the same window.
        const b = (s.passes && s.passes[0]) || (s.ball && s.ball.to ? s.ball : null);
        if (b) {
          const s0 = b.start || 0, e0 = b.end != null ? b.end : 1;
          const map = t => Math.max(0, Math.min(1, (t - s0) / (e0 - s0) * 0.95));
          const re = o => Object.assign({}, o, { start: map(o.start || 0), end: Math.max(map(o.end != null ? o.end : 1), map(o.start || 0) + 0.2) });
          if (s.passes) s.passes = s.passes.map(re);
          if (s.ball && s.ball.to) s.ball = re(s.ball);
          s.moves = (s.moves || []).map(re);
        }
        s.moves = (s.moves || []).map(x => Object.assign({}, x, { arrow: false }));
        delete s.tags; delete s.shot; delete s.timing;
        return Object.assign({ title: 'IN REAL TIME', text: opts.rtText, noArrows: true, timing: fast(mv) }, s);
      }
      return Object.assign({ title, text: T(k) }, s);
    };
    const tags = o => { const t = {}; Object.keys(o).forEach(k => { t[r[k]] = o[k]; }); return t; };
    const B1 = P(25, 40.5), A1 = P(13, 41), B2 = P(36, 41), B3 = P(43, 42.5), C1 = P(51, 63.5);
    const D1 = P(58, 14), Dend = P(75, 37), Dshot = P(78.5, 38.5);
    const steps = [];

    steps.push(step('UP', 'up', Object.assign({
      tags: tags({ B: 'CHECK OFF', A: 'FIRM' }),
      face: { [r.B]: A1 },
      moves: [{ id: r.B, path: [P(30, 35), B1], start: 0, end: 0.5 }],
      passes: [{ to: r.B, start: 0.42, end: 0.78 }],
    }, opts.give ? { ball: { give: r.A }, dim: { [r.A]: false } } : {}), 0.9));

    steps.push(step('BACK', 'back', {
      tags: tags({ B: 'SOFT SET', A: 'OPEN UP', C: 'CHECK OFF' }),
      face: { [r.A]: C1 },
      moves: [
        { id: r.A, to: A1, start: 0, end: 0.6, ease: 'out' },
        { id: r.C, to: P(58, 60.5), start: 0.55, end: 1 },
      ],
      passes: [{ to: r.A, start: 0.2, end: 0.6 }],
    }, 0.8));

    steps.push(step('THROUGH: THE LONG PASS', 'long', {
      tags: tags({ A: 'LONG PASS', C: 'SHOW', B: 'GO!' }),
      face: { [r.C]: B3, [r.B]: Dend },
      timing: { move: 3 },
      moves: [
        { id: r.C, to: C1, start: 0, end: 0.7 },
        { id: r.B, to: B2, start: 0.3, end: 1, ease: 'linear' },
        { id: r.A, to: S.B, start: 0.45, end: 1, arrow: false },
      ],
      passes: [{ to: r.C, start: 0.15, end: 0.75 }],
    }, 1.6));

    steps.push(step('INTO THE MIDDLE', 'middle', {
      tags: tags({ C: 'FIRM', B: 'OPEN UP', D: 'TIME IT' }),
      face: { [r.B]: Dend },
      moves: [
        { id: r.B, to: B3, start: 0, end: 0.75, ease: 'out' },
        { id: r.C, to: S.C, start: 0.55, end: 1, arrow: false },
        { id: r.D, to: D1, start: 0.55, end: 1, ease: 'linear' },
      ],
      passes: [{ to: r.B, start: 0.2, end: 0.72 }],
    }, 1.1));

    steps.push(step('THROUGH BALL', 'through', {
      tags: tags({ B: 'THROUGH BALL', D: 'RUN ONTO IT' }),
      face: { [r.D]: [100, 37.5] },
      timing: { move: 2.8 },
      moves: [{ id: r.D, path: [P(64, 20), P(71, 29.5), Dend], start: 0, end: 0.82, ease: 'linear' }],
      passes: [{ to: r.D, start: 0.3, end: 0.82 }],
    }, 1.4));

    steps.push(step('SHOOT', 'shoot', {
      tags: tags({ D: 'SHOOT' }),
      shot: P(102, 40.5),
      timing: { stepIn: 0.3, arrows: 1.2, read: 0.6, move: 1.8 },
      ball: { to: P(102, 40.5), start: 0.12, end: 0.5 },
      moves: [
        { id: r.D, to: Dshot, end: 0.3, arrow: false },
        { id: 'gk', to: P(97.5, 39.5), start: 0.3, end: 0.55, arrow: false },
      ],
    }, 1.0));

    if (opts.rotate) {
      steps.push(step('ROTATE', 'rotate', {
        tags: tags({ B: 'MOVE', D: 'FOLLOW' }),
        timing: { move: 3 },
        dim: { [r.D]: true, [r.Q1]: false },
        moves: [
          { id: r.B, to: S.D, start: 0, end: 0.9 },
          { id: r.D, to: S.Q[2], start: 0, end: 1, arrow: false },
          { id: r.Q1, to: S.A, start: 0.1, end: 0.6 },
          { id: r.Q2, to: S.Q[0], start: 0.2, end: 0.6, arrow: false },
          { id: 'gk', to: [97, 37.5], start: 0.2, end: 0.6, arrow: false },
        ],
      }, 2));
    }
    if (rt) steps[steps.length - 1].timing.hold = 2;
    return steps;
  }

  const R1 = { A: 'p1', B: 'p2', C: 'p3', D: 'p4', Q1: 'p5', Q2: 'p6' };
  // after the rotation: the queue's first player is A, old A is B; switch sides: old B (now on the shooter's cone) plays it in, old C makes the run
  const R2 = { A: 'p5', B: 'p1', C: 'p2', D: 'p3', Q1: 'p6', Q2: 'p4' };
  const RT_TEXT = ['Now *in real time*: the next go, *other side*.', '*Firm* up, *soft* set, *weighted* through.', 'Go *as the ball travels*.'];

  const weightText = {
    up: ['*Up*: A plays it *firm* into B.', 'B checks off a couple of yards, then *shows*.'],
    back: ['*Back*: B *sets it softly* into A\'s path.', 'A steps onto it and *opens up* to see C.', 'C *checks off*: away, ready to come back.'],
    long: ['*Through*: A plays the *long pass* to C.', 'Into C\'s run, so C can take it *moving*.', 'As the ball travels, *B goes* up the middle.', 'A follows: *A becomes B*.'],
    middle: ['C plays it *firm* into B\'s run.', 'B *opens up* to see the goal and D.', 'D: *time it*. Start the run as B gets it.'],
    through: ['B plays the *through ball* into the zone.', '*Weight it* into D\'s path: not too hard,', 'so D can *run onto it* without breaking stride.'],
    shoot: ['D *shoots on target*: first time,', 'or a touch out of the feet and shoot.'],
    rotate: ['*Rotate*: A \u2192 B, B \u2192 D (the shooter\'s cone).', 'The shooter fetches the ball and *joins the queue*.', 'Next go: *switch sides*. A plays to D.'],
  };
  const timingText = {
    up: ['*Switch sides*: A plays to *D* this time,', 'and *C* makes the run.', 'B checks off, then shows *just as A is ready*.'],
    back: ['Soft set. D *checks off* as A takes it.', 'Not too early: move when the passer *can see you*.'],
    long: ['Long pass into D\'s path.', 'B goes *as the ball travels*, not before.', 'Too early and B is stood waiting in the middle.'],
    middle: ['D into B. C *times the run*:', 'start as B gets it, *curve* the run.', 'Too early and C arrives before the ball.'],
    through: ['Through ball into the space in front of C.', 'C *meets it on the move* in the zone.'],
    shoot: ['*Shoot on target*.'],
    rotate: ['Rotate: A \u2192 B, B \u2192 C (the shooter\'s cone),', 'shooter to the queue.', 'Next go: *switch sides* again.'],
  };

  const setupText = [
    'Whole pitch. Cones *A*, *B*, *C* and *D*, a keeper in goal.',
    'A queue waits by the goal at A, *a ball each*.',
    '*Switch sides* each go: C and D take turns to make the run.',
  ];

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'up-back-through-goal',
    draft: true,
    title: 'Up, Back, Through: Variation',
    subtitle: 'Full pitch, finished with a shot',
    type: 'Technical',
    category: 'attacking',
    topics: ['Passing', 'Shooting'],
    squad: [6, 12],
    thumb: 'assets/thumbs/up-back-through-goal.jpg',
    summary: 'A whole-pitch passing pattern: up, back, a long pass wide, into the middle and a through ball for a runner to shoot. Weight of pass and timing of runs.',
    keyPhrase: 'Up, back, through',
    ages: { from: 11 },

    cards: [
      {
        title: 'Weight of pass',
        lead: 'Every pass has a *job*. Make it easy for the next player.',
        columns: [
          { heading: 'Up and back', items: ['*Firm* pass up into B', 'B *sets it softly* into A\'s path', 'Ball on the side of the next pass'] },
          { heading: 'Long and through', items: ['Long pass *into the wide player\'s run*', 'Wide player plays it *firm* into B', 'Through ball *weighted* into the runner\'s path'] },
        ],
        phrase: { big: 'UP, BACK, THROUGH', small: 'Firm, soft, weighted' },
      },
      {
        title: 'Timing of the run',
        lead: 'Go *as the ball travels*: not too early, not too late.',
        columns: [
          { heading: 'Receivers', items: ['*Check off* a couple of yards, then show', 'Open up to see the next pass', 'Take it *on the move*'] },
          { heading: 'Runners', items: ['B goes up the middle as the long pass leaves', 'The runner starts as B gets it, *curves* the run', '*Run onto it* and shoot on target'] },
        ],
        phrase: { big: 'TIME IT', small: 'Arrive with the ball, not before it' },
      },
    ],

    keywords: [
      { word: 'Up, back, through', meaning: 'Pass up to a team-mate, who sets it back, then the pass goes through (forward, past players) to someone further on.' },
      { word: 'Set (set back)', meaning: 'A soft pass back into the path of the player who passed to you.' },
      { word: 'Weight of pass', meaning: 'How hard you hit it. The right weight lets your team-mate take it in their stride.' },
      { word: 'Check off', meaning: 'A couple of yards away from where you want the ball, then a sharp move back to make space.' },
      { word: 'Through ball', meaning: 'A pass into the space in front of a runner, so they run onto it.' },
    ],

    training: {
      area: 'A whole 9 v 9 pitch (or a full pitch for older groups). Shooting zone marked with cones or poles around the box.',
      players: '6 to 12: one at each of A, B, C and D, the rest queue at A. A keeper in goal.',
      equipment: 'A goal and keeper, 4 cones for A to D, cones or poles for the shooting zone, a ball each in the queue.',
      setup: [
        'Up: A plays a firm pass to B, who has checked off and shown.',
        'Back: B sets it softly into A\'s path.',
        'Through: A plays the long pass to C, who checks off and drops to halfway.',
        'B runs up the middle as the ball travels; C plays it into B.',
        'D times a curved run; B plays the through ball into the shooting zone and D shoots on target.',
        'Rotate: A goes to B, B goes to the shooter\'s cone, the shooter fetches the ball and joins the queue.',
        'Switch sides every go: next time A plays to D and C makes the run. C and D take turns, so nobody is left on the same cone.',
      ],
    },

    questions: [
      'Was that pass the right weight? Could your team-mate take it in their stride?',
      'When did you start your run? Were you waiting for the ball, or did you arrive with it?',
      'Before you got the ball, did you know where the next pass was going?',
      'Shooter: did you hit the target?',
    ],

    clips: [
      Object.assign({}, clipBase(false), {
        id: 'the-pattern',
        video: 'videos/up-back-through-goal-1.mp4',
        kicker: 'Clip 1 · weight of pass',
        title: 'The Pattern',
        tagline: 'Up, back, long, into the middle, through, shoot.',
        intro: ['A whole-pitch *passing pattern* to a finish.', '*Up, back, through*: then a through ball to shoot.', 'Get the *weight of pass* right every time.'],
        steps: [{ title: 'THE SET-UP', text: setupText }]
          .concat(go(false, R1, weightText, { rotate: true }))
          .concat(go(true, R2, null, { give: true, rtText: RT_TEXT })),
        summary: ['*Firm* up, *soft* set.', 'Long pass *into the run*.', '*Weight* the through ball into the runner\'s path.', 'Shoot *on target*, rotate, *switch sides*.'],
      }),
      Object.assign({}, clipBase(true), {
        id: 'time-your-run',
        video: 'videos/up-back-through-goal-2.mp4',
        kicker: 'Clip 2 · switch sides',
        title: 'Time Your Run',
        tagline: 'Switch sides: A plays to D, C makes the run.',
        intro: ['Next go, *switch sides*: A plays to *D*,', 'and *C* makes the run. They take turns.', 'Watch the *timing of the runs*.'],
        steps: [{ title: 'SWITCH SIDES', text: ['Last go, *D* shot and B moved to D.', 'Now A plays to *D*, and *C* makes the run.', 'C and D *take turns*: nobody stays on one cone.'] }]
          .concat(go(true, R1, timingText, { rotate: true }))
          .concat(go(false, R2, null, { give: true, rtText: ['Now *in real time*: back to C\'s side.', 'Go *as the ball travels*.', 'Arrive with the ball.'] })),
        summary: ['Check off, then *show* when the passer can see you.', 'B goes *as the long pass leaves*.', 'The runner starts as B gets it: *curve* the run.', '*Switch sides* every go: C and D take turns.'],
      }),
    ],
  });
})();
