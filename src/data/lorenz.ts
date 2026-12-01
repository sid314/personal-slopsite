type Point = [number, number, number];
const dt = 0.01;

function slope([x, y, z]: Point): Point {
  return [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z];
}

function step(p: Point): Point {
  const offset = (v: Point, h: number): Point => [p[0] + h*v[0], p[1] + h*v[1], p[2] + h*v[2]];
  const a = slope(p), b = slope(offset(a, dt/2)), c = slope(offset(b, dt/2)), d = slope(offset(c, dt));
  return p.map((n, i) => n + dt/6 * (a[i] + 2*b[i] + 2*c[i] + d[i])) as Point;
}

function project([x, y, z]: Point): [number, number] {
  return [200 + 8*x + 1.1*y, 228 - 4.4*z];
}

export function makeLorenzSketch() {
  let state: Point = [1, 1, 1];
  const field = new Path2D();
  const tail: [number, number][] = [];
  for (let i = 0; i < 6500; i++) {
    state = step(state);
    if (i < 1000) continue;
    const point = project(state);
    if (i === 1000) field.moveTo(...point); else field.lineTo(...point);
    if (i >= 6380) tail.push(point);
  }
  return {
    step() { state = step(state); tail.shift(); tail.push(project(state)); },
    draw(pen: CanvasRenderingContext2D) {
      pen.strokeStyle = '#27619b'; pen.lineWidth = .9; pen.stroke(field);
      pen.beginPath();
      tail.forEach(([x,y], i) => i ? pen.lineTo(x,y) : pen.moveTo(x,y));
      pen.strokeStyle = '#ae2528'; pen.lineWidth = 2.6; pen.stroke();
    },
  };
}
