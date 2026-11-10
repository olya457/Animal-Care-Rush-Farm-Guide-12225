export type SafetyResult = {
  status: string;
  description: string;
  level: 'green' | 'gold' | 'red';
};
const avoid = [
  'Chocolate',
  'Moldy Feed',
  'Spoiled Food',
  'Alcohol',
  'Caffeine',
  'Unknown Plants',
  'Pesticide-treated Grass',
  'Avocado',
  'Onion',
  'Garlic',
  'Raw Potato',
  'Rhubarb Leaves',
  'Yew',
  'Oleander',
  'Foxglove',
  'Green Potato',
  'Unidentified Mushrooms',
];
export const extraFoods = [
  ...avoid,
  'Apples',
  'Bread',
  'Beet Pulp',
  'Soybean Meal',
  'Sunflower Seeds',
  'Cabbage',
  'Broccoli',
  'Cucumber',
  'Banana',
  'Strawberries',
  'Lettuce',
  'Clover',
  'Silage',
  'Molasses',
  'Rice',
  'Peas',
];
export function assessFeed(
  animal: string,
  food: string,
  stage: string,
): SafetyResult {
  if (avoid.includes(food)) {
    return {
      status: 'Do not offer',
      description:
        'Do not feed this item. If exposure has already occurred or the animal is unwell, contact your veterinarian with the product and exposure details.',
      level: 'red',
    };
  }
  if (food === 'Fresh Drinking Water') {
    return {
      status: 'Essential water access',
      description:
        'Provide clean, accessible water appropriate for the species and life stage. Do not force fluids into an animal that cannot drink normally.',
      level: 'green',
    };
  }
  if (stage === 'Newborn') {
    return {
      status: 'Specialized feeding required',
      description: ['chicken', 'duck'].includes(animal)
        ? 'Newly hatched poultry need species-appropriate starter feed and water. Check the product label and seek professional advice for feeding difficulties.'
        : 'Newborn mammals require a species-specific nursing or milk-feeding plan. This item cannot replace appropriate neonatal nutrition. Confirm feeding with a veterinarian.',
      level: 'gold',
    };
  }
  if (
    food === 'Grass Hay' &&
    ['cow', 'sheep', 'goat', 'horse', 'rabbit'].includes(animal)
  ) {
    return {
      status: 'Appropriate forage option',
      description:
        'Clean grass hay supplies dietary fiber for forage-reliant species. Quality, life stage, dental condition and the complete diet still matter; inspect for mold and dust.',
      level: 'green',
    };
  }
  if (
    animal === 'rabbit' &&
    ['Corn', 'Barley', 'Oats', 'Wheat', 'Bread', 'Molasses'].includes(food)
  ) {
    return {
      status: 'Not a routine rabbit feed',
      description:
        'Do not use concentrated grain or bread as a substitute for an appropriate rabbit diet. Ask a rabbit-experienced veterinarian before introducing this item.',
      level: 'gold',
    };
  }
  if (animal === 'sheep' && food === 'Mineral Supplements') {
    return {
      status: 'Sheep-specific product only',
      description:
        'Sheep are particularly sensitive to excess copper. Do not use minerals intended for another species; verify the product and complete ration with a professional.',
      level: 'gold',
    };
  }
  return {
    status: 'Use with care',
    description:
      'Suitability is not established by the name alone. Confirm the exact ingredient or product, species label, life stage, preparation and complete ration with a veterinarian or animal nutritionist before offering it.',
    level: 'gold',
  };
}
export function assessBehavior(
  animal: string,
  answers: number[],
): 'urgent' | 'veterinary' | 'attention' | 'observe' {
  if (
    answers[0] === 2 ||
    answers[2] === 2 ||
    answers[3] === 2 ||
    (animal === 'rabbit' && answers[2] === 1) ||
    (animal === 'horse' && answers[0] === 4)
  ) {
    return 'urgent';
  }
  if (answers[2] === 1 || answers[3] === 1) {
    return 'veterinary';
  }
  if (answers[0] !== 0 || answers[1] === 0) {
    return 'attention';
  }
  return 'observe';
}
export function inspectionSummary(answers: number[]) {
  return {
    good: answers.filter(a => a === 0).length,
    attention: answers.filter(a => a === 1).length,
    problems: answers.filter(a => a === 2).length,
    total: answers.filter(a => a >= 0).length,
  };
}
