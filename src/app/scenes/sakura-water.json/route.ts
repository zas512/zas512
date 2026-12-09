import originalScene from "../../../../public/scenes/hero-bg.json";

export const dynamic = "force-static";

// Reflect the original moving texture layers beneath the wind-swept branch.
const sakuraScene = `#version 300 es
precision highp float;
in vec2 vTextureCoord;
uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform vec2 uMousePos;
uniform float uTime;
out vec4 fragColor;

vec3 pond(vec2 uv, float aspect) {
  float t = uTime * 0.045;
  float x = (uv.x - 0.5) * aspect;
  float y = uv.y;
  float perspective = mix(1.0, 2.3, y);
  float swell = sin(x * 7.0 - t * 0.7 + y * 5.0);
  float crosswave = sin(x * 18.0 + y * 23.0 + t * 0.93);
  float drift = sin(x * 12.0 + t * 0.27) * 0.029;
  float ripplePhase = y * (42.0 + 48.0 * y) + swell * 2.35 + crosswave * 0.74;
  float ripple = sin(ripplePhase + t * 1.27);
  float fine = sin(y * (107.0 + 54.0 * y) + crosswave * 2.2 - t * 0.83);

  // Horizontal crests bend and break up the source colors like reflected light.
  vec2 reflectedAt = vec2(
    uv.x + (0.016 * swell + 0.012 * fine) * perspective + (uMousePos.x - 0.5) * 0.018,
    0.55 - y * 0.42 + drift + 0.043 * ripple + 0.012 * crosswave
  );
  vec3 reflected = texture(uTexture, clamp(reflectedAt, 0.0, 1.0)).rgb;
  float strength = smoothstep(0.025, 0.37, max(max(reflected.r, reflected.g), reflected.b));
  float warm = smoothstep(-0.05, 0.19, reflected.r + 0.32 * reflected.b - reflected.g);
  vec3 pigment = mix(vec3(0.23, 0.36, 0.36), vec3(0.47, 0.31, 0.35), warm);
  float depth = 1.0 - smoothstep(0.33, 0.97, y);
  float bands = 0.5 + 0.5 * ripple;
  float pool = (0.15 + strength * 0.68) * (0.36 + 0.64 * bands) * depth;
  vec3 sky = vec3(0.963, 0.949, 0.916);
  vec3 waterBase = mix(sky, vec3(0.75, 0.80, 0.78), depth * 0.74);
  vec3 color = mix(waterBase, pigment, pool);

  float glint = pow(max(0.0, ripple), 12.0);
  float broken = smoothstep(-0.20, 0.70, sin(x * 44.0 + swell * 3.2 + fine + t * 0.29));
  color = mix(color, vec3(0.99, 0.97, 0.92), glint * broken * depth * 0.46);
  return color;
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 tile = floor(p);
  vec2 blend = smoothstep(0.0, 1.0, fract(p));
  return mix(
    mix(hash(tile), hash(tile + vec2(1, 0)), blend.x),
    mix(hash(tile + vec2(0, 1)), hash(tile + vec2(1, 1)), blend.x), blend.y
  );
}

// The branch enters high on the right and descends along the old ribbon's diagonal.
vec2 branchLayout(vec2 p) {
  return vec2(p.x, p.y - p.x * 1.12);
}

vec2 branchCenter(vec2 base, vec2 tip, float along) {
  vec2 segment = tip - base;
  float bow = (hash(base * 11.7) - 0.5) * 0.30 * sin(3.14159 * along);
  return mix(base, tip, along) + vec2(segment.y, -segment.x) * bow;
}

vec2 twigJoint(vec2 base, vec2 tip, float along) {
  vec2 point = branchCenter(branchLayout(base), branchLayout(tip), along);
  return vec2(point.x, point.y + point.x * 1.12);
}

void bark(inout vec3 color, vec2 p, vec2 base, vec2 tip, vec2 widths, float light, float pixel) {
  base = branchLayout(base);
  tip = branchLayout(tip);
  vec2 segment = tip - base;
  float lengthSquared = dot(segment, segment);
  float along = clamp(dot(p - base, segment) / lengthSquared, 0.0, 1.0);
  vec2 direction = segment * inversesqrt(lengthSquared);
  vec2 normal = vec2(direction.y, -direction.x);
  vec2 offset = p - branchCenter(base, tip, along);
  float radius = mix(widths.x * 0.89, widths.y * 0.82, along);
  float distance = length(offset) - radius;
  if (distance > 2.0 * pixel) return;

  float crosswise = dot(offset, normal);
  float roundness = clamp(crosswise / radius, -1.0, 1.0);
  vec2 grainAt = vec2(dot(p, direction), crosswise);
  float coarse = noise(grainAt * vec2(18.0, 125.0));
  float ridges = noise(vec2(grainAt.x * 51.0, grainAt.y * 630.0 + coarse * 2.3));
  float fissures = smoothstep(0.19, 0.61, ridges * 0.72 + coarse * 0.28);
  float mottling = noise(p * 61.0) * 0.16 + noise(p * 245.0) * 0.14;
  vec3 wood = mix(vec3(0.14, 0.075, 0.050), vec3(0.48, 0.34, 0.22), fissures * 0.58 + mottling);
  wood *= light * (0.68 + 0.45 * sqrt(max(0.0, 1.0 - roundness * roundness)) + 0.34 * roundness);
  distance += (noise(p * 270.0) - 0.5) * min(radius * 0.15, 2.0 * pixel);
  color = mix(color, wood, 1.0 - smoothstep(-pixel, pixel, distance));
}

void foliage(inout vec3 color, vec2 p, vec2 stem, vec2 tip, float width, float seed, float pixel) {
  stem = branchLayout(stem);
  tip = branchLayout(tip);
  vec2 axis = tip - stem;
  float angle = 0.10 * sin(uTime * 0.033 + seed * 11.0);
  axis += vec2(-axis.y, axis.x) * angle;
  float lengthSquared = dot(axis, axis);
  float along = dot(p - stem, axis) / lengthSquared;
  if (along < 0.0 || along > 1.0) return;
  float across = dot(p - stem, vec2(-axis.y, axis.x)) * inversesqrt(lengthSquared);
  width *= mix(0.67, 1.0, seed);
  float blade = clamp((along - 0.13) / 0.87, 0.0, 1.0);
  float curve = max(0.0, sin(blade * 3.14159265));
  float crease = across - (seed - 0.39) * width * 0.78 * curve;
  float teeth = 0.02 * sin(blade * (103.0 + seed * 31.0) + sin(blade * 42.0));
  float profile = pow(curve, 0.73 + seed * 0.38) * (1.15 - blade * 0.36);
  float edge = abs(crease) - width * profile * (1.0 + teeth + sign(crease) * 0.18 * seed);

  if (along < 0.17) {
    float stemAlpha = 1.0 - smoothstep(pixel * 0.3, pixel * 1.5, abs(across));
    color = mix(color, vec3(0.36, 0.34, 0.17), stemAlpha);
  }
  if (edge > pixel || along < 0.13) return;

  vec3 leaf = mix(vec3(0.12, 0.25, 0.105), vec3(0.48, 0.50, 0.19), seed);
  float leafWidth = max(width * profile, pixel);
  float fold = clamp(crease / leafWidth, -1.0, 1.0);
  float light = 0.81 + 0.32 * sqrt(max(0.0, 1.0 - fold * fold)) + 0.24 * fold;
  leaf *= light * (0.72 + 0.29 * noise(p * 108.0) + 0.13 * noise(p * 355.0));
  float vein = 1.0 - smoothstep(pixel * 0.15, pixel * 1.2, abs(crease));
  float branching = blade * (5.0 + seed * 5.0) - abs(fold) * (0.94 + 0.35 * abs(fold));
  float sideVein = 1.0 - smoothstep(0.0, 0.09, abs(fract(branching) - 0.5));
  leaf = mix(leaf, vec3(0.54, 0.57, 0.27), vein * (0.47 - 0.26 * blade) + sideVein * curve * 0.13);
  float coverage = (1.0 - smoothstep(-pixel, pixel, edge)) * smoothstep(0.0, 0.047, blade);
  color = mix(color, leaf, coverage);
}

vec3 branch(vec3 color, vec2 p, float pixel) {
  // The gust leans down the diagonal, then the tips recover toward the anchor.
  float flex = smoothstep(0.0, 0.80, p.x);
  float gust = 0.5 - 0.5 * cos(uTime * 0.018 - p.x * 1.2);
  float dip = flex * (0.074 * gust + 0.008 * sin(uTime * 0.041));
  p += dip * vec2(-0.29, 1.0);
  if (p.x > 0.93 || p.y < -0.73 || p.y > 0.49) return color;

  // Offshoots and forks grow from the same joints as the larger bough.
  vec2 rightFork = twigJoint(vec2(0.22, 0.25), vec2(0.15, 0.42), 0.49);
  vec2 middleFork = twigJoint(vec2(0.42, 0.31), vec2(0.40, 0.44), 0.54);
  bark(color, p, vec2(0.15, 0.08), vec2(0.22, 0.25), vec2(0.013, 0.009), 0.89, pixel);
  bark(color, p, vec2(0.22, 0.25), vec2(0.15, 0.42), vec2(0.009, 0.005), 0.93, pixel);
  bark(color, p, vec2(0.15, 0.42), vec2(0.17, 0.54), vec2(0.005, 0.0013), 1.03, pixel);
  bark(color, p, rightFork, vec2(0.31, 0.44), vec2(0.005, 0.0018), 1.0, pixel);
  bark(color, p, vec2(0.32, 0.16), vec2(0.42, 0.31), vec2(0.012, 0.007), 0.93, pixel);
  bark(color, p, vec2(0.42, 0.31), vec2(0.40, 0.44), vec2(0.007, 0.0035), 1.03, pixel);
  bark(color, p, vec2(0.40, 0.44), vec2(0.46, 0.55), vec2(0.0035, 0.0016), 1.05, pixel);
  bark(color, p, middleFork, vec2(0.53, 0.45), vec2(0.004, 0.0012), 1.0, pixel);
  bark(color, p, vec2(0.47, 0.19), vec2(0.55, 0.10), vec2(0.010, 0.0055), 0.87, pixel);
  bark(color, p, vec2(0.55, 0.10), vec2(0.68, 0.085), vec2(0.0055, 0.0015), 0.95, pixel);
  bark(color, p, vec2(0.63, 0.24), vec2(0.69, 0.37), vec2(0.007, 0.0012), 1.06, pixel);
  bark(color, p, vec2(-0.055, -0.035), vec2(0.15, 0.08), vec2(0.043, 0.033), 1.0, pixel);
  bark(color, p, vec2(0.15, 0.08), vec2(0.32, 0.16), vec2(0.033, 0.024), 1.0, pixel);
  bark(color, p, vec2(0.32, 0.16), vec2(0.47, 0.19), vec2(0.024, 0.017), 1.02, pixel);
  bark(color, p, vec2(0.47, 0.19), vec2(0.63, 0.24), vec2(0.017, 0.010), 1.04, pixel);
  bark(color, p, vec2(0.63, 0.24), vec2(0.76, 0.33), vec2(0.010, 0.0014), 1.08, pixel);

  foliage(color, p, twigJoint(vec2(0.15, 0.42), vec2(0.17, 0.54), 0.16), vec2(0.075, 0.50), 0.027, 0.16, pixel);
  foliage(color, p, vec2(0.17, 0.54), vec2(0.21, 0.61), 0.026, 0.62, pixel);
  foliage(color, p, twigJoint(vec2(0.15, 0.42), vec2(0.17, 0.54), 0.58), vec2(0.24, 0.52), 0.020, 0.32, pixel);
  foliage(color, p, twigJoint(rightFork, vec2(0.31, 0.44), 0.57), vec2(0.26, 0.48), 0.024, 0.76, pixel);
  foliage(color, p, vec2(0.31, 0.44), vec2(0.37, 0.47), 0.021, 0.26, pixel);
  foliage(color, p, twigJoint(vec2(0.42, 0.31), vec2(0.40, 0.44), 0.84), vec2(0.34, 0.50), 0.027, 0.21, pixel);
  foliage(color, p, twigJoint(vec2(0.40, 0.44), vec2(0.46, 0.55), 0.55), vec2(0.40, 0.59), 0.021, 0.47, pixel);
  foliage(color, p, vec2(0.46, 0.55), vec2(0.53, 0.60), 0.024, 0.68, pixel);
  foliage(color, p, twigJoint(middleFork, vec2(0.53, 0.45), 0.67), vec2(0.55, 0.50), 0.023, 0.36, pixel);
  foliage(color, p, vec2(0.53, 0.45), vec2(0.60, 0.445), 0.015, 0.80, pixel);
  foliage(color, p, twigJoint(vec2(0.55, 0.10), vec2(0.68, 0.085), 0.39), vec2(0.63, 0.033), 0.023, 0.19, pixel);
  foliage(color, p, vec2(0.68, 0.085), vec2(0.72, 0.12), 0.020, 0.61, pixel);
  foliage(color, p, twigJoint(vec2(0.63, 0.24), vec2(0.69, 0.37), 0.83), vec2(0.655, 0.43), 0.018, 0.44, pixel);
  foliage(color, p, vec2(0.69, 0.37), vec2(0.74, 0.43), 0.022, 0.14, pixel);
  foliage(color, p, twigJoint(vec2(0.63, 0.24), vec2(0.76, 0.33), 0.70), vec2(0.79, 0.27), 0.019, 0.66, pixel);
  foliage(color, p, vec2(0.76, 0.33), vec2(0.84, 0.36), 0.023, 0.25, pixel);
  return color;
}

void main() {
  vec2 uv = vTextureCoord;
  float aspect = uResolution.x / uResolution.y;
  vec3 color = pond(uv, aspect);
  vec2 point = vec2((1.025 - uv.x) * clamp(aspect, 1.05, 1.20), uv.y - 0.78);
  float pixel = 1.1 / uResolution.y;
  color = branch(color, point, pixel);
  fragColor = vec4(color, 1.0);
}
`;

export function GET() {
  const { history } = originalScene;
  const lastLayer = history[history.length - 1];

  return Response.json({
    ...originalScene,
    id: "sakura-water",
    options: { ...originalScene.options, name: "Riverbank" },
    history: [
      ...history.slice(0, -1),
      { ...lastLayer, compiledFragmentShaders: [sakuraScene] },
    ],
  });
}
