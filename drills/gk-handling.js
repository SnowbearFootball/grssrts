/*
 * SESSION (DRAFT): Handling: Safe Hands (Goalkeeping · handling)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved (index.html?drafts).
 *
 * A close-up of one goal (at the bottom), like Set Position & Shot-Stopping. Servers (green) serve by hand or with a gentle
 * kick; the keeper catches. 1: the three catches (W, scoop, basket). 2: shuffle across, set, catch from two servers.
 * 3: quick fire from three servers: catch, roll it back, move, set again.
 * Scale: 1 yard ≈ 4.4 units. Goal line y 75.7, posts x 32.4 and 67.6.
 */
(function () {
  const ARC = { cx: 50, cy: 75.7, rx: 17.6, ry: 11 };
  const NEAR_POST = 0.7;
  const aimFor = b => [+(ARC.cx + NEAR_POST * Math.sin(Math.atan2(b[0] - ARC.cx, ARC.cy - b[1])) * ARC.rx).toFixed(1), ARC.cy];
  const onArc = b => {
    const aim = aimFor(b);
    let d = [aim[0] - b[0], aim[1] - b[1]];
    const n = Math.hypot(d[0], d[1]); d = [d[0] / n, d[1] / n];
    const ox = (b[0] - ARC.cx) / ARC.rx, oy = (b[1] - ARC.cy) / ARC.ry, ux = d[0] / ARC.rx, uy = d[1] / ARC.ry;
    const A = ux * ux + uy * uy, B = 2 * (ox * ux + oy * uy), Cc = ox * ox + oy * oy - 1;
    const t = (-B - Math.sqrt(B * B - 4 * A * Cc)) / (2 * A);
    return [+(b[0] + t * d[0]).toFixed(1), +(b[1] + t * d[1]).toFixed(1)];
  };
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.7 };
  const rt = o => Object.assign({ title: 'IN REAL TIME', text: ['The whole thing again at *match speed*.'], noArrows: true }, o,
    { timing: Object.assign({}, RT, o.timing || {}) });

  const common = {
    goals: [[50, 'bottom']],
    goalScale: 4,
    marks: [{ x: 6, y: 49.3, w: 88, h: 26.4 }],
    arc: ARC,
    facing: { a: 1, k: -1 },
    legendTeams: [{ label: 'Server', color: '#2fbf7f' }, { label: 'Goalkeeper', color: '#2b2b2b' }],
    keyPhrase: { big: 'SAFE HANDS', small: 'Catch it, then bring it into your chest' },
  };
  const C = onArc([50, 30]);

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'gk-handling',
    draft: true,
    title: 'Handling: Safe Hands',
    subtitle: 'The three catches',
    type: 'Technical',
    category: 'goalkeeping',
    topics: ['Handling'],
    squad: [2, 6],
    thumb: 'assets/thumbs/gk-handling.jpg',
    summary: 'The three catches every keeper needs: the W for high balls, the scoop for low ones and the basket for the middle. Then catch on the move and under quick fire.',
    keyPhrase: 'Safe hands',
    ages: { from: 7 },

    cards: [
      {
        title: 'The three catches',
        lead: 'Pick the catch for the *height* of the ball.',
        columns: [
          { heading: 'High (chest and above)', items: ['*W catch*: thumbs and fingers make a W', 'Catch it *in front* of your face', 'Elbows bent, so the hands can give a little'] },
          { heading: 'Low and middle', items: ['Ground: *scoop*. Little fingers together, palms up', 'Stomach: *basket*. Arms under, cradle it in', 'Bend over the ball and *hug it*'] },
        ],
        phrase: { big: 'PICK THE CATCH', small: 'High: W. Low: scoop. Middle: basket.' },
      },
      {
        title: 'Every catch',
        lead: '*Body behind the ball*, then *hold on*.',
        columns: [
          { heading: 'Before', items: ['Move your feet to get *in line*', '*Set*: still as the ball is struck', 'Eyes on the ball all the way in'] },
          { heading: 'After', items: ['*Bring it into your chest*', 'Dropped it? *Pounce* on it', 'Roll it back, get set for the next one'] },
        ],
        phrase: { big: 'BODY BEHIND THE BALL', small: 'If your hands miss it, your body stops it' },
      },
    ],
    keywords: [
      { word: 'W catch', meaning: 'Thumbs and fingers make a W shape behind the ball. For balls at chest height or above.' },
      { word: 'Scoop', meaning: 'For balls along the ground: little fingers together, palms up, scoop it up into your chest.' },
      { word: 'Basket', meaning: 'For balls at stomach height: arms under the ball, cradle it into your body like a basket.' },
      { word: 'Set', meaning: 'Still and balanced just as the ball is played, so you can move either way.' },
      { word: 'Shuffle', meaning: 'Small side-steps without crossing your feet.' },
    ],
    training: {
      area: 'One goal and the 6-yard box. Server spots 8 to 10 yards out.',
      players: '1 or 2 keepers and 1 to 3 servers (the coach, a parent or another keeper).',
      equipment: 'A goal, plenty of balls, flat cones for the arc and the server spots.',
      setup: [
        'Clip 1: one server in front. Serve high, low and at stomach height. The keeper picks the catch and rolls it back.',
        'Clip 2: two servers, left and right. Catch, roll it to the other server, shuffle across, set, catch again.',
        'Clip 3: three servers. Quick fire: catch, roll it to the next server, move into line, set, catch. Mix up the height.',
        'Serve by hand to start (throw or bounce it), then side-foot volleys or kicks along the ground.',
        'Keep it catchable. Clean catches build confidence; add pace when the hands are safe.',
      ],
    },
    questions: [
      'How high was that ball? Which catch did you pick?',
      'Was your body behind your hands?',
      'Were you still when the ball was played?',
      'Where did the ball go after you caught it?',
      'Dropped it? What do you do straight away?',
    ],

    clips: [
      // ---------------- 1: the three catches ----------------
      Object.assign({}, common, {
        id: 'three-catches',
        video: 'videos/gk-handling-1-three-catches.mp4',
        kicker: 'Clip 1 · 1 server',
        title: 'The Three Catches',
        tagline: 'High: W. Low: scoop. Middle: basket.',
        intro: ['One server, *8 to 10 yards* out.', 'Serves come in *high, low and middle*.', 'Pick the *catch* for the height.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: C[0], y: C[1] },
          { id: 's1', team: 'a', x: 50, y: 30 },
        ],
        ball: { owner: 's1' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['A server *8 to 10 yards* out.', 'Keeper in the *ready position*: on your toes, hands in front.', 'Serve by hand at first.'],
            tags: { gk: 'READY' },
          },
          {
            title: 'HIGH BALL: W CATCH',
            text: ['Chest height or above.', 'Thumbs and fingers make a *W* behind the ball.', 'Catch it *in front* of your face, then into your chest.'],
            tags: { gk: 'W CATCH' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.55 }],
          },
          {
            title: 'LOW BALL: SCOOP',
            text: ['Roll it back. Now one *along the ground*.', 'Feet together *behind the ball*: nothing through your legs.', 'Little fingers together, palms up: *scoop* it into your chest.'],
            tags: { gk: 'SCOOP' }, timing: { move: 2.6 },
            passes: [{ to: 's1', start: 0, end: 0.35 }, { to: 'gk', start: 0.55, end: 0.9 }],
            moves: [{ id: 'gk', to: [C[0], C[1] - 1], start: 0.55, end: 0.85, arrow: false }],
          },
          {
            title: 'MIDDLE: BASKET',
            text: ['Stomach height.', 'Arms *under* the ball, palms up.', '*Cradle* it in and bend over it like a basket.'],
            tags: { gk: 'BASKET' }, timing: { move: 2.6 },
            passes: [{ to: 's1', start: 0, end: 0.35 }, { to: 'gk', start: 0.55, end: 0.9 }],
            moves: [{ id: 'gk', to: C, start: 0.1, end: 0.4, arrow: false }],
          },
          rt({ timing: { move: 2.2 }, passes: [{ to: 's1', start: 0, end: 0.35 }, { to: 'gk', loft: 'float', start: 0.55, end: 0.95 }] }),
          rt({ timing: { move: 2 }, passes: [{ to: 's1', start: 0, end: 0.4 }, { to: 'gk', start: 0.55, end: 0.95 }] }),
          rt({ timing: { move: 2, hold: 1 }, passes: [{ to: 's1', start: 0, end: 0.4 }, { to: 'gk', start: 0.55, end: 0.95 }] }),
        ],
        summary: ['High: *W catch*, in front of your face.', 'Low: *scoop*, feet together behind it.', 'Middle: *basket*, cradle it in.', 'Every catch: *into your chest*.'],
      }),

      // ---------------- 2: catch on the move ----------------
      Object.assign({}, common, {
        id: 'on-the-move',
        video: 'videos/gk-handling-2-on-the-move.mp4',
        kicker: 'Clip 2 · 2 servers',
        title: 'Catch on the Move',
        tagline: 'Feet first, then hands.',
        intro: ['Two servers, *left and right*.', 'Catch, roll it back, *shuffle* across.', '*Set* before every serve.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: onArc([30, 34])[0], y: onArc([30, 34])[1] },
          { id: 's1', team: 'a', x: 30, y: 34 },
          { id: 's2', team: 'a', x: 70, y: 34 },
        ],
        ball: { owner: 's1' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['Two servers, *10 yards* out, left and right.', 'Keeper starts *in line* with the left server.', 'One ball: after each catch, roll it to the *other* server.'],
            tags: { gk: 'READY' },
          },
          {
            title: 'CATCH',
            text: ['Serve at chest height.', '*W catch*, then into your chest.'],
            tags: { gk: 'W CATCH' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.55 }],
          },
          {
            title: 'ROLL IT ACROSS, SHUFFLE',
            text: ['Roll it to the *other* server.', '*Shuffle* across the arc: small side-steps, *don\'t cross your feet*.', 'Stop *in line* with the next ball.'],
            tags: { gk: 'SHUFFLE' }, timing: { move: 2.8 },
            passes: [{ to: 's2', start: 0, end: 0.45 }],
            moves: [{ id: 'gk', to: onArc([70, 34]), start: 0.2, end: 0.95 }],
          },
          {
            title: 'SET, THEN CATCH',
            text: ['*Set*: still as the ball is played.', 'Low serve: feet together behind it and *scoop*.'],
            tags: { gk: 'SCOOP' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', start: 0.15, end: 0.55 }],
          },
          rt({ timing: { move: 2.6 }, passes: [{ to: 's1', start: 0, end: 0.45 }], moves: [{ id: 'gk', to: onArc([30, 34]), start: 0.2, end: 0.9 }] }),
          rt({ timing: { move: 1.5, hold: 1 }, passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.6 }] }),
        ],
        summary: ['*Feet first*: get in line, then catch.', '*Shuffle*, don\'t cross your feet.', '*Set* before every serve.', 'Catch it and *into your chest*.'],
      }),

      // ---------------- 3: quick fire ----------------
      Object.assign({}, common, {
        id: 'quick-fire',
        video: 'videos/gk-handling-3-quick-fire.mp4',
        kicker: 'Clip 3 · 3 servers',
        title: 'Quick Fire',
        tagline: 'Catch, roll it on, set again.',
        intro: ['Three servers in an arc.', 'Serves come quickly, *mixed heights*.', 'Catch, roll it on, *set again*.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: onArc([26, 38])[0], y: onArc([26, 38])[1] },
          { id: 's1', team: 'a', x: 26, y: 38 },
          { id: 's2', team: 'a', x: 50, y: 30 },
          { id: 's3', team: 'a', x: 74, y: 38 },
        ],
        ball: { owner: 's1' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['Three servers in an arc.', 'Keeper starts in line with the first one.', 'Roll each catch to the *next* server.'],
            tags: { gk: 'READY' },
          },
          {
            title: 'LOW: SCOOP',
            text: ['First one along the ground.', '*Scoop* it up, into your chest.'],
            tags: { gk: 'SCOOP' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', start: 0.05, end: 0.5 }],
          },
          {
            title: 'ROLL IT ON, MOVE, SET',
            text: ['Roll it to the next server.', 'Move into line with the *next* server.', '*Set* before they serve.'],
            tags: { gk: 'SET' }, timing: { move: 2.4 },
            passes: [{ to: 's2', start: 0, end: 0.4 }],
            moves: [{ id: 'gk', to: onArc([50, 30]), start: 0.2, end: 0.85 }],
          },
          {
            title: 'HIGH: W CATCH',
            text: ['This one is *high*.', '*W catch*, in front of your face.'],
            tags: { gk: 'W CATCH' }, timing: { move: 1.8 },
            passes: [{ to: 'gk', loft: 'float', start: 0.1, end: 0.6 }],
          },
          {
            title: 'MIDDLE: BASKET',
            text: ['Roll it on, move across, *set*.', 'Stomach height: *basket*.', 'Dropped one? *Pounce* on it.'],
            tags: { gk: 'BASKET' }, timing: { move: 3.4 },
            passes: [{ to: 's3', start: 0, end: 0.35 }, { to: 'gk', start: 0.7, end: 0.95 }],
            moves: [{ id: 'gk', to: onArc([74, 38]), start: 0.15, end: 0.6 }],
          },
          rt({ timing: { move: 2.6 }, passes: [{ to: 's1', start: 0, end: 0.45 }], moves: [{ id: 'gk', to: onArc([26, 38]), start: 0.2, end: 0.85 }] }),
          rt({ timing: { move: 1.4 }, passes: [{ to: 'gk', loft: 'float', start: 0.05, end: 0.6 }] }),
          rt({ timing: { move: 2.4 }, passes: [{ to: 's2', start: 0, end: 0.4 }], moves: [{ id: 'gk', to: onArc([50, 30]), start: 0.2, end: 0.85 }] }),
          rt({ timing: { move: 1.4, hold: 1 }, passes: [{ to: 'gk', start: 0.05, end: 0.55 }] }),
        ],
        summary: ['Pick the catch: *W, scoop or basket*.', 'Roll it on and *move into line*.', '*Set* before every serve.', 'Dropped it? *Pounce*.'],
      }),
    ],
  });
})();
