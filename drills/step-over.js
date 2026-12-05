/*
 * SOLO SESSION (DRAFT): 1 v 1 Moves: The Step-Over (Home Ground: Juniors)
 * Owner's own breakdown (right-foot step-over): ball just right of centre. The left foot steps out to the left, making room for
 * the right foot to come inside the ball, then step over it to the outside right; the weight shifts onto that foot (the step-over
 * is the distraction: it moves the opponent). Then the left foot comes inside the ball and flicks it left with the OUTSIDE of the
 * foot, and the player bursts away, the opposite way, away from the opponent. Do it about 2 yards from the defender.
 * One step-over to begin; progress to the double step-over.
 * Clips: 'skill' kind = a front-on player doing the move stage by stage (see README); the defender clip is a normal pitch clip.
 * Earlier attempt (feet view, three moves) was rejected as not detailed or accurate: see CLAUDE.md.
 */
(function () {
  const BALL = [0.12, 0.32];
  // the single step-over, right foot, stage by stage
  const single = (lab) => [
    { label: lab && '1. LEFT FOOT STEPS OUT', labelColor: 'L', L: [-0.4, 0.06, 0], hip: [-0.07, 0], dur: 0.7, hold: 0.7 },
    { label: lab && '2. RIGHT FOOT INSIDE THE BALL', labelColor: 'R', R: [-0.07, 0.3, 0.1], Ryaw: -0.25, dur: 0.6, hold: 0.6 },
    { label: lab && '3. OVER THE BALL TO THE OUTSIDE', labelColor: 'R', R: [0.42, 0.36, 0], Ryaw: 0.45, via: { R: [0.14, 0.64, 0.26] }, dur: 0.8, hold: 0.2 },
    { label: lab && '4. WEIGHT ON THE RIGHT: SELL IT', labelColor: 'R', hip: [0.2, 0.12], lean: 0.13, drop: 0.08, sink: 0.04, dur: 0.45, hold: 0.9 },
    { label: lab && '5. LEFT FOOT INSIDE THE BALL', glow: { foot: 'L', part: 'outside' }, L: [0.28, 0.3, 0.04], Lyaw: 0.3, via: { L: [0.08, 0.1, 0.16] }, dur: 0.6, hold: 0.7 },
    { label: lab && '6. FLICK IT WITH THE OUTSIDE', glow: { foot: 'L', part: 'outside' }, ball: [-0.5, 0.72], L: [0.04, 0.42, 0.05], lean: 0.02, drop: 0, dur: 0.35, hold: 0.5 },
    { label: lab && '7. BURST AWAY', R: [-0.4, 0.5, 0], Ryaw: -0.6, hip: [-0.25, 0.3], ball: [-0.85, 0.8], lean: -0.12, drop: -0.04, sink: 0.02, dur: 0.35 },
    { label: lab && '7. BURST AWAY', L: [-0.75, 0.6, 0], Lyaw: -0.6, hip: [-0.6, 0.45], ball: [-1.15, 0.88], dur: 0.3 },
    { label: lab && '7. BURST AWAY', R: [-1.0, 0.7, 0], hip: [-0.85, 0.55], ball: [-1.35, 0.95], dur: 0.3, hold: 0.6 },
  ];
  // the double: right over, left over, then the outside of the right foot flicks it right and away
  const double = (lab) => [
    { label: lab && '1. LEFT FOOT STEPS OUT', labelColor: 'L', L: [-0.4, 0.06, 0], hip: [-0.07, 0], dur: 0.7, hold: 0.5 },
    { label: lab && '2. RIGHT FOOT INSIDE THE BALL', labelColor: 'R', R: [-0.07, 0.3, 0.1], Ryaw: -0.25, dur: 0.6, hold: 0.4 },
    { label: lab && '3. RIGHT FOOT OVER: SELL RIGHT', labelColor: 'R', R: [0.42, 0.36, 0], Ryaw: 0.45, via: { R: [0.14, 0.64, 0.26] }, hip: [0.2, 0.12], lean: 0.13, drop: 0.08, sink: 0.04, dur: 0.8, hold: 0.6 },
    { label: lab && '4. LEFT FOOT INSIDE THE BALL', labelColor: 'L', L: [0.31, 0.3, 0.1], Lyaw: 0.25, via: { L: [0.08, 0.1, 0.18] }, dur: 0.6, hold: 0.4 },
    { label: lab && '5. LEFT FOOT OVER: SELL LEFT', labelColor: 'L', L: [-0.2, 0.36, 0], Lyaw: -0.45, via: { L: [0.1, 0.64, 0.26] }, hip: [-0.08, 0.14], lean: -0.13, drop: -0.08, dur: 0.8, hold: 0.7 },
    { label: lab && '6. RIGHT FOOT INSIDE THE BALL', glow: { foot: 'R', part: 'outside' }, R: [-0.04, 0.3, 0.04], Ryaw: -0.3, via: { R: [0.18, 0.1, 0.16] }, dur: 0.6, hold: 0.6 },
    { label: lab && '7. FLICK IT WITH THE OUTSIDE', glow: { foot: 'R', part: 'outside' }, ball: [0.8, 0.72], R: [0.22, 0.42, 0.05], lean: -0.02, drop: 0, dur: 0.35, hold: 0.5 },
    { label: lab && '8. BURST AWAY', L: [0.65, 0.5, 0], Lyaw: 0.6, hip: [0.5, 0.3], ball: [1.05, 0.8], lean: 0.12, drop: 0.04, sink: 0.02, dur: 0.35 },
    { label: lab && '8. BURST AWAY', R: [0.95, 0.6, 0], Ryaw: 0.6, hip: [0.8, 0.45], ball: [1.22, 0.88], dur: 0.3 },
    { label: lab && '8. BURST AWAY', L: [1.2, 0.7, 0], hip: [1.05, 0.55], ball: [1.32, 0.95], dur: 0.3, hold: 0.6 },
  ];

  // the defender clip: pitch units, the attacker goes up the screen (so their right is our right)
  const G = '#2fbf7f';
  const GOAL = [50, 7];
  const AREA = { x: 27, y: 7, w: 46, h: 64 };
  const SPACE = { x: 29, y: 18, w: 17, h: 24, color: '#d9622b', label: 'THE SPACE', labelAt: [37.5, 16], soft: true };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'step-over',
    draft: true,
    topics: ['Dribbling'],
    title: '1 v 1 Moves: The Step-Over',
    subtitle: 'Solo practice',
    type: 'Ball mastery',
    category: 'home-ground',
    squad: [1, 2],
    thumb: 'assets/thumbs/step-over.jpg',
    summary: 'The step-over, stage by stage: make room, step over the ball, sell it, then flick it the other way with the outside of your foot and burst away. Do it 2 yards from the defender. Then the double step-over.',
    keyPhrase: 'Sell it, flick it, burst away',
    ages: { from: 9 },

    cards: [
      {
        title: 'How to practise',
        lead: 'The step-over is the *distraction*: it moves the defender. Then go the *other way*.',
        columns: [
          { heading: 'Do', items: ['Ball *just right of centre* (right-foot step-over)', 'Left foot steps out: *make room*', 'Over the ball, *weight on that foot*: sell it', '*Outside* of the other foot flicks it, then *burst away*'] },
          { heading: 'Make it harder', items: ['Do it with your *left foot* too', 'Faster, then at full speed', 'The *double step-over*', 'A parent or friend as the defender: go at *2 yards*'] },
        ],
        phrase: { big: 'SELL IT, FLICK IT, GO', small: 'Step over one way, burst away the other' },
      },
    ],

    keywords: [
      { word: 'Step-over', meaning: 'Your foot goes from the inside of the ball, over it, to the outside, without touching it. It makes the defender move.' },
      { word: 'Sell it', meaning: 'Put your weight on the step-over foot, lean and drop that shoulder, so the defender believes you\'re going that way.' },
      { word: 'Outside of the foot', meaning: 'The outer edge of your foot. It flicks the ball the other way.' },
      { word: 'Burst away', meaning: 'Sudden speed after the move, away from the defender, before they can recover.' },
      { word: 'Double step-over', meaning: 'One step-over with each foot, then flick it away with the outside of the foot.' },
    ],

    training: {
      area: 'A small space: the garden, the park or a playground. A cone (or a friend) as the defender.',
      players: 'Just you. A parent or friend can be the defender when you\'re ready.',
      equipment: 'A ball. A cone or marker.',
      setup: [
        'Slowly on the spot first: stage by stage, 10 times each foot.',
        'Then dribble at a cone and do it about 2 yards before it.',
        'Burst away after the flick: three quick touches.',
        'When it feels easy, try the double step-over.',
      ],
    },

    questions: [
      'Did your left foot step out first to make room?',
      'Was your weight on the step-over foot? Did you sell it?',
      'Which part of your foot flicked the ball away?',
      'How far from the defender did you do it? Did you burst away?',
    ],

    clips: [
      {
        id: 'step-over',
        kind: 'skill',
        video: 'videos/step-over-1-step-over.mp4',
        kicker: '1 v 1 moves',
        title: 'The Step-Over',
        tagline: 'Step over one way, burst away the other.',
        intro: ['Ball *just right of centre*.', 'The *step-over* moves the defender.', 'Then *flick it* the other way and *burst away*.'],
        keyPhrase: { big: 'SELL IT, FLICK IT, GO', small: 'The step-over is the distraction' },
        start: { ball: BALL },
        steps: [
          {
            title: 'STAGE BY STAGE',
            text: ['*Left foot* steps out: make room.', '*Right foot* inside the ball, then *over it* to the outside.', 'Weight on it: *sell it*. Then the *outside* of the left foot flicks it.'],
            keys: single(true), speed: 0.85,
          },
          {
            title: 'AT SPEED',
            text: ['Now *in one go*.', 'Big step-over, *sharp flick*.', '*Burst away*: the opposite way.'],
            keys: single(false), noHolds: true, speed: 1.5, labels: false,
          },
        ],
        summary: ['Left foot out, *right foot over* the ball.', 'Weight on it: *sell it*.', '*Outside* of the left foot flicks it. *Burst away*.'],
      },
      {
        id: 'two-yards',
        video: 'videos/step-over-2-two-yards.mp4',
        kicker: '1 v 1 moves',
        title: 'When: 2 Yards Away',
        tagline: 'The step-over moves the defender. Then go the other way.',
        intro: ['Dribble *at* the defender.', 'At *2 yards*: step over, he moves.', '*Flick it* the other way and *burst away*.'],
        plain: true, goals: [],
        areas: [{ x: AREA.x, y: AREA.y, w: AREA.w, h: AREA.h, fill: 'rgba(240,205,110,0.10)' }],
        miniGoals: [{ at: GOAL, angle: 0 }],
        teamColors: { a: G }, playerScale: 1.25, facing: { a: -1, d: 1 }, tagPlace: 'swap',   // attackers go up the screen: ball in front, labels below
        players: [
          { id: 'A', team: 'a', x: 50, y: 64 }, { id: 'D', team: 'd', x: 50, y: 20 },
          { id: 'A2', team: 'a', x: 37, y: 67, ball: true },
        ],
        ball: { owner: 'A' },
        keyPhrase: { big: 'SELL IT, FLICK IT, GO', small: 'At 2 yards' },
        steps: [
          {
            title: 'GO AT THE DEFENDER',
            text: ['Dribble *at* the defender.', 'He comes out to *meet* you.'],
            tags: { A: 'ATTACKER', D: 'DEFENDER' }, timing: { move: 2.8 },
            moves: [{ id: 'A', to: [50, 46], end: 0.95 }, { id: 'D', to: [50, 30], start: 0.2, end: 0.9, ease: 'out' }],
          },
          {
            title: '2 YARDS: STEP OVER',
            text: ['At *2 yards*: the *step-over*.', 'Weight on it, *sell it*...', '...and the defender *moves* with you.'],
            tags: { A: 'STEP-OVER' }, timing: { move: 2.4 },
            moves: [{ id: 'A', path: [[52, 46], [54, 46]], end: 0.6 }, { id: 'D', to: [58, 30], start: 0.3, end: 0.9 }],
            halves: [SPACE],
          },
          {
            title: 'FLICK IT, BURST AWAY',
            text: ['*Outside* of the left foot flicks it.', '*Burst away*: the opposite way.', 'Into the *space* he left.'],
            tags: { A: 'BURST AWAY' }, timing: { move: 2.8 },
            moves: [{ id: 'A', path: [[50, 44], [41, 34], [40, 20]], end: 0.95 }, { id: 'D', to: [55, 25], start: 0.35, end: 0.95, arrow: false }],
            halves: [SPACE],
          },
          {
            title: 'SCORE',
            text: ['Head up, *score* in the small goal.'],
            tags: { A: 'SCORE' }, timing: { move: 2 },
            ball: { to: [49, 7], start: 0.05, end: 0.5 },
          },
          {
            title: 'IN REAL TIME',
            text: ['Next one in: *go at him*, step over at *2 yards*...', '...flick it, *burst away*, score.'],
            noArrows: true, timing: { move: 5.6 },
            ball: { give: 'A2', to: [49, 7], start: 0.86, end: 0.97 },
            moves: [
              { id: 'A', path: [[40, 24], [64, 40], [64, 64]], end: 0.95 },
              { id: 'A2', path: [[50, 64], [50, 46], [54, 46], [41, 34], [40, 20]], end: 0.84 },
              { id: 'D', path: [[52, 21], [50, 30], [58, 30], [55, 25]], end: 0.84 },
            ],
          },
        ],
        summary: ['Go *at* the defender.', 'At *2 yards*: step over, *sell it*.', 'Flick it the other way, *burst away*.'],
      },
      {
        id: 'double-step-over',
        kind: 'skill',
        video: 'videos/step-over-3-double-step-over.mp4',
        kicker: '1 v 1 moves',
        title: 'The Double Step-Over',
        tagline: 'One with each foot, then flick it away.',
        intro: ['*Right* foot over: sell right.', '*Left* foot over: sell left.', '*Outside* of the right foot flicks it. *Burst away*.'],
        keyPhrase: { big: 'OVER, OVER, GO', small: 'Two step-overs, then flick it' },
        start: { ball: BALL },
        steps: [
          {
            title: 'STAGE BY STAGE',
            text: ['*Right foot* over: weight right.', '*Left foot* over: weight left.', '*Outside* of the right foot flicks it, *burst away*.'],
            keys: double(true), speed: 0.85,
          },
          {
            title: 'AT SPEED',
            text: ['Now *in one go*.', 'Each step-over *sells it*.', '*Burst away*.'],
            keys: double(false), noHolds: true, speed: 1.5, labels: false,
          },
        ],
        summary: ['*Right* over, *left* over.', 'Sell it each time.', '*Outside* of the right foot, then *burst away*.'],
      },
    ],
  });
})();
