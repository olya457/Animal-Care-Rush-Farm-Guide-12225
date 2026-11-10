export type Rect = { x: number; y: number; width: number; height: number };
export type ReservedRegion = Rect & { kind: 'division' | 'occlusion' };
// A corner already excluded above the viewport must not also indent its side.
export function clearedOcclusionEdges(
  frame: Rect,
  regions: ReservedRegion[],
): ('top' | 'left' | 'right')[] {
  const center = frame.x + frame.width / 2;
  const excluded = regions.filter(
    region =>
      region.kind === 'occlusion' && region.y + region.height <= frame.y,
  );
  const edges: ('top' | 'left' | 'right')[] = [];
  if (excluded.some(region => region.x + region.width <= center))
    edges.push('left');
  if (excluded.some(region => region.x >= center)) edges.push('right');
  const besideUpperCorner = regions.some(
    region =>
      region.kind === 'occlusion' &&
      region.y + region.height <= frame.y + frame.height / 2 &&
      (region.x >= frame.x + frame.width || region.x + region.width <= frame.x),
  );
  if (besideUpperCorner) edges.push('top');
  return edges;
}
export function usableFrame(
  width: number,
  height: number,
  regions: ReservedRegion[],
  preferSideForCorners = false,
): Rect {
  let frame: Rect = { x: 0, y: 0, width, height };
  for (const region of regions.filter(r => r.kind === 'division')) {
    if (region.width <= 0 || region.height <= 0) {
      continue;
    }
    if (region.height > height * 0.5 && region.x > 0 && region.x < width) {
      const right = region.x + region.width;
      frame =
        region.x >= width - right
          ? { x: 0, y: 0, width: region.x, height }
          : { x: right, y: 0, width: width - right, height };
    } else if (
      region.width > width * 0.5 &&
      region.y > 0 &&
      region.y < height
    ) {
      const bottom = region.y + region.height;
      frame =
        region.y >= height - bottom
          ? { x: 0, y: 0, width, height: region.y }
          : { x: 0, y: bottom, width, height: height - bottom };
    }
  }
  const occlusions = regions.filter(r => r.kind === 'occlusion');
  if (preferSideForCorners) {
    // Keep all alternatives until every region has been processed. Duo reports
    // the camera separately inside its larger status region; choosing early
    // makes the result depend on which of those arrives first.
    let candidates = [frame];
    for (const region of occlusions) {
      candidates = candidates.flatMap(candidate => {
        const right = candidate.x + candidate.width;
        const bottom = candidate.y + candidate.height;
        const regionRight = region.x + region.width;
        const regionBottom = region.y + region.height;
        if (
          region.x >= right ||
          regionRight <= candidate.x ||
          region.y >= bottom ||
          regionBottom <= candidate.y
        )
          return [candidate];
        return [
          { ...candidate, width: Math.max(0, region.x - candidate.x) },
          {
            ...candidate,
            x: regionRight,
            width: Math.max(0, right - regionRight),
          },
          { ...candidate, height: Math.max(0, region.y - candidate.y) },
          {
            ...candidate,
            y: regionBottom,
            height: Math.max(0, bottom - regionBottom),
          },
        ].filter(rect => rect.width > 0 && rect.height > 0);
      });
    }
    return candidates.reduce(
      (best, candidate) =>
        candidate.width * candidate.height > best.width * best.height
          ? candidate
          : best,
      { ...frame, width: 0, height: 0 },
    );
  }
  for (const region of occlusions) {
    const intersects =
      region.x < frame.x + frame.width &&
      region.x + region.width > frame.x &&
      region.y < frame.y + frame.height &&
      region.y + region.height > frame.y;
    if (intersects && region.y < frame.y + frame.height / 3) {
      const top = Math.max(frame.y, region.y + region.height);
      frame = {
        ...frame,
        y: top,
        height: Math.max(0, frame.y + frame.height - top),
      };
    }
  }
  return frame;
}
export function layoutMetrics(width: number, height: number, fontScale = 1) {
  const compact = width < 375;
  const wide = width >= 640 && fontScale < 1.6;
  return {
    width,
    height,
    compact,
    wide,
    padding: compact ? 12 : wide ? 28 : 20,
    columns: fontScale >= 1.6 || width < 300 ? 1 : wide ? 4 : 2,
    landscape: width > height,
    navigationRail: width > height || width >= 760,
    short: height < 600,
    maxContentWidth: wide ? 1120 : 640,
  };
}

export function expandedViewport(
  width: number,
  height: number,
  regions: ReservedRegion[],
) {
  const division = regions.find(
    region =>
      region.kind === 'division' &&
      region.height > height * 0.5 &&
      region.x >= 320 &&
      width - region.x - region.width >= 320,
  );
  const frame = usableFrame(
    width,
    height,
    division ? regions.filter(region => region !== division) : regions,
    true,
  );
  const canSpan =
    division &&
    division.x - frame.x >= 320 &&
    frame.x + frame.width - division.x - division.width >= 280;
  if (division && !canSpan)
    return {
      frame: usableFrame(width, height, regions, true),
      division: undefined,
    };
  return {
    frame,
    division: canSpan
      ? { x: division.x - frame.x, width: division.width }
      : undefined,
  };
}
