/*
 * SOLO SESSION (DRAFT): Wall Passes (Home Ground: in both Minis and Juniors)
 * Owner's own plan: wall passes with both feet. Stronger foot 1 minute, weaker foot 1 minute, then alternate 1 minute.
 * Coaching: body shape, inside of the foot, clean touch through the ball, a straight pass comes straight back,
 * off line and you have to move, be on your toes.
 *
 * Solo clip with a wall (clip.wall): 'R inside wall to x,y' plays the ball into the wall and it comes back to x,y;
 * if it comes back off line the feet shuffle across. 'control' marks the first touch. See README (Solo clips).
 */
window.SESSIONS = window.SESSIONS || [];
window.SESSIONS.push({
  id: 'wall-passes',
  draft: true,
  topics: ['Passing', 'Warm-ups'],
  title: 'Wall Passes',
  subtitle: 'Solo practice',
  type: 'Ball mastery',
  category: 'home-ground',
  squad: [1, 1],
  thumb: 'assets/thumbs/wall-passes.jpg',
  summary: 'Pass against a wall with both feet. 1 minute stronger foot, 1 minute weaker foot, 1 minute alternating. A straight pass comes straight back.',
  keyPhrase: 'Straight pass, straight back',
  ages: { from: 6 },
  minis: true,     // Minis version with Grass and Roots
  juniors: true,   // also listed in Juniors (plain feet view)

  cards: [
    {
      title: 'How to practise',
      lead: 'Pass with the *inside of the foot* (big toe). A *straight pass* comes *straight back*.',
      columns: [
        { heading: 'Do', items: ['Standing foot *beside the ball*, pointing at the wall', 'Ankle locked, strike *through the middle* of the ball', 'Control it: a soft first touch, ready to pass again', 'Stay *on your toes*'] },
        { heading: 'Make it harder', items: ['Go faster', 'Step further back from the wall', 'One touch: pass it straight back', 'Count your passes in a minute and beat it next time'] },
      ],
      phrase: { big: 'STRAIGHT BACK', small: 'Straight pass, straight back' },
    },
  ],

  keywords: [
    { word: 'Inside of the foot (big toe)', meaning: 'The side of your foot by your big toe. The flat part gives you a clean, straight pass.' },
    { word: 'Body shape', meaning: 'Standing foot beside the ball, hips and chest facing the wall, head over the ball.' },
    { word: 'First touch', meaning: 'The touch that controls the ball when it comes back. Soft, so it stays close and ready.' },
    { word: 'On your toes', meaning: 'Light on your feet, ready to move if the ball comes back off line.' },
  ],

  training: {
    area: 'A wall with flat ground in front of it: a garden wall, a garage, a fence board, or a rebound net.',
    players: 'Just you. A parent or friend can count and time.',
    equipment: 'A ball. A phone timer.',
    setup: [
      'Stand a few steps from the wall (closer for younger players).',
      '1 minute with your stronger foot.',
      '1 minute with your weaker foot.',
      '1 minute alternating feet: pass with one, control with the other, pass with that one.',
      '3 minutes in total. Count your passes and try to beat it next time.',
    ],
  },

  questions: [
    'Did the ball come straight back? If not, what was different about that pass?',
    'Which foot was easier? How can you make the other one as good?',
    'Where was your standing foot when you made a good pass?',
    'Were you on your toes, ready to move?',
  ],

  clips: [
    {
      id: 'wall-passes',
      kind: 'solo',
      video: 'videos/wall-passes-1-wall-passes.mp4',
      minisVideo: 'videos/wall-passes-1-wall-passes-minis.mp4',
      coach: {
        intro: ['Wall passes, Roots!', 'Straight pass, straight back'],
        steps: [['Stronger foot, 1 minute.', 'Pass, control, pass'], ['Now your weaker foot.', 'Same again, 1 minute'], ['Alternate feet!', 'Pass with one, control with the other'], ['On your toes!', 'Off line? Move your feet']],
        outro: ['Brilliant, Roots!', '3 minutes, both feet'],
      },
      kicker: 'Ball mastery',
      title: 'Wall Passes',
      tagline: 'Straight pass, straight back.',
      intro: ['Ball in front of you, *facing the wall*.', 'Pass with the *inside of the foot* (big toe).', 'A *straight pass* comes *straight back*.'],
      keyPhrase: { big: 'STRAIGHT BACK', small: 'Straight pass, straight back' },
      wall: -1.6,
      counter: 'PASSES',
      feet: { L: [-0.62, 2.15], R: [0.62, 2.15] },
      ball: [0, 0.8],
      steps: [
        {
          title: 'STRONGER FOOT',
          text: ['*1 minute.* Inside of the right foot (big toe).', 'Standing foot beside the ball. Strike *through the middle*.', 'Soft *first touch*, then pass again.'],
          touches: ['R inside wall to 0,0.45', 'R inside control to 0,0.8'], reps: 3, speed: 0.8,
        },
        {
          title: 'WEAKER FOOT',
          text: ['*1 minute.* Same with your *left foot*.', 'Clean touch, *straight pass*.', 'Left-footers: start on your left, then your right.'],
          ball: [0, 0.8],
          touches: ['L inside wall to 0,0.45', 'L inside control to 0,0.8'], reps: 3, speed: 0.8,
        },
        {
          title: 'ALTERNATE FEET',
          text: ['*1 minute.* Now alternate feet.', 'Pass with one foot, *control with the other*.', 'Then pass with that foot.'],
          ball: [0, 0.8],
          touches: ['R inside wall to 0,0.45', 'L inside control to 0,0.8', 'L inside wall to 0,0.45', 'R inside control to 0,0.8'],
          reps: 2, speed: 0.85,
        },
        {
          title: 'OFF LINE? MOVE!',
          text: ['A *straight pass* comes *straight back*.', 'Off line and you\'ll have to *move*.', 'Stay *on your toes*, get beside the ball again.'],
          ball: [0, 0.8],
          touches: ['R inside wall to 1.4,0.45', 'R inside control to 1.4,0.8', 'R inside wall to 0,0.45', 'R inside control to 0,0.8'],
          reps: 1, speed: 0.7, labels: false,
        },
      ],
      summary: ['*Inside of the foot* (big toe), clean touch.', '*Straight pass*, straight back. Stay *on your toes*.', '1 minute each: stronger, weaker, alternate. *3 minutes*.'],
    },
  ],
});
