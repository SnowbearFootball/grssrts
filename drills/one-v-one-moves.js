/*
 * SOLO SESSION (DRAFT): 1 v 1 Moves (Home Ground: Juniors)
 * From the Juniors "coming soon" list: step-over, drag-back, Cruyff turn. One clip per move: slow, other foot, then at speed.
 * Solo engine extras used here: 'R over' (step-over), 'R laces fake' (shape to shoot, stop short), 'move dx,dy' (feet follow the ball),
 * 'turn left to x,y' (half turn while the ball rolls on), counter: 'none'. See README (Solo clips).
 * No big toe / little toe wording in Home Ground.
 */
window.SESSIONS = window.SESSIONS || [];
window.SESSIONS.push({
  id: 'one-v-one-moves',
  draft: true,
  topics: ['Dribbling'],
  title: '1 v 1 Moves',
  subtitle: 'Solo practice',
  type: 'Ball mastery',
  category: 'home-ground',
  squad: [1, 1],
  thumb: 'assets/thumbs/one-v-one-moves.jpg',
  summary: 'Three moves to beat a defender: the step-over, the drag-back and the Cruyff turn. Slow first, both feet, then at speed. Sell the move, then explode away.',
  keyPhrase: 'Sell it, then go',
  ages: { from: 9 },

  cards: [
    {
      title: 'How to practise',
      lead: 'A move only works if you *sell it*, then *explode away*.',
      columns: [
        { heading: 'Do', items: ['Start *slow*: get the move right first', 'Do every move with *both feet*', '*Sell it*: drop your shoulder, make it look real', '*Change of pace* after the move'] },
        { heading: 'Make it harder', items: ['Go faster', 'Dribble at a cone, do the move just before it', 'Ask a parent or friend to be the defender', 'Mix the moves up'] },
      ],
      phrase: { big: 'SELL IT, THEN GO', small: 'Fake one way, explode the other' },
    },
  ],

  keywords: [
    { word: 'Step-over', meaning: 'Your foot goes round the front of the ball without touching it, to fake going that way. Then take it the other way.' },
    { word: 'Drag-back', meaning: 'Pull the ball back with the sole of your foot, away from the defender\'s foot, then go.' },
    { word: 'Cruyff turn', meaning: 'Pretend to pass or shoot, then take the ball behind your standing leg with the inside of your foot, turn and go.' },
    { word: 'Sell it', meaning: 'Make the fake look real: shoulders, eyes and body all go that way.' },
    { word: 'Change of pace', meaning: 'After the move, speed up. Get away before the defender recovers.' },
  ],

  training: {
    area: 'A small space: the garden, the park or a playground. Two or three cones (or shoes) as defenders.',
    players: 'Just you. A parent or friend can be a defender when you\'re ready.',
    equipment: 'A ball. A few cones or markers.',
    setup: [
      'Practise each move slowly on the spot, 10 times each foot.',
      'Then dribble at a cone and do the move just before you reach it.',
      'Explode away after the move: three quick touches.',
      'Mix the moves up. Which one works best for you?',
    ],
  },

  questions: [
    'Which move felt most natural? Which needs more practice?',
    'Did you sell it? What did you do with your shoulders and eyes?',
    'When would you use a drag-back instead of a step-over?',
    'Did you speed up after the move?',
  ],

  clips: [
    {
      id: 'step-over',
      kind: 'solo',
      video: 'videos/one-v-one-moves-1-step-over.mp4',
      kicker: '1 v 1 moves',
      title: 'Step-Over',
      tagline: 'Fake one way, go the other.',
      intro: ['Your foot goes *round the front* of the ball.', 'Don\'t touch it: *sell it*, drop your shoulder.', 'Then take it *the other way* and *explode*.'],
      keyPhrase: { big: 'SELL IT, THEN GO', small: 'Fake one way, explode the other' },
      counter: 'none',
      ball: [0, 0],
      steps: [
        {
          title: 'SLOW: RIGHT FOOT',
          text: ['*Right foot* steps round the front of the ball, inside to outside.', 'Lean that way: *sell it*.', '*Outside* of the left foot takes it the other way. *Go!*'],
          ball: [0, 0],
          touches: ['R over', 'move 0.9,0', 'L outside to -1.6,-0.6', 'move -2.3,-0.5'], speed: 0.55,
        },
        {
          title: 'SLOW: LEFT FOOT',
          text: ['Same with your *left foot*.', 'Step round the ball, lean that way.', '*Outside* of the right foot takes it away.'],
          ball: [0, 0],
          touches: ['L over', 'move -0.9,0', 'R outside to 1.6,-0.6', 'move 2.3,-0.5'], speed: 0.6,
        },
        {
          title: 'AT SPEED',
          text: ['Now *quicker*, both feet.', 'The fake is big, the touch away is *sharp*.', '*Change of pace*: three quick touches away.'],
          ball: [0, 0],
          touches: ['R over', 'move 0.9,0', 'L outside to -1.6,-0.6', 'move -2.3,-0.5'], speed: 1.1, labels: false,
        },
      ],
      summary: ['Step *round the front* of the ball.', '*Sell it*: lean, drop your shoulder.', 'Take it *the other way* and *explode*.'],
    },
    {
      id: 'drag-back',
      kind: 'solo',
      video: 'videos/one-v-one-moves-2-drag-back.mp4',
      kicker: '1 v 1 moves',
      title: 'Drag-Back',
      tagline: 'Pull it away from the tackle.',
      intro: ['Shape to *shoot*: the defender blocks.', '*Sole* drags the ball back, away from his foot.', '*Inside* of the same foot takes it across. *Go!*'],
      keyPhrase: { big: 'DRAG IT, THEN GO', small: 'Away from the tackle, then away from him' },
      counter: 'none',
      steps: [
        {
          title: 'SLOW: RIGHT FOOT',
          text: ['Shape to *shoot* (fake): stop short.', 'The *sole* drags the ball back.', 'The *inside* takes it across in front of your standing foot.'],
          ball: [0.55, -0.15], feet: { L: [-0.75, 2.0], R: [0.55, 1.6] },
          touches: ['R laces fake', 'R sole to 0.55,0.7', 'R inside to -1.8,0.2', 'move -2.0,-0.1'], speed: 0.55,
        },
        {
          title: 'SLOW: LEFT FOOT',
          text: ['Same with your *left foot*.', 'Fake, drag it back...', '...and across. *Go!*'],
          ball: [-0.55, -0.15], feet: { L: [-0.55, 1.6], R: [0.75, 2.0] },
          touches: ['L laces fake', 'L sole to -0.55,0.7', 'L inside to 1.8,0.2', 'move 2.0,-0.1'], speed: 0.6,
        },
        {
          title: 'AT SPEED',
          text: ['Now *quicker*.', 'Make the fake *look real*.', '*Change of pace* after the drag.'],
          ball: [0.55, -0.15], feet: { L: [-0.75, 2.0], R: [0.55, 1.6] },
          touches: ['R laces fake', 'R sole to 0.55,0.7', 'R inside to -1.8,0.2', 'move -2.0,-0.1'], speed: 1.1, labels: false,
        },
      ],
      summary: ['*Fake* the shot.', '*Sole* drags it back, away from the tackle.', '*Inside* takes it across, then *explode*.'],
    },
    {
      id: 'cruyff-turn',
      kind: 'solo',
      video: 'videos/one-v-one-moves-3-cruyff-turn.mp4',
      kicker: '1 v 1 moves',
      title: 'Cruyff Turn',
      tagline: 'Fake the pass, turn away.',
      intro: ['Shape to *pass or shoot* (fake).', 'The *inside* of the same foot takes it *behind your standing leg*.', '*Turn* and go the other way.'],
      keyPhrase: { big: 'FAKE, HOOK, TURN', small: 'Behind your standing leg' },
      counter: 'none',
      steps: [
        {
          title: 'SLOW: RIGHT FOOT',
          text: ['Shape to *pass or shoot*: stop short.', 'The *inside* of your right foot takes it *behind your left leg*.', '*Turn* to your left and go.'],
          ball: [0.35, -0.75], feet: { L: [-0.55, 0.35], R: [0.6, 0.55] },
          touches: ['R laces fake', 'R inside to 0.05,1.45', 'turn left to 0,2.05'], speed: 0.55,
        },
        {
          title: 'SLOW: LEFT FOOT',
          text: ['Same with your *left foot*.', 'Fake, then *behind your right leg*.', '*Turn* to your right and go.'],
          ball: [-0.35, -0.75], feet: { L: [-0.6, 0.55], R: [0.55, 0.35] },
          touches: ['L laces fake', 'L inside to -0.05,1.45', 'turn right to 0,2.05'], speed: 0.6,
        },
        {
          title: 'AT SPEED',
          text: ['Now *quicker*.', 'Big fake, *soft* touch behind your leg.', 'Turn *sharply* and *explode* away.'],
          ball: [0.35, -0.75], feet: { L: [-0.55, 0.35], R: [0.6, 0.55] },
          touches: ['R laces fake', 'R inside to 0.05,1.45', 'turn left to 0,2.05'], speed: 1.1, labels: false,
        },
      ],
      summary: ['*Fake* the pass or shot.', '*Inside* takes it behind your standing leg.', '*Turn* and *explode* away.'],
    },
  ],
});
