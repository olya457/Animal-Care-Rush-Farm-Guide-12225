import { assets } from './assets';
export const animals = [
  {
    id: 'cow',
    name: 'Cows',
    singular: 'Cow',
    image: assets.cow,
    housing: 'Cattle Barn',
    category: 'Cattle',
    focus: 'Nutrition, hygiene & housing',
    body: 'Coat, hooves and udder',
    housingTip:
      'Allow cattle to lie down and rise comfortably; keep walking surfaces non-slip.',
    emergency:
      'Severe bloating, calving complications, collapse, and inability to stand require prompt veterinary assessment.',
  },
  {
    id: 'pig',
    name: 'Pigs',
    singular: 'Pig',
    image: assets.pig,
    housing: 'Pig Housing',
    category: 'Swine',
    focus: 'Enrichment, nutrition & cleanliness',
    body: 'Skin, feet and tail',
    housingTip:
      'Provide safe rooting enrichment and reduce competition at feeders.',
    emergency:
      'Severe overheating, breathing difficulties, and sudden weakness require urgent attention.',
  },
  {
    id: 'sheep',
    name: 'Sheep',
    singular: 'Sheep',
    image: assets.sheep,
    housing: 'Sheep Shelter',
    category: 'Small ruminants',
    focus: 'Forage, flock & hoof care',
    body: 'Wool, skin and hooves',
    housingTip:
      'Keep flock contact and dry footing; inspect fleece and bedding for moisture.',
    emergency:
      'Severe weakness, abnormal breathing, poisoning concerns, and difficult lambing require veterinary assistance.',
  },
  {
    id: 'goat',
    name: 'Goats',
    singular: 'Goat',
    image: assets.goat,
    housing: 'Goat Shelter',
    category: 'Small ruminants',
    focus: 'Browsing, safe space & hoof care',
    body: 'Coat, hooves and horns',
    housingTip:
      'Use secure fencing and stable enrichment with room to avoid dominant animals.',
    emergency:
      'Severe bloating, poisoning concerns, difficulty standing, and sudden behavioral changes may indicate serious problems.',
  },
  {
    id: 'chicken',
    name: 'Chickens',
    singular: 'Chicken',
    image: assets.chicken,
    housing: 'Chicken Coop',
    category: 'Poultry',
    focus: 'Feathers, feed & flock welfare',
    body: 'Feathers, feet and beak',
    housingTip:
      'Keep nesting boxes and roosts clean; provide a dry dust-bathing area.',
    emergency:
      'Severe respiratory distress, collapse, major injuries, and marked weakness require prompt veterinary advice.',
  },
  {
    id: 'duck',
    name: 'Ducks',
    singular: 'Duck',
    image: assets.duck,
    housing: 'Duck Housing',
    category: 'Waterfowl',
    focus: 'Clean water, dry rest & feet',
    body: 'Feathers, bill and webbed feet',
    housingTip:
      'Separate wet water areas from dry resting bedding and maintain drainage.',
    emergency:
      'Breathing difficulty, severe leg injuries, suspected poisoning, and collapse require urgent attention.',
  },
  {
    id: 'horse',
    name: 'Horses',
    singular: 'Horse',
    image: assets.horse,
    housing: 'Horse Stable',
    category: 'Equines',
    focus: 'Forage, movement & hoof care',
    body: 'Coat, mane and hooves',
    housingTip:
      'Provide safe turnout, clear passageways and dust-controlled forage storage.',
    emergency:
      'Suspected colic, severe lameness, collapse, and breathing difficulty require immediate veterinary contact.',
  },
  {
    id: 'rabbit',
    name: 'Rabbits',
    singular: 'Rabbit',
    image: assets.rabbit,
    housing: 'Rabbit Housing',
    category: 'Small mammals',
    focus: 'Hay, appetite & safe shelter',
    body: 'Coat, feet and mouth',
    housingTip:
      'Provide a hiding area, dry comfortable flooring and room to hop and stretch.',
    emergency:
      'Refusal to eat, markedly reduced droppings, breathing difficulty, and collapse require urgent veterinary assessment.',
  },
];
export type Animal = (typeof animals)[number];
export const animalById = (id?: string) =>
  animals.find(a => a.id === id) ?? animals[0];
export const careTasks = [
  [
    'Observe activity',
    'Observe the animal without disturbing it. Compare appetite, movement and social activity with its normal routine.',
  ],
  [
    'Check clean water',
    'Confirm drinking water is clean and accessible. Check containers and drinking equipment for contamination or blockages.',
  ],
  [
    'Inspect feed',
    'Inspect feed for mold, unusual odors and contamination. Follow the established species-appropriate feeding plan.',
  ],
  [
    'Review housing',
    'Check floors, fencing, airflow and access. Remove hazards only when safe to do so.',
  ],
  [
    'Check bedding',
    'Remove wet or contaminated material and provide a suitable dry resting area.',
  ],
  [
    'Notice behavior',
    'Look for unusual isolation, persistent agitation, or changes in normal interactions.',
  ],
  [
    'Visible health check',
    'Observe skin, coat, feet and posture from a safe position. Contact a veterinarian for injury, pain or sudden deterioration.',
  ],
];
export const preparation = [
  [
    'Veterinary contact available',
    'Save a current veterinary phone number and an out-of-hours contact.',
  ],
  [
    'First aid kit accessible',
    'Keep basic supplies clearly labeled and easy to find.',
  ],
  [
    'Gloves and dressings ready',
    'Check packaging is intact, clean and in date.',
  ],
  [
    'Handling equipment ready',
    'Have suitable equipment and trained assistance available.',
  ],
  [
    'Transport plan known',
    'Know whom to contact for safe, species-appropriate transport.',
  ],
  [
    'Farm address accessible',
    'Keep your exact farm location and access instructions available.',
  ],
];
export const comfortItems = [
  {
    name: 'Ventilation',
    options: [
      'Fresh air and unobstructed airflow',
      'Limited airflow or condensation',
      'Strong ammonia smell or severe ventilation issue',
    ],
    tip: 'Check air inlets, outlets and obstructions without exposing animals to harmful drafts.',
  },
  {
    name: 'Bedding',
    options: [
      'Clean and dry',
      'Partly wet or dirty',
      'Very wet, contaminated or unsafe',
    ],
    tip: 'Remove wet bedding, clean the affected area and provide suitable dry bedding.',
  },
  {
    name: 'Water access',
    options: [
      'Clean water available',
      'Containers need cleaning',
      'No accessible drinking water',
    ],
    tip: 'Restore clean accessible drinking water and inspect every drinking point.',
  },
  {
    name: 'Space & movement',
    options: [
      'Animals can rest and move comfortably',
      'Crowding around shared resources',
      'Unsafe flooring or movement restricted',
    ],
    tip: 'Clear hazards and review resting space, routes and access to feed with a qualified adviser.',
  },
  {
    name: 'Temperature & climate',
    options: [
      'Comfortable conditions',
      'Changes in weather protection needed',
      'Severe heat or cold exposure',
    ],
    tip: 'Improve shelter and environmental protection. Seek urgent veterinary advice for distress.',
  },
];
export const behaviorCategories = [
  'Sounds & Calls',
  'Body Language',
  'Eating Behavior',
  'Rest & Sleep',
  'Social Behavior',
  'Unusual Actions',
];
export const improvements = [
  'Better Ventilation',
  'Cleaner Bedding',
  'Improved Lighting',
  'Water Station Setup',
  'Feeding Area Organization',
  'Heat Stress Prevention',
  'Cold Weather Preparation',
];
export const feedMistakes = [
  ['Spoiled Feed', 'Inspect feed regularly and discard spoiled material.'],
  [
    'Contaminated Water',
    'Clean containers and inspect water quality regularly.',
  ],
  [
    'Sudden Diet Changes',
    'Introduce appropriate dietary changes gradually under suitable guidance.',
  ],
  [
    'Improper Feed Storage',
    'Store feed in suitable containers and inspect storage conditions.',
  ],
  ['Dirty Feeding Equipment', 'Maintain appropriate cleaning routines.'],
  [
    'Wrong Feed for the Species',
    'Check species and life-stage labels before feeding.',
  ],
];
export const routine = [
  {
    name: 'Morning feeding',
    description: 'Start with clean water, fresh feed and an appetite check.',
    steps: [
      'Check drinking water',
      'Inspect feed quality',
      'Provide the established ration',
      'Observe appetite',
    ],
  },
  {
    name: 'Midday check',
    description: 'Review water availability and feeding behavior.',
    steps: [
      'Review water availability',
      'Observe feeding behavior',
      'Inspect remaining feed',
      'Check feeding equipment',
    ],
  },
  {
    name: 'Evening feeding',
    description: 'Review feeding areas and the animal’s general condition.',
    steps: [
      'Check feed availability',
      'Inspect feeding areas',
      'Review water access',
      'Observe general condition',
    ],
  },
];
