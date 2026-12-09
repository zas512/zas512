export function inkRevealFrames(
  x: number,
  y: number,
  width: number,
  height: number,
): Keyframe[] {
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  const scale = Math.min(width, height);
  const seed = Math.random() * Math.PI * 2;
  const rays = Array.from(
    { length: 144 },
    (_, index) => (index * Math.PI) / 72,
  );
  const drops = Array.from({ length: 35 }, (_, index) => ({
    angle: seed + index * 2.39996,
    distance: 0.015 + Math.random() * 0.07,
    size: 0.65 + Math.random() * 3.2,
  }));

  return Array.from({ length: 33 }, (_, frame) => {
    const time = frame / 32;
    const radius = reach * (1 - (1 - time) ** 1.85);
    const texture = Math.min(radius * 0.56, scale * 0.17) * (1 - time ** 5);
    const finish = reach * 0.05 * time ** 5;

    function frontier(angle: number) {
      const turn = angle + seed;
      const drift = time * 2.2;
      // Broad lobes carry a finer, fibrous edge and narrow fingers of pigment.
      const lobes =
        0.38 * Math.sin(turn * 5 + drift) + 0.21 * Math.sin(turn * 9 - drift);
      const fibers = 0.08 * Math.sin(turn * 23 + drift * 2);
      const tendrils =
        Math.max(0, Math.sin(turn * 13 + Math.sin(turn * 5))) ** 9;
      return radius + texture * (lobes + fibers + tendrils * 0.45) + finish;
    }

    const point = (angle: number, distance: number) => ({
      x: x + distance * Math.cos(angle),
      y: y + distance * Math.sin(angle),
    });
    const format = ({ x, y }: ReturnType<typeof point>) =>
      `${x.toFixed(1)} ${y.toFixed(1)}`;
    const contour = rays.map((angle) => point(angle, frontier(angle)));
    // Midpoints let the quadratic segments join smoothly through the tendrils.
    const edges = contour.map((point, i) => {
      const next = contour[(i + 1) % contour.length];
      return format({ x: (point.x + next.x) / 2, y: (point.y + next.y) / 2 });
    });
    const edge = contour
      .map((point, i) => `Q${format(point)} ${edges[i]}`)
      .join("");
    const specks = drops
      .map(({ angle, distance, size }) => {
        const center = frontier(angle) + texture * distance * 4;
        const dot = size * Math.min(1, time * 7) * (1 - time ** 4);
        const r = dot.toFixed(2);
        const diameter = (dot * 2).toFixed(2);
        return `M${format(point(angle, center))}m-${r} 0a${r} ${r} 0 1 1 ${diameter} 0a${r} ${r} 0 1 1 -${diameter} 0z`;
      })
      .join("");

    return { d: `path("M${edges.at(-1)}${edge}Z${specks}")` };
  });
}
