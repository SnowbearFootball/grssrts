/*
 * SOLO SESSION (DRAFT): Inside, Outside (Home Ground: in both Minis and Juniors)
 * minis: true + juniors: true = listed on both pages; Grass and Roots only show when opened from Minis.
 *
 * One clip: the same foot touches the ball across with the inside (big toe), then back out with the outside (little toe).
 * Solo clip format: see drills/ball-mastery.js. Units are ball widths; x left − / right +, y towards the player +.
 * Steps 3 and 4 have six touches, so `labels: false` hides the stacked labels (the live label under the feet names each touch).
 */
window.SESSIONS = window.SESSIONS || [];
window.SESSIONS.push({
  id: 'inside-outside',
  draft: true,
  topics: ['Dribbling', 'Warm-ups'],
  title: 'Inside, Outside',
  subtitle: 'Solo practice',
  type: 'Ball mastery',
  category: 'home-ground',
  squad: [1, 1],
  thumb: 'assets/thumbs/inside-outside.jpg',
  summary: 'One foot does the work: the inside takes the ball across, the outside brings it back. 30 seconds right foot, 30 seconds left foot, 30 seconds alternating.',
  keyPhrase: 'Inside, outside, same foot',
  ages: { from: 6 },
  minis: true,     // Minis version with Grass and Roots
  juniors: true,   // also listed in Juniors (plain feet view)

  cards: [
    {
      title: 'How to practise',
      lead: 'Same foot, *two sides*: inside across, outside back.',
      columns: [
        { heading: 'Do', items: ['*Small touches*: the ball stays in front of you', 'Little hops on your standing foot', 'Touch the ball, don\'t kick it', 'Use *both feet*'] },
        { heading: 'Make it harder', items: ['Go faster', '*Head up*: look up between touches', 'Count your touches in 30 seconds', 'Beat your best score'] },
      ],
      phrase: { big: 'INSIDE, OUTSIDE', small: 'Same foot, small touches' },
    },
  ],

  keywords: [
    { word: 'Inside of the foot (big toe)', meaning: 'The side of your foot by your big toe. Takes the ball across your body.' },
    { word: 'Outside of the foot (little toe)', meaning: 'The side of your foot by your little toe. Brings the ball back out.' },
    { word: 'Standing foot', meaning: 'The foot you are not touching the ball with. Stay light on it with little hops.' },
  ],

  training: {
    area: 'A small space: the garden, the park, or indoors with a soft ball.',
    players: 'Just you. A parent or friend can count and time.',
    equipment: 'A ball. A phone timer.',
    setup: [
      '30 seconds on your right foot.',
      '30 seconds on your left foot.',
      '30 seconds alternating feet: inside, outside, across to the other foot.',
      '1 minute 30 in total. Start slow, go faster when it feels easy.',
      'Count your touches and try to beat it next time.',
    ],
  },

  questions: [
    'Which foot was easier? How can you make the other one as good?',
    'Did the ball stay close, or did it run away from you?',
    'Could you look up while you did it?',
    'When would you use the outside of your foot in a game?',
  ],

  clips: [
    {
      id: 'inside-outside',
      kind: 'solo',
      video: 'videos/inside-outside-1-inside-outside.mp4',
      minisVideo: 'videos/inside-outside-1-inside-outside-minis.mp4',
      coach: {
        intro: ['Inside, outside, Roots!', 'Same foot does both'],
        steps: [['Right foot, 30 seconds.', 'Big toe across, little toe back'], ['Now your left foot.', 'Inside, outside'], ['Alternate feet!', 'Pass it across, other foot goes']],
        outro: ['Brilliant, Roots!', '1 minute 30, every day'],
      },
      kicker: 'Ball mastery',
      title: 'Inside, Outside',
      tagline: 'Same foot: inside across, outside back.',
      intro: ['Ball in front of one foot.', 'The *inside* (big toe) takes it across.', 'The *outside* (little toe) brings it back.'],
      keyPhrase: { big: 'INSIDE, OUTSIDE', small: 'Same foot, small touches' },
      feet: { L: [-0.62, 2.15], R: [0.62, 2.15] },
      ball: [0.7, 0.8],
      steps: [
        {
          title: 'RIGHT FOOT: 30 SECONDS',
          text: ['*Right inside* (big toe) takes it across.', '*Right outside* (little toe) brings it back.', 'Little hops on your left foot.'],
          touches: ['R inside to -0.3,0.8', 'R outside to 0.7,0.8'], reps: 3, speed: 0.75,
        },
        {
          title: 'LEFT FOOT: 30 SECONDS',
          text: ['Same with your *left foot*.', 'Inside across, outside back.'],
          ball: [-0.7, 0.8],
          touches: ['L inside to 0.3,0.8', 'L outside to -0.7,0.8'], reps: 3, speed: 0.75,
        },
        {
          title: 'ALTERNATE: 30 SECONDS',
          text: ['Now *alternate feet*.', 'Inside, outside, then the *inside* passes it across.', 'The other foot does the same. Try to *look up*.'],
          ball: [0.7, 0.8],
          touches: ['R inside to -0.3,0.8', 'R outside to 0.7,0.8', 'R inside to -0.7,0.8', 'L inside to 0.3,0.8', 'L outside to -0.7,0.8', 'L inside to 0.7,0.8'],
          reps: 3, speed: 1.1, labels: false,
        },
      ],
      summary: ['*Inside* (big toe) across.', '*Outside* (little toe) back.', '30 seconds each: right, left, alternate. *1 minute 30*.'],
    },
  ],
});
