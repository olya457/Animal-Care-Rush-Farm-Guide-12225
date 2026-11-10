import {
  expandedViewport,
  layoutMetrics,
  usableFrame,
  clearedOcclusionEdges,
} from '../src/utils/layout';
import { filterLearning, learningResources } from '../src/data/learning';
test('small screens, expanded displays and large text use appropriate columns', () => {
  expect(layoutMetrics(320, 568).columns).toBe(2);
  expect(layoutMetrics(280, 600).columns).toBe(1);
  expect(layoutMetrics(800, 900).columns).toBe(4);
  expect(layoutMetrics(800, 900, 2).columns).toBe(1);
  expect(layoutMetrics(320, 568).padding).toBe(12);
});
test('closed and fully open displays use all available space', () => {
  expect(usableFrame(320, 568, [])).toEqual({
    x: 0,
    y: 0,
    width: 320,
    height: 568,
  });
  expect(usableFrame(800, 900, [])).toEqual({
    x: 0,
    y: 0,
    width: 800,
    height: 900,
  });
});
test('active vertical and horizontal folds do not intersect interactive content', () => {
  const vertical = usableFrame(800, 900, [
    { kind: 'division', x: 390, y: 0, width: 20, height: 900 },
  ]);
  expect(vertical.x + vertical.width).toBeLessThanOrEqual(390);
  const horizontal = usableFrame(900, 800, [
    { kind: 'division', x: 0, y: 380, width: 900, height: 40 },
  ]);
  expect(horizontal.y + horizontal.height).toBeLessThanOrEqual(380);
});
test('camera regions remain outside the usable content rectangle', () => {
  const frame = usableFrame(800, 900, [
    { kind: 'occlusion', x: 600, y: 0, width: 60, height: 40 },
  ]);
  expect(frame.y).toBe(40);
  expect(frame.height).toBe(860);
});
test('learning search combines format, topic, query and saved filters', () => {
  expect(
    filterLearning('nutrition', 'Feeding', 'Article', false, []).map(v => v.id),
  ).toEqual(['horse-nutrition-reading']);
  expect(filterLearning('', 'All', 'All formats', true, [])).toEqual([]);
  expect(
    filterLearning('', 'Behavior', 'Video', true, [
      'cattle-handling-video',
    ]).map(v => v.id),
  ).toEqual(['cattle-handling-video']);
});
test('learning entries have unique IDs and safe external URLs or offline sections', () => {
  expect(new Set(learningResources.map(v => v.id)).size).toBe(
    learningResources.length,
  );
  for (const item of learningResources) {
    if (item.format === 'Guide') {
      expect(item.sections!.length).toBeGreaterThan(2);
    } else {
      expect(item.url).toMatch(
        /^https:\/\/(www\.cfsph\.iastate\.edu|extension\.umn\.edu|extension\.psu\.edu)\//,
      );
    }
  }
});

test('corner side inset is cleared only after the viewport excludes that corner', () => {
  const regions = [
    { kind: 'occlusion' as const, x: 380, y: 0, width: 86, height: 174 },
  ];
  expect(
    clearedOcclusionEdges({ x: 0, y: 0, width: 466, height: 678 }, regions),
  ).toEqual([]);
  expect(
    clearedOcclusionEdges(usableFrame(466, 678, regions), regions),
  ).toEqual(['right']);
  expect(clearedOcclusionEdges(usableFrame(466, 678, []), [])).toEqual([]);
  const left = [
    { kind: 'occlusion' as const, x: 0, y: 0, width: 86, height: 174 },
  ];
  expect(clearedOcclusionEdges(usableFrame(466, 678, left), left)).toEqual([
    'left',
  ]);
});

test('main Duo screens use space beside the corner instead of a large top gap', () => {
  const regions = [
    { kind: 'occlusion' as const, x: 380, y: 0, width: 86, height: 174 },
  ];
  const frame = usableFrame(466, 678, regions, true);
  expect(frame).toEqual({ x: 0, y: 0, width: 380, height: 678 });
  expect(clearedOcclusionEdges(frame, regions)).toContain('top');
  expect(frame.x + frame.width).toBeLessThanOrEqual(regions[0].x);
  // Small top cutouts still preserve more usable space by staying below them.
  const notch = [
    { kind: 'occlusion' as const, x: 180, y: 0, width: 80, height: 40 },
  ];
  expect(usableFrame(466, 678, notch, true)).toEqual({
    x: 0,
    y: 40,
    width: 466,
    height: 638,
  });
  // Restoring the display removes the reserved space.
  expect(usableFrame(466, 678, [], true)).toEqual({
    x: 0,
    y: 0,
    width: 466,
    height: 678,
  });
});

test('Duo camera and overlapping status region do not cumulatively create a top gap', () => {
  const regions = [
    {
      kind: 'occlusion' as const,
      x: 399.6667,
      y: 29.3333,
      width: 37,
      height: 37,
    },
    { kind: 'occlusion' as const, x: 382, y: 0, width: 84, height: 174 },
  ];
  const expected = { x: 0, y: 0, width: 382, height: 678 };
  expect(usableFrame(466, 678, regions, true)).toEqual(expected);
  expect(usableFrame(466, 678, [...regions].reverse(), true)).toEqual(expected);
  expect(clearedOcclusionEdges(expected, regions)).toContain('top');
});

test('expanded Duo uses both sides and keeps the fold between columns', () => {
  const regions = [
    { kind: 'division' as const, x: 466, y: 0, width: 19, height: 669 },
    { kind: 'occlusion' as const, x: 867, y: 0, width: 84, height: 100 },
  ];
  const result = expandedViewport(951, 669, regions);
  expect(result.frame).toEqual({ x: 0, y: 0, width: 867, height: 669 });
  expect(result.division).toEqual({ x: 466, width: 19 });
  expect(
    layoutMetrics(result.frame.width, result.frame.height).navigationRail,
  ).toBe(true);
  expect(expandedViewport(466, 678, []).division).toBeUndefined();
});
