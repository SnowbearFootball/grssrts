/*
 * SESSION (DRAFT): Pressing: 5 Gates Game (Defending · pressing game)
 * From the owner's own plan "Pressing as a team" (U11+). draft: true keeps it off the site until approved.
 *
 * 7 v 7 including keepers, big goal each end, five dribble gates (G) on the pitch, as drawn: one near each corner, one in the middle.
 * Goal in a big goal = 2 points, dribble through a gate = 1 point. Stop the dribble with a high press, block central
 * progression, high intensity, defend 1 v 1 and as a team. Greens attack down the screen, blues press up it. Both teams 2-3-1.
 * Owner: it's a NORMAL game with gates added. The gates are the TRIGGERS to press and stop them coming forward (standing off isn't
 * always wrong: it depends where they are). Play carries on after a gate, so points add up: gate (1) + cross and goal (2) = 3.
 * After a goal, restart from that keeper. Half a pitch, changed to suit numbers and age; the formation can vary.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', RED = '#e5484d';
  const gate = (x1, x2, y) => ({ a: [x1, y], b: [x2, y], dash: true, label: 'G', cone: RED });
  const rt = (o) => Object.assign({ title: 'IN REAL TIME', text: ['Again at *match speed*.', '*Fast and intense*: no rest on the ball.'], noArrows: true }, o,
    { timing: Object.assign({ stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.6 }, o.timing || {}) });
  const drift = (id, x, y) => ({ id, to: [x, y], start: 0.05, end: 0.95, arrow: false });
  const run = (id, ...path) => ({ id, path, start: 0.12, end: 0.8, ease: 'out' });

  const common = {
    plain: true,
    goals: [[50, 'top'], [50, 'bottom']], goalScale: 1.4,
    marks: [{ x: 22, y: -3, w: 56, h: 33 }, { x: 34, y: -3, w: 32, h: 16 }, { cx: 50, cy: 30, r: 9, a0: 0, a1: Math.PI }],
    edges: [gate(8, 18, 24), gate(82, 92, 24), gate(45, 55, 44), gate(8, 18, 55), gate(82, 92, 55)],
    playerScale: 0.8,
    turnToPass: true,
    facing: { a: 1, d: -1, k: 1, k2: -1 },
    teamColors: { k2: '#2b2b2b' },
    legendTeams: [{ label: 'Greens (on the ball)', color: G }, { label: 'Blues (pressing)', color: B }],
    players: [
      { id: 'gk', team: 'k', label: 'GK', x: 50, y: 5 },
      { id: 'GA', team: 'a', x: 36, y: 20 }, { id: 'GB', team: 'a', x: 65, y: 20 },
      { id: 'GL', team: 'a', x: 13, y: 36 }, { id: 'GM', team: 'a', x: 37, y: 37 }, { id: 'GR', team: 'a', x: 82, y: 35 },
      { id: 'GS', team: 'a', x: 50, y: 56 },
      { id: 'BF', team: 'd', x: 54, y: 28 },
      { id: 'BL', team: 'd', x: 22, y: 45 }, { id: 'BM', team: 'd', x: 50, y: 38 }, { id: 'BR', team: 'd', x: 73, y: 45 },
      { id: 'BD1', team: 'd', x: 36, y: 58 }, { id: 'BD2', team: 'd', x: 62, y: 60 },
      { id: 'bk', team: 'k2', label: 'GK', x: 50, y: 70 },
    ],
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'press-five-gates',
    draft: true,
    title: 'Pressing: 5 Gates Game',
    subtitle: '7 v 7: the gates are your triggers to press',
    type: 'Game',
    category: 'defending',
    topics: ['Pressing', 'Small-sided games'],
    squad: [12, 16],
    thumb: 'assets/thumbs/press-five-gates.jpg',
    summary: 'A normal 7 v 7 with five dribble gates added. A goal is worth 2 points, dribbling through a gate is worth 1, and play carries on, so one attack can earn both. The gates are your triggers: press, stop them coming forward, and defend 1 v 1 and as a team.',
    keyPhrase: 'One goes, we all go',
    ages: { from: 11 },

    cards: [
      {
        title: 'Your 1 v 1',
        lead: 'Is he near a *gate*? That\'s your *trigger to press*.',
        columns: [
          { heading: 'Get there', items: ['Go *as the ball travels*', '*Sprint*, then slow down', 'Stop *between him and the gate*'] },
          { heading: 'Stop the dribble', items: ['*Low and side on*', '*Patient*: don\'t dive in', 'Sideways or back = *job done*', 'Heavy touch? *Win it*'] },
        ],
        phrase: { big: 'STOP THE DRIBBLE', small: 'Get out as the ball travels' },
      },
      {
        title: 'As a team',
        lead: 'One presses, *everyone moves*.',
        columns: [
          { heading: 'Together', items: ['*Block the middle* first', 'Nearest player *presses*', 'Next player *covers*, never level', 'Far side *tucks in*'] },
          { heading: 'Win it', items: ['Beaten? *Cover steps in*, you recover', 'Won it high? Look for the *goal* first', 'Gate, goal *or both*: play carries on'] },
        ],
        phrase: { big: 'ONE GOES, WE ALL GO', small: 'Press, cover, tuck in' },
      },
    ],
    keywords: [
      { word: 'Trigger', meaning: 'Something that tells you to press. Here, it\'s an attacker getting the ball with a gate in front of him.' },
      { word: 'High press', meaning: 'Closing the other team down near their own goal, instead of dropping back and waiting.' },
      { word: 'Gate (G)', meaning: 'Two cones. Dribble the ball through them for 1 point. A pass through doesn\'t count.' },
      { word: 'Cover', meaning: 'Being behind and to the side of the player who is pressing, ready if he gets beaten.' },
      { word: 'Block the middle', meaning: 'Standing in the way of passes and dribbles through the centre of the pitch.' },
      { word: 'Tuck in', meaning: 'The player furthest from the ball comes in towards the middle, so there are no big gaps.' },
    ],
    training: {
      area: 'Half a pitch. Change the size to suit your numbers and age group.',
      players: '7 v 7, including a keeper each. Shown as 2-3-1, but you can vary the formation.',
      equipment: 'Two big goals, 10 cones for the five gates, bibs, plenty of balls by each goal.',
      setup: [
        'Put out five gates: two near the top corners, one in the middle, two near the bottom corners.',
        'It\'s a normal game with gates added. The gates are the triggers to press and stop them coming forward.',
        'Goal in a big goal = 2 points. Dribbling through any gate = 1 point.',
        'Either team can score through any gate. You must dribble through it, not pass.',
        'Play carries on after a gate, so points add up. Dribble through a wide gate (1), cross it and a team-mate scores (2) = 3 points.',
        'After a goal, restart from that keeper. Keep it fast and intense.',
        'Short games with a rest in between, so the press stays at full speed.',
      ],
    },
    questions: [
      'When did you start your run: before, during or after the pass?',
      'Which gate was he looking at? Were you in the way?',
      'Your team-mate is pressing. Where should you be?',
      'How did we stop them playing through the middle?',
      'You won it: was the gate on, the goal, or both?',
    ],

    clips: [
      // ---------------- 1: the 1 v 1 ----------------
      Object.assign({}, common, {
        id: 'stop-the-dribble',
        video: 'videos/press-five-gates-1.mp4',
        kicker: 'Clip 1 · Defend 1 v 1',
        title: 'Stop the Dribble',
        tagline: 'A normal game. Each gate is a trigger to press.',
        intro: ['Goal: *2 points*. Dribble through a gate (G): *1 point*.', 'Near a gate? That\'s your *trigger to press*.', 'Win it: score with a gate, a goal, *or both*.'],
        keyPhrase: { big: 'STOP THE DRIBBLE', small: 'Near a gate? Trigger to press' },
        ball: { owner: 'GB' },
        steps: [
          { title: 'THE SET-UP', text: ['A *normal game*, 7 v 7, plus five gates (*G*).', 'Goal = *2 points*. Dribble through a gate = *1 point*.', 'Both teams can use *any gate*.'] },
          {
            title: 'DANGER: HE\'S NEAR A GATE',
            text: ['He gets it with a *gate* in front of him.', 'The blue backs off: *here*, that\'s too far.'],
            tags: { BR: 'TOO FAR OFF' }, timing: { move: 2.6 },
            moves: [
              { id: 'GR', to: [85, 38], start: 0, end: 0.5, arrow: false }, { id: 'BR', to: [74, 51], start: 0.1, end: 0.9 },
              drift('BM', 55, 39), drift('BL', 27, 45), drift('GM', 42, 36), drift('GS', 55, 55), drift('BD2', 65, 61), drift('BF', 58, 28),
            ],
            passes: [{ to: 'GR', start: 0.05, end: 0.5 }],
          },
          {
            title: 'HE COMES FORWARD',
            text: ['Through the gate: *1 point*.', 'And he\'s *still coming*: play carries on.'],
            tags: { GR: '1 POINT' }, timing: { move: 2.6 },
            moves: [
              { id: 'GR', path: [[87, 48], [87, 62]], start: 0, end: 0.85 }, { id: 'BR', to: [79, 60], start: 0.3, end: 0.95, arrow: false },
              drift('GS', 60, 53), drift('BD2', 70, 63), drift('BM', 58, 43), drift('GM', 45, 38),
            ],
          },
          {
            title: 'REWIND',
            text: ['*Rewind*. Same pass...', '...but this time, *go and press*.'],
            timing: { move: 2 },
            ball: { pass: 'GB', start: 0, end: 0.8, arrow: false },
            moves: [drift('GR', 82, 35), drift('BR', 73, 45), drift('BM', 50, 38), drift('BL', 22, 45), drift('GM', 37, 37), drift('GS', 50, 56), drift('BD2', 62, 60), drift('BF', 54, 28)],
          },
          {
            title: 'GATE = TRIGGER TO PRESS',
            text: ['Ball going near a gate? *That\'s the trigger*.', 'Go *as the ball travels*: sprint now.', 'Stop *between him and the gate*.'],
            tags: { BR: 'PRESS' }, timing: { move: 2.8 },
            moves: [
              { id: 'GR', to: [85, 37], start: 0, end: 0.5, arrow: false }, { id: 'BR', path: [[79, 47], [84, 45]], start: 0.08, end: 0.62, ease: 'out' },
              drift('BM', 62, 42), drift('BL', 33, 44), drift('GM', 43, 36), drift('GS', 56, 54), drift('BD2', 71, 58), drift('BD1', 46, 59), drift('BF', 62, 27),
            ],
            passes: [{ to: 'GR', start: 0.05, end: 0.5 }],
          },
          {
            title: 'LOW AND SIDE ON',
            text: ['*Slow down*. Be patient, don\'t dive in.', 'Stay in the way of the *gate*.', 'He goes sideways or back? *Job done*.'],
            tags: { BR: 'SIDE ON' }, timing: { move: 2.8 },
            moves: [
              { id: 'GR', path: [[89, 39], [88, 40]], start: 0, end: 0.8 }, { id: 'BR', path: [[88, 47], [88, 48]], start: 0.08, end: 0.85 },
              drift('GB', 69, 22), drift('BM', 65, 43), drift('GS', 60, 52), drift('BF', 66, 28),
            ],
          },
          {
            title: 'WIN THE BALL',
            text: ['He takes a *heavy touch*.', 'That\'s your chance: *go and win it*.'],
            tags: { BR: 'WON IT!' }, timing: { move: 2 },
            moves: [{ id: 'BR', to: [86, 43], start: 0.2, end: 0.6, ease: 'out' }, { id: 'GR', to: [92, 40], start: 0.1, end: 0.7, arrow: false }, drift('GB', 72, 21), drift('BM', 66, 41)],
            ball: { pass: 'BR', start: 0.1, end: 0.55, arrow: false },
          },
          {
            title: 'THROUGH THE GATE',
            text: ['Won it? *Go forward, fast*.', 'Through the wide gate: *1 point*...', '...and *play carries on*. Team-mates, get up there.'],
            tags: { BR: '1 POINT' }, timing: { move: 2.8 },
            moves: [
              { id: 'BR', path: [[87, 32], [87, 16]], start: 0, end: 0.85 }, { id: 'BF', to: [63, 19], start: 0.1, end: 0.95 },
              { id: 'BL', to: [40, 27], start: 0.05, end: 1 }, { id: 'BM', to: [66, 31], start: 0.1, end: 1 },
              { id: 'GR', to: [92, 31], start: 0.25, end: 1, arrow: false }, { id: 'GB', to: [76, 20.5], start: 0.15, end: 0.95, arrow: false },
              drift('GA', 47, 19), drift('GM', 48, 32), drift('BD1', 48, 53), drift('BD2', 69, 51), drift('GS', 58, 49), drift('gk', 53, 4.5),
            ],
          },
          {
            title: 'CROSS IT',
            text: ['*Cross* while they\'re still getting back.', 'One to the *front*, one to the *back post*, one on the *edge*.'],
            tags: { BR: 'CROSS', BL: 'BACK POST' }, timing: { move: 2.6 },
            passes: [{ to: 'BF', start: 0.25, end: 0.72 }],
            moves: [
              { id: 'BF', path: [[58, 14], [52, 11.5]], start: 0.15, end: 0.75 }, { id: 'BL', to: [40, 12], start: 0, end: 0.85 }, { id: 'BM', to: [60, 24], start: 0.05, end: 0.9 },
              { id: 'GB', to: [80, 20.5], start: 0, end: 0.5, arrow: false }, drift('GA', 47.5, 20.5), drift('GM', 52, 27), { id: 'gk', to: [55, 4.5], start: 0, end: 0.5, arrow: false },
            ],
          },
          {
            title: 'GATE + GOAL = 3 POINTS',
            text: ['*Goal*: 2 points.', 'Gate (*1*) + goal (*2*) = *3 points* from winning it once.'],
            tags: { BF: '3 POINTS' }, shot: [48, -2], timing: { move: 1.8 },
            ball: { to: [47.8, -2.5], start: 0.1, end: 0.45 },
            moves: [{ id: 'gk', to: [53, 4.5], start: 0.15, end: 0.5, arrow: false }],
          },
          // goal, so restart from that keeper; the other side at match speed: win it, wide gate, cross, goal
          rt({
            timing: { move: 1.8 },
            ball: { pass: 'gk', start: 0.1, end: 0.65 },
            moves: [
              { id: 'gk', to: [50, 4.5], start: 0, end: 0.6 },
              drift('GB', 70, 18), drift('GA', 38, 18), drift('GR', 86, 34), drift('GM', 45, 30), drift('GL', 13, 34), drift('GS', 52, 53),
              drift('BR', 78, 27), drift('BF', 55, 20), drift('BM', 57, 33), drift('BL', 31, 29), drift('BD1', 41, 57), drift('BD2', 63, 57),
            ],
          }),
          rt({
            timing: { move: 1.7 },
            passes: [{ to: 'GB', start: 0.1, end: 0.75 }],
            moves: [
              drift('GB', 65, 20), drift('GA', 36, 20), drift('GR', 83, 36), drift('GM', 42, 35), drift('GS', 48, 55),
              drift('BR', 74, 36), drift('BF', 55, 25), drift('BM', 52, 38), drift('BL', 27, 42), drift('BD1', 36, 58), drift('BD2', 60, 60),
            ],
          }),
          rt({
            passes: [{ to: 'GA', start: 0, end: 0.75 }],
            moves: [{ id: 'BF', to: [45, 24], start: 0, end: 0.9 }, drift('BR', 66, 40), drift('BM', 46, 37), drift('BL', 24, 42), drift('GL', 12, 36), drift('GM', 40, 33)],
          }),
          rt({
            passes: [{ to: 'GL', start: 0, end: 0.7 }],
            moves: [{ id: 'BL', path: [[18, 44], [14, 44]], start: 0.05, end: 0.85, ease: 'out' }, drift('BM', 35, 41), drift('BR', 57, 40), drift('BD1', 27, 57), drift('BD2', 50, 60), drift('BF', 38, 26), drift('GM', 33, 34), drift('GS', 42, 54)],
          }),
          rt({
            timing: { move: 1.3 },
            moves: [{ id: 'GL', to: [9, 38], start: 0, end: 0.8 }, { id: 'BL', to: [11, 46], start: 0.05, end: 0.85 }, drift('BM', 33, 42), drift('GA', 32, 21), drift('BF', 35, 27)],
          }),
          rt({
            timing: { move: 1.1 },
            ball: { pass: 'BL', start: 0.1, end: 0.6 },
            moves: [{ id: 'BL', to: [13, 40], start: 0.1, end: 0.6, ease: 'out' }, { id: 'GL', to: [7, 39], start: 0, end: 0.7 }, drift('GA', 29, 20)],
          }),
          rt({
            timing: { move: 1.9 },
            moves: [
              { id: 'BL', path: [[13, 32], [13, 16]], start: 0, end: 0.9 }, { id: 'GL', to: [7, 30], start: 0.2, end: 1 }, { id: 'GA', to: [24, 20.5], start: 0.1, end: 0.9 },
              { id: 'BF', to: [38, 18], start: 0, end: 1 }, { id: 'BR', to: [62, 24], start: 0, end: 1 }, { id: 'BM', to: [34, 30], start: 0, end: 1 },
              drift('GM', 43, 26), drift('GB', 54, 17), drift('gk', 47, 4.5), drift('BD1', 32, 50), drift('BD2', 49, 53), drift('GS', 41, 48),
            ],
          }),
          rt({
            timing: { move: 1.4 },
            passes: [{ to: 'BF', start: 0.05, end: 0.65 }],
            moves: [
              { id: 'BF', path: [[43, 14], [48, 11.5]], start: 0, end: 0.7 }, { id: 'BR', to: [61, 12], start: 0, end: 0.9 }, { id: 'BM', to: [41, 21], start: 0, end: 1 },
              { id: 'GA', to: [20, 20.5], start: 0, end: 0.6 }, { id: 'gk', to: [45, 4.5], start: 0, end: 0.5 }, drift('GB', 54, 14), drift('GM', 48, 21),
            ],
          }),
          rt({ timing: { move: 1.2, hold: 1 }, ball: { to: [52.2, -2.5], start: 0.05, end: 0.45 }, moves: [{ id: 'gk', to: [47, 4.5], start: 0.05, end: 0.5 }] }),
        ],
        summary: ['Near a gate? *Trigger to press*.', 'Go *as the ball travels*, then low and side on.', 'Stop him *coming forward*.', 'Win it: gate + goal = *3 points*.'],
      }),

      // ---------------- 2: the team ----------------
      Object.assign({}, common, {
        id: 'press-as-a-team',
        video: 'videos/press-five-gates-2.mp4',
        kicker: 'Clip 2 · Defend as a team',
        title: 'Press as a Team',
        tagline: 'One presses, everyone moves. Block the middle.',
        intro: ['*Press high* as soon as they play out.', '*Block the middle* first.', 'One goes, *we all go*.'],
        keyPhrase: { big: 'ONE GOES, WE ALL GO', small: 'Press, cover, tuck in' },
        ball: { owner: 'gk' },
        steps: [
          { title: 'THE SET-UP', text: ['Same game: goal = *2*, gate = *1*.', 'The quickest way to goal is *through the middle*.', 'So we *block that first*.'] },
          {
            title: 'BLOCK THE MIDDLE',
            text: ['Striker presses from the *inside*: show them wide.', 'Midfielder *blocks* the pass into the centre.', 'Everyone up, *close together*.'],
            tags: { BF: 'PRESS', BM: 'BLOCK' }, timing: { move: 3 },
            lanes: [{ from: 'GB', to: 'GM', blocked: true }],
            passes: [{ to: 'GB', start: 0.05, end: 0.45 }],
            moves: [
              run('BF', [59, 26], [61, 25]), run('BM', [51, 34]), run('BR', [71, 40]), run('BL', [32, 41]),
              drift('BD1', 41, 54), drift('BD2', 61, 56), drift('GM', 42, 38), drift('GS', 51, 51), drift('GR', 84, 34), drift('GL', 14, 37),
            ],
          },
          {
            title: 'PRESS AND COVER',
            text: ['Ball goes wide, near a gate: *trigger*. Nearest player presses.', 'Next player *covers*: behind him, not level.', 'Block the pass back. Far side *tucks in*.'],
            tags: { BR: 'PRESS', BM: 'COVER', BF: 'BLOCK', BL: 'TUCK IN' }, timing: { move: 3 },
            lanes: [{ from: 'GR', to: 'GB', blocked: true }],
            passes: [{ to: 'GR', start: 0.05, end: 0.48 }],
            moves: [
              { id: 'BR', path: [[78, 43], [83, 42]], start: 0.08, end: 0.65, ease: 'out' }, run('BM', [59, 41], [67, 47.5]), run('BF', [70, 27]), run('BL', [42, 41]),
              drift('BD1', 51, 58), drift('BD2', 71, 60), drift('GS', 60, 54), drift('GM', 51, 33), drift('GL', 20, 35), drift('bk', 53, 67), drift('GB', 66, 19), drift('GR', 86, 34),
            ],
          },
          {
            title: 'BEATEN? COVER STEPS IN',
            text: ['He beats the first defender, *inside*.', 'Cover is already there: *steps in* and slows him.', 'Beaten player *recovers* behind.'],
            tags: { BR: 'RECOVER', BM: 'PRESS' }, timing: { move: 3 },
            moves: [
              { id: 'GR', path: [[80, 35], [76, 39]], start: 0, end: 0.7 }, { id: 'BM', to: [71, 45], start: 0.2, end: 0.75, ease: 'out' },
              { id: 'BR', path: [[82, 46], [78, 51]], start: 0.35, end: 1 }, drift('BL', 48, 38), drift('GL', 24, 35), drift('GS', 63, 53), drift('BF', 68, 29), drift('GM', 56, 31),
            ],
          },
          {
            title: 'WIN IT HIGH',
            text: ['Two blues round the ball: *nowhere to go*.', '*Win it*.'],
            tags: { BM: 'WON IT!' }, timing: { move: 2 },
            ball: { pass: 'BM', start: 0.15, end: 0.55, arrow: false },
            moves: [{ id: 'BM', to: [72, 42], start: 0.15, end: 0.55, ease: 'out' }, { id: 'GR', to: [79, 40], start: 0, end: 0.6, arrow: false }, drift('BL', 49, 31), drift('GM', 59, 33), drift('BF', 63, 29), drift('BR', 80, 47)],
          },
          {
            title: 'LOOK FOR THE GOAL',
            text: ['Won it high: the *goal is close*.', 'Quick pass forward *before they get back*.'],
            tags: { BF: 'SPIN' }, timing: { move: 2.4 },
            passes: [{ to: 'BF', start: 0.2, end: 0.72 }],
            moves: [{ id: 'BF', path: [[57, 25], [54, 20]], start: 0.05, end: 0.75 }, { id: 'BL', path: [[44, 26], [42, 18]], start: 0.05, end: 0.95 }, drift('GB', 63, 17), drift('GA', 37, 14), drift('BM', 67, 35), drift('GM', 58, 28), drift('gk', 53, 5.5)],
          },
          {
            title: 'FINISH: 2 POINTS',
            text: ['*Shoot* on target.', 'Goal = *2*. Go through a *gate* on the way? That\'s *1 more*.'],
            tags: { BF: '2 POINTS' }, shot: [48, -2], timing: { move: 1.8 },
            ball: { to: [47.8, -2.5], start: 0.1, end: 0.5 },
            moves: [{ id: 'gk', to: [51.5, 4.5], start: 0.15, end: 0.55, arrow: false }, drift('GB', 60, 15), drift('BL', 43, 14)],
          },
          // the other side at match speed
          rt({
            timing: { move: 1.6 },
            ball: { pass: 'gk', start: 0.1, end: 0.7 },   // keeper gets the ball out of the net: quick restart
            moves: [
              { id: 'gk', to: [50, 4.5], start: 0, end: 0.7 },
              drift('GA', 36, 17), drift('GB', 64, 18), drift('GL', 16, 35), drift('GM', 56, 30), drift('GR', 83, 37), drift('GS', 54, 54),
              drift('BF', 49, 25), drift('BM', 60, 39), drift('BL', 35, 30), drift('BR', 74, 43), drift('BD1', 44, 57), drift('BD2', 64, 59), drift('bk', 50, 69),
            ],
          }),
          rt({
            timing: { move: 1.5 },
            moves: [
              drift('GA', 35, 20), drift('GB', 65, 20), drift('GL', 14, 36), drift('GM', 55, 32), drift('GR', 85, 36), drift('GS', 50, 54),
              drift('BF', 47, 27), drift('BM', 50, 38), drift('BL', 29, 40), drift('BR', 70, 41), drift('BD1', 38, 56), drift('BD2', 58, 57),
            ],
            passes: [{ to: 'GA', start: 0.05, end: 0.75 }],
          }),
          rt({
            passes: [{ to: 'GL', start: 0.05, end: 0.65 }],
            moves: [
              { id: 'BL', path: [[22, 43], [17, 43]], start: 0.05, end: 0.8, ease: 'out' }, { id: 'BF', to: [31, 27], start: 0.05, end: 0.9 }, drift('BM', 33, 45), drift('BR', 54, 38),
              drift('BD1', 30, 59), drift('BD2', 49, 58), drift('GS', 41, 53), drift('GM', 49, 32),
            ],
          }),
          rt({
            timing: { move: 1.5 },
            moves: [{ id: 'GL', path: [[20, 36], [24, 39]], start: 0, end: 0.8 }, { id: 'BM', to: [29, 44], start: 0.15, end: 0.85 }, { id: 'BL', path: [[18, 47], [22, 50]], start: 0.25, end: 1 }, drift('BF', 33, 29), drift('BR', 50, 38), drift('GM', 46, 32)],
          }),
          rt({
            timing: { move: 1 },
            ball: { pass: 'BM', start: 0.1, end: 0.55 },
            moves: [{ id: 'BM', to: [28, 41], start: 0.1, end: 0.55, ease: 'out' }, { id: 'GL', to: [21, 40], start: 0, end: 0.6 }, drift('BF', 38, 28), drift('BR', 53, 32), drift('BL', 20, 47)],
          }),
          rt({
            timing: { move: 1.5 },
            passes: [{ to: 'BF', start: 0.05, end: 0.6 }],
            moves: [{ id: 'BF', path: [[43, 24], [46, 20]], start: 0, end: 0.75 }, { id: 'BR', path: [[56, 25], [58, 18]], start: 0, end: 1 }, drift('GA', 37, 17), drift('GB', 64, 14), drift('BM', 32, 34), drift('GM', 44, 29)],
          }),
          rt({ timing: { move: 1.2, hold: 1 }, ball: { to: [52.2, -2.5], start: 0.05, end: 0.5 }, moves: [{ id: 'gk', to: [47, 5], start: 0.05, end: 0.5 }, drift('GA', 40, 15), drift('BR', 57, 14)] }),
        ],
        summary: ['*Block the middle*, show them wide.', 'Nearest *presses*, next *covers*, far side *tucks in*.', 'Beaten? *Cover steps in*.', 'Win it high: gate, goal *or both*.'],
      }),
    ],
  });
})();
