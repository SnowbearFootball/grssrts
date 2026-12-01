/*
 * SESSION (DRAFT): Diamond Passing: Timing of Movements (Attacking · passing)
 * From the owner's own session plan. draft: true keeps it off the site until approved (index.html?drafts#diamond-passing).
 *
 * A diamond of cones (start, middle, left, top, right) with a player on each and a queue at the start. The middle player
 * comes short and bounces it back with the foot furthest from the cone, moves high, receives on the back foot and plays
 * to the side cone; the ball goes round the diamond (side, top, other side, back to the start). Every receiver does a
 * little double movement, receives on the back foot behind the cone and passes with nice weight. Follow your pass.
 * Clip 2 goes the other way (alternate each go).
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  // dir 1 = to the left first (the coach's plan), -1 = mirrored (the other way)
  function layout(dir) {
    const X = x => (dir === 1 ? x : 100 - x);
    const P = (x, y) => [X(x), y];
    return {
      X, P,
      cones: { B: P(50, 60), C: P(50, 38), W1: P(31, 46), T: P(50, 16), W2: P(69, 46) },
      at: {
        s1: P(50, 64), s2: P(54.5, 67.5), s3: P(59, 71),
        m: P(53, 34.5), w1: P(26.5, 49), t: P(50, 11), w2: P(73, 49),
      },
    };
  }

  function clip(dir) {
    const L = layout(dir), P = L.P, at = L.at;
    const near = dir === 1 ? 'left' : 'right', far = dir === 1 ? 'right' : 'left';
    const bounceFoot = dir === 1 ? 'LEFT FOOT' : 'RIGHT FOOT';
    const backFoot = dir === 1 ? 'RIGHT FOOT' : 'LEFT FOOT';
    const players = ['s1', 's2', 's3', 'm', 'w1', 't', 'w2']
      .map(id => ({ id, team: 'a', x: at[id][0], y: at[id][1] }));

    const steps = [
      {
        title: 'THE SET-UP',
        text: ['A *diamond* of cones, a player on each.', 'A queue at the start cone.', 'The ball goes round to the *' + near + '* first.'],
      },
      {
        title: 'COME SHORT',
        text: ['Middle player *comes short*.', '*Time it*: arrive as the pass is played.', 'Pass in with *nice weight*.'],
        tags: { m: 'COME SHORT', s1: 'NICE WEIGHT' }, timing: { move: 3 },
        moves: [{ id: 'm', to: P(53.5, 47), end: 0.6 }],
        passes: [{ to: 'm', start: 0.45, end: 0.9 }],
      },
      {
        title: 'BOUNCE PASS',
        text: ['Bounce it back with the *' + bounceFoot.toLowerCase() + '*...', '...the foot *furthest from the cone* (the defender).'],
        tags: { m: bounceFoot }, timing: { move: 2 },
        passes: [{ to: 's1', start: 0.05, end: 0.6 }],
      },
      {
        title: 'MOVE HIGH',
        text: ['Now *move high*, to the side of the cone.', 'Pass it in as they arrive: *timing*.'],
        tags: { m: 'MOVE HIGH', s1: 'TIME IT' }, timing: { move: 3.2 },
        moves: [{ id: 'm', path: [P(56, 44), P(55.5, 37)], end: 0.6 }],
        passes: [{ to: 'm', start: 0.4, end: 0.95 }],
      },
      {
        title: 'BACK-FOOT TOUCH',
        text: ['First touch on the *back foot* (' + backFoot.toLowerCase().replace(' foot', '') + ')...', '...across, *above the cone*.', 'Now you are open to the ' + near + ' cone.'],
        tags: { m: backFoot }, timing: { move: 1.8 },
        moves: [{ id: 'm', to: P(47, 32), end: 0.8 }],
      },
      {
        title: 'PLAY TO THE ' + near.toUpperCase() + ' CONE',
        text: ['Pass with *nice weight*, outside the cone.', 'Little *double movement*, time the run...', '...and arrive as the ball does.'],
        tags: { m: 'NICE WEIGHT', w1: 'DOUBLE MOVE' }, timing: { move: 3.4 },
        moves: [
          { id: 'w1', path: [P(24, 46), P(28, 53.5)], end: 0.85 },
          { id: 's1', to: P(56, 41), start: 0.3, end: 0.95 },
          { id: 's2', to: at.s1, start: 0.4, end: 0.9, arrow: false },
          { id: 's3', to: at.s2, start: 0.4, end: 0.9, arrow: false },
        ],
        passes: [{ to: 'w1', start: 0.35, end: 0.92 }],
      },
      {
        title: 'BACK FOOT, UP TO THE TOP',
        text: ['First touch on the *back foot*, away from the cone.', 'Pass up with *nice weight*.', 'Top player times the movement.'],
        tags: { w1: 'BACK FOOT', t: 'DOUBLE MOVE' }, timing: { move: 3.6 },
        moves: [
          { id: 'w1', to: P(23, 52), end: 0.3 },
          { id: 't', path: [P(55, 10.5), P(44.5, 15)], start: 0.2, end: 0.9 },
        ],
        passes: [{ to: 't', start: 0.4, end: 0.95 }],
      },
      {
        title: 'ACROSS TO THE ' + far.toUpperCase() + ' CONE',
        text: ['*Back-foot* touch across, *above the cone*.', 'Then play to the ' + far + ' cone.', 'They time their movement.'],
        tags: { t: 'BACK FOOT', w2: 'DOUBLE MOVE' }, timing: { move: 3.6 },
        moves: [
          { id: 't', to: P(52.5, 11.5), end: 0.3 },
          { id: 'w2', path: [P(76, 52), P(74, 42.5)], start: 0.2, end: 0.9 },
        ],
        passes: [{ to: 'w2', start: 0.4, end: 0.95 }],
      },
      {
        title: 'BACK TO THE START',
        text: ['*Back-foot* touch down, *below the cone*.', 'Play it *back to the start*.', 'The next player is ready.'],
        tags: { w2: 'BACK FOOT', s2: 'NICE WEIGHT' }, timing: { move: 3 },
        moves: [{ id: 'w2', to: P(70, 52.5), end: 0.3 }],
        passes: [{ to: 's2', start: 0.4, end: 0.95 }],
      },
      {
        title: 'FOLLOW YOUR PASS',
        text: ['Everyone *follows their pass*.', 'The last player joins the *back of the queue*.', 'Next go: the *other way*.'],
        timing: { move: 3.2 },
        moves: [
          { id: 's1', to: P(53, 34.5), end: 0.8 },
          { id: 'm', to: P(26.5, 49), end: 0.8 },
          { id: 'w1', to: P(50, 11), end: 0.9 },
          { id: 't', to: P(73, 49), end: 0.9 },
          { id: 'w2', path: [P(78, 62), at.s3], end: 1, arrow: false },
        ],
      },
    ];

    return {
      id: dir === 1 ? 'round-the-diamond' : 'the-other-way',
      video: 'videos/diamond-passing-' + (dir === 1 ? 1 : 2) + '.mp4',
      kicker: dir === 1 ? 'Clip 1' : 'Clip 2',
      title: dir === 1 ? 'Round the Diamond' : 'The Other Way',
      tagline: dir === 1 ? 'Come short, bounce, move high, back foot.' : 'Same pattern, other foot, other side.',
      intro: dir === 1
        ? ['Middle player *comes short*: bounce it back.', 'Then *moves high* and receives on the *back foot*.', 'Round the diamond with *timing* and *nice weight*.']
        : ['*Alternate* the direction each go.', 'Bounce with the *right foot*, receive on the *left*.', 'Play to the *right cone* first.'],
      plain: true,
      goals: [],
      cones: Object.values(L.cones).map(a => ({ at: a })),
      facing: { a: -1 },
      legend: { a: 'Players' },
      players,
      ball: { owner: 's1' },
      keyPhrase: { big: 'TIME IT, BACK FOOT', small: 'Move at the right time, open up, nice weight' },
      steps,
      summary: ['*Come short*: bounce with the foot furthest from the cone.', '*Move high*, receive on the *back foot*.', 'Double movement, *timing*, nice weight. Alternate.'],
    };
  }

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'diamond-passing',
    draft: true,
    title: 'Diamond Passing',
    subtitle: 'Timing of movements and back-foot control',
    type: 'Technical',
    category: 'attacking',
    topics: ['Passing'],
    squad: [6, 12],
    thumb: 'assets/thumbs/diamond-passing.jpg',
    summary: 'A passing pattern round a diamond of cones: come short and bounce it back, move high, receive on the back foot and play on. Timing of movements, back-foot control, nice weight of pass.',
    keyPhrase: 'Time it, back foot',
    ages: { from: 12 },

    cards: [
      {
        title: 'The middle player',
        lead: '*Come short*, then *move high*.',
        columns: [
          { heading: 'Come short', items: ['Bounce it back with the *foot furthest from the cone* (the defender)', 'Going left: *left foot*. Going right: right foot'] },
          { heading: 'Move high', items: ['Move *above the cone*', 'Receive on the *back foot*, open up', 'Play to the side cone'] },
        ],
        phrase: { big: 'TIME IT, BACK FOOT', small: 'Move at the right time, open up, nice weight' },
      },
      {
        title: 'Every other cone',
        lead: '*Little double movements*, then *back-foot control*.',
        columns: [
          { heading: 'Before the ball', items: ['A *little double movement*', '*Timing*: move as the pass is played, not too early'] },
          { heading: 'On the ball', items: ['Back-foot control *behind the cone*', 'Pass with *nice weight*', 'Follow your pass'] },
        ],
      },
    ],
    keywords: [
      { word: 'Back foot', meaning: 'The foot furthest from the ball. Receiving on it opens you up to play forward.' },
      { word: 'Bounce pass', meaning: 'A one-touch pass straight back to the player who passed to you.' },
      { word: 'Double movement', meaning: 'Move one way, then quickly the other, to lose a defender and make space.' },
      { word: 'Timing', meaning: 'Making your movement at the right moment, so you arrive as the ball does.' },
    ],
    training: {
      area: 'A diamond of 5 cones: start, middle, left, top and right, about 10 to 15 yards apart (adjust for age).',
      players: '6 to 12 players: one on each cone and a queue at the start cone.',
      equipment: '5 cones (or mannequins), a ball, spare balls.',
      setup: [
        'A player on each cone or mannequin, a queue at the start.',
        'Start passes into the middle player, who comes short and bounces it back with the foot furthest from the cone.',
        'The middle player moves high above the cone and receives on the back foot (right foot when going left).',
        'Then plays to the left cone, who plays to the top, who plays to the right cone, who plays back to the start.',
        'Every other cone: a little double movement, back-foot control behind the cone, then pass with nice weight.',
        'Follow your pass. Alternate the direction each go.',
      ],
    },
    questions: [
      'When did you start your movement? Too early or just right?',
      'Which foot did you bounce it with? Why that one?',
      'Were you open on your back foot before the ball arrived?',
      'Was your pass easy for your team-mate to control?',
    ],

    clips: [clip(1), clip(-1)],
  });
})();
