/*
 * SESSION (DRAFT): Diamond Passing: Timing of Movements (Attacking · passing)
 * From the owner's own session plan. draft: true keeps it off the site until approved (index.html?drafts#diamond-passing).
 *
 * A diamond of cones (start, middle, left, top, right) with a player on each and a queue at the start. The middle player
 * comes short and bounces it back with the foot furthest from the cone, moves high, receives on the back foot and plays
 * to the side cone; the ball goes round the diamond (side, top, other side, back to the start). Every receiver does a
 * little double movement, receives on the back foot behind the cone and passes with nice weight. Follow your pass.
 * Clip 2 goes the other way (alternate each go). Progressions: a one-two at the first wide cone; a through ball to the second wide player.
 * Pitch units: x 0..100 (left → right), y 0..75 (top → bottom).
 */
(function () {
  // dir 1 = to the left first (the coach's plan), -1 = mirrored (the other way)
  // kind: 'basic' | 'onetwo' (one-two at the first wide cone) | 'through' (through ball to the second wide player)
  function layout(dir, kind) {
    const X = x => (dir === 1 ? x : 100 - x);
    const P = (x, y) => [X(x), y];
    return {
      X, P,
      cones: { B: P(50, 60), C: P(50, 38), W1: P(25, 46), T: P(50, 16), W2: P(75, 46) },
      at: {
        s1: P(50, 64), s2: P(54.5, 67.5), s3: P(59, 71),
        m: P(53, 34.5), w1: P(20.5, 49), t: P(50, 11), w2: kind === 'full' ? P(80, 41) : P(79, 49),
      },
    };
  }

  const BOUNCE_WHY = 'Harder to *intercept* or win back.';

  function clip(dir, kind) {
    const L = layout(dir, kind), P = L.P, at = L.at;
    const near = dir === 1 ? 'left' : 'right', far = dir === 1 ? 'right' : 'left';
    const bounceFoot = dir === 1 ? 'LEFT FOOT' : 'RIGHT FOOT';
    const backFoot = dir === 1 ? 'RIGHT FOOT' : 'LEFT FOOT';
    const players = ['s1', 's2', 's3', 'm', 'w1', 't', 'w2']
      .map(id => ({ id, team: 'a', x: at[id][0], y: at[id][1] }));
    const queueUp = [
      { id: 's1', to: P(56, 41), start: 0.3, end: 0.95 },
      { id: 's2', to: at.s1, start: 0.4, end: 0.9, arrow: false },
      { id: 's3', to: at.s2, start: 0.4, end: 0.9, arrow: false },
    ];
    const w1Spot = kind !== 'basic' ? P(19, 40) : P(22, 53.5);   // where the first wide player gets it (after the one-two: the star)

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
        text: ['Bounce it back with the *' + bounceFoot.toLowerCase() + '*...', '...the foot *furthest from the cone* (the opponent).', BOUNCE_WHY],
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
        face: { m: P(22, 53.5) },
        moves: [{ id: 'm', to: P(47, 32), end: 0.8 }],
      },
    ];

    if (kind !== 'basic') {
      steps.push(
        {
          title: 'SHOW FOR THE ONE-TWO',
          text: ['Wide player *checks away*, then *shows short*.', 'Pass in with *nice weight*.'],
          tags: { m: 'NICE WEIGHT', w1: 'SHOW SHORT' }, timing: { move: 3.4 },
          moves: [{ id: 'w1', path: [P(18.5, 45.5), P(28, 51)], end: 0.85 }].concat(queueUp),
          passes: [{ to: 'w1', start: 0.35, end: 0.92 }],
        },
        {
          title: 'ONE-TWO',
          text: ['*Set it back*, first time...', '...with the foot *furthest from the cone*.', BOUNCE_WHY],
          tags: { w1: 'ONE-TWO' }, timing: { move: 2.6 },
          moves: [{ id: 'm', to: P(41, 37), end: 0.5 }],
          passes: [{ to: 'm', start: 0.1, end: 0.55 }],
        },
        {
          title: 'SPIN OUT, PLAY IT IN',
          text: ['Spin *round the outside* of the cone.', 'Play it *into the run*, not to feet.'],
          tags: { w1: 'RUN ONTO IT', m: 'NICE WEIGHT' }, timing: { move: 3.2 },
          moves: [{ id: 'w1', path: [P(25, 53.5), P(19, 50), w1Spot], end: 0.85 }],
          passes: [{ to: 'w1', start: 0.4, end: 0.9 }],
        },
        {
          title: 'UP TO THE TOP',
          text: ['Open up and pass up with *nice weight*.', 'Top player times the movement.'],
          tags: { w1: 'NICE WEIGHT', t: 'DOUBLE MOVE' }, timing: { move: 3.4 },
          moves: [{ id: 't', path: [P(55, 10.5), P(44.5, 15)], start: 0.15, end: 0.85 }],
          passes: [{ to: 't', start: 0.35, end: 0.92 }],
        }
      );
    } else {
      steps.push(
        {
          title: 'PLAY TO THE ' + near.toUpperCase() + ' CONE',
          text: ['Pass with *nice weight*, outside the cone.', 'Little *double movement*, time the run...', '...and arrive as the ball does.'],
          tags: { m: 'NICE WEIGHT', w1: 'DOUBLE MOVE' }, timing: { move: 3.4 },
          moves: [{ id: 'w1', path: [P(18, 45.5), w1Spot], end: 0.85 }].concat(queueUp),
          passes: [{ to: 'w1', start: 0.35, end: 0.92 }],
        },
        {
          title: 'BACK FOOT, UP TO THE TOP',
          text: ['First touch on the *back foot*, away from the cone.', 'Pass up with *nice weight*.', 'Top player times the movement.'],
          tags: { w1: 'BACK FOOT', t: 'DOUBLE MOVE' }, timing: { move: 3.6 },
          face: { w1: P(14, 52) },
          moves: [
            { id: 'w1', to: P(17.5, 52), end: 0.3 },
            { id: 't', path: [P(55, 10.5), P(44.5, 15)], start: 0.2, end: 0.9 },
          ],
          passes: [{ to: 't', start: 0.4, end: 0.95 }],
        }
      );
    }

    if (kind === 'full') {
      steps.push(
        {
          title: 'BACK FOOT, THROUGH BALL',
          text: ['*Back-foot* touch across, *above the cone*.', 'Wide player *times the run* inside the cone.', '*Through ball* into the space, not to feet.'],
          tags: { t: 'THROUGH BALL', w2: 'RUN ONTO IT' }, timing: { move: 3.8 },
          face: { t: P(56, 9) },
          moves: [
            { id: 't', to: P(52.5, 11.5), end: 0.3 },
            { id: 'w2', path: [P(81.5, 37.5), P(70.5, 50)], start: 0.3, end: 0.95, ease: 'in' },
          ],
          passes: [{ to: 'w2', start: 0.45, end: 0.95 }],
        },
        {
          title: 'BACK TO THE START',
          text: ['*Back-foot* touch on, *below the cone*.', 'Play it *back to the start*.', 'The next player is ready.'],
          tags: { w2: 'BACK FOOT', s2: 'NICE WEIGHT' }, timing: { move: 3 },
          face: { w2: P(64, 58) },
          moves: [{ id: 'w2', to: P(68, 54.5), end: 0.3 }],
          passes: [{ to: 's2', start: 0.4, end: 0.95 }],
        }
      );
    } else {
      steps.push(
        {
          title: 'ACROSS TO THE ' + far.toUpperCase() + ' CONE',
          text: ['*Back-foot* touch across, *above the cone*.', 'Then play to the ' + far + ' cone.', 'They time their movement.'],
          tags: { t: 'BACK FOOT', w2: 'DOUBLE MOVE' }, timing: { move: 3.6 },
          face: { t: P(56, 9) },
          moves: [
            { id: 't', to: P(52.5, 11.5), end: 0.3 },
            { id: 'w2', path: [P(82, 52), P(80, 42.5)], start: 0.2, end: 0.9 },
          ],
          passes: [{ to: 'w2', start: 0.4, end: 0.95 }],
        },
        {
          title: 'BACK TO THE START',
          text: ['*Back-foot* touch down, *below the cone*.', 'Play it *back to the start*.', 'The next player is ready.'],
          tags: { w2: 'BACK FOOT', s2: 'NICE WEIGHT' }, timing: { move: 3 },
          face: { w2: P(77, 56) },
          moves: [{ id: 'w2', to: P(76, 52.5), end: 0.3 }],
          passes: [{ to: 's2', start: 0.4, end: 0.95 }],
        }
      );
    }

    steps.push({
      title: 'FOLLOW YOUR PASS',
      text: ['Everyone *follows their pass*.', 'The last player joins the *back of the queue*.', 'Next go: *mix up the direction*.'],
      timing: { move: 3.2 },
      moves: [
        { id: 's1', to: at.m, end: 0.8 },
        { id: 'm', to: at.w1, end: 0.8 },
        { id: 'w1', to: at.t, end: 0.9 },
        { id: 't', to: at.w2, end: 0.9 },
        { id: 'w2', path: [P(83, 62), at.s3], end: 1, arrow: false },
      ],
    });

    // the final clip ends with the whole go again at match speed: no arrows, no labels, everyone moving in real time.
    // After FOLLOW YOUR PASS every player has moved one role on, so the same steps are replayed with the roles shifted.
    if (kind === 'full') {
      const ROLE = { s1: 's2', s2: 's3', s3: 'w2', m: 's1', w1: 'm', t: 'w1', w2: 't' };
      const RT = ['Now *in real time*.', 'Watch the *timing* of every movement.', 'Back foot, *nice weight*, follow your pass.'];
      const remap = obj => Object.fromEntries(Object.entries(obj).map(([k, v]) => [ROLE[k], v]));
      steps.slice(1).forEach(st => {
        const d = st.timing || {};
        steps.push({
          title: 'IN REAL TIME', text: RT, noArrows: true,
          timing: { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: (d.move || 2.6) * 0.55 },
          face: st.face ? remap(st.face) : undefined,
          moves: (st.moves || []).map(m => Object.assign({}, m, { id: ROLE[m.id], arrow: false })),
          passes: st.passes ? st.passes.map(ps => Object.assign({}, ps, { to: ROLE[ps.to] })) : undefined,
        });
      });
      steps[steps.length - 1].timing.hold = 2;
    }

    const META = {
      basic1: { n: 1, id: 'round-the-diamond', kicker: 'Clip 1', title: 'Round the Diamond', tagline: 'Come short, bounce, move high, back foot.',
        intro: ['Middle player *comes short*: bounce it back.', 'Then *moves high* and receives on the *back foot*.', 'Round the diamond with *timing* and *nice weight*.'] },
      basic2: { n: 2, id: 'the-other-way', kicker: 'Clip 2', title: 'The Other Way', tagline: 'Same pattern, other foot, other side.',
        intro: ['*Alternate* the direction each go.', 'Bounce with the *right foot*, receive on the *left*.', 'Play to the *right cone* first.'] },
      onetwo1: { n: 3, id: 'add-a-one-two', kicker: 'Progression 1', title: 'Add a One-Two', tagline: 'A one-two at the first wide cone.',
        intro: ['Same start: *come short*, bounce, move high.', 'Then a *one-two* at the first wide cone.', '*Mix up the direction* each go.'] },
      full1: { n: 4, id: 'add-a-through-ball', kicker: 'Progression 2', title: 'Add a Through Ball', tagline: 'Bounce, one-two, pass, through ball.',
        intro: ['*Bounce*, then a *one-two* at the first wide cone.', 'Pass up to the top...', '...and a *through ball* into the run of the second wide player.'] },
    }[kind + (dir === 1 ? 1 : 2)];

    return {
      id: META.id,
      video: 'videos/diamond-passing-' + META.n + '.mp4',
      kicker: META.kicker,
      title: META.title,
      tagline: META.tagline,
      intro: META.intro,
      plain: true,
      turnToPass: true,
      goals: [],
      cones: Object.values(L.cones).map(a => ({ at: a })),
      facing: { a: -1 },
      legend: { a: 'Players' },
      players,
      ball: { owner: 's1' },
      keyPhrase: { big: 'TIME IT, BACK FOOT', small: 'Move at the right time, open up, nice weight' },
      steps,
      summary: kind === 'basic'
        ? ['*Come short*: bounce with the foot furthest from the cone.', '*Move high*, receive on the *back foot*.', 'Double movement, *timing*, nice weight. Alternate.']
        : kind === 'onetwo'
          ? ['*Show short*, set it back with the foot furthest from the cone.', '*Spin out*: play it *into the run*.', 'Mix up the direction each go.']
          : kind === 'full' ? ['*Bounce*, *one-two*, pass up.', 'Wide player *times the run*: *through ball* into space.', 'Mix up the direction each go.'] : [],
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
    summary: 'A passing pattern round a diamond of cones: come short and bounce it back, move high, receive on the back foot and play on. Progressions add a one-two and a through ball. Timing of movements, back-foot control, nice weight of pass.',
    keyPhrase: 'Time it, back foot',
    ages: { from: 12 },

    cards: [
      {
        title: 'The middle player',
        lead: '*Come short*, then *move high*.',
        columns: [
          { heading: 'Come short', items: ['Bounce it back with the *foot furthest from the cone* (the opponent)', 'Harder for them to *intercept* or win it back', 'Going left: *left foot*. Going right: right foot'] },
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
        'Start passes into the middle player, who comes short and bounces it back with the foot furthest from the cone (the opponent): harder to intercept or win back.',
        'The middle player moves high above the cone and receives on the back foot (right foot when going left).',
        'Then plays to the left cone, who plays to the top, who plays to the right cone, who plays back to the start.',
        'Every other cone: a little double movement, back-foot control behind the cone, then pass with nice weight.',
        'Follow your pass. Alternate the direction each go.',
        'Progression 1: a one-two at the first wide cone (show short, set it back, spin round the outside, play it into the run).',
        'Progression 2: put it all together: bounce, one-two at the first wide cone, pass up, then the top player plays a through ball inside the cone into the run of the second wide player.',
        'In the progressions, mix up the direction each go.',
      ],
    },
    questions: [
      'When did you start your movement? Too early or just right?',
      'Which foot did you bounce it with? Why that one?',
      'Were you open on your back foot before the ball arrived?',
      'Was your pass easy for your team-mate to control?',
    ],

    clips: [clip(1, 'basic'), clip(-1, 'basic'), clip(1, 'onetwo'), clip(1, 'full')],
  });
})();
