import {
  assessBehavior,
  assessFeed,
  inspectionSummary,
} from '../src/utils/assessment';
import emergencies from '../src/data/emergencies.json';
import feeds from '../src/data/feeds.json';

describe('observation guidance', () => {
  test.each([
    'cow',
    'pig',
    'sheep',
    'goat',
    'chicken',
    'duck',
    'horse',
    'rabbit',
  ])('unable to stand is always urgent for %s', animal => {
    expect(assessBehavior(animal, [2, 1, 0, 0])).toBe('urgent');
  });
  test('rabbit appetite changes and distressed horse rolling are urgent', () => {
    expect(assessBehavior('rabbit', [0, 1, 1, 0])).toBe('urgent');
    expect(assessBehavior('horse', [4, 1, 0, 0])).toBe('urgent');
    expect(assessBehavior('cow', [0, 1, 0, 0])).toBe('observe');
  });
  test('severe breathing and responsiveness override normal observations', () => {
    expect(assessBehavior('cow', [0, 1, 2, 0])).toBe('urgent');
    expect(assessBehavior('pig', [0, 1, 0, 2])).toBe('urgent');
  });
});

describe('feeding considerations', () => {
  test('dangerous and unidentified food is never marked suitable', () => {
    for (const food of ['Chocolate', 'Moldy Feed', 'Unknown Plants']) {
      expect(assessFeed('cow', food, 'Adult').level).toBe('red');
    }
  });
  test('life stage and species affect the same feed result', () => {
    expect(assessFeed('rabbit', 'Grass Hay', 'Adult').level).toBe('green');
    expect(assessFeed('rabbit', 'Grass Hay', 'Newborn').level).toBe('gold');
    expect(assessFeed('pig', 'Grass Hay', 'Adult').level).toBe('gold');
    expect(
      assessFeed('sheep', 'Mineral Supplements', 'Adult').description,
    ).toContain('copper');
  });
  test('unknown food cannot receive a safety endorsement', () => {
    expect(assessFeed('horse', 'Unlisted food', 'Adult').level).toBe('gold');
  });
});

test('inspection ignores unanswered areas and counts actual answers', () => {
  expect(inspectionSummary([-1, -1, -1, -1, -1])).toEqual({
    good: 0,
    attention: 0,
    problems: 0,
    total: 0,
  });
  expect(inspectionSummary([0, 1, 0, 2, 0])).toEqual({
    good: 3,
    attention: 1,
    problems: 1,
    total: 5,
  });
});

test('imported safety guides and feed records are complete', () => {
  expect(emergencies).toHaveLength(6);
  for (const item of emergencies) {
    expect(item.steps.length).toBeGreaterThanOrEqual(5);
    expect(item.avoid.length).toBeGreaterThan(30);
    for (const step of item.steps) {
      expect(step.body.length).toBeGreaterThan(20);
    }
  }
  expect(feeds).toHaveLength(16);
  for (const feed of feeds) {
    expect(feed['Nutritional Role']).toBeTruthy();
    expect(feed['Potential Risks']).toBeTruthy();
  }
});
