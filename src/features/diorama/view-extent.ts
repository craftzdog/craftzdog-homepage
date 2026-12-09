type Point = { x: number; y: number; z: number };

type ViewAxes = {
  /** The point the camera's view is centred on now */
  origin: Point;
  /** The camera's right direction, unit length */
  right: Point;
  /** The camera's up direction, unit length */
  up: Point;
};

/** The size of some content as the camera sees it, and where its centre is. */
export type ViewExtent = {
  halfWidth: number;
  halfHeight: number;
  /** How far the content's centre is from the origin, along the camera's right direction */
  centerRight: number;
  /** How far the content's centre is from the origin, along the camera's up direction */
  centerUp: number;
};

const dotFromOrigin = (point: Point, origin: Point, axis: Point) =>
  (point.x - origin.x) * axis.x + (point.y - origin.y) * axis.y + (point.z - origin.z) * axis.z;

const spanOf = (values: ReadonlyArray<number>) => {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return { half: (max - min) / 2, center: (max + min) / 2 };
};

/**
 * Measures a set of points on an orthographic camera's screen plane: how wide and tall
 * they appear, and how far their centre is from the current view centre.
 *
 * @throws If no points are given
 */
export function viewExtentOf(points: ReadonlyArray<Point>, axes: ViewAxes): ViewExtent {
  if (points.length === 0) {
    throw new Error("Measuring the view extent needs at least one point.");
  }
  const horizontal = spanOf(points.map((point) => dotFromOrigin(point, axes.origin, axes.right)));
  const vertical = spanOf(points.map((point) => dotFromOrigin(point, axes.origin, axes.up)));
  return {
    halfWidth: horizontal.half,
    halfHeight: vertical.half,
    centerRight: horizontal.center,
    centerUp: vertical.center,
  };
}
