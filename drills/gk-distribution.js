/*
 * SESSION (DRAFT): Distribution: Start the Attack (Goalkeeping · distribution)
 * Newly written for GRSS | RTS (not from another provider). draft: true keeps it off the site until approved (index.html?drafts).
 *
 * Our goal at the bottom, penalty box marked, play goes up the screen. 1: catch, then roll it (short) or throw it (longer).
 * 2: back-pass: first touch out of your feet, away from the presser, pass to the free centre-back. 3: game: keeper + 4 +
 * a striker v 3 pressers; scan, find the free player (roll, pass, or kick from the hands to the striker); reds win it = shoot.
 * Scale: about 1.25 units a yard. Penalty box x 22.5..77.5, y 52.5..75; goal line y 75.
 */
(function () {
  const B = '#3b9ae1', R = '#e5484d', SV = '#6b7280';
  const RT = { stepIn: 0.01, arrows: 0, read: 0, hold: 0, move: 1.6 };
  const rt = o => Object.assign({ title: 'IN REAL TIME', text: ['The whole thing again at *match speed*.'], noArrows: true }, o,
    { timing: Object.assign({}, RT, o.timing || {}) });

  const common = {
    plain: true,
    goals: [[50, 'bottom']],
    goalScale: 1.3,
    marks: [{ x: 22.5, y: 52.5, w: 55, h: 22.5 }, { x: 37.5, y: 67.5, w: 25, h: 7.5 }],
    teamColors: { b: B, r: R, s: SV },
    facing: { b: -1, r: 1, s: 1, k: -1 },
    tagPlace: 'auto',
    legendTeams: [{ label: 'Our team', color: B }, { label: 'Server', color: SV }],
    keyPhrase: { big: 'SCAN, THEN START IT', small: 'Find the free player, quickly' },
  };

  window.SESSIONS = window.SESSIONS || [];
  window.SESSIONS.push({
    id: 'gk-distribution',
    draft: true,
    title: 'Distribution: Start the Attack',
    subtitle: 'Roll it, throw it, pass it, kick it',
    type: 'Technical',
    category: 'goalkeeping',
    topics: ['Distribution'],
    squad: [6, 10],
    thumb: 'assets/thumbs/gk-distribution.jpg',
    summary: 'The keeper is the first attacker. Scan, pick the right way to give it (roll, throw, pass or kick) and find the free player quickly.',
    keyPhrase: 'Scan, then start it',
    ages: { from: 10 },

    cards: [
      {
        title: 'With your hands',
        lead: 'Catch it, *scan*, then start the attack *quickly*.',
        columns: [
          { heading: 'Roll it (short)', items: ['Low like a bowler, *along the ground*', 'In front of them, so they can *move onto it*', 'Easy to control: the safest pass'] },
          { heading: 'Throw it (longer)', items: ['Side on, arm *straight over the top*', 'Follow through towards the target', 'Land it *at their feet*, not bouncing at their head'] },
        ],
        phrase: { big: 'ROLL SHORT, THROW LONG', small: 'Make it easy for them to control' },
      },
      {
        title: 'With your feet',
        lead: '*Open your body* and *scan* before it arrives.',
        columns: [
          { heading: 'Back-pass', items: ['Move into line, *open up* to see the pitch', 'First touch *out of your feet*, away from pressure', 'Inside of your foot, *firm*, to the free player'] },
          { heading: 'Kick it', items: ['Everyone marked, striker free up top? *Kick it long*', 'From your hands, or a goal kick', 'Aim for a *team-mate*, not just distance'] },
        ],
        phrase: { big: 'FIND THE FREE PLAYER', small: 'Short if you can, long if you must' },
      },
    ],
    keywords: [
      { word: 'Distribution', meaning: 'How the keeper gives the ball to a team-mate: rolling, throwing, passing or kicking.' },
      { word: 'Scan', meaning: 'A quick look around to see where team-mates and opponents are.' },
      { word: 'Free player', meaning: 'A team-mate with no opponent close to them.' },
      { word: 'Back-pass', meaning: 'A pass from a team-mate back to the keeper. You can\'t pick it up: play it with your feet.' },
      { word: 'Open body', meaning: 'Standing side on so you can see most of the pitch.' },
    ],
    training: {
      area: 'A penalty box and about 40 yards in front of it (about half a pitch for older players).',
      players: 'Clip 1: keeper, a server and 2 team-mates. Clip 2: keeper, 2 centre-backs, 1 presser. Clip 3: keeper + 4 defenders + a striker v 3 pressers.',
      equipment: 'A goal, balls, bibs, cones to mark halfway.',
      setup: [
        'Clip 1: the server shoots, the keeper catches, scans and rolls it to the full-back or throws it to the winger. They play it back to the server. Go again.',
        'Clip 2: a centre-back plays it back to the keeper. A presser comes in. First touch away from him, pass to the free centre-back, who drives forward.',
        'Clip 3: game. Reds press and shoot when they win it. Blues score by getting the ball over halfway under control. Keeper earns a point every time they find a free team-mate.',
        'Back-pass rule: the keeper can\'t pick up a deliberate pass from a team-mate\'s foot.',
        'Younger keepers: roll it and pass it. Longer throws and kicks come later.',
      ],
    },
    questions: [
      'Before you got the ball, where was the free player?',
      'Roll, throw, pass or kick: why that one?',
      'Could they control it easily?',
      'Where was the presser? Which way did your first touch go?',
      'How quickly did you start the attack?',
    ],

    clips: [
      // ---------------- 1: roll and throw ----------------
      Object.assign({}, common, {
        id: 'roll-and-throw',
        video: 'videos/gk-distribution-1-roll-and-throw.mp4',
        kicker: 'Clip 1 · with your hands',
        title: 'Roll It, Throw It',
        tagline: 'Roll it short. Throw it longer.',
        intro: ['A server shoots, the keeper *catches*.', '*Scan*, then start the attack.', '*Roll* it short or *throw* it longer.'],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 71 },
          { id: 'S', team: 's', x: 50, y: 40 },
          { id: 'FB', team: 'b', label: 'FB', x: 30, y: 56 },
          { id: 'W', team: 'b', label: 'W', x: 76, y: 40 },
        ],
        ball: { owner: 'S' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['A server about *25 yards* out.', 'A *full-back* close, a *winger* further away.', 'Catch it, then start the attack.'],
            tags: { gk: 'READY', FB: 'SHORT', W: 'WIDE' },
          },
          {
            title: 'CATCH, THEN SCAN',
            text: ['Catch it first.', 'Team-mates *move away* to make space.', '*Scan*: who is free, near or far?'],
            tags: { gk: 'SCAN' }, timing: { move: 2.2 },
            passes: [{ to: 'gk', start: 0.05, end: 0.4 }],
            moves: [{ id: 'FB', to: [22, 56], start: 0.3, end: 0.95 }, { id: 'W', to: [80, 36], start: 0.3, end: 0.95 }],
          },
          {
            title: 'SHORT: ROLL IT',
            text: ['Short and close: *roll it*.', 'Low like a bowler, *along the ground*.', 'Just in front of him, so he can *move onto it*.'],
            tags: { gk: 'ROLL IT' }, timing: { move: 2.2 },
            passes: [{ to: 'FB', start: 0.05, end: 0.5 }],
            moves: [{ id: 'FB', to: [22, 51], start: 0.25, end: 0.6 }],
          },
          {
            title: 'BACK TO THE SERVER',
            text: ['He plays it back to the server.', 'The server shoots again.', 'Catch it, *scan*.'],
            tags: { gk: 'SCAN' }, timing: { move: 2.6 },
            passes: [{ to: 'S', start: 0, end: 0.4 }, { to: 'gk', start: 0.6, end: 0.9 }],
            moves: [{ id: 'FB', to: [22, 56], start: 0.4, end: 1, arrow: false }],
          },
          {
            title: 'LONGER: THROW IT',
            text: ['Further away: *overarm throw*.', 'Side on, arm *straight over the top*, follow through.', 'Land it at his *feet*.'],
            tags: { gk: 'THROW IT' }, timing: { move: 2 },
            passes: [{ to: 'W', loft: 'float', start: 0.05, end: 0.6 }],
          },
          rt({ timing: { move: 2.6 }, passes: [{ to: 'S', start: 0, end: 0.4 }, { to: 'gk', start: 0.6, end: 0.9 }], moves: [{ id: 'W', to: [76, 40], start: 0.3, end: 0.9 }] }),
          rt({ timing: { move: 1.6 }, passes: [{ to: 'FB', start: 0.05, end: 0.5 }], moves: [{ id: 'FB', to: [22, 51], start: 0.2, end: 0.6 }] }),
          rt({ timing: { move: 2.6 }, passes: [{ to: 'S', start: 0, end: 0.4 }, { to: 'gk', start: 0.6, end: 0.9 }], moves: [{ id: 'W', to: [80, 36], start: 0.3, end: 0.9 }, { id: 'FB', to: [22, 56], start: 0.3, end: 0.9 }] }),
          rt({ timing: { move: 1.6, hold: 1 }, passes: [{ to: 'W', loft: 'float', start: 0.05, end: 0.6 }] }),
        ],
        summary: ['Catch it, then *scan*.', 'Short: *roll it*, in front of him.', 'Longer: *throw it*, over the top.', 'Make it *easy to control*.'],
      }),

      // ---------------- 2: pass out from the feet ----------------
      Object.assign({}, common, {
        id: 'feet-first',
        video: 'videos/gk-distribution-2-feet-first.mp4',
        kicker: 'Clip 2 · with your feet',
        title: 'Pass It Out',
        tagline: 'Touch away from pressure, find the free man.',
        intro: ['A back-pass to the keeper.', 'A presser comes in.', 'First touch *away from him*, pass to the *free* player.'],
        legendTeams: [{ label: 'Our team', color: B }, { label: 'Presser', color: R }],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 71 },
          { id: 'CBL', team: 'b', label: 'CB', x: 36, y: 58 },
          { id: 'CBR', team: 'b', label: 'CB', x: 64, y: 58 },
          { id: 'P', team: 'r', x: 44, y: 38 },
        ],
        ball: { owner: 'CBL' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['Two *centre-backs*, the keeper, *one presser*.', 'The centre-back plays it back.', 'You *can\'t pick up* a back-pass: use your feet.'],
            tags: { P: 'PRESS' },
          },
          {
            title: 'BACK-PASS: SCAN',
            text: ['Ball comes back. The presser *chases it*.', 'Centre-backs *split wide*.', 'Keeper *opens up* and *scans*: who is free?'],
            tags: { gk: 'SCAN', P: 'PRESS' }, timing: { move: 2.6 },
            passes: [{ to: 'gk', start: 0, end: 0.45 }],
            moves: [
              { id: 'P', path: [[42, 50], [45, 61]], start: 0.1, end: 1 },
              { id: 'CBL', to: [26, 62], start: 0.2, end: 0.9 }, { id: 'CBR', to: [76, 62], start: 0.2, end: 0.9 },
              { id: 'gk', to: [49, 70], start: 0.1, end: 0.4, arrow: false },
            ],
          },
          {
            title: 'FIRST TOUCH AWAY',
            text: ['He has come from your *left*.', 'First touch *out of your feet*, to the *right*.', 'Away from him, ready to pass.'],
            tags: { gk: 'FIRST TOUCH' }, timing: { move: 1.6 },
            moves: [{ id: 'gk', to: [56, 69], start: 0, end: 0.7 }, { id: 'P', to: [47, 63], start: 0.2, end: 1, arrow: false }],
          },
          {
            title: 'PASS TO THE FREE PLAYER',
            text: ['The other centre-back is *free*.', 'Inside of your foot, *firm*.', 'To his foot *furthest from the presser*.'],
            tags: { CBR: 'FREE MAN' }, timing: { move: 1.8 },
            passes: [{ to: 'CBR', start: 0.05, end: 0.5 }],
          },
          {
            title: 'HE DRIVES FORWARD',
            text: ['Good first touch *forward*.', 'He *drives* into the space.', 'Attack started.'],
            tags: { CBR: 'DRIVE' }, timing: { move: 2 },
            moves: [{ id: 'CBR', to: [76, 46], start: 0, end: 0.9 }, { id: 'P', to: [56, 52], start: 0.2, end: 1, arrow: false }],
          },
          rt({ timing: { move: 2.4 }, passes: [{ to: 'gk', start: 0, end: 0.5 }], moves: [{ id: 'CBR', to: [70, 60], start: 0.3, end: 1 }, { id: 'P', path: [[60, 52], [57, 62]], start: 0.1, end: 1 }, { id: 'gk', to: [54, 70], start: 0.1, end: 0.5 }] }),
          rt({ timing: { move: 1.2 }, moves: [{ id: 'gk', to: [46, 69], start: 0, end: 0.7 }, { id: 'P', to: [53, 63], start: 0.2, end: 1 }, { id: 'CBL', to: [24, 60], start: 0, end: 1 }] }),
          rt({ timing: { move: 1.4 }, passes: [{ to: 'CBL', start: 0.05, end: 0.6 }] }),
          rt({ timing: { move: 1.6, hold: 1 }, moves: [{ id: 'CBL', to: [24, 46], start: 0, end: 0.9 }, { id: 'P', to: [44, 54], start: 0.2, end: 1 }] }),
        ],
        summary: ['*Open up* and *scan* before it arrives.', 'First touch *away from the presser*.', '*Firm* pass to the free player.', 'He *drives* forward: attack started.'],
      }),

      // ---------------- 3: game ----------------
      Object.assign({}, common, {
        id: 'find-the-free-player',
        video: 'videos/gk-distribution-3-find-the-free-player.mp4',
        kicker: 'Clip 3 · game',
        title: 'Find the Free Player',
        tagline: 'Short if you can, long if you must.',
        intro: ['Keeper + 4 + a *striker* v *3 pressers*.', 'Reds win it: *shoot*.', 'Blues: get it over *halfway*.'],
        legendTeams: [{ label: 'Our team', color: B }, { label: 'Pressers', color: R }],
        marks: [{ x: 22.5, y: 52.5, w: 55, h: 22.5 }, { x: 37.5, y: 67.5, w: 25, h: 7.5 }, { x: 2, y: 4, w: 96, h: 0 }],
        players: [
          { id: 'gk', team: 'k', label: 'GK', x: 50, y: 71 },
          { id: 'LB', team: 'b', label: 'FB', x: 22, y: 48 },
          { id: 'CBL', team: 'b', label: 'CB', x: 40, y: 58 },
          { id: 'CBR', team: 'b', label: 'CB', x: 60, y: 58 },
          { id: 'RB', team: 'b', label: 'FB', x: 78, y: 48 },
          { id: 'ST', team: 'b', label: 'ST', x: 56, y: 14 },
          { id: 'R1', team: 'r', x: 50, y: 40 },
          { id: 'R2', team: 'r', x: 32, y: 36 },
          { id: 'R3', team: 'r', x: 68, y: 34, ball: true },
        ],
        ball: { owner: 'R1' },
        steps: [
          {
            title: 'THE SET-UP',
            text: ['Keeper, *4 defenders* and a *striker* up top.', '*3 pressers*: they win it, they shoot.', 'Blues score by getting it over *halfway* under control.'],
            tags: { ST: 'TARGET' },
          },
          {
            title: 'SAVE, THEN SCAN',
            text: ['Red shoots. Keeper *catches*.', 'Defenders *spread out*: wide and deep.', 'Reds *press*. Keeper *scans*.'],
            tags: { gk: 'SCAN' }, timing: { move: 2.8 },
            passes: [{ to: 'gk', start: 0, end: 0.35 }],
            moves: [
              { id: 'LB', to: [12, 44], start: 0.3, end: 0.95 }, { id: 'RB', to: [88, 44], start: 0.3, end: 0.95 },
              { id: 'CBL', to: [30, 62], start: 0.3, end: 0.95 }, { id: 'CBR', to: [70, 62], start: 0.3, end: 0.95 },
              { id: 'R1', to: [64, 56], start: 0.35, end: 1 }, { id: 'R2', to: [19, 50], start: 0.35, end: 1 }, { id: 'R3', to: [81, 50], start: 0.35, end: 1 },
            ],
          },
          {
            title: 'FIND THE FREE PLAYER',
            text: ['Both full-backs are marked, one centre-back too.', 'The *free* one is on the left.', '*Roll it* to him, quickly. *1 point*.'],
            tags: { gk: 'ROLL IT', CBL: 'FREE MAN' }, timing: { move: 2 },
            passes: [{ to: 'CBL', start: 0.05, end: 0.5 }],
            moves: [{ id: 'CBL', to: [30, 58], start: 0.25, end: 0.6 }],
          },
          {
            title: 'DRIVE, FIND THE STRIKER',
            text: ['He *drives* forward into the space.', 'Then finds the *striker*.'],
            tags: { CBL: 'DRIVE', ST: 'SHOW' }, timing: { move: 3 },
            moves: [
              { id: 'CBL', to: [30, 42], start: 0, end: 0.45 },
              { id: 'ST', to: [50, 18], start: 0.3, end: 0.7 },
              { id: 'R2', to: [20, 45], start: 0.1, end: 0.6, arrow: false }, { id: 'R1', to: [48, 46], start: 0.1, end: 0.8, arrow: false },
            ],
            passes: [{ to: 'ST', start: 0.45, end: 0.8 }],
          },
          {
            title: 'OVER HALFWAY',
            text: ['Striker turns and takes it *over halfway*.', '*Point* to the blues.'],
            tags: { ST: 'SCORE' }, timing: { move: 1.8 },
            ball: { to: [52, 1.5], start: 0, end: 0.75 },
            moves: [{ id: 'ST', to: [52, 3.5], start: 0, end: 0.8 }],
          },
          {
            title: 'NEXT BALL: EVERYONE MARKED',
            text: ['Red gets a new ball and shoots. *Catch*.', 'Reds press *high*: every defender is marked.', 'The striker is *free* up top.'],
            tags: { gk: 'SCAN', ST: 'FREE MAN' }, timing: { move: 3 },
            ball: { give: 'R3' },
            passes: [{ to: 'gk', start: 0.05, end: 0.4 }],
            moves: [
              { id: 'ST', to: [48, 16], start: 0, end: 0.9, arrow: false },
              { id: 'CBL', to: [38, 60], start: 0.1, end: 0.9, arrow: false },
              { id: 'R3', to: [64, 58], start: 0.4, end: 1 }, { id: 'R1', to: [42, 53], start: 0.4, end: 1 }, { id: 'R2', to: [18, 50], start: 0.4, end: 1 },
            ],
          },
          {
            title: 'KICK IT LONG',
            text: ['Short is closed. *Kick it long* from your hands.', 'Aim for the *striker*, not just distance.', 'Team *pushes up* behind the ball.'],
            tags: { gk: 'KICK IT' }, timing: { move: 2.4 },
            passes: [{ to: 'ST', loft: 'float', start: 0.05, end: 0.6 }],
          },
          rt({ timing: { move: 2.2 }, moves: [
            { id: 'ST', to: [45, 8], start: 0, end: 0.9 },
            { id: 'LB', to: [14, 32], start: 0, end: 1 }, { id: 'RB', to: [86, 32], start: 0, end: 1 },
            { id: 'CBL', to: [38, 46], start: 0, end: 1 }, { id: 'CBR', to: [62, 46], start: 0, end: 1 },
            { id: 'R1', to: [44, 30], start: 0.1, end: 1 }, { id: 'R3', to: [60, 34], start: 0.1, end: 1 }, { id: 'R2', to: [24, 36], start: 0.1, end: 1 },
          ] }),
          rt({ timing: { move: 1.4, hold: 1 }, ball: { to: [44, 1.5], start: 0, end: 0.6 }, moves: [{ id: 'ST', to: [44, 3], start: 0, end: 0.7 }] }),
        ],
        summary: ['*Scan* before you give it.', 'Short and free? *Roll it* quickly.', 'All marked? *Kick it long* to the striker.', 'Reds win it: *they shoot*.'],
      }),
    ],
  });
})();
