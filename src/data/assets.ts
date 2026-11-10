export const assets = {
  logo: require('../assets/farm-app-logo.png'),
  splash: require('../assets/farm-splash-background.png'),
  onboarding: [
    require('../assets/farm-onboarding-care.png'),
    require('../assets/farm-onboarding-feeding.png'),
    require('../assets/farm-onboarding-behavior.png'),
    require('../assets/farm-onboarding-comfort.png'),
    require('../assets/farm-onboarding-first-aid.png'),
  ],
  cow: require('../assets/farm-cow.png'),
  pig: require('../assets/farm-pig.png'),
  sheep: require('../assets/farm-sheep.png'),
  goat: require('../assets/farm-goat.png'),
  chicken: require('../assets/farm-chicken.png'),
  duck: require('../assets/farm-duck.png'),
  horse: require('../assets/farm-horse.png'),
  rabbit: require('../assets/farm-rabbit.png'),
};

export const editorialImages = {
  veterinary: require('../assets/farm-veterinary-cow-check.png'),
  wound: require('../assets/farm-horse-wound-care.png'),
  shade: require('../assets/farm-cattle-shade.png'),
  hoof: require('../assets/farm-horse-hoof-care.png'),
  sheepHealth: require('../assets/farm-sheep-health-check.png'),
  gloves: require('../assets/farm-kit-gloves.png'),
  gauze: require('../assets/farm-kit-gauze.png'),
  bandage: require('../assets/farm-kit-bandage.png'),
  thermometer: require('../assets/farm-kit-thermometer.png'),
  saline: require('../assets/farm-kit-saline.png'),
  towels: require('../assets/farm-kit-towels.png'),
  bag: require('../assets/farm-kit-bag.png'),
};
export type EditorialImage = keyof typeof editorialImages;
export const learningImages = {
  ...editorialImages,
  pig: assets.pig,
  chicken: assets.chicken,
};
export type LearningImage = keyof typeof learningImages;
