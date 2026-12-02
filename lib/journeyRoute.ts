export type Point = { x: number; y: number }
export type RouteBox = { x: number; y: number; width: number; height: number }
export type CurveSegment = {
  start: Point
  first: Point
  second: Point
  end: Point
}
type Waypoint = Point & { vertical?: boolean }
const distance = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y)
const format = (point: Point) => `${point.x.toFixed(3)} ${point.y.toFixed(3)}`

/** Shared handles at every waypoint give the street/map join the same tangent. */
export function buildJourneyRoute({
  width,
  street,
  map,
  pins,
  mobile,
}: {
  width: number
  street: RouteBox
  map: RouteBox
  pins: readonly [Point, Point, Point]
  mobile: boolean
}) {
  const [north, central, south] = pins
  const at = (x: number, y: number): Waypoint => ({
    x: street.x + street.width * x,
    y: street.y + street.height * y,
  })
  const points: Waypoint[] = [at(0.55, 0.72), at(0.53, 0.82)]
  if (mobile) {
    const gutter = width - 8
    const reach = street.y + street.height + 4
    points.push(
      at(0.76, 0.9),
      { x: gutter, y: reach, vertical: true },
      {
        x: gutter,
        y: Math.max(reach + 24, Math.min(north.y - 55, map.y + 60)),
        vertical: true,
      },
    )
  } else {
    points.push(at(0.49, 0.96))
  }
  points.push(
    north,
    {
      x: (north.x + central.x) / 2 + map.width * 0.025,
      y: (north.y + central.y) / 2,
    },
    central,
    {
      x: (central.x + south.x) / 2 - map.width * 0.02,
      y: (central.y + south.y) / 2,
    },
    south,
  )
  const handles = points.map((point, index) => {
    const previous = points[Math.max(0, index - 1)]
    const next = points[Math.min(points.length - 1, index + 1)]
    let dx = next.x - previous.x
    let dy = next.y - previous.y
    if (point.vertical) {
      dx = 0
      dy = 1
    } else if (
      index > 0 &&
      index < points.length - 1 &&
      point.y > previous.y &&
      next.y > point.y
    ) {
      const before = (point.x - previous.x) / (point.y - previous.y)
      const after = (next.x - point.x) / (next.y - point.y)
      dx = before * after > 0 ? (2 * before * after) / (before + after) : 0
      dy = 1
    }
    const magnitude = Math.hypot(dx, dy) || 1
    const length =
      Math.min(
        index ? distance(previous, point) : Infinity,
        index < points.length - 1 ? distance(point, next) : Infinity,
      ) * 0.24
    return { x: (dx / magnitude) * length, y: (dy / magnitude) * length }
  })
  const segments: CurveSegment[] = points.slice(0, -1).map((start, index) => ({
    start,
    first: { x: start.x + handles[index].x, y: start.y + handles[index].y },
    second: {
      x: points[index + 1].x - handles[index + 1].x,
      y: points[index + 1].y - handles[index + 1].y,
    },
    end: points[index + 1],
  }))
  const d = `M${format(points[0])} ${segments.map((segment) => `C${format(segment.first)} ${format(segment.second)} ${format(segment.end)}`).join(" ")}`
  return { d, segments }
}
