/*
 * SESSION (DRAFT): Press as a Pack: Pressing Triggers (Defending · pressing)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved
 * (index.html?drafts#pressing-triggers).
 *
 * 1: 4 v 3 + a target: blues stay compact and wait for a trigger (back to goal, slow pass, bad touch), then go as a
 * pack: press, cover, balance. 2: playing out from the keeper against a press: show it wide, the pass to the full-back
 * is the trigger, trap him on the line, block the pass back, win it and score quickly. 3: 5 v 5 + keepers: win it in
 * the final third and score = double.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  const G = '#2fbf7f', B = '#3b9ae1', COACH = '#6b7280', K = '#2b2b2b';
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.7 };
  const rt = (o) => Object.assign({ title: 'IN REAL TIME', text: ['Again at *match speed*.'], noArrows: true }, o, { timing: Object.assign({}, RT, o.timing || {}) });

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'pressing-triggers',
    draft: true,
    title: 'Press as a Pack',
    subtitle: 'Wait for the trigger, then go together',
    type: 'Tactical',
    category: 'defending',
    topics: ['Pressing', 'Shape'],
    squad: [8, 14],
    thumb: 'assets/thumbs/pressing-triggers.jpg',
    summary: 'Stay compact and wait for a pressing trigger (back to goal, slow pass, bad touch, ball near the line), then press as a pack: one presses, the rest cover and cut off the passes. Trap them on the line, win it high, score quickly.',
    keyPhrase: 'Wait for the trigger',
    ages: { from: 13 },

    cards: [
      {
        title: 'Before the press',
        lead: '*Don\'t just chase*. Stay compact and *wait for the trigger*.',
        columns: [
          { heading: 'Stay compact', items: ['*Short and narrow*: no gaps to play through', 'Block the pass *forward*', '*Talk*: who goes, who covers'] },
          { heading: 'The triggers', items: ['Receiver has his *back to goal*', 'A *slow* or *loose* pass', 'A *bad touch*', 'Ball goes *near the line*'] },
        ],
        phrase: { big: 'WAIT FOR THE TRIGGER', small: 'Then go together' },
      },
      {
        title: 'Press as a pack',
        lead: 'One presses, *everyone moves*.',
        columns: [
          { heading: 'Jobs', items: ['*Press*: go as the ball travels, curve your run', '*Cover*: behind and to the side', '*Block* the easy pass back or inside'] },
          { heading: 'Win it', items: ['Show him *into the line*', 'Patient: tackle when he\'s trapped', 'Won it high? *Score quickly*'] },
        ],
        phrase: { big: 'PRESS AS A PACK', small: 'One goes, all go' },
      },
    ],
    keywords: [
      { word: 'Pressing trigger', meaning: 'A moment that tells the team to press: a back-to-goal receiver, a slow pass, a bad touch or the ball near the line.' },
      { word: 'Compact', meaning: 'Players close together, short and narrow, so there are no gaps to play through.' },
      { word: 'Trap', meaning: 'Pushing the ball into an area (often the touchline) where the attacker has no way out.' },
      { word: 'Block', meaning: 'Standing in the passing lane so the pass can\'t be played.' },
      { word: 'Final third', meaning: 'The third of the pitch nearest the goal you are attacking.' },
    ],
    training: {
      area: 'Clip 1: 40 × 30 yards. Clip 2: half a pitch with a goal. Clip 3: about 50 × 35 yards, goal and keeper each end, split into thirds.',
      players: 'Clip 1: 4 v 3 plus a target. Clip 2: keeper plus 4 v 4. Clip 3: 5 v 5 plus keepers.',
      equipment: 'Cones, bibs, balls, two full-size goals.',
      setup: [
        'Clip 1: greens try to find the target at the far end. Blues stay compact and only press on a trigger: back to goal, slow pass, bad touch.',
        'Clip 2: greens play out from their keeper and score by dribbling over halfway. Blues show it wide; the pass to the full-back is the trigger. Trap him on the line, block the pass back, win it and score in the big goal.',
        'Clip 3: 5 v 5. A normal game, but a goal from winning it in the final third counts double.',
        'Progression: limit the press to 6 seconds, then drop back into shape.',
      ],
    },
    questions: [
      'What was the trigger that time?',
      'Did you go on your own, or as a pack?',
      'Who blocked the pass back?',
      'Where did you show him? Why the line?',
      'How quickly did you score after winning it?',
    ],

    clips: [
      // ---------------- 1: spot the trigger ----------------
      {
        id: 'spot-the-trigger',
        video: 'videos/pressing-triggers-1.mp4',
        kicker: 'Clip 1 · 4 v 3 + target',
        title: 'Spot the Trigger',
        tagline: 'Stay compact. When you see a trigger, go together.',
        intro: ['Greens try to find the *target*.', 'Blues stay *compact* and *wait*.', 'See a *trigger*? Press *as a pack*.'],
        keyPhrase: { big: 'WAIT FOR THE TRIGGER', small: 'Back to goal, slow pass, bad touch' },
        plain: true, goals: [],
        areas: [{ x: 10, y: 8, w: 80, h: 60 }],
        dims: [{ a: [10, 72], b: [90, 72], label: '40 yds' }],
        tagPlace: 'auto',
        facing: { a: -1, d: 1, t: 1, c: -1 },
        teamColors: { t: G, c: COACH },
        legendTeams: [{ label: 'Greens (+ target)', color: G }, { label: 'Blues (pressing)', color: B }, { label: 'Coach', color: COACH }],
        players: [
          { id: 'T', team: 't', label: 'T', x: 50, y: 5 },
          { id: 'G1', team: 'a', x: 24, y: 55 }, { id: 'G2', team: 'a', x: 50, y: 60 }, { id: 'G3', team: 'a', x: 76, y: 55 },
          { id: 'G4', team: 'a', x: 44, y: 40 },
          { id: 'B1', team: 'd', x: 34, y: 28 }, { id: 'B2', team: 'd', x: 52, y: 24 }, { id: 'B3', team: 'd', x: 68, y: 29 },
          { id: 'C', team: 'c', label: 'C', x: 94, y: 66, ball: true },
        ],
        ball: { owner: 'G2' },
        steps: [
          { title: 'THE SET-UP', text: ['Greens score by passing to the *target*.', 'Three blues press. Coach feeds a new ball.', '*Don\'t just chase*: wait for a *trigger*.'], tags: { T: 'TARGET' } },
          {
            title: 'STAY COMPACT, WAIT',
            text: ['Ball goes sideways: *shuffle across* together.', '*Short and narrow*: block the pass to the target.', 'No trigger yet: *wait*.'],
            tags: { B2: 'COMPACT', B3: 'WAIT' }, timing: { move: 2.8 },
            lanes: [{ from: 'G1', to: 'T', blocked: true }],
            moves: [
              { id: 'B1', to: [31, 33], start: 0.15, end: 0.9 }, { id: 'B2', to: [43, 28], start: 0.15, end: 0.9 }, { id: 'B3', to: [58, 31], start: 0.15, end: 0.9 },
              { id: 'G4', to: [40, 41], start: 0.1, end: 0.7, arrow: false },
            ],
            passes: [{ to: 'G1', start: 0.05, end: 0.45 }],
          },
          {
            title: 'TRIGGER: BACK TO GOAL',
            text: ['Pass into a player with his *back to goal*.', 'That\'s the trigger: *go as it travels*.', 'Get tight behind him: *no turn*.'],
            tags: { G4: 'BACK TO GOAL', B2: 'PRESS' }, timing: { move: 2.8 },
            moves: [
              { id: 'B2', path: [[42, 32], [40, 36]], start: 0.12, end: 0.75, ease: 'out' },
              { id: 'B1', to: [29, 33], start: 0.2, end: 0.9 }, { id: 'B3', to: [53, 33], start: 0.2, end: 0.9 },
            ],
            passes: [{ to: 'G4', start: 0.05, end: 0.5 }],
          },
          {
            title: 'NO TURN: BALL GOES BACK',
            text: ['He can\'t turn, so it goes *back*.', 'Pack *resets*: compact again.'],
            tags: { B2: 'NO TURN' }, timing: { move: 2.6 },
            moves: [
              { id: 'B1', to: [36, 32], start: 0.3, end: 0.95 }, { id: 'B2', to: [48, 30], start: 0.3, end: 0.95 }, { id: 'B3', to: [60, 32], start: 0.3, end: 0.95 },
              { id: 'G4', to: [46, 42], start: 0.3, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'G2', start: 0.05, end: 0.45 }],
          },
          {
            title: 'TRIGGER: SLOW PASS',
            text: ['A *slow pass* across: go as it travels.', 'Curve your run: cut off the pass back.', 'Others *cover* and *balance*.'],
            tags: { G3: 'SLOW PASS', B3: 'PRESS', B2: 'COVER', B1: 'BALANCE' }, timing: { move: 3.2 },
            moves: [
              { id: 'B3', path: [[66, 42], [72, 48]], start: 0.1, end: 0.85, ease: 'out' },
              { id: 'B2', to: [60, 40], start: 0.15, end: 0.9 }, { id: 'B1', to: [45, 36], start: 0.15, end: 0.9 },
            ],
            passes: [{ to: 'G3', start: 0.05, end: 0.8 }],
          },
          {
            title: 'TRIGGER: BAD TOUCH: WIN IT',
            text: ['Under pressure: a *bad touch*.', '*Pounce*. Won it!'],
            tags: { B3: 'WON IT!' }, timing: { move: 2.2 },
            moves: [{ id: 'B3', to: [76, 49], start: 0.25, end: 0.7, ease: 'out' }, { id: 'G3', to: [79, 56], start: 0, end: 0.5, arrow: false }],
            ball: { pass: 'B3', start: 0.1, end: 0.55, arrow: false },
          },
          rt({
            ball: { give: 'C' }, timing: { move: 2.2 },
            moves: [
              { id: 'G1', to: [24, 55], start: 0, end: 0.8 }, { id: 'G3', to: [76, 55], start: 0, end: 0.8 }, { id: 'G4', to: [56, 40], start: 0, end: 0.8 },
              { id: 'B1', to: [34, 28], start: 0, end: 0.9 }, { id: 'B2', to: [52, 24], start: 0, end: 0.9 }, { id: 'B3', to: [68, 29], start: 0, end: 0.9 },
            ],
            passes: [{ to: 'G2', start: 0.35, end: 0.85 }],
          }),
          rt({
            moves: [{ id: 'B1', to: [40, 31], start: 0.1, end: 0.9 }, { id: 'B2', to: [55, 28], start: 0.1, end: 0.9 }, { id: 'B3', to: [66, 32], start: 0.1, end: 0.9 }],
            passes: [{ to: 'G3', start: 0, end: 0.55 }],
          }),
          rt({
            moves: [
              { id: 'B2', path: [[57, 33], [58, 36]], start: 0.1, end: 0.7 },
              { id: 'B3', to: [67, 39], start: 0.15, end: 0.9 }, { id: 'B1', to: [46, 37], start: 0.15, end: 0.9 },
            ],
            passes: [{ to: 'G4', start: 0, end: 0.5 }],
          }),
          rt({
            timing: { move: 1.6, hold: 1 },
            moves: [{ id: 'B2', to: [57, 42], start: 0, end: 0.4 }, { id: 'G4', to: [59, 45], start: 0, end: 0.4 }],
            ball: { pass: 'B2', start: 0.1, end: 0.45 },
          }),
        ],
        summary: ['*Compact*: short and narrow, block the pass forward.', 'Triggers: *back to goal*, *slow pass*, *bad touch*.', 'One presses, the rest *cover* and *balance*.', 'Then *win it*.'],
      },

      // ---------------- 2: spring the trap ----------------
      {
        id: 'spring-the-trap',
        video: 'videos/pressing-triggers-2.mp4',
        kicker: 'Clip 2 · Keeper + 4 v 4',
        title: 'Spring the Trap',
        tagline: 'Show it wide. The pass to the full-back is the trigger.',
        intro: ['Greens play out from their *keeper*.', 'Blues *show it wide*...', '...then *trap* the full-back on the line.'],
        keyPhrase: { big: 'SPRING THE TRAP', small: 'Show it wide, block the pass back' },
        plain: true,
        goals: [[50, 'bottom']], goalScale: 1.4,
        marks: [{ x: 3, y: 5, w: 94, h: 0 }, { x: 30, y: 60, w: 40, h: 17 }],
        tagPlace: 'auto',
        facing: { a: -1, d: 1, k: -1 },
        legendTeams: [{ label: 'Greens (play out)', color: G }, { label: 'Blues (pressing)', color: B }],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 70.5 },
          { id: 'gk2', team: 'k', label: 'GK', x: 76, y: 72, ball: true, dim: true },
          { id: 'CB1', team: 'a', label: 'CB', x: 36, y: 57 }, { id: 'CB2', team: 'a', label: 'CB', x: 64, y: 57 },
          { id: 'FB', team: 'a', label: 'FB', x: 87, y: 46 }, { id: 'FB2', team: 'a', label: 'FB', x: 13, y: 46 },
          { id: 'CM', team: 'a', label: 'CM', x: 50, y: 42 },
          { id: 'S1', team: 'd', x: 46, y: 36 }, { id: 'S2', team: 'd', x: 56, y: 30 },
          { id: 'W', team: 'd', x: 76, y: 33 }, { id: 'W2', team: 'd', x: 24, y: 33 },
        ],
        ball: { owner: 'gk' },
        steps: [
          { title: 'THE SET-UP', text: ['Greens play out from the *keeper*...', '...and score by dribbling over *halfway*.', 'Blues win it and score in the *big goal*.'] },
          {
            title: 'SHOW IT WIDE',
            text: ['Keeper plays to a centre-back.', '*Curve* your run: block the pass *across*.', 'Screen the midfielder. Show it *wide*.'],
            tags: { S1: 'SHOW', S2: 'SCREEN', W: 'WAIT' }, timing: { move: 3 },
            moves: [
              { id: 'S1', path: [[52, 45], [57, 50]], start: 0.15, end: 0.95, ease: 'out' },
              { id: 'S2', to: [51, 37], start: 0.15, end: 0.9 }, { id: 'W', to: [78, 38], start: 0.2, end: 0.9 },
              { id: 'W2', to: [32, 40], start: 0.2, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'CB2', start: 0.05, end: 0.5 }],
          },
          {
            title: 'TRIGGER: PASS TO THE FULL-BACK',
            text: ['Ball to the full-back: *that\'s the trigger*.', 'Winger *goes as it travels*: show him the line.', 'Striker *blocks the pass back*. Midfielder *tight*.'],
            tags: { FB: 'ON THE LINE', W: 'PRESS', S1: 'BLOCK', S2: 'TIGHT' }, timing: { move: 3 },
            moves: [
              { id: 'W', path: [[82, 40], [83, 43]], start: 0.1, end: 0.75, ease: 'out' },
              { id: 'S1', to: [72, 52], start: 0.15, end: 0.9 }, { id: 'S2', to: [55, 40], start: 0.15, end: 0.9 },
              { id: 'CM', to: [58, 44], start: 0.1, end: 0.6, arrow: false }, { id: 'W2', to: [42, 42], start: 0.2, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'FB', start: 0.05, end: 0.5 }],
            lanes: [{ from: 'FB', to: 'CB2', blocked: true }],
          },
          {
            title: 'TRAPPED: WIN IT',
            text: ['No way out: line, blocker, tight marker.', 'Be *patient*: tackle when he\'s *trapped*.'],
            tags: { W: 'WON IT!' }, timing: { move: 2.4 },
            moves: [{ id: 'FB', to: [91, 42], start: 0, end: 0.5 }, { id: 'W', to: [86, 37], start: 0.2, end: 0.65, ease: 'out' }],
            ball: { pass: 'W', start: 0.35, end: 0.65, arrow: false },
          },
          {
            title: 'SCORE QUICKLY',
            text: ['Won it high: *go now*.', 'Before they can get back.'],
            tags: { S2: 'SPIN' }, timing: { move: 2.4 },
            moves: [{ id: 'S2', path: [[60, 46], [58, 56]], start: 0, end: 0.75 }, { id: 'CM', to: [56, 50], start: 0.2, end: 0.9, arrow: false }],
            passes: [{ to: 'S2', start: 0.2, end: 0.75 }],
          },
          {
            title: 'FINISH',
            text: ['*Shoot* on target.'],
            tags: { S2: 'SHOOT' }, shot: [52, 77], timing: { move: 1.8 },
            ball: { to: [52.5, 77.5], start: 0.1, end: 0.45 },
            moves: [{ id: 'gk', to: [48, 71], start: 0.1, end: 0.45, arrow: false }],
          },
          rt({
            ball: { give: 'gk2' }, dim: { gk2: false }, timing: { move: 2.2 },
            moves: [
              { id: 'gk2', to: [50, 70.5], start: 0, end: 0.4 }, { id: 'gk', to: [24, 72], start: 0, end: 0.6 },
              { id: 'CB2', to: [64, 57], start: 0, end: 0.8 }, { id: 'FB', to: [87, 46], start: 0, end: 0.9 }, { id: 'CM', to: [50, 42], start: 0, end: 0.9 },
              { id: 'S1', to: [43, 47], start: 0.3, end: 1 }, { id: 'S2', to: [50, 37], start: 0, end: 1 },
              { id: 'W', to: [76, 36], start: 0, end: 1 }, { id: 'W2', to: [22, 38], start: 0, end: 1 },
            ],
            passes: [{ to: 'CB1', start: 0.45, end: 0.9 }],
          }),
          rt({
            moves: [
              { id: 'W2', path: [[18, 40], [17, 43]], start: 0.05, end: 0.75 },
              { id: 'S1', to: [28, 52], start: 0.1, end: 0.9 }, { id: 'S2', to: [45, 40], start: 0.1, end: 0.9 },
              { id: 'CM', to: [42, 44], start: 0, end: 0.6 }, { id: 'W', to: [58, 42], start: 0.1, end: 0.9 },
            ],
            passes: [{ to: 'FB2', start: 0, end: 0.45 }],
          }),
          rt({
            timing: { move: 1.4 },
            moves: [{ id: 'FB2', to: [9, 42], start: 0, end: 0.5 }, { id: 'W2', to: [14, 37], start: 0.15, end: 0.6 }],
            ball: { pass: 'W2', start: 0.3, end: 0.6 },
          }),
          rt({
            moves: [{ id: 'S1', to: [40, 58], start: 0, end: 0.7 }, { id: 'CB1', to: [38, 62], start: 0.2, end: 0.9 }],
            passes: [{ to: 'S1', start: 0.1, end: 0.7 }],
          }),
          rt({ timing: { move: 1.2, hold: 1 }, ball: { to: [47.5, 77.5], start: 0.05, end: 0.5 }, moves: [{ id: 'gk2', to: [53, 71], start: 0.05, end: 0.5 }] }),
        ],
        summary: ['*Curve* your run: show it *wide*.', 'Pass to the full-back = *trigger*.', 'Press, *block the pass back*, get *tight*.', 'Won it high? *Score quickly*.'],
      },

      // ---------------- 3: win it high ----------------
      {
        id: 'win-it-high',
        video: 'videos/pressing-triggers-3.mp4',
        kicker: 'Clip 3 · Game: 5 v 5',
        title: 'Win It High',
        tagline: 'Win it in the final third and score: it counts double.',
        intro: ['*5 v 5* plus keepers, pitch in *thirds*.', 'Win it in the *final third* and score...', '...it counts *double*.'],
        keyPhrase: { big: 'WIN IT HIGH', small: 'Goal from a high win = double' },
        plain: true,
        goals: [[50, 'top'], [50, 'bottom']], goalScale: 1.3,
        marks: [{ x: 3, y: 25, w: 94, h: 0 }, { x: 3, y: 50, w: 94, h: 0 }],
        areas: [{ x: 3, y: 50, w: 94, h: 24, fill: 'rgba(217,98,43,0.10)' }],
        tagPlace: 'auto',
        facing: { a: -1, d: 1, k: -1, k2: 1 },
        teamColors: { k2: K },
        legendTeams: [{ label: 'Greens (play out)', color: G }, { label: 'Blues (pressing)', color: B }],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 70.5 }, { id: 'bk', team: 'k2', label: 'GK', x: 50, y: 4.5 },
          { id: 'gk2', team: 'k', label: 'GK', x: 76, y: 72, ball: true, dim: true },
          { id: 'D1', team: 'a', x: 32, y: 60 }, { id: 'D2', team: 'a', x: 68, y: 60 },
          { id: 'M', team: 'a', x: 50, y: 46 }, { id: 'WG', team: 'a', x: 82, y: 40 }, { id: 'ST', team: 'a', x: 46, y: 24 },
          { id: 'F1', team: 'd', x: 42, y: 42 }, { id: 'F2', team: 'd', x: 58, y: 40 },
          { id: 'M1', team: 'd', x: 50, y: 33 }, { id: 'W1', team: 'd', x: 24, y: 38 }, { id: 'BD', team: 'd', x: 54, y: 16 },
        ],
        ball: { owner: 'gk' },
        steps: [
          { title: 'THE SET-UP', text: ['*5 v 5* plus keepers.', 'Shaded area: the blues\' *final third*.', 'Win it there and score: *double*.'] },
          {
            title: 'COMPACT: WAIT',
            text: ['Keeper plays out. Stay *compact*.', '*Curve* in: show him inside, into the pack.', 'Wait for the *trigger*.'],
            tags: { F1: 'SHOW', M1: 'COMPACT' }, timing: { move: 3 },
            moves: [
              { id: 'F1', path: [[38, 50], [36, 54]], start: 0.15, end: 0.9, ease: 'out' },
              { id: 'F2', to: [55, 47], start: 0.15, end: 0.9 }, { id: 'M1', to: [48, 40], start: 0.2, end: 0.9 }, { id: 'W1', to: [28, 44], start: 0.2, end: 0.9 },
              { id: 'BD', to: [50, 20], start: 0.2, end: 0.9, arrow: false },
            ],
            passes: [{ to: 'D1', start: 0.05, end: 0.5 }],
          },
          {
            title: 'TRIGGER: BACK TO GOAL',
            text: ['Pass into the midfielder: *back to goal*.', 'Trigger! *Squeeze* him from both sides.', 'Others cut off the *passes back*.'],
            tags: { M1: 'PRESS', F2: 'CLOSE DOWN' }, timing: { move: 2.8 },
            moves: [
              { id: 'M1', to: [48, 43], start: 0.15, end: 0.65, ease: 'out' }, { id: 'F2', to: [57, 51], start: 0.15, end: 0.7, ease: 'out' },
              { id: 'F1', to: [38, 56], start: 0.2, end: 0.9 }, { id: 'M', to: [49, 49], start: 0, end: 0.5, arrow: false },
            ],
            passes: [{ to: 'M', start: 0.05, end: 0.5 }],
          },
          {
            title: 'WON IT HIGH',
            text: ['Bad touch under pressure: *pounce*.', 'Won it in the *final third*.'],
            tags: { F2: 'WON IT!' }, timing: { move: 2 },
            moves: [{ id: 'F2', to: [53, 53], start: 0.2, end: 0.6, ease: 'out' }, { id: 'M', to: [47, 49], start: 0, end: 0.4, arrow: false }],
            ball: { pass: 'F2', start: 0.1, end: 0.5, arrow: false },
          },
          {
            title: 'SCORE: DOUBLE',
            text: ['Quick pass, *shoot* before they recover.', 'Goal from a high win: *double*.'],
            tags: { F1: 'DOUBLE!' }, timing: { move: 2.6 },
            moves: [{ id: 'F1', to: [43, 60], start: 0, end: 0.5 }, { id: 'D1', to: [36, 63], start: 0.2, end: 0.7, arrow: false }],
            passes: [{ to: 'F1', start: 0.1, end: 0.45 }],
          },
          {
            title: 'FINISH',
            text: ['On target.'],
            shot: [52, 77], timing: { move: 1.6 },
            ball: { to: [52.5, 77.5], start: 0.05, end: 0.45 },
            moves: [{ id: 'gk', to: [47, 71], start: 0.05, end: 0.45, arrow: false }],
          },
          rt({
            ball: { give: 'gk2' }, dim: { gk2: false }, timing: { move: 2.2 },
            moves: [
              { id: 'gk2', to: [50, 70.5], start: 0, end: 0.4 }, { id: 'gk', to: [24, 72], start: 0, end: 0.6 },
              { id: 'D1', to: [32, 60], start: 0, end: 0.9 }, { id: 'M', to: [50, 46], start: 0, end: 0.9 },
              { id: 'F1', to: [44, 46], start: 0, end: 1 }, { id: 'F2', path: [[60, 50], [64, 54]], start: 0.2, end: 1 },
              { id: 'M1', to: [52, 40], start: 0, end: 1 },
            ],
            passes: [{ to: 'D2', start: 0.45, end: 0.9 }],
          }),
          rt({
            moves: [
              { id: 'WG', to: [80, 46], start: 0, end: 0.5 },
              { id: 'F2', to: [76, 47], start: 0.1, end: 0.7 }, { id: 'M1', to: [64, 46], start: 0.1, end: 0.9 }, { id: 'F1', to: [58, 56], start: 0.1, end: 0.9 },
            ],
            passes: [{ to: 'WG', start: 0, end: 0.5 }],
          }),
          rt({
            timing: { move: 1.4 },
            moves: [{ id: 'F2', to: [78, 49], start: 0, end: 0.4 }],
            ball: { pass: 'F2', start: 0.1, end: 0.4 },
          }),
          rt({
            moves: [{ id: 'F1', to: [56, 62], start: 0, end: 0.6 }],
            passes: [{ to: 'F1', start: 0.05, end: 0.55 }],
          }),
          rt({ timing: { move: 1.2, hold: 1 }, ball: { to: [47.5, 77.5], start: 0.05, end: 0.5 }, moves: [{ id: 'gk2', to: [53, 71], start: 0.05, end: 0.5 }] }),
        ],
        summary: ['Stay *compact*, show it *into the pack*.', 'Trigger: *squeeze* from both sides.', 'Won it *high*? Score *quickly*.', 'A high win and a goal: *double*.'],
      },
    ],
  });
})();
