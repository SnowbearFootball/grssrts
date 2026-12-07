/*
 * SESSION (DRAFT): Playing Through the Lines (Attacking · passing)
 * From the owner's own session plans (U15+). draft: true keeps it off the site until approved (index.html?drafts#playing-through-lines).
 *
 * Laid sideways across the middle of a pitch: halfway line and centre circle in the middle, the work runs from near one
 * penalty box to near the other. 40 to 45 yds wide. Three lines of cones 15 yds apart (short central line, a wide line
 * on halfway split in two, short central line) = the other team's lines.
 * Players: CB (left end), a 6, a full-back and a winger on the bottom side; a striker (right end), an 8, a full-back and a
 * winger on the top side. The top side is the bottom side turned round (as in the coach's drawing), so the ball goes
 * up the bottom side to the striker and keeps going round: into the 8 and back down the top side to the CB.
 * Only the 6 and 8 make a double movement. A pass in front of a wide player or an end player = step into it.
 *
 * Clip 1 Round and Round (follow your pass): CB → 6 → full-back → winger → striker → 8 → full-back → winger → CB ...
 * Clip 2 The Extra Pass (coach's second drawing): end → CM (double movement) → full-back → winger; the CM TIMES HIS RUN and
 *   gets the set centrally, level with the cones on either wing, then plays it back in front of the winger (one-two);
 *   winger → other end, and it keeps going round. Move on: end → full-back, CM → winger, full-back → CM, winger → other end.
 * Clips 3 and 4: the progression, a second ball: both ends start at the same time (a spare waits behind each end).
 * One ball: a spare waits behind the CB at the start (the CB has moved on when the ball first comes back).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). About 1.47 units to the yard.
 */
(function () {
  const L1 = 28, L2 = 50, L3 = 72;
  const CENTRAL = [29.5, 37.5, 45.5];
  const WIDE = [8, 15, 22, 53, 60, 67];
  const YD = 22 / 15;                                  // units per yard (15 yds between the cone lines)
  const sym = ([x, y]) => [100 - x, 75 - y];           // the other half: turned round about the centre spot

  // Pitch underneath: halfway, centre circle, the edges of both penalty boxes with their arcs
  const BOX = { edge: 1, halfW: 22 * YD };
  const spot = BOX.edge - 6 * YD, arcR = 10 * YD, arcA = Math.acos((BOX.edge - spot) / arcR);
  const pitchMarks = [
    { x: 50, y: -2, w: 0, h: 79 },
    { cx: 50, cy: 37.5, r: 10 * YD },
    { x: BOX.edge - 30, y: 37.5 - BOX.halfW, w: 30, h: 2 * BOX.halfW },
    { x: 100 - BOX.edge, y: 37.5 - BOX.halfW, w: 30, h: 2 * BOX.halfW },
    { cx: spot, cy: 37.5, r: arcR, a0: -arcA, a1: arcA },
    { cx: 100 - spot, cy: 37.5, r: arcR, a0: Math.PI - arcA, a1: Math.PI + arcA },
  ];

  // ---------- the spots (bottom half, going right; the top half is sym() of these) ----------
  const H = {
    end: { home: [8, 37.5], recv: [11, 35.5] },                 // CB waits behind a cone; the pass is aimed at the cone, he steps in
    cm: { home: [41, 37.5], check: [44, 35], recv: [38, 44.5] },
    fb: { home: [24, 64], recv: [28, 62] },
    w: { home: [60, 66], recv: [65.5, 63.5] },
    wait: [3, 31],                                               // spare player behind the CB
  };
  const OTHER_END = { home: sym(H.end.home), recv: sym(H.end.recv) };   // the striker, in bottom-half terms
  const OTHER_WAIT = sym(H.wait);
  const RUN = [50, 42];               // clip 2: the CM takes the set centrally, level with the wide cones
  const WSPIN = [70, 65.5], WRUN = [76, 67];

  const IDS = { end0: 'L0', cm0: 'L1', fb0: 'L2', w0: 'L3', end1: 'L4', cm1: 'L5', fb1: 'L6', w1: 'L7', wait0: 'L8', wait1: 'L9' };
  const START = {
    end0: H.end.recv, cm0: H.cm.home, fb0: H.fb.home, w0: H.w.home,   // the CB starts on the ball beside his cone
    end1: sym(H.end.home), cm1: sym(H.cm.home), fb1: sym(H.fb.home), w1: sym(H.w.home),
    wait0: H.wait, wait1: OTHER_WAIT,
  };
  function playersFor(two) {
    return Object.keys(IDS).filter(k => two || k !== 'wait1')
      .map(k => ({ id: IDS[k], team: 'a', x: START[k][0], y: START[k][1] }));
  }

  // A path split at a fraction of its length: [first part, rest]
  function splitPath(pts, f) {
    const segs = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); total += l; }
    let want = total * f;
    for (let i = 1; i < pts.length; i++) {
      if (want <= segs[i - 1]) {
        const t = segs[i - 1] ? want / segs[i - 1] : 0;
        const mid = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
        return [pts.slice(1, i).concat([mid]), [mid].concat(pts.slice(i))];
      }
      want -= segs[i - 1];
    }
    return [pts.slice(1), [pts[pts.length - 1]]];
  }

  // ---------- the two patterns, one half at a time ----------
  // Each beat is one pass. b(x) turns a bottom-half point into this half's point. R = role → player id
  // (A this end, B the CM, C the full-back, D the winger, E the other end, WA a spare stepping up behind A).
  // A beat returns { to, start, end, moves, later, tags, face }. `later` = the rest of a run, finished in the
  // next step once the ball has moved on (so nobody arrives before the ball has gone).
  // two: two balls (the winger goes behind the other end, where the spare has stepped up).
  const stepUp = (b, R) => (R.WA ? [{ id: R.WA, to: b(H.end.home), start: 0.5, end: 1, arrow: false }] : []);
  const wingerOff = (b, from, two) => [b(from), b([84, 51]), two ? b(OTHER_WAIT) : b(OTHER_END.home)];

  function followBeats(two) {
    return [
      (b, R, pos) => {
        const [now, rest] = splitPath([pos(R.A), b([28, 41.5]), b(H.cm.home)], 0.45);
        return {
          to: R.B, start: 0.4, end: 0.85, tags: { [R.A]: 'FIRM', [R.B]: 'DOUBLE MOVE' }, face: { [R.B]: b(H.fb.recv) },
          moves: [{ id: R.B, path: [b(H.cm.check), b(H.cm.recv)], start: 0, end: 0.5 },
            { id: R.A, path: now, start: 0.45, end: 1, arrow: false, ease: 'linear' }].concat(stepUp(b, R)),
          later: [{ id: R.A, path: rest }],
        };
      },
      (b, R) => {
        const [now, rest] = splitPath([b(H.cm.recv), b(H.fb.home)], 0.5);
        return {
          to: R.C, start: 0.4, end: 0.85, tags: { [R.B]: 'IN FRONT', [R.C]: 'STEP IN' }, face: { [R.C]: b(H.w.recv) },
          moves: [{ id: R.C, to: b(H.fb.recv), start: 0.42, end: 0.85, ease: 'linear' },
            { id: R.B, path: now, start: 0.45, end: 1, arrow: false, ease: 'linear' }],
          later: [{ id: R.B, path: rest }],
        };
      },
      (b, R) => {
        const [now, rest] = splitPath([b(H.fb.recv), b([50, 63.5]), b(H.w.home)], 0.45);
        return {
          to: R.D, start: 0.4, end: 0.85, tags: { [R.C]: 'IN FRONT', [R.D]: 'STEP IN' }, face: { [R.D]: b(OTHER_END.recv) },
          moves: [{ id: R.D, to: b(H.w.recv), start: 0.42, end: 0.85, ease: 'linear' },
            { id: R.C, path: now, start: 0.45, end: 1, arrow: false, ease: 'linear' }],
          later: [{ id: R.C, path: rest }],
        };
      },
      (b, R) => {
        const [now, rest] = splitPath(wingerOff(b, H.w.recv, two), 0.45);
        return {
          to: R.E, start: 0.4, end: 0.85, tags: { [R.D]: 'IN FRONT', [R.E]: 'STEP IN' }, face: { [R.E]: b(sym(H.cm.recv)) },
          moves: [{ id: R.E, to: b(OTHER_END.recv), start: 0.42, end: 0.85, ease: 'linear' },
            { id: R.D, path: now, start: 0.45, end: 1, arrow: false, ease: 'linear' }],
          later: [{ id: R.D, path: rest }],
        };
      },
    ];
  }
  const followMoveOn = R => ({ cm: R.A, fb: R.B, w: R.C, other: R.D });

  function oneTwoBeats(two) {
    return [
      (b, R) => ({
        to: R.B, start: 0.4, end: 0.85, tags: { [R.A]: 'FIRM', [R.B]: 'DOUBLE MOVE' }, face: { [R.B]: b(H.fb.recv) },
        moves: [{ id: R.B, path: [b(H.cm.check), b(H.cm.recv)], start: 0, end: 0.5 },
          { id: R.A, to: b([13, 45]), start: 0.5, end: 1, arrow: false, ease: 'linear' }].concat(stepUp(b, R)),
      }),
      (b, R) => ({
        to: R.C, start: 0.4, end: 0.85, tags: { [R.B]: 'IN FRONT', [R.C]: 'STEP IN' }, face: { [R.C]: b(H.w.recv) },
        moves: [{ id: R.C, to: b(H.fb.recv), start: 0.42, end: 0.85, ease: 'linear' },
          { id: R.A, to: b([16, 52]), start: 0, end: 1, arrow: false, ease: 'linear' }],
      }),
      (b, R) => ({
        to: R.D, start: 0.4, end: 0.85, tags: { [R.C]: 'IN FRONT', [R.D]: 'STEP IN', [R.B]: 'TIME IT' }, face: { [R.D]: b(RUN), [R.B]: b(H.w.recv) },
        timing: { move: 3 },
        moves: [{ id: R.D, to: b(H.w.recv), start: 0.42, end: 0.85, ease: 'linear' },
          { id: R.B, to: b(RUN), start: 0.5, end: 0.95, ease: 'linear' },
          { id: R.A, to: b([19, 57]), start: 0, end: 1, arrow: false, ease: 'linear' }],
      }),
      (b, R) => ({
        to: R.B, start: 0.3, end: 0.7, tags: { [R.D]: 'SET', [R.B]: 'FIRST TIME' }, face: { [R.B]: b(WRUN) },
        moves: [{ id: R.D, to: b(WSPIN), start: 0.55, end: 1, ease: 'linear' },
          { id: R.C, path: [b([30, 52]), b(H.cm.home)], start: 0.35, end: 1, arrow: false },
          { id: R.A, to: b(H.fb.home), start: 0.4, end: 1, arrow: false }],
      }),
      (b, R) => ({
        to: R.D, start: 0.15, end: 0.7, tags: { [R.B]: 'IN FRONT', [R.D]: 'RUN ONTO IT' }, face: { [R.D]: b(OTHER_END.recv) },
        moves: [{ id: R.D, to: b(WRUN), start: 0, end: 0.7, ease: 'linear' },
          { id: R.B, to: b(H.w.home), start: 0.45, end: 1, arrow: false }],
      }),
      (b, R) => {
        const [now, rest] = splitPath(wingerOff(b, WRUN, two), 0.45);
        return {
          to: R.E, start: 0.4, end: 0.85, tags: { [R.D]: 'IN FRONT', [R.E]: 'STEP IN' }, face: { [R.E]: b(sym(H.cm.recv)) },
          moves: [{ id: R.E, to: b(OTHER_END.recv), start: 0.42, end: 0.85, ease: 'linear' },
            { id: R.D, path: now, start: 0.45, end: 1, arrow: false, ease: 'linear' }],
          later: [{ id: R.D, path: rest }],
        };
      },
    ];
  }
  const oneTwoMoveOn = R => ({ fb: R.A, w: R.B, cm: R.C, other: R.D });

  const fast = mv => ({ stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: mv });

  // Real time: no arrows or labels; the pass goes as the step starts, the step ends as the ball arrives.
  function realTime(s, mv, text) {
    const b = (s.passes && s.passes[0]) || (s.passes2 && s.passes2[0]);
    if (b) {
      const s0 = b.start || 0, e0 = b.end != null ? b.end : 1;
      const map = t => Math.max(0, Math.min(1, (t - s0) / (e0 - s0) * 0.95));
      const re = o => Object.assign({}, o, { start: map(o.start || 0), end: Math.max(map(o.end != null ? o.end : 1), map(o.start || 0) + 0.2) });
      ['passes', 'passes2', 'moves'].forEach(k => { if (s[k]) s[k] = s[k].map(re); });
    }
    s.moves = (s.moves || []).map(x => Object.assign({}, x, { arrow: false }));
    delete s.tags; delete s.timing;
    return Object.assign({ title: 'IN REAL TIME', text, noArrows: true, timing: fast(mv) }, s);
  }

  // ---------- build the steps ----------
  // kind: 'follow' | 'oneTwo'. two: two balls. segments: [{ halves, txt: [[beat texts, half 0], [half 1]] } or { halves, mv, rt }]
  function build(kind, two, segments) {
    const beatsOf = kind === 'follow' ? followBeats(two) : oneTwoBeats(two);
    const moveOn = kind === 'follow' ? followMoveOn : oneTwoMoveOn;
    const occ = Object.assign({}, IDS);
    if (!two) delete occ.wait1;
    const pos = {};
    Object.keys(IDS).forEach(k => { pos[IDS[k]] = START[k].slice(); });
    let carry = [];                     // runs to finish in the next step
    let pending = null;                 // one ball: the winger arriving at the other end, set once that end has passed
    const ball = { 0: 'b1', 1: two ? 'b2' : 'b1' };
    let half = 0;
    const steps = [];

    segments.forEach(seg => {
      for (let n = 0; n < seg.halves; n++) {
        const active = two ? [0, 1] : [half];
        const roles = {};
        active.forEach(h => {
          const o = 1 - h;
          roles[h] = {
            A: occ['end' + h], B: occ['cm' + h], C: occ['fb' + h], D: occ['w' + h],
            E: two ? occ['wait' + o] : occ['end' + o], WA: occ['wait' + h] || null,
          };
        });
        if (pending) { occ[pending.spot] = pending.id; pending = null; }

        beatsOf.forEach((beat, bi) => {
          const moves = [], tags = {}, face = {}, passes = {}, later = [];
          let timing = null;
          active.forEach(h => {
            const b = h ? sym : (p => p);
            const out = beat(b, roles[h], id => pos[id]);
            passes[ball[h] === 'b1' ? 'passes' : 'passes2'] = [{ to: out.to, start: out.start, end: out.end }];
            moves.push.apply(moves, out.moves);
            Object.assign(tags, out.tags); Object.assign(face, out.face);
            if (out.timing) timing = out.timing;
            (out.later || []).forEach(l => later.push(l));
          });
          // finish last step's runs now the ball has moved on; join them onto a new move for the same player
          carry.forEach(c => {
            const i = moves.findIndex(m => m.id === c.id);
            if (i >= 0) {
              const m = moves[i];
              moves[i] = { id: m.id, path: c.path.concat(m.path || [m.to]), start: 0.45, end: 1, arrow: false, ease: 'linear' };
            } else moves.push({ id: c.id, path: c.path, start: 0.45, end: 1, arrow: false, ease: 'linear' });
          });
          moves.forEach(m => { pos[m.id] = (m.path || [m.to]).slice(-1)[0].slice(); });
          later.forEach(l => { pos[l.id] = l.path.slice(-1)[0].slice(); });
          carry = later;

          let s = Object.assign({ moves, face }, passes);
          if (seg.txt) {
            const t = seg.txt[two ? 0 : n % 2][bi];
            s = Object.assign({ title: t.title, text: t.text, tags }, timing ? { timing } : {}, s);
          } else s = realTime(s, seg.mv[bi], seg.rt);
          steps.push(s);
        });

        // move on: who stands where now
        active.forEach(h => { if (roles[h].WA) { occ['end' + h] = roles[h].WA; occ['wait' + h] = null; } });
        active.forEach(h => {
          const o = 1 - h, R = roles[h], mo = moveOn(R);
          occ['cm' + h] = mo.cm; occ['fb' + h] = mo.fb; occ['w' + h] = mo.w;
          if (two) { occ['wait' + o] = mo.other; occ['end' + o] = R.E; }
          else pending = { spot: 'end' + o, id: mo.other };   // the end player there plays next, then the winger takes over
        });
        if (two) { const t = ball[0]; ball[0] = ball[1]; ball[1] = t; }
        else half = 1 - half;
      }
    });
    if (carry.length) {
      steps.push({ title: 'IN REAL TIME', text: segments[segments.length - 1].rt || [], noArrows: true,
        timing: { stepIn: 0.01, arrows: 0, read: 0, move: 1.2, hold: 2 },
        moves: carry.map(c => ({ id: c.id, path: c.path, start: 0, end: 1, arrow: false, ease: 'out' })) });
    } else steps[steps.length - 1].timing.hold = 2;
    return steps;
  }

  // ---------- words ----------
  const setupText = [
    'Across the middle of the pitch, from near one *penalty box* to near the other, 40 to 45 yds wide.',
    'Three *lines of cones*, 15 yds apart: the other team\'s lines.',
    'A *6* and an *8*, *full-backs* and *wingers* each side, a *CB* at one end and a *striker* at the other.',
    'The CB and striker wait *behind a cone*: aim for the cone, they *step in* and play quickly.',
  ];
  const setupText2 = [
    'The same set-up, now with *two balls*:',
    'the *CB* and the *striker* start *at the same time*.',
    'A *spare player* waits behind each end.',
  ];

  const followText = [[
    { title: 'INTO THE 6', text: ['The CB plays it *firm* into the 6,', 'through the *gap* in the first line.', 'Only the 6 and 8 make a *double movement*.', '*Follow your pass*, as the ball leaves.'] },
    { title: 'OUT WIDE', text: ['Back-foot touch: the 6 plays it *out wide*,', '*in front* of the full-back, who *steps into it*.', 'The CB arrives *after* the 6 has played it.'] },
    { title: 'UP THE LINE', text: ['The full-back *splits* the middle line,', '*in front* of the winger: *step into it*.', 'Everyone *follows their pass*.'] },
    { title: 'IN TO THE STRIKER', text: ['The winger *aims for the cone*:', 'the striker *steps in* and plays quickly.'] },
  ], [
    { title: 'INTO THE 8', text: ['*It keeps going*: the striker plays it', 'into the 8 on *their side*, through the gap.', 'Now it comes *back the other way*.'] },
    { title: 'OUT WIDE', text: ['The 8 plays it *in front* of the full-back', 'on this side, who *steps into it*.'] },
    { title: 'DOWN THE LINE', text: ['Through the *gap* in the middle line,', '*in front* of the winger.'] },
    { title: 'BACK TO THE CB', text: ['*Aim for the cone*: the CB steps in,', 'and *round it goes again*.'] },
  ]];

  const oneTwoText = [[
    { title: 'INTO THE 6', text: ['The CB plays it *firm* into the 6.', 'The 6 makes a *double movement*: off, then show.'] },
    { title: 'OUT WIDE', text: ['Back-foot touch: the 6 plays it *out wide*,', '*in front* of the full-back, who *steps into it*.'] },
    { title: 'UP THE LINE: TIME THE RUN', text: ['Up the line, *in front* of the winger.', 'Now the key: the 6 *times the run*.', 'Too soon: he\'s *marked*.', 'Too late: the winger is *under pressure*.'] },
    { title: 'THE EXTRA PASS', text: ['The winger *sets it* inside to the 6,', 'arriving *on time*: central, level with', 'the cones on either wing.', 'The full-back moves inside to the 6\'s spot.'] },
    { title: 'ONE-TWO', text: ['The 6 plays it *first time*, back *in front*', 'of the winger: a *one-two*.', 'Winger: spin and *run onto it*.', 'The 6 moves on to the winger\'s spot.'] },
    { title: 'IN TO THE STRIKER', text: ['The winger *aims for the cone*:', 'the striker *steps in*.', '*Move on*: CB → full-back, 6 → winger,', 'full-back → 6, winger → striker.'] },
  ], [
    { title: 'INTO THE 8', text: ['*It keeps going*: the striker plays it', 'into the 8 on *their side*.'] },
    { title: 'OUT WIDE', text: ['*In front* of the full-back on this side.'] },
    { title: 'TIME THE RUN', text: ['Up the line to the winger.', 'The 8 *times the run*.'] },
    { title: 'THE EXTRA PASS', text: ['The winger *sets it* inside to the 8.'] },
    { title: 'ONE-TWO', text: ['*First time*, back *in front* of the winger.'] },
    { title: 'BACK TO THE CB', text: ['*Aim for the cone*: the CB steps in,', 'and *round it goes again*.'] },
  ]];

  const twoFollowText = [[
    { title: 'BOTH ENDS AT ONCE', text: ['The CB and the striker *both play in*,', 'into the 6 and the 8.', 'The spare player *steps up* behind each.'] },
    { title: 'OUT WIDE', text: ['Both balls go *in front* of the full-backs.'] },
    { title: 'UP AND DOWN THE LINE', text: ['Through the gaps to the *wingers*.', '*Heads up*: two balls, *talk*.'] },
    { title: 'TO THE ENDS', text: ['*Aim for the cones*: the ends step in.', 'The winger takes over *behind* the end player.', 'Then *round they go* again.'] },
  ]];

  const twoOneTwoText = [[
    { title: 'BOTH ENDS AT ONCE', text: ['The CB and the striker *both play in*,', 'into the 6 and the 8.'] },
    { title: 'OUT WIDE', text: ['*In front* of both full-backs.'] },
    { title: 'TIME THE RUNS', text: ['Up the line to the wingers.', 'The 6 and the 8 *time their runs*.'] },
    { title: 'THE EXTRA PASS', text: ['Both wingers *set it* inside,', 'central, level with the wide cones.'] },
    { title: 'ONE-TWO', text: ['*First time*, back *in front* of the wingers.'] },
    { title: 'TO THE ENDS', text: ['*Aim for the cones*: the ends step in.', 'Then *round they go* again.'] },
  ]];

  const RT1 = ['Now *in real time*: round and round.', '*Follow your pass* at a jog.', 'Arrive *after* the ball has moved on.'];
  const RT_SPEED = ['As it evolves: *add speed*.', 'Pass *in front*, *step into it*,', 'and *join in the play*.'];
  const RT_ONETWO = ['Now *in real time*: round and round.', 'CMs: *time the run*.', '*Move on* after every go.'];
  const RT_TWO = ['*In real time*: two balls, both ends.', '*Heads up*, *talk*, keep it moving.'];

  // ---------- the clips ----------
  const base = {
    plain: true,
    turnToPass: true,
    goals: [],
    playerScale: 0.9,
    facing: { a: 'right' },
    marks: pitchMarks,
    cones: [{ at: [13, 37.5] }, { at: [87, 37.5] }]
      .concat(CENTRAL.map(y => ({ at: [L1, y] })))
      .concat(WIDE.map(y => ({ at: [L2, y] })))
      .concat(CENTRAL.map(y => ({ at: [L3, y] }))),
    dims: [
      { a: [10, 73.5], b: [L1, 73.5], label: '15 yds' },
      { a: [L1, 73.5], b: [L2, 73.5], label: '15 yds' },
      { a: [L2, 73.5], b: [L3, 73.5], label: '15 yds' },
      { a: [L3, 73.5], b: [90, 73.5], label: '15 yds' },
    ],
    legendTeams: [{ label: 'Players', color: '#2fbf7f' }],
    keyPhrase: { big: 'PLAY THROUGH', small: 'Find the gap, receive between the lines' },
  };
  const oneBall = { players: playersFor(false), ball: { owner: IDS.end0 } };
  const twoBalls = { players: playersFor(true), ball: { owner: IDS.end0 }, ball2: { owner: IDS.end1 } };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'playing-through-lines',
    draft: true,
    title: 'Playing Through the Lines',
    subtitle: 'Find the gap, receive between the lines',
    type: 'Technical',
    category: 'attacking',
    topics: ['Passing', 'Build-up play'],
    squad: [9, 12],
    thumb: 'assets/thumbs/playing-through-lines.jpg',
    summary: 'A passing pattern through three lines of cones across the middle of the pitch: into the 6, out wide, up the line, in to the striker and round again. Then an extra pass, and a second ball.',
    keyPhrase: 'Play through',
    ages: { from: 15 },

    cards: [
      {
        title: 'Find the gap',
        lead: 'Each line of cones is a line of *opponents*. Play *through* it, not round the back.',
        columns: [
          { heading: 'On the ball', items: ['*Firm* pass through the gap', 'Wide players and ends: pass it *in front* of them', 'Head up: *see the next pass* early'] },
          { heading: 'Off the ball', items: ['6 and 8: *double movement*, then show', 'Pass in front of you: *step into it*', '*Follow your pass*: arrive after the ball has gone'] },
        ],
        phrase: { big: 'PLAY THROUGH', small: 'Find the gap, receive between the lines' },
      },
      {
        title: 'Time the run',
        lead: 'The extra pass only works if the CM arrives *on time*.',
        columns: [
          { heading: 'Too soon', items: ['He\'s *marked* before the ball comes', 'No space to set it back'] },
          { heading: 'Too late', items: ['The winger is *under pressure*', 'We\'re likely to *lose possession*'] },
        ],
        phrase: { big: 'TIME THE RUN', small: 'Too soon: marked. Too late: we lose it' },
      },
    ],

    keywords: [
      { word: 'Lines', meaning: 'The other team\'s rows of players (forwards, midfield, defence). Here, rows of cones.' },
      { word: 'Between the lines', meaning: 'The space behind one line and in front of the next, where you can turn and play forward.' },
      { word: 'Split the line', meaning: 'A pass through the gap between two players (cones) in a line.' },
      { word: 'Double movement', meaning: 'A couple of yards away from where you want the ball, then a sharp move back to show for it.' },
      { word: 'Step into the pass', meaning: 'The pass goes in front of you, so you move onto it and take it on the move.' },
      { word: 'One-two', meaning: 'Pass to a team-mate, who plays it straight back into your run.' },
    ],

    training: {
      area: 'Across the middle of the pitch, from near one penalty box to near the other (about 60 yds), 40 to 45 yds wide. Three lines of cones 15 yds apart.',
      players: '9 to 12: a CB and a striker at the ends, a 6 and an 8, a full-back and a winger each side, a spare behind the CB. For two balls, a spare behind each end.',
      equipment: 'About 16 cones, two balls (and spares).',
      setup: [
        'Line 1: three cones in the middle, 15 yds in front of the CB. Line 2: on halfway, three cones on each wing. Line 3: three cones in the middle.',
        'Round and round: CB into the 6, out to the full-back, up the line to the winger, in to the striker; into the 8 and back down the other side to the CB. Follow your pass.',
        'Only the 6 and 8 make a double movement. Passes to wide players go in front of them: step into it. The CB and striker wait behind a cone: aim for the cone, they step in and play quickly.',
        'The extra pass: the CM times his run, takes the set from the winger centrally (level with the wide cones), and plays it first time, back in front of the winger. Move on: end to full-back, CM to winger, full-back to CM, winger to the other end.',
        'As it evolves, add speed. Progression: a second ball, both ends start at the same time.',
      ],
    },

    questions: [
      'Where was the gap? Did your pass go through it?',
      'Was the pass in front of your team-mate, so they could step into it?',
      '6 and 8: when did you start your run? Were you marked, or was the winger under pressure?',
      'With two balls: did you talk? Did you know where both balls were?',
    ],

    clips: [
      Object.assign({}, base, oneBall, {
        id: 'round-and-round',
        video: 'videos/playing-through-lines-1.mp4',
        kicker: 'Clip 1 · find the gap',
        title: 'Round and Round',
        tagline: 'Up one side to the striker, back down the other.',
        intro: ['Each line of cones is a line of *opponents*.', 'Play *through the gaps*, up to the striker', 'and *back down the other side*. It never stops.'],
        steps: [{ title: 'THE SET-UP', text: setupText }].concat(build('follow', false, [
          { halves: 2, txt: followText },
          { halves: 2, mv: [1.0, 0.9, 1.1, 1.1], rt: RT1 },
          { halves: 2, mv: [0.8, 0.7, 0.85, 0.85], rt: RT_SPEED },
        ])),
        summary: ['*Firm* passes through the *gaps*.', '6 and 8: *double movement*, then show.', 'Pass *in front*: *step into it*.', '*Follow your pass*: arrive after the ball has gone.'],
      }),
      Object.assign({}, base, oneBall, {
        id: 'the-extra-pass',
        video: 'videos/playing-through-lines-2.mp4',
        kicker: 'Clip 2 · timing of the run',
        title: 'The Extra Pass',
        tagline: 'The 6 times his run for a one-two with the winger.',
        intro: ['Now add *an extra pass*.', 'The 6 *times his run* to get it from the winger,', 'then plays it back *in front* of him: a *one-two*.'],
        keyPhrase: { big: 'TIME THE RUN', small: 'Too soon: marked. Too late: we lose it' },
        steps: [{ title: 'THE SET-UP', text: setupText }].concat(build('oneTwo', false, [
          { halves: 2, txt: oneTwoText },
          { halves: 2, mv: [1.0, 0.9, 1.2, 0.8, 1.0, 1.0], rt: RT_ONETWO },
        ])),
        summary: ['CM: *time the run*. Not too soon, not too late.', 'Winger *sets it* inside: the extra pass.', '*First time*, back *in front*: a *one-two*.', '*Move on*, and round it goes.'],
      }),
      Object.assign({}, base, twoBalls, {
        id: 'two-balls-round',
        video: 'videos/playing-through-lines-3.mp4',
        kicker: 'Clip 3 · progression',
        title: 'Two Balls: Round and Round',
        tagline: 'Both ends start at the same time.',
        intro: ['The progression: *a second ball*.', 'The CB and the striker *start together*,', 'and both balls go *round and round*.'],
        steps: [{ title: 'THE SET-UP', text: setupText2 }].concat(build('follow', true, [
          { halves: 1, txt: twoFollowText },
          { halves: 3, mv: [1.0, 0.9, 1.1, 1.1], rt: RT_TWO },
        ])),
        summary: ['*Two balls*, both ends at once.', '*Heads up* and *talk*.', 'Pass *in front*, *step into it*.', '*Follow your pass*.'],
      }),
      Object.assign({}, base, twoBalls, {
        id: 'two-balls-extra-pass',
        video: 'videos/playing-through-lines-4.mp4',
        kicker: 'Clip 4 · progression',
        title: 'Two Balls: The Extra Pass',
        tagline: 'Both ends start together, with the one-two.',
        intro: ['The extra pass with *a second ball*.', 'Both ends *start together*:', 'the 6 and the 8 *time their runs*.'],
        keyPhrase: { big: 'TIME THE RUN', small: 'Too soon: marked. Too late: we lose it' },
        steps: [{ title: 'THE SET-UP', text: setupText2 }].concat(build('oneTwo', true, [
          { halves: 1, txt: twoOneTwoText },
          { halves: 3, mv: [1.0, 0.9, 1.2, 0.8, 1.0, 1.0], rt: RT_TWO },
        ])),
        summary: ['*Two balls*, both ends at once.', 'CMs: *time the run*.', 'Back *in front* of the winger: *one-two*.', '*Move on*, and round they go.'],
      }),
    ],
  });
})();
