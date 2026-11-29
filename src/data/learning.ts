import type { LearningImage } from './assets';
export const learningTopics = [
  'All',
  'Daily care',
  'Feeding',
  'Behavior',
  'Housing',
  'First aid',
] as const;
export type LearningTopic = (typeof learningTopics)[number];
export type LearningResource = {
  id: string;
  title: string;
  topic: LearningTopic;
  format: 'Guide' | 'Video' | 'Article';
  publisher: string;
  duration: string;
  image: LearningImage;
  summary: string;
  url?: string;
  sourceUrl?: string;
  sections?: { title: string; body: string }[];
};
const source =
  'https://www.cfsph.iastate.edu/emergency-response/just-in-time-training/';
export const learningResources: LearningResource[] = [
  {
    id: 'backyard-layer-care',
    title: 'Raising chickens for eggs',
    topic: 'Daily care',
    format: 'Article',
    publisher: 'University of Minnesota Extension',
    duration: 'Reference article',
    image: 'chicken',
    summary:
      'An English reference covering backyard flock planning, feeding, housing and daily care.',
    url: 'https://extension.umn.edu/agriculture/animals-and-livestock/poultry/raising-chickens-for-eggs',
  },
  {
    id: 'layer-chicks-pullets',
    title: 'Raising layer chicks and pullets',
    topic: 'Feeding',
    format: 'Article',
    publisher: 'University of Minnesota Extension',
    duration: 'Reference article',
    image: 'chicken',
    summary:
      'Learn about preparing housing and caring for young birds as they grow into a laying flock.',
    url: 'https://extension.umn.edu/agriculture/animals-and-livestock/poultry/raising-layer-chicks-and-pullets',
  },
  {
    id: 'small-flock-biosecurity',
    title: 'Small flock biosecurity: protecting your birds',
    topic: 'Housing',
    format: 'Video',
    publisher: 'University of Minnesota Extension',
    duration: '13 min video',
    image: 'chicken',
    summary:
      'Open the small-scale poultry resource page and choose the English biosecurity video to learn about protecting a backyard flock.',
    url: 'https://extension.umn.edu/poultry/small-scale-poultry',
  },

  {
    id: 'daily-observation',
    title: 'A calmer daily care routine',
    topic: 'Daily care',
    format: 'Guide',
    publisher: 'FarmCare Companion',
    duration: '3 min read',
    image: 'veterinary',
    summary: 'Build a repeatable observation routine and keep useful notes.',
    sections: [
      {
        title: 'Start by watching',
        body: 'Observe the animal before handling it. Compare appetite, movement and social activity with its usual routine. A short daily check helps you notice meaningful changes.',
      },
      {
        title: 'Check the essentials',
        body: 'Review clean water, feed quality, housing and bedding. Look for damaged equipment and unsafe surfaces. Address hazards only when it is safe to do so.',
      },
      {
        title: 'Record useful details',
        body: 'Write down the animal, time, observed change and anything different in the environment or feeding routine. Describe observations rather than guessing a diagnosis. Use the notes in each animal profile.',
      },
      {
        title: 'Escalate concerning changes',
        body: 'Contact a veterinarian for injury, pain, persistent appetite changes or deterioration. Severe breathing difficulty, collapse or inability to stand needs urgent help.',
      },
    ],
  },
  {
    id: 'feed-quality',
    title: 'Feed quality: a practical inspection',
    topic: 'Feeding',
    format: 'Guide',
    publisher: 'FarmCare Companion',
    duration: '3 min read',
    image: 'shade',
    summary:
      'Inspect feed, drinking water and storage before offering the established ration.',
    sections: [
      {
        title: 'Inspect before feeding',
        body: 'Look for visible mold, contamination, unusual odors or spoiled leftovers. Discard spoiled material and check the storage conditions that may have caused the problem.',
      },
      {
        title: 'Match the label to the animal',
        body: 'A product intended for one species or life stage may be unsuitable for another. Check whether it is a complete feed or a supplement and follow a suitable feeding plan.',
      },
      {
        title: 'Keep water accessible',
        body: 'Check drinking equipment for empty, blocked, frozen or contaminated systems. Feeding and water needs vary with species, life stage and environmental conditions.',
      },
      {
        title: 'Change diets thoughtfully',
        body: 'Introduce suitable dietary changes gradually under appropriate guidance. The feed checker provides considerations, not an individual ration or a serving-size prescription.',
      },
    ],
  },
  {
    id: 'behavior-context',
    title: 'Read behavior in context',
    topic: 'Behavior',
    format: 'Guide',
    publisher: 'FarmCare Companion',
    duration: '3 min read',
    image: 'sheepHealth',
    summary:
      'Combine body language, appetite and social behavior into a useful observation.',
    sections: [
      {
        title: 'Know the baseline',
        body: 'Normal patterns vary between animals and situations. Compare with the individual’s usual activity, posture, appetite and interaction with familiar companions.',
      },
      {
        title: 'Look beyond a single sound',
        body: 'Calling may accompany communication, anticipation, separation or discomfort. Observe the surrounding activity and the whole animal rather than assigning a diagnosis to a vocalization.',
      },
      {
        title: 'Describe the change',
        body: 'Note when the behavior began, how often it occurs, and whether appetite, breathing or movement changed too. Share these observations with your veterinarian.',
      },
      {
        title: 'Recognize urgent signs',
        body: 'Do not delay veterinary contact for collapse, inability to stand or serious breathing difficulty. For rabbits, markedly reduced eating or droppings also needs prompt professional assessment.',
      },
    ],
  },
  {
    id: 'housing-review',
    title: 'Five areas of a comfortable shelter',
    topic: 'Housing',
    format: 'Guide',
    publisher: 'FarmCare Companion',
    duration: '3 min read',
    image: 'shade',
    summary: 'Review airflow, bedding, water, movement and weather protection.',
    sections: [
      {
        title: 'Airflow and bedding',
        body: 'Inspect ventilation for blocked openings, dust and condensation. Avoid harmful drafts. Remove wet bedding, address leaks and provide a suitable dry resting area.',
      },
      {
        title: 'Water and movement',
        body: 'Ensure animals can reach clean drinking water and appropriate feed. Check resting areas and routes for crowding, damage or slippery surfaces.',
      },
      {
        title: 'Adapt to the species',
        body: 'Ducks need dry resting bedding away from wet water areas. Chickens need clean roosts and nesting areas. Rabbits need a hiding place and room to move. Use the housing profile for your species.',
      },
      {
        title: 'Review after changes',
        body: 'Repeat inspections when weather, group size or housing arrangements change. Use the comfort inspection to record conditions and see recommendations based on your answers.',
      },
    ],
  },
  {
    id: 'emergency-ready',
    title: 'Prepare before an emergency',
    topic: 'First aid',
    format: 'Guide',
    publisher: 'FarmCare Companion',
    duration: '3 min read',
    image: 'bag',
    summary: 'Organize contacts, basic supplies and a safe transport plan.',
    sections: [
      {
        title: 'Keep contacts ready',
        body: 'Save your veterinarian’s number, an out-of-hours contact and your exact farm address. Make access instructions easy for another person to find.',
      },
      {
        title: 'Check basic supplies',
        body: 'Keep clean gloves, sealed dressings and towels accessible. Inspect packaging and expiration dates. Supplies do not replace safe handling or veterinary instructions.',
      },
      {
        title: 'Plan for assistance',
        body: 'Know who can help with species-appropriate handling and transport. Do not force an injured animal to move or improvise unsafe restraint.',
      },
      {
        title: 'When the situation changes',
        body: 'Describe the species, symptoms, onset and any known exposure to the veterinarian. Follow their instructions; do not give unprescribed medicine or force food and water.',
      },
    ],
  },
  {
    id: 'cattle-handling-video',
    title: 'Cattle behavior and restraint',
    topic: 'Behavior',
    format: 'Video',
    publisher: 'Iowa State University · CFSPH',
    duration: '12:22',
    image: 'veterinary',
    summary: 'Responder training on cattle behavior and handling.',
    sourceUrl: source,
    url: 'https://www.cfsph.iastate.edu/Emergency-Response/Just-in-Time/08-Animal-Behavior-Restraint-Cattle-JIT-PPT-Vodcast-10-1022.m4v',
  },
  {
    id: 'swine-handling-video',
    title: 'Swine behavior and restraint',
    topic: 'Behavior',
    format: 'Video',
    publisher: 'Iowa State University · CFSPH',
    duration: '9:10',
    image: 'pig',
    summary:
      'English training on pig handling during animal health emergencies.',
    sourceUrl: source,
    url: 'https://www.cfsph.iastate.edu/Emergency-Response/Just-in-Time/08-Animal-Behavior-Restraint-Swine-PPT-VIDEO.mp4',
  },
  {
    id: 'horse-handling-video',
    title: 'Equine behavior and restraint',
    topic: 'Behavior',
    format: 'Video',
    publisher: 'Iowa State University · CFSPH',
    duration: '9:06',
    image: 'hoof',
    summary: 'An introduction to equine behavior for emergency responders.',
    sourceUrl: source,
    url: 'https://www.cfsph.iastate.edu/Emergency-Response/Just-in-Time/08-Animal-Behavior-Restraint-Equine_VIDEO.mp4',
  },
  {
    id: 'livestock-shelter-video',
    title: 'Temporary sheltering for livestock',
    topic: 'Housing',
    format: 'Video',
    publisher: 'Iowa State University · CFSPH',
    duration: '12:35',
    image: 'shade',
    summary: 'Training about temporary livestock sheltering in emergencies.',
    sourceUrl: source,
    url: 'https://www.cfsph.iastate.edu/Emergency-Response/Just-in-Time/09-Temporary-Sheltering-Livestock-JIT-PPT-Vodcast-10-1028.m4v',
  },
  {
    id: 'horse-shelter-video',
    title: 'Temporary sheltering for horses',
    topic: 'Housing',
    format: 'Video',
    publisher: 'Iowa State University · CFSPH',
    duration: '10:46',
    image: 'hoof',
    summary: 'English training on emergency sheltering for horses.',
    sourceUrl: source,
    url: 'https://www.cfsph.iastate.edu/Emergency-Response/Just-in-Time/09-Temporary-Sheltering-Equine-VIDEO.mp4',
  },
  {
    id: 'poultry-shelter-video',
    title: 'Temporary sheltering for poultry',
    topic: 'First aid',
    format: 'Video',
    publisher: 'Iowa State University · CFSPH',
    duration: '13:32',
    image: 'chicken',
    summary: 'Responder training on emergency sheltering for poultry.',
    sourceUrl: source,
    url: 'https://www.cfsph.iastate.edu/Emergency-Response/Just-in-Time/09-Temporary-Sheltering-Poultry-JIT_VIDEO.mp4',
  },
  {
    id: 'horse-nutrition-reading',
    title: 'Horse nutrition library',
    topic: 'Feeding',
    format: 'Article',
    publisher: 'University of Minnesota Extension',
    duration: 'Expert reading',
    image: 'hoof',
    summary: 'Explore university resources on feeding and horse nutrition.',
    url: 'https://extension.umn.edu/horse/horse-nutrition',
  },
  {
    id: 'horse-care-reading',
    title: 'Horse care and management',
    topic: 'Daily care',
    format: 'Article',
    publisher: 'University of Minnesota Extension',
    duration: 'Expert reading',
    image: 'veterinary',
    summary:
      'Read equine care and management resources from university specialists.',
    url: 'https://extension.umn.edu/horse/horse-care-and-management',
  },
  {
    id: 'raise-poultry-video',
    title: 'Should you raise poultry?',
    topic: 'Daily care',
    format: 'Video',
    publisher: 'Penn State Extension',
    duration: 'English video',
    image: 'chicken',
    summary: 'Learn what keeping backyard poultry involves.',
    url: 'https://extension.psu.edu/should-you-raise-poultry',
  },
  {
    id: 'transport-video',
    title: 'Livestock transportation',
    topic: 'First aid',
    format: 'Video',
    publisher: 'Penn State Extension',
    duration: 'English video',
    image: 'wound',
    summary: 'Explore animal handling and transportation considerations.',
    url: 'https://extension.psu.edu/livestock-transportation',
  },
];
export function filterLearning(
  query: string,
  topic: string,
  format: string,
  savedOnly: boolean,
  saved: string[],
) {
  const needle = query.trim().toLowerCase();
  return learningResources.filter(
    item =>
      (topic === 'All' || item.topic === topic) &&
      (format === 'All formats' || item.format === format) &&
      (!savedOnly || saved.includes(item.id)) &&
      `${item.title} ${item.topic} ${item.summary} ${item.publisher}`
        .toLowerCase()
        .includes(needle),
  );
}
