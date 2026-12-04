/*
 * SOLO SESSION (DRAFT): Keepy-Ups: First Steps (Home Ground: Minis only)
 * Owner's plan: Minis levels 1, 2, 3: Drop, Kick, Catch; Two Kicks, Catch; Kick, Bounce, Kick. Targets 5, 10, 25, 50.
 * The older ones' challenges (freestyle, alternate feet, Magic 7) are in drills/keepy-ups-challenge.js (Juniors only).
 * Juggle clip format (kind: 'juggle'): a player from the front; pattern tokens hands / ground / RF LF RT LT RS LS H. See README.
 */
window.SESSIONS = window.SESSIONS || [];
window.SESSIONS.push({
  id: 'keepy-ups-first-steps',
  draft: true,
  topics: ['Warm-ups'],
  title: 'Keepy-Ups: First Steps',
  subtitle: 'Solo practice',
  type: 'Ball mastery',
  category: 'home-ground',
  squad: [1, 1],
  thumb: 'assets/thumbs/keepy-ups-first-steps.jpg',
  summary: 'Learn keepy-ups step by step: drop, kick, catch; two kicks, catch; then kick, bounce, kick. Both feet. Aim for 5, then 10, 25 and 50.',
  keyPhrase: 'Laces, soft touch, waist high',
  ages: { from: 6, to: 8 },
  minis: true,

  cards: [
    {
      title: 'How to practise',
      lead: 'Kick it with your *laces*, softly, no higher than your *waist*.',
      columns: [
        { heading: 'Do', items: ['*Eyes on the ball*', 'Toes pointed, ankle *locked*', 'A *soft* touch: just up to your waist', 'Use *both feet*'] },
        { heading: 'The challenge', items: ['*Bronze*: 5 in a row', '*Silver*: 10 in a row', '*Gold*: 25 in a row', '*Platinum*: 50 in a row'] },
      ],
      phrase: { big: 'SOFT AND STEADY', small: 'Laces, waist high, eyes on the ball' },
    },
  ],

  keywords: [
    { word: 'Laces', meaning: 'The top of your foot, where your laces are. Toes pointed so the ball goes straight up.' },
    { word: 'Locked ankle', meaning: 'Keep your foot firm, not floppy, so the ball goes where you want.' },
    { word: 'Keepy-up', meaning: 'Keeping the ball in the air with your feet, thighs and head, without using your hands.' },
  ],

  training: {
    area: 'A flat space: the garden, the park or a playground. Grass is softer if the ball drops.',
    players: 'Just you. A parent or friend can count.',
    equipment: 'A ball. A slightly softer ball is easier to start with.',
    setup: [
      'Drop, kick, catch: 10 with your right foot, 10 with your left.',
      'Two kicks, catch: kick it up twice before you catch it.',
      'Kick, bounce, kick: let it bounce once between every kick.',
      'Count how many you do in a row.',
      'Bronze 5, Silver 10, Gold 25, Platinum 50. Which can you get?',
    ],
  },

  questions: [
    'What happens when you kick it too hard?',
    'Which foot is easier? How can you make the other one as good?',
    'Where were your eyes looking?',
    'What was your best score in a row?',
  ],

  clips: [
    {
      id: 'drop-kick-catch',
      kind: 'juggle',
      roots: true,
      video: 'videos/keepy-ups-first-steps-1-drop-kick-catch.mp4',
      minisVideo: 'videos/keepy-ups-first-steps-1-drop-kick-catch-minis.mp4',
      coach: {
        intro: ['Keepy-ups, Roots!', 'Drop, kick, catch'],
        steps: [['Right foot first.', 'Laces, softly'], ['Now your left foot.', 'Drop, kick, catch'], ['Swap feet each go!', 'Right, then left']],
        outro: ['Brilliant, Roots!', 'Can you get 5 in a row?'],
      },
      kicker: 'Keepy-ups',
      title: 'Drop, Kick, Catch',
      tagline: 'One kick, then catch it.',
      intro: ['*Drop* the ball onto your foot.', 'One soft kick with your *laces*.', '*Catch* it at waist height.'],
      keyPhrase: { big: 'DROP, KICK, CATCH', small: 'Laces, softly, waist high' },
      counter: 'none',
      steps: [
        { title: 'RIGHT FOOT', text: ['*Drop* it, don\'t throw it.', 'Kick with your *laces*, toes pointed.', '*Catch* it at your waist.'], pattern: ['hands', 'RF', 'hands'], reps: 3, speed: 0.8 },
        { title: 'LEFT FOOT', text: ['Same with your *left foot*.', 'A *soft* kick: just up to your waist.'], pattern: ['hands', 'LF', 'hands'], reps: 3, speed: 0.8 },
        { title: 'SWAP FEET', text: ['Now *swap feet* each go.', 'Right, catch. Left, catch.', 'Eyes on the ball.'], pattern: ['hands', 'RF', 'hands', 'hands', 'LF', 'hands'], reps: 2, speed: 0.9 },
      ],
      summary: ['*Drop* it onto your laces.', 'One *soft* kick, waist high.', '*Catch* it. Both feet.'],
    },
    {
      id: 'two-kicks-catch',
      kind: 'juggle',
      roots: true,
      video: 'videos/keepy-ups-first-steps-2-two-kicks-catch.mp4',
      minisVideo: 'videos/keepy-ups-first-steps-2-two-kicks-catch-minis.mp4',
      coach: {
        intro: ['Two kicks now, Roots!', 'Kick, kick, catch'],
        steps: [['Right foot.', 'Kick, kick, catch'], ['Left foot.', 'Kick, kick, catch'], ['Both feet!', 'Right, left, catch']],
        outro: ['Well done, Roots!', 'Two kicks, then catch'],
      },
      kicker: 'Keepy-ups',
      title: 'Two Kicks, Catch',
      tagline: 'Two kicks before you catch it.',
      intro: ['*Drop* it onto your laces.', 'Kick it up *twice*.', 'Then *catch* it.'],
      keyPhrase: { big: 'KICK, KICK, CATCH', small: 'Soft touches, waist high' },
      steps: [
        { title: 'RIGHT FOOT', text: ['Drop, kick, *kick*, catch.', '*Soft* kicks: just up to your waist.', 'Toes pointed, ankle *locked*.'], pattern: ['hands', 'RF', 'RF', 'hands'], reps: 2, speed: 0.8 },
        { title: 'LEFT FOOT', text: ['Same with your *left foot*.', 'Kick, kick, catch.'], pattern: ['hands', 'LF', 'LF', 'hands'], reps: 2, speed: 0.8 },
        { title: 'BOTH FEET', text: ['Now one kick with *each foot*.', 'Right, left, catch.', 'Eyes on the ball.'], pattern: ['hands', 'RF', 'LF', 'hands'], reps: 2, speed: 0.85 },
      ],
      summary: ['Drop, kick, *kick*, catch.', '*Soft* kicks, waist high.', 'Both feet. Then try *Kick, Bounce, Kick*.'],
    },
    {
      id: 'kick-bounce-kick',
      kind: 'juggle',
      roots: true,
      video: 'videos/keepy-ups-first-steps-3-kick-bounce-kick.mp4',
      minisVideo: 'videos/keepy-ups-first-steps-3-kick-bounce-kick-minis.mp4',
      coach: {
        intro: ['Now let it bounce!', 'Kick, bounce, kick'],
        steps: [['Right foot.', 'One bounce each time'], ['Left foot.', 'Kick, bounce, kick'], ['Both feet!', 'Right, bounce, left']],
        outro: ['Super, Roots!', 'Go for 10 in a row'],
      },
      kicker: 'Keepy-ups',
      title: 'Kick, Bounce, Kick',
      tagline: 'One bounce gives you time.',
      intro: ['Kick it up with your *laces*.', 'Let it *bounce* once.', '*Kick* it again. Keep it going.'],
      keyPhrase: { big: 'KICK, BOUNCE, KICK', small: 'One bounce gives you time' },
      steps: [
        { title: 'RIGHT FOOT', text: ['Kick, let it *bounce*, kick again.', 'Small kicks: *waist high*.', 'Move your feet to get under it.'], pattern: ['hands', 'RF', 'ground', 'RF', 'ground', 'RF', 'ground', 'RF', 'hands'], speed: 0.85 },
        { title: 'LEFT FOOT', text: ['Same with your *left foot*.', 'Kick, bounce, kick.'], pattern: ['hands', 'LF', 'ground', 'LF', 'ground', 'LF', 'ground', 'LF', 'hands'], speed: 0.85 },
        { title: 'BOTH FEET', text: ['Now *swap feet* each kick.', 'Right, bounce, left, bounce.', 'Count them: can you get to *10*?'], pattern: ['hands', 'RF', 'ground', 'LF', 'ground', 'RF', 'ground', 'LF', 'hands'], speed: 0.9 },
      ],
      summary: ['Kick, *bounce*, kick.', 'Small kicks, *waist high*.', 'Both feet. *Bronze* 5, *Silver* 10, *Gold* 25, *Platinum* 50.'],
    },
  ],
});
