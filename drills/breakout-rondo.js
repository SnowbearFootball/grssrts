/*
 * SESSION (DRAFT): 5 v 4 + 1 Breakout Rondo (Attacking · rondo into a counter-attack)
 * From the owner's own plan (U14+). draft: true keeps it off the site until approved (index.html?drafts#breakout-rondo).
 *
 * 38 m area, goal + keeper each end (end to end, like a normal game). An 11 m square in the middle and a dashed offside line 21 m apart.
 * Reds (5) + the yellow +1 keep it 6 v 2 against two blues in the square; a blue striker waits at each end.
 * 6 passes, then reds can break out and score in either goal: where's the space, where's the overload? Isolate a defender, attack quickly.
 * Blues win it = play out to either striker, who attacks the goal at his end; reds recover fast.
 * Strikers stay inside the offside lines so they can't wander far from the recovering defenders.
 * Reds win it back = attack the goal furthest from them. Play till the ball is dead (goal or off the pitch), then a new ball.
 * Game like: everyone gets back and helps. The +1 plays for whoever has the ball.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). About 2 units a metre.
 */
(function () {
  const RED = '#e5484d', BLUE = '#3b9ae1', YELLOW = '#e0a91b', COACH = '#2b2b2b';

  const START = {
    c: [7, 37.5], gkT: [50, 4], gkB: [50, 71],
    r1: [44.5, 27], r2: [56.5, 28.5], r3: [38.5, 39], r4: [61.5, 41.5], r5: [48, 48],
    y: [50, 37.5],
    b1: [44, 35.5], b2: [55.5, 38.5],
    b3: [50, 20.5], b4: [50, 54.5],
  };
  const TEAM = { c: 'c', gkT: 'k', gkB: 'k', y: 'y' };
  const LABEL = { c: 'C', gkT: 'GK', gkB: 'GK', y: '+1' };
  const players = () => Object.keys(START).map(id => ({
    id, team: TEAM[id] || id[0], label: LABEL[id], x: START[id][0], y: START[id][1],
  }));
  // everyone jogs back to their start spot (no arrows)
  const backToStart = (start = 0.05) => Object.keys(START).map((id, i) => ({
    id, to: START[id].slice(), start: Math.min(0.3, start + (i % 5) * 0.04), arrow: false,
  }));
  // real-time copy of the explained steps: no arrows, labels or shot lines, quicker
  const realTime = (steps, last) => steps.map((st, i) => {
    const d = st.timing || {};
    return {
      title: 'IN REAL TIME', text: last, noArrows: true,
      timing: { stepIn: 0.01, arrows: 0, read: 0, hold: i === steps.length - 1 ? 2 : 0, move: (d.move || 2.6) * 0.6 },
      moves: (st.moves || []).map(m => Object.assign({}, m, { arrow: false })),
      passes: st.passes,
      ball: st.ball,
    };
  });

  const common = {
    plain: true,
    goals: [[50, 'top'], [50, 'bottom']],
    areas: [
      { x: 13.5, y: 0.5, w: 73, h: 74, fill: 'rgba(22,53,31,0.03)' },
      { x: 38, y: 26.5, w: 24, h: 22, fill: 'rgba(240,205,110,0.28)' },
    ],
    edges: [{ a: [13.5, 17], b: [86.5, 17], dash: true, label: 'OFFSIDE LINE', labelAt: 0.84 }, { a: [13.5, 58], b: [86.5, 58], dash: true, label: 'OFFSIDE LINE', labelAt: 0.84 }],
    dims: [
      { a: [92, 0.5], b: [92, 74.5], label: '38 m' },
      { a: [19, 17], b: [19, 58], label: '21 m' },
      { a: [65.5, 26.5], b: [65.5, 48.5], label: '11 m' },
    ],
    playerScale: 0.8,
    turnToPass: true,
    tagPlace: 'auto',
    teamColors: { r: RED, b: BLUE, y: YELLOW, c: COACH },
    facing: { r: -1, y: -1, b: 1, c: 'right' },
    legendTeams: [{ label: 'Reds', color: RED }, { label: 'Blues', color: BLUE }, { label: '+1', color: YELLOW }],
    keyPhrase: { big: 'SIX, THEN GO', small: 'Break out fast. Lose it? Recover.' },
    players: players(),
    ball: { owner: 'c' },
  };

  // ---------- clip 1: keep it, break out, score ----------
  const c1 = [
    {
      title: 'KEEP IT: 1, 2, 3', text: ['Coach plays it in: *5 + 1 v 2* in the square.', 'Move the ball quickly. *Count every pass* out loud.'],
      tags: { y: 'FREE MAN' }, timing: { move: 4.2 },
      passes: [{ to: 'r3', start: 0, end: 0.2 }, { to: 'y', start: 0.26, end: 0.42 }, { to: 'r2', start: 0.5, end: 0.66 }, { to: 'r4', start: 0.74, end: 0.92 }],
      moves: [
        { id: 'b1', path: [[42.5, 37.5], [47, 33]], start: 0.1, end: 0.7, arrow: false },
        { id: 'b2', to: [57.5, 35], start: 0.5, end: 0.75, arrow: false },
        { id: 'r1', to: [46, 27], start: 0.6, arrow: false },
      ],
    },
    {
      title: '4, 5, 6', text: ['Keep the angles: *always show* for the pass.', 'The +1 plays for *whoever has the ball*.'],
      tags: { y: 'FREE MAN' }, timing: { move: 3.6 },
      passes: [{ to: 'r5', start: 0, end: 0.22 }, { to: 'y', start: 0.3, end: 0.48 }, { to: 'r1', start: 0.56, end: 0.76 }],
      moves: [
        { id: 'b2', to: [57, 43], start: 0, end: 0.3, arrow: false },
        { id: 'b1', path: [[45.5, 41.5], [47, 34]], start: 0.15, end: 0.85, arrow: false },
        { id: 'r2', to: [58, 28], start: 0.5, arrow: false },
      ],
    },
    {
      title: 'SIX PASSES: WHERE\'S THE SPACE?', text: ['Six passes: break out to *either goal*.', 'Where\'s the space? *Where\'s the overload?*', 'Reds are high, one blue there: *go top*.'],
      tags: { r2: 'BREAK OUT', r1: 'RUN' }, timing: { move: 3, read: 2.4 },
      zones: [{ at: [52, 12], r: 9 }],
      moves: [
        { id: 'r2', path: [[59.5, 23], [61, 17]], start: 0, end: 0.7 },
        { id: 'r1', path: [[44, 22], [42, 18]], start: 0.55, end: 1 },
        { id: 'r4', to: [64, 27], start: 0.4, end: 1 },
        { id: 'b3', to: [53.5, 14.5], start: 0.35, end: 0.9, arrow: false },
        { id: 'b1', to: [48, 30], start: 0.55, arrow: false },
        { id: 'b2', to: [57, 34], start: 0.55, arrow: false },
        { id: 'gkT', to: [52, 4.5], start: 0.5, arrow: false },
        { id: 'b4', to: [57, 45.5], start: 0.3, arrow: false },
      ],
      passes: [{ to: 'r2', start: 0.4, end: 0.72 }],
    },
    {
      title: 'ISOLATE THE DEFENDER', text: ['*2 v 1*: drive at the last blue.', 'He steps to you? *Pass* to the free man.', 'Blues: *everyone gets back* and helps.'],
      tags: { r2: 'DRIVE', r1: 'FREE MAN' }, timing: { move: 2.8 },
      moves: [
        { id: 'r2', to: [58.5, 15.5], start: 0, end: 0.55 },
        { id: 'r1', to: [42, 13], start: 0, end: 0.75 },
        { id: 'b3', path: [[54, 12], [50, 12]], start: 0.2, end: 0.9, arrow: false },
        { id: 'r4', to: [63, 19], start: 0, arrow: false },
        { id: 'b1', to: [48, 22], start: 0, arrow: false },
        { id: 'b2', to: [57, 25], start: 0, arrow: false },
        { id: 'b4', to: [56.5, 31], start: 0, arrow: false },
        { id: 'gkT', to: [49.5, 5], start: 0.5, arrow: false },
      ],
      passes: [{ to: 'r1', start: 0.58, end: 0.85 }],
    },
    {
      title: 'SHOOT', text: ['First touch out of your feet, *shot on target*.'],
      tags: { r1: 'SHOOT' }, shot: [47.8, -2], timing: { move: 2.2 },
      ball: { to: [47.8, -2.5], start: 0.2, end: 0.5 },
      moves: [{ id: 'gkT', to: [52, 5], start: 0.2, end: 0.5, arrow: false }],
    },
  ];
  const reset1 = {
    title: 'GO AGAIN', text: ['Goal. *New ball* from the coach.', 'Everyone back to their start spot.'],
    timing: { move: 3 }, ball: { give: 'c' }, moves: backToStart(),
  };

  // ---------- clip 2: break out the other way ----------
  const c1b = [
    {
      title: 'KEEP IT: 1, 2, 3', text: ['Same start. Move it, *count out loud*.', 'This time the blues *press high*.'],
      tags: { b1: 'PRESS' }, timing: { move: 4.2 },
      passes: [{ to: 'r2', start: 0, end: 0.18 }, { to: 'r1', start: 0.24, end: 0.4 }, { to: 'y', start: 0.48, end: 0.64 }, { to: 'r4', start: 0.72, end: 0.9 }],
      moves: [
        { id: 'b1', to: [42, 31], start: 0.2, end: 0.45, arrow: false },
        { id: 'b2', to: [53, 33], start: 0.5, end: 0.8, arrow: false },
      ],
    },
    {
      title: '4, 5, 6', text: ['Blues are *drawn up and across*.', 'Look at the space *behind them*.'],
      tags: { y: 'SCAN' }, timing: { move: 3.6 },
      passes: [{ to: 'r5', start: 0, end: 0.22 }, { to: 'r3', start: 0.3, end: 0.48 }, { to: 'y', start: 0.56, end: 0.76 }],
      moves: [
        { id: 'b1', to: [40.5, 33.5], start: 0.25, end: 0.6, arrow: false },
        { id: 'b2', to: [52, 31], start: 0.3, end: 0.7, arrow: false },
        { id: 'r4', to: [62, 43], start: 0.5, arrow: false },
      ],
    },
    {
      title: 'THE OTHER CHOICE', text: ['Space and an *overload at the bottom*.', 'Only the striker there: *go that way*.'],
      tags: { r4: 'BREAK OUT', r5: 'RUN' }, timing: { move: 3, read: 2.4 },
      zones: [{ at: [52, 63], r: 9 }],
      moves: [
        { id: 'r4', path: [[60.5, 50], [61, 57]], start: 0, end: 0.7 },
        { id: 'r5', path: [[46, 53], [43, 57]], start: 0.5, end: 1 },
        { id: 'b4', to: [53.5, 60.5], start: 0.35, end: 0.9, arrow: false },
        { id: 'b1', to: [45, 43], start: 0.55, arrow: false },
        { id: 'b2', to: [55, 43], start: 0.55, arrow: false },
        { id: 'b3', to: [51, 27.5], start: 0.5, arrow: false },
        { id: 'gkB', to: [52, 70.5], start: 0.5, arrow: false },
      ],
      passes: [{ to: 'r4', start: 0.4, end: 0.72 }],
    },
    {
      title: 'ISOLATE THE DEFENDER', text: ['*2 v 1* against the striker.', 'He steps to you? *Pass*.', 'Blues: *everyone gets back*.'],
      tags: { r4: 'DRIVE', r5: 'FREE MAN' }, timing: { move: 2.8 },
      moves: [
        { id: 'r4', to: [58.5, 59.5], start: 0, end: 0.55 },
        { id: 'r5', to: [42, 62], start: 0, end: 0.75 },
        { id: 'b4', path: [[54, 63], [50, 63]], start: 0.2, end: 0.9, arrow: false },
        { id: 'b1', to: [47, 53], start: 0, arrow: false },
        { id: 'b2', to: [56, 51], start: 0, arrow: false },
        { id: 'b3', to: [58, 40], start: 0, arrow: false },
        { id: 'gkB', to: [50.5, 70], start: 0.5, arrow: false },
      ],
      passes: [{ to: 'r5', start: 0.58, end: 0.85 }],
    },
    {
      title: 'SHOOT', text: ['First touch, *shot on target*.'],
      tags: { r5: 'SHOOT' }, shot: [47.8, 77], timing: { move: 2.2 },
      ball: { to: [47.8, 77.5], start: 0.2, end: 0.5 },
      moves: [{ id: 'gkB', to: [52, 70.5], start: 0.2, end: 0.5, arrow: false }],
    },
  ];

  // ---------- clip 3: blues win it, play to the top striker, score ----------
  const c2 = [
    {
      title: 'KEEP IT', text: ['Reds keep it: *5 + 1 v 2*.'],
      tags: { b1: 'PRESS' }, timing: { move: 3.4 },
      passes: [{ to: 'r3', start: 0, end: 0.25 }, { to: 'y', start: 0.32, end: 0.52 }, { to: 'r2', start: 0.6, end: 0.8 }],
      moves: [
        { id: 'b1', to: [47, 33], start: 0.3, end: 0.75, arrow: false },
        { id: 'b2', to: [56, 36], start: 0.5, end: 0.85, arrow: false },
      ],
    },
    {
      title: 'BLUES WIN IT', text: ['A loose pass, and the blues *cut it out*.'],
      tags: { b1: 'WON IT!' }, timing: { move: 2.4 },
      moves: [{ id: 'b1', to: [50, 28.5], start: 0, end: 0.5, arrow: false }],
      passes: [{ to: 'b1', start: 0.15, end: 0.5 }],
    },
    {
      title: 'PLAY TO A STRIKER', text: ['Play it to a *striker*: either end.', 'Then *support him* quickly.', 'Reds lost it: *recover*, get back goal-side.'],
      tags: { b3: 'SHOW', r2: 'RECOVER', r1: 'RECOVER' }, timing: { move: 3.2 },
      passes: [{ to: 'b3', start: 0.2, end: 0.5 }],
      moves: [
        { id: 'b3', to: [56, 19.5], start: 0, end: 0.4 },
        { id: 'b1', to: [44.5, 18.5], start: 0.45, end: 1 },
        { id: 'r2', path: [[59.5, 22], [54, 13]], start: 0.35, end: 1 },
        { id: 'r1', to: [41, 22], start: 0.45, end: 1 },
        { id: 'b2', to: [53, 28], start: 0.5, arrow: false },
        { id: 'gkT', to: [51.5, 4.5], start: 0.5, arrow: false },
      ],
    },
    {
      title: 'ATTACK QUICKLY', text: ['Into the runner *before the reds get back*.'],
      tags: { b1: 'RUN', r1: 'RECOVER' }, timing: { move: 2.8 },
      moves: [
        { id: 'b1', to: [43, 11], start: 0, end: 0.75 },
        { id: 'r1', to: [41, 17], start: 0.1, end: 1 },
        { id: 'r2', to: [51.5, 10], start: 0, end: 0.6, arrow: false },
        { id: 'b3', to: [57.5, 18.5], start: 0.5, arrow: false },
        { id: 'gkT', to: [49, 4.5], start: 0.5, arrow: false },
      ],
      passes: [{ to: 'b1', start: 0.4, end: 0.75 }],
    },
    {
      title: 'SHOOT', text: ['First time, *on target*.'],
      tags: { b1: 'SHOOT' }, shot: [47.8, -2], timing: { move: 2.2 },
      ball: { to: [47.8, -2.5], start: 0.15, end: 0.45 },
      moves: [
        { id: 'gkT', to: [52, 5], start: 0.15, end: 0.45, arrow: false },
        { id: 'r1', to: [40.5, 14.5], start: 0, end: 0.5, arrow: false },
      ],
    },
  ];
  const reset2 = {
    title: 'GO AGAIN', text: ['New ball from the coach.', 'Everyone back: *reds keep it again*.'],
    timing: { move: 3 }, ball: { give: 'c' }, moves: backToStart(),
  };

  // ---------- clip 3: recover and win it back ----------
  const c3 = [
    {
      title: 'KEEP IT', text: ['Reds keep it: *5 + 1 v 2*.'],
      tags: { b1: 'PRESS' }, timing: { move: 3.4 },
      passes: [{ to: 'r3', start: 0, end: 0.25 }, { to: 'y', start: 0.32, end: 0.52 }, { to: 'r3', start: 0.6, end: 0.8 }],
      moves: [
        { id: 'b1', to: [42.5, 34.5], start: 0.2, end: 0.55, arrow: false },
        { id: 'b2', to: [53.5, 41], start: 0.4, end: 0.8, arrow: false },
      ],
    },
    {
      title: 'BLUES WIN IT', text: ['Blue *reads the pass* and nicks it.'],
      tags: { b1: 'WON IT!' }, timing: { move: 2.4 },
      moves: [{ id: 'b1', to: [43.5, 43], start: 0, end: 0.5, arrow: false }],
      passes: [{ to: 'b1', start: 0.15, end: 0.5 }],
    },
    {
      title: 'RECOVER', text: ['Blue plays it to the *striker*.', 'Reds react *straight away*: sprint back goal-side.'],
      tags: { b4: 'SHOW', r5: 'RECOVER' }, timing: { move: 3 },
      passes: [{ to: 'b4', start: 0.3, end: 0.6 }],
      moves: [
        { id: 'b4', to: [42, 56], start: 0, end: 0.4 },
        { id: 'r5', path: [[46.5, 53], [45.5, 61]], start: 0.35, end: 1 },
        { id: 'r3', to: [37, 51], start: 0.4, end: 1 },
        { id: 'b1', to: [53, 47.5], start: 0.5, end: 1 },
        { id: 'b2', to: [56, 46], start: 0.5, arrow: false },
      ],
    },
    {
      title: 'WIN IT BACK', text: ['He tries to turn: *tackle* from goal-side.', 'Reds win it back.'],
      tags: { r5: 'WON IT!' }, timing: { move: 2.4 },
      moves: [
        { id: 'b4', to: [43.5, 57.5], start: 0, end: 0.45, arrow: false },
        { id: 'r5', to: [45.5, 62.5], start: 0, end: 0.45, arrow: false },
        { id: 'r3', to: [39, 55], start: 0, arrow: false },
      ],
      ball: { pass: 'r5', start: 0.45, end: 0.62 },
    },
  ];
  // reds win it back: attack the goal furthest away, play till the ball is dead
  c3.push(
    {
      title: 'GO THE OTHER WAY', text: ['Win it back? *Attack the far goal*.', 'Bounce it off the +1, then into a runner.', 'Blues: *get back and help*.'],
      tags: { y: 'BOUNCE', r2: 'RUN', b3: 'RECOVER' }, timing: { move: 3.4 },
      passes: [{ to: 'y', start: 0, end: 0.28 }, { to: 'r2', start: 0.4, end: 0.72 }],
      moves: [
        { id: 'r2', path: [[60, 25], [61, 21]], start: 0.15, end: 0.72 },
        { id: 'r1', to: [44, 19], start: 0.35, end: 1 },
        { id: 'r4', to: [64, 30], start: 0.35, end: 1 },
        { id: 'r5', to: [47, 52], start: 0.3, end: 1, arrow: false },
        { id: 'b3', to: [53, 14], start: 0.3, end: 0.9, arrow: false },
        { id: 'b1', to: [55, 32.5], start: 0.3, end: 1, arrow: false },
        { id: 'b2', to: [60, 36], start: 0.3, end: 1, arrow: false },
        { id: 'b4', path: [[41.5, 54], [45, 48]], start: 0, end: 1, arrow: false },
        { id: 'gkT', to: [52, 4.5], start: 0.6, arrow: false },
      ],
    },
    {
      title: 'PLAY WHAT YOU SEE', text: ['He follows the runner?', '*Drive on* and shoot.'],
      tags: { r2: 'DRIVE', r1: 'RUN' }, timing: { move: 2.8 },
      moves: [
        { id: 'r2', to: [57, 14], start: 0, end: 0.7 },
        { id: 'r1', to: [43, 12], start: 0, end: 0.75 },
        { id: 'b3', to: [47, 14], start: 0.1, end: 0.75, arrow: false },
        { id: 'r4', to: [63, 22], start: 0, arrow: false },
        { id: 'b1', to: [53, 25], start: 0, arrow: false },
        { id: 'b2', to: [60, 27], start: 0, arrow: false },
        { id: 'b4', to: [44, 31], start: 0, arrow: false },
        { id: 'gkT', to: [51.5, 5], start: 0.4, arrow: false },
      ],
    },
    {
      title: 'WIDE: BALL DEAD', text: ['The shot goes *wide*.', 'Ball off the pitch: *it\'s dead*.'],
      tags: { r2: 'SHOOT' }, shot: [52.2, -2], timing: { move: 2.4 },
      ball: { to: [60, -1.5], start: 0.15, end: 0.55 },
      moves: [{ id: 'gkT', to: [52.5, 4.5], start: 0.15, end: 0.45, arrow: false }],
    },
  );
  const reset3 = {
    title: 'RESET', text: ['Ball dead: everyone *back to the start*.', 'Coach restarts with a *new ball*.'],
    timing: { move: 3 }, ball: { give: 'c' }, moves: backToStart(),
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'breakout-rondo',
    draft: true,
    title: '5 v 4 + 1 Breakout Rondo',
    subtitle: 'Keep it, then break out and score',
    type: 'Rondo',
    category: 'attacking',
    topics: ['Passing', 'Counter-attacks'],
    squad: [12, 14],
    thumb: 'assets/thumbs/breakout-rondo.jpg',
    summary: 'Keep it 5 + 1 v 2 in a small square, then break out and score at either end. Lose it, and the other team counter-attacks.',
    keyPhrase: 'Six, then go',
    ages: { from: 14 },

    cards: [
      { title: 'Reds (with the +1)', lead: 'Keep it, then *break out fast*.',
        columns: [
          { heading: 'In the square', items: ['Move the ball quickly', 'Always show for the pass', '*Count your passes* out loud'] },
          { heading: 'Break out', items: ['After *6 passes*, go to goal', 'Play into a runner leaving the square', '*Isolate a defender*: 2 v 1', 'Attack quickly, shot on target'] },
        ],
        phrase: { big: 'SIX, THEN GO', small: 'Break out fast' } },
      { title: 'Blues and the switch', lead: 'Win it, *play out*, score.',
        columns: [
          { heading: 'Blues', items: ['Two press in the square', 'Win it: play to a *striker*, either end', 'Support him and attack quickly', 'The +1 plays for you too'] },
          { heading: 'Reds who lost it', items: ['*Recover straight away*', 'Sprint back goal-side', 'Win it back: *attack the far goal*'] },
        ],
        phrase: { big: 'LOSE IT? RECOVER', small: 'Every second counts' } },
    ],
    keywords: [
      { word: 'Rondo', meaning: 'A keep-ball game: more players on the ball than defenders, in a small area.' },
      { word: '+1', meaning: 'An extra player who plays for whoever has the ball.' },
      { word: 'Break out', meaning: 'Leave the square with the ball and go to goal.' },
      { word: 'Isolate', meaning: 'Get one defender on his own so you can attack him 2 v 1.' },
      { word: 'Recover', meaning: 'Sprint back goal-side as soon as your team loses the ball.' },
    ],
    training: {
      area: '38 m long with a goal and keeper at each end. An 11 m square in the middle, and a dashed offside line 21 m apart.',
      players: '5 reds, 4 blues (2 in the square, a striker at each end), a +1 and 2 keepers (12 in total).',
      equipment: 'Cones for the zone and the square, bibs in 3 colours, 2 goals, plenty of balls with the coach.',
      setup: [
        'Reds and the +1 keep it 6 v 2 against two blues in the square. A blue striker waits at each end. The +1 plays for whoever has the ball.',
        'After 6 passes, the reds can break out and score in either goal. Where is the space? Where is the overload? Isolate a defender and attack quickly.',
        'If the two blues win it, they play to either striker and attack the goal at that end. Strikers stay inside the offside lines.',
        'The reds who lost it recover quickly and stop the goal. If they win it back, they attack the goal furthest from them.',
        'Game like: everyone gets back and helps. Play till the ball is dead (goal or off the pitch), then a new ball from the coach.',
      ],
    },
    questions: [
      'How many passes have we made? Who is counting?',
      'Who is the free man right now?',
      'When we break out, which defender can we get on his own?',
      'Blues: which striker is free?',
      'Reds: you just lost it. What is your job now?',
    ],

    clips: [
      Object.assign({}, common, {
        id: 'break-out', video: 'videos/breakout-rondo-1.mp4', kicker: 'Clip 1',
        title: 'Six, Then Break Out',
        tagline: 'Keep it 5 + 1 v 2, then go to goal.',
        intro: ['Reds and the +1 keep it *6 v 2* in the square.', 'After *6 passes*, break out to *either goal*.', 'Where\'s the space? *Where\'s the overload?*'],
        steps: [{ title: 'THE SET-UP', text: ['Square in the middle: *reds + the +1 v 2 blues*.', 'A *blue striker* at each end, inside the *dashed offside lines*.', 'Both teams can score at *either end*.'] }]
          .concat(c1, [reset1], realTime(c1, ['Six passes, find the space, *2 v 1*, shot.'])),
        summary: ['*Count your passes*: six, then go.', 'Find the *space* and the *overload*.', '*Isolate a defender* and attack quickly.'],
      }),
      Object.assign({}, common, {
        id: 'other-way', video: 'videos/breakout-rondo-2.mp4', kicker: 'Clip 2',
        title: 'Break Out the Other Way',
        tagline: 'Same game, the other choice.',
        intro: ['Blues press high this time.', 'The space is *at the bottom*.', 'Go where the *overload* is.'],
        steps: [{ title: 'THE SET-UP', text: ['Same set-up. Watch where the *blues go*.'] }]
          .concat(c1b, [reset1], realTime(c1b, ['Six passes, *the other way*, 2 v 1, shot.'])),
        summary: ['Blues high? *Go behind them*.', 'Find the *space* and the *overload*.', 'Either goal: *pick the best one*.'],
      }),
      Object.assign({}, common, {
        id: 'win-it-play-out', video: 'videos/breakout-rondo-3.mp4', kicker: 'Clip 3',
        title: 'Win It, Find the Striker',
        tagline: 'Blues win it and counter. Reds recover.',
        intro: ['The two blues *win it*.', 'Play it to a *striker*: either end.', 'Attack quickly, before the reds get back.'],
        steps: [{ title: 'THE SET-UP', text: ['Same set-up. This time *the blues win it*.'] }]
          .concat(c2, [reset2], realTime(c2, ['Win it, *find the striker*, attack quickly.'])),
        summary: ['Win it: play to a *striker*.', 'Attack quickly, *shot on target*.', 'Reds: *recover* straight away.'],
      }),
      Object.assign({}, common, {
        id: 'recover-reset', video: 'videos/breakout-rondo-4.mp4', kicker: 'Clip 4',
        title: 'Recover and Go Again',
        tagline: 'Win it, attack, recover, go the other way.',
        intro: ['Reds lose it in the square.', 'React *straight away*: get back goal-side.', 'Win it back: *attack the far goal*.'],
        steps: [{ title: 'THE SET-UP', text: ['Same set-up. Watch the *reds react* when they lose it.'] }]
          .concat(c3, [reset3], realTime(c3, ['Win it, attack, recover, *go the other way*.'])),
        summary: ['Lose it? *Recover* straight away.', 'Win it back: *attack the far goal*.', 'Play till the *ball is dead*, then reset.'],
      }),
    ],
  });
})();
