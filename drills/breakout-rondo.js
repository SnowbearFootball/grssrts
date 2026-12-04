/*
 * SESSION (DRAFT): 5 v 5 + 1 Breakout Rondo (Attacking · rondo into a counter-attack)
 * From the owner's own plan (U14+). draft: true keeps it off the site until approved (index.html?drafts#breakout-rondo).
 *
 * 38 m area, goal + keeper each end (end to end, like a normal game). A 21 m zone in the middle and an 11 m square inside it.
 * Reds (5) + the yellow +1 keep it 6 v 2 against two blues in the square; three more blues wait outside the square.
 * 6 passes, then reds can break out and score in the top goal: isolate a defender and attack quickly.
 * Blues win it = play out to a blue team-mate outside the square and score in the bottom goal; reds recover fast.
 * Reds win it back = reset.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom). About 2 units a metre.
 */
(function () {
  const RED = '#e5484d', BLUE = '#3b9ae1', YELLOW = '#e0a91b', COACH = '#2b2b2b';

  const START = {
    c: [7, 37.5], gkT: [50, 4], gkB: [50, 71],
    r1: [44.5, 27], r2: [56.5, 28.5], r3: [38.5, 39], r4: [61.5, 41.5], r5: [48, 48],
    y: [50, 37.5],
    b1: [44, 35.5], b2: [55.5, 38.5],
    b3: [50, 20.5], b4: [50, 54.5], b5: [72, 37.5],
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
      { x: 23.5, y: 17, w: 53, h: 41, fill: 'rgba(59,154,225,0.10)' },
      { x: 38, y: 26.5, w: 24, h: 22, fill: 'rgba(240,205,110,0.28)' },
    ],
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
      title: '4, 5, 6', text: ['Keep the angles: *always show* for the pass.', 'The +1 plays for the reds.'],
      tags: { y: 'FREE MAN' }, timing: { move: 3.6 },
      passes: [{ to: 'r5', start: 0, end: 0.22 }, { to: 'y', start: 0.3, end: 0.48 }, { to: 'r1', start: 0.56, end: 0.76 }],
      moves: [
        { id: 'b2', to: [57, 43], start: 0, end: 0.3, arrow: false },
        { id: 'b1', path: [[45.5, 41.5], [47, 34]], start: 0.15, end: 0.85, arrow: false },
        { id: 'r2', to: [58, 28], start: 0.5, arrow: false },
      ],
    },
    {
      title: 'SIX PASSES: BREAK OUT', text: ['Six passes: now *break out and go to goal*.', 'Play it into a runner leaving the square.', 'Others *join the attack quickly*.'],
      tags: { r2: 'BREAK OUT', r1: 'RUN' }, timing: { move: 3 },
      moves: [
        { id: 'r2', path: [[59.5, 23], [61, 17]], start: 0, end: 0.7 },
        { id: 'r1', path: [[44, 22], [42, 18]], start: 0.55, end: 1 },
        { id: 'r4', to: [64, 27], start: 0.4, end: 1 },
        { id: 'b3', to: [53.5, 14.5], start: 0.35, end: 0.9, arrow: false },
        { id: 'b1', to: [48, 30], start: 0.55, arrow: false },
        { id: 'b2', to: [57, 34], start: 0.55, arrow: false },
        { id: 'gkT', to: [52, 4.5], start: 0.5, arrow: false },
      ],
      passes: [{ to: 'r2', start: 0.4, end: 0.72 }],
    },
    {
      title: 'ISOLATE THE DEFENDER', text: ['*2 v 1*: drive at the last blue.', 'He steps to you? *Pass* to the free man.'],
      tags: { r2: 'DRIVE', r1: 'FREE MAN' }, timing: { move: 2.8 },
      moves: [
        { id: 'r2', to: [58.5, 15.5], start: 0, end: 0.55 },
        { id: 'r1', to: [42, 13], start: 0, end: 0.75 },
        { id: 'b3', path: [[54, 12], [50, 12]], start: 0.2, end: 0.9, arrow: false },
        { id: 'r4', to: [63, 19], start: 0, arrow: false },
        { id: 'b1', to: [48, 22], start: 0, arrow: false },
        { id: 'b2', to: [57, 25], start: 0, arrow: false },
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

  // ---------- clip 2: blues win it, play out, score ----------
  const c2 = [
    {
      title: 'KEEP IT', text: ['Reds keep it: *5 + 1 v 2*.'],
      tags: { b2: 'PRESS' }, timing: { move: 3.4 },
      passes: [{ to: 'r3', start: 0, end: 0.25 }, { to: 'y', start: 0.32, end: 0.52 }, { to: 'r2', start: 0.6, end: 0.8 }],
      moves: [
        { id: 'b1', to: [47, 34], start: 0.3, end: 0.7, arrow: false },
        { id: 'b2', to: [57, 36.5], start: 0.5, end: 0.85, arrow: false },
      ],
    },
    {
      title: 'BLUES WIN IT', text: ['A loose pass, and the blues *cut it out*.'],
      tags: { b2: 'WON IT!' }, timing: { move: 2.4 },
      moves: [{ id: 'b2', to: [59, 34], start: 0, end: 0.5, arrow: false }],
      passes: [{ to: 'b2', start: 0.15, end: 0.5 }],
    },
    {
      title: 'PLAY OUT', text: ['Play it out to a *blue on the outside*.', 'Reds lost it: *recover*, get back goal-side.'],
      tags: { r4: 'RECOVER', r5: 'RECOVER' }, timing: { move: 3.2 },
      passes: [{ to: 'b5', start: 0.05, end: 0.38 }],
      moves: [
        { id: 'b5', to: [72, 40], start: 0, end: 0.35 },
        { id: 'b2', to: [57, 50], start: 0.35, end: 1 },
        { id: 'b4', to: [43, 58], start: 0.3, end: 0.9 },
        { id: 'r4', to: [64.5, 50], start: 0.3, end: 1 },
        { id: 'r5', to: [50, 54.5], start: 0.35, end: 1 },
        { id: 'r2', to: [58, 38], start: 0.45, arrow: false },
        { id: 'b1', to: [45, 47], start: 0.45, arrow: false },
      ],
    },
    {
      title: 'ATTACK QUICKLY', text: ['Drive forward, then find the runner.', 'Reds: *sprint back*, every second counts.'],
      tags: { b5: 'DRIVE', b4: 'RUN', r5: 'RECOVER' }, timing: { move: 3 },
      moves: [
        { id: 'b5', to: [70, 55], start: 0, end: 0.55 },
        { id: 'b4', to: [42, 62], start: 0, end: 0.75 },
        { id: 'b2', to: [58, 65], start: 0, end: 0.8, arrow: false },
        { id: 'r4', to: [66, 51], start: 0.1, end: 1, arrow: false },
        { id: 'r5', to: [48, 56], start: 0.1, end: 1 },
        { id: 'r2', to: [58, 46], start: 0, arrow: false },
        { id: 'gkB', to: [49, 70.5], start: 0.5, arrow: false },
      ],
      passes: [{ to: 'b4', start: 0.55, end: 0.85 }],
    },
    {
      title: 'SHOOT', text: ['First time, *on target*, before the reds get back.'],
      tags: { b4: 'SHOOT' }, shot: [47.5, 77], timing: { move: 2.2 },
      ball: { to: [47.5, 77.5], start: 0.15, end: 0.45 },
      moves: [
        { id: 'gkB', to: [52, 70.5], start: 0.15, end: 0.45, arrow: false },
        { id: 'r5', to: [46.5, 59], start: 0, end: 0.5, arrow: false },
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
      title: 'RECOVER', text: ['Blue plays out to a team-mate.', 'Reds react *straight away*: sprint back goal-side.'],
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
        { id: 'b4', to: [43, 58.5], start: 0, end: 0.45, arrow: false },
        { id: 'r5', to: [45.5, 62.5], start: 0, end: 0.45, arrow: false },
        { id: 'r3', to: [39, 55], start: 0, arrow: false },
      ],
      ball: { pass: 'r5', start: 0.45, end: 0.62 },
    },
  ];
  const reset3 = {
    title: 'RESET', text: ['Reds won it back: *reset*.', 'Ball to the coach, everyone back to the start.'],
    timing: { move: 3 }, passes: [{ to: 'c', start: 0, end: 0.45 }], moves: backToStart(0.1),
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'breakout-rondo',
    draft: true,
    title: '5 v 5 + 1 Breakout Rondo',
    subtitle: 'Keep it, then break out and score',
    type: 'Rondo',
    category: 'attacking',
    topics: ['Passing', 'Counter-attacks'],
    squad: [12, 14],
    thumb: 'assets/thumbs/breakout-rondo.jpg',
    summary: 'Keep it 5 + 1 v 2 in a small square, then break out and score. Lose it, and the other team counter-attacks.',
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
          { heading: 'Blues', items: ['Two press in the square', 'Win it: play to a *blue on the outside*', 'Attack the other goal quickly'] },
          { heading: 'Reds who lost it', items: ['*Recover straight away*', 'Sprint back goal-side', 'Win it back: *reset*'] },
        ],
        phrase: { big: 'LOSE IT? RECOVER', small: 'Every second counts' } },
    ],
    keywords: [
      { word: 'Rondo', meaning: 'A keep-ball game: more players on the ball than defenders, in a small area.' },
      { word: '+1', meaning: 'An extra player who plays for the reds in the square.' },
      { word: 'Break out', meaning: 'Leave the square with the ball and go to goal.' },
      { word: 'Isolate', meaning: 'Get one defender on his own so you can attack him 2 v 1.' },
      { word: 'Recover', meaning: 'Sprint back goal-side as soon as your team loses the ball.' },
    ],
    training: {
      area: '38 m long with a goal and keeper at each end. A 21 m zone in the middle and an 11 m square inside it.',
      players: '5 reds, 5 blues, a +1 and 2 keepers (13 in total).',
      equipment: 'Cones for the zone and the square, bibs in 3 colours, 2 goals, plenty of balls with the coach.',
      setup: [
        'Reds and the +1 keep it 6 v 2 against two blues in the square. Three blues wait outside the square.',
        'After 6 passes, the reds can break out and score in their goal: isolate a defender and attack quickly.',
        'If the two blues win it, they play to a blue on the outside and try to score in the other goal.',
        'The reds who lost it recover quickly and stop the goal. If they win it back, reset.',
      ],
    },
    questions: [
      'How many passes have we made? Who is counting?',
      'Who is the free man right now?',
      'When we break out, which defender can we get on his own?',
      'Blues: where is your team-mate outside the square?',
      'Reds: you just lost it. What is your job now?',
    ],

    clips: [
      Object.assign({}, common, {
        id: 'break-out', video: 'videos/breakout-rondo-1.mp4', kicker: 'Clip 1',
        title: 'Six, Then Break Out',
        tagline: 'Keep it 5 + 1 v 2, then go to goal.',
        intro: ['Reds and the +1 keep it *6 v 2* in the square.', 'After *6 passes*, break out and score.', '*Isolate a defender* and attack quickly.'],
        steps: [{ title: 'THE SET-UP', text: ['Square in the middle: *reds + the +1 v 2 blues*.', 'Three blues wait outside. Goal at each end.', 'Reds attack the top goal, blues the bottom.'] }]
          .concat(c1, [reset1], realTime(c1, ['Six passes, break out, *2 v 1*, shot.'])),
        summary: ['*Count your passes*: six, then go.', 'Play into a runner *leaving the square*.', '*Isolate a defender* and attack quickly.'],
      }),
      Object.assign({}, common, {
        id: 'win-it-play-out', video: 'videos/breakout-rondo-2.mp4', kicker: 'Clip 2',
        title: 'Win It, Play Out',
        tagline: 'Blues win it and counter. Reds recover.',
        intro: ['The two blues *win it*.', 'Play out to a *blue on the outside*.', 'Attack the other goal before the reds get back.'],
        steps: [{ title: 'THE SET-UP', text: ['Same set-up. This time *the blues win it*.'] }]
          .concat(c2, [reset2], realTime(c2, ['Win it, *play out*, attack quickly.'])),
        summary: ['Win it: *play out* to the outside.', 'Attack quickly, *shot on target*.', 'Reds: *recover* straight away.'],
      }),
      Object.assign({}, common, {
        id: 'recover-reset', video: 'videos/breakout-rondo-3.mp4', kicker: 'Clip 3',
        title: 'Recover and Reset',
        tagline: 'Lose it? Sprint back and win it back.',
        intro: ['Reds lose it in the square.', 'React *straight away*: get back goal-side.', 'Win it back: *reset*.'],
        steps: [{ title: 'THE SET-UP', text: ['Same set-up. Watch the *reds react* when they lose it.'] }]
          .concat(c3, [reset3], realTime(c3, ['Lose it, *recover*, win it back.'])),
        summary: ['Lose it? *Recover* straight away.', 'Get *goal-side*, then tackle.', 'Win it back: *reset* and go again.'],
      }),
    ],
  });
})();
