/*
 * SOLO SESSION (DRAFT): Keepy-Up Challenge (Home Ground: Juniors)
 * Owner's plan for the older ones: as many as possible freestyle; as many as you can alternating feet; Magic 7.
 * Magic 7 (owner): foot, foot, thigh, thigh, shoulder, shoulder, head: one right and one left of each (either order), 7 different body parts.
 * The Minis levels (Drop, Kick, Catch; Two Kicks, Catch; Kick, Bounce, Kick) are in drills/keepy-ups-first-steps.js.
 */
window.SESSIONS = window.SESSIONS || [];
window.SESSIONS.push({
  id: 'keepy-ups-challenge',
  draft: true,
  topics: ['Warm-ups'],
  title: 'Keepy-Up Challenge',
  subtitle: 'Solo practice',
  type: 'Ball mastery',
  category: 'home-ground',
  squad: [1, 1],
  thumb: 'assets/thumbs/keepy-ups-challenge.jpg',
  summary: 'Three keepy-up challenges: as many as you can freestyle, as many as you can alternating feet, then the Magic 7: seven different body parts.',
  keyPhrase: 'Soft touches, eyes on the ball',
  ages: { from: 9 },

  cards: [
    {
      title: 'How to practise',
      lead: '*Soft* touches, the ball no higher than your *head*, *eyes on the ball*.',
      columns: [
        { heading: 'Do', items: ['*Laces*: toes pointed, ankle locked', '*Thigh*: flat, knee up to your waist', '*Head*: forehead, eyes open', 'Stay on your toes, *move your feet*'] },
        { heading: 'The challenge', items: ['*Bronze*: 5 in a row', '*Silver*: 10 in a row', '*Gold*: 25 in a row', '*Platinum*: 50 in a row'] },
      ],
      phrase: { big: 'KEEP IT UP', small: 'Soft touches, eyes on the ball' },
    },
  ],

  keywords: [
    { word: 'Laces', meaning: 'The top of your foot. Toes pointed and ankle locked so the ball goes straight up.' },
    { word: 'Thigh', meaning: 'The top of your leg. Lift your knee to your waist so the thigh is flat.' },
    { word: 'Shoulder', meaning: 'Let the ball drop onto the top of your shoulder and pop it up. Advanced!' },
    { word: 'Freestyle', meaning: 'Any part of your body except your arms and hands, in any order.' },
    { word: 'Magic 7', meaning: 'Seven different body parts: foot, foot, thigh, thigh, shoulder, shoulder, head. One right and one left of each, either way round.' },
  ],

  training: {
    area: 'A flat space with room to move: the garden, the park or a playground.',
    players: 'Just you. A parent or friend can count.',
    equipment: 'A ball.',
    setup: [
      'Freestyle: as many as you can, any body part (not your arms).',
      'Alternate feet: as many as you can, right, left, right, left.',
      'Magic 7: foot, foot, thigh, thigh, shoulder, shoulder, head.',
      'Count your best each time and try to beat it.',
    ],
  },

  questions: [
    'What happens when a touch is too hard?',
    'Which touch is hardest for you? How can you practise it?',
    'Did you keep your eyes on the ball?',
    'What was your best score? Can you beat it tomorrow?',
  ],

  clips: [
    {
      id: 'freestyle',
      kind: 'juggle',
      video: 'videos/keepy-ups-challenge-1-freestyle.mp4',
      kicker: 'Keepy-up challenge',
      title: 'Freestyle',
      tagline: 'As many as you can. Any body part.',
      intro: ['*As many as you can*.', 'Feet, thighs, shoulders, *head*: any part.', 'Not your *arms*. Count them!'],
      keyPhrase: { big: 'AS MANY AS YOU CAN', small: 'Any body part, not your arms' },
      steps: [
        { title: 'ANY BODY PART', text: ['Feet, thighs, shoulders, *head*.', 'Any order: use what the ball *gives you*.', '*Soft* touches, eyes on the ball.'], pattern: ['hands', 'RF', 'RF', 'LF', 'RT', 'RF', 'LF', 'LT', 'H', 'RT', 'RF', 'hands'], speed: 0.85 },
        { title: 'KEEP COUNTING', text: ['Stay on your *toes*, move your feet.', 'A bad touch? *Rescue* it with another part.', 'Beat your *best score*.'], pattern: ['hands', 'LF', 'RF', 'LT', 'LF', 'RS', 'RT', 'RF', 'LF', 'hands'], speed: 1 },
      ],
      summary: ['*As many as you can*.', 'Any body part, not your arms.', 'Count them and *beat your best*.'],
    },
    {
      id: 'alternate-feet',
      kind: 'juggle',
      video: 'videos/keepy-ups-challenge-2-alternate-feet.mp4',
      kicker: 'Keepy-up challenge',
      title: 'Alternate Feet',
      tagline: 'Right, left, right, left. As many as you can.',
      intro: ['*Drop* it onto your laces.', 'Right, left, right, left: *swap every touch*.', '*As many as you can*.'],
      keyPhrase: { big: 'RIGHT, LEFT', small: 'Swap feet every touch' },
      steps: [
        { title: 'RIGHT, LEFT', text: ['*Laces*, toes pointed.', 'Right, left: *swap feet* every touch.', 'Small touches, *waist high*.'], pattern: ['hands', 'RF', 'LF', 'RF', 'LF', 'hands'], speed: 0.85 },
        { title: 'AS MANY AS YOU CAN', text: ['Stay on your *toes*.', 'Move your feet to get *under* the ball.', 'Count them: beat your *best*.'], pattern: ['hands', 'RF', 'LF', 'RF', 'LF', 'RF', 'LF', 'RF', 'LF', 'RF', 'LF', 'hands'], speed: 1 },
      ],
      summary: ['*Laces*, toes pointed.', 'Right, left: *swap every touch*.', '*As many as you can*. Beat your best.'],
    },
    {
      id: 'magic-7',
      kind: 'juggle',
      video: 'videos/keepy-ups-challenge-3-magic-7.mp4',
      kicker: 'Keepy-up challenge',
      title: 'Magic 7',
      tagline: 'Seven touches, seven different body parts.',
      intro: ['*Foot, foot*: one right, one left.', '*Thigh, thigh*, then *shoulder, shoulder*.', 'Finish with your *head*: seven different parts.'],
      keyPhrase: { big: 'MAGIC 7', small: 'Seven different body parts' },
      steps: [
        { title: 'FOOT, FOOT, THIGH, THIGH', text: ['*Foot, foot*: one right, one left.', '*Thigh, thigh*: one right, one left.', '*Shoulder, shoulder*, then *head*.'], pattern: ['hands', 'RF', 'LF', 'RT', 'LT', 'RS', 'LS', 'H', 'hands'], speed: 0.75 },
        { title: 'EITHER WAY ROUND', text: ['Left first or right first: *your choice*.', 'One of each: *seven different* body parts.', 'Every touch sets up the *next one*.'], pattern: ['hands', 'LF', 'RF', 'LT', 'RT', 'LS', 'RS', 'H', 'hands'], speed: 0.9 },
      ],
      summary: ['Foot, foot, thigh, thigh, shoulder, shoulder, *head*.', 'One right, one left: *either order*.', 'Seven different parts: *Magic 7*.'],
    },
  ],
});
