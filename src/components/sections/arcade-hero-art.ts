type Canvas = CanvasRenderingContext2D;

export type ArcadeSprites = {
  runner?: HTMLImageElement;
  pickups: (HTMLImageElement | undefined)[];
};

const sky = "#0b1425";
const cycle = 9400;
const sceneryCycle = cycle * 4;
const fullTurn = Math.PI * 2;
const tileWidth = 15;
const tileVariants = 7;
const scrollSpeed = (tileWidth * tileVariants * 22) / sceneryCycle;
const jumpDuration = 590;
const landingLead = 45;
const runningFramesPerSceneryCycle = 360;
const pickupLetters = [
  ["101", "101", "111", "101", "101"],
  ["100", "100", "100", "100", "111"],
  ["111", "100", "111", "001", "111"],
] as const;
const cells = [
  {
    at: 1550,
    color: "#ffd778",
    shots: [180, 250, 320, 390, 930, 1000, 1070, 1140],
  },
  { at: 3850, color: "#6cbcff", shots: [230, 1120] },
  { at: 6200, color: "#ff946e", shots: [260, 1080] },
] as const;

function pixel(
  ctx: Canvas,
  color: string,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function cloud(ctx: Canvas, x: number, y: number, scale: number, tint: string) {
  pixel(ctx, "#182c45", x, y + 8 * scale, 38 * scale, 7 * scale);
  pixel(ctx, tint, x + 2 * scale, y + 6 * scale, 35 * scale, 5 * scale);
  pixel(ctx, tint, x + 8 * scale, y + 3 * scale, 23 * scale, 5 * scale);
  pixel(ctx, tint, x + 14 * scale, y, 12 * scale, 5 * scale);
  pixel(ctx, "#506879", x + 15 * scale, y, 10 * scale, scale);
}

type Point = readonly [number, number];

function silhouette(ctx: Canvas, color: string, points: readonly Point[]) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

function alienShip(
  ctx: Canvas,
  x: number,
  y: number,
  scale: number,
  dim: boolean,
  ms: number,
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  if (dim) ctx.globalAlpha *= 0.53;
  // A cutaway crescent, offset pods and an inset canopy give the craft a readable silhouette.
  silhouette(ctx, "#162632", [
    [0, 8],
    [8, 4],
    [17, 4],
    [20, 1],
    [28, 0],
    [35, 4],
    [42, 7],
    [39, 11],
    [28, 15],
    [15, 14],
    [10, 11],
    [1, 11],
  ]);
  silhouette(ctx, "#5b7877", [
    [1, 8],
    [10, 5],
    [33, 4],
    [41, 7],
    [35, 9],
    [17, 11],
    [5, 10],
  ]);
  silhouette(ctx, "#3b5961", [
    [6, 10],
    [18, 10],
    [34, 8],
    [40, 8],
    [34, 12],
    [26, 14],
    [17, 13],
  ]);
  silhouette(ctx, "#285b64", [
    [17, 5],
    [21, 2],
    [28, 1],
    [34, 4],
    [29, 6],
  ]);
  pixel(ctx, "#8ab0a8", 22, 2, 6, 1);
  pixel(ctx, "#90a99a", 9, 7, 20, 1);
  pixel(ctx, "#203740", 8, 10, 7, 2);
  pixel(ctx, "#203740", 28, 10, 7, 2);
  const lamp = Math.floor((ms / sceneryCycle) * 180) % 3;
  pixel(ctx, lamp === 0 ? "#ceef99" : "#94bf83", 16, 11, 3, 1);
  pixel(ctx, lamp === 1 ? "#ceef99" : "#94bf83", 22, 11, 3, 1);
  pixel(ctx, lamp === 2 ? "#ceef99" : "#94bf83", 28, 10, 3, 1);
  ctx.restore();
}

function jet(ctx: Canvas, x: number, y: number, ms: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  const plume = 5 + (Math.floor((ms / sceneryCycle) * 784) % 4);
  silhouette(ctx, "#295268", [
    [-plume, 10],
    [0, 8],
    [9, 8],
    [12, 11],
    [4, 12],
  ]);
  pixel(ctx, "#8ccacb", 0, 9, 8, 1);
  silhouette(ctx, "#1b2b3a", [
    [7, 9],
    [9, 7],
    [5, 1],
    [10, 1],
    [17, 7],
    [24, 7],
    [22, 2],
    [27, 3],
    [32, 7],
    [41, 8],
    [48, 11],
    [44, 13],
    [29, 13],
    [17, 18],
    [11, 18],
    [16, 13],
    [7, 12],
  ]);
  silhouette(ctx, "#79909a", [
    [8, 9],
    [18, 8],
    [30, 8],
    [39, 9],
    [46, 11],
    [40, 12],
    [18, 12],
    [8, 11],
  ]);
  silhouette(ctx, "#435e71", [
    [17, 11],
    [33, 11],
    [19, 16],
    [13, 17],
  ]);
  silhouette(ctx, "#253e58", [
    [25, 8],
    [30, 6],
    [34, 7],
    [37, 9],
    [28, 9],
  ]);
  pixel(ctx, "#b4ced2", 30, 7, 4, 1);
  pixel(ctx, "#91a7a8", 20, 9, 7, 1);
  pixel(ctx, "#cf8971", 11, 11, 2, 1);
  ctx.restore();
}

function skyTraffic(ctx: Canvas, w: number, h: number, ms: number) {
  const span = w + 60;
  const time = ms / sceneryCycle;
  // Positive screen motion lets the scenery pass behind the left-facing runner.
  const far = ((w * 0.79 + time * span * 2) % span) - 48;
  const near = ((w * 0.61 + time * span * 3) % span) - 48;
  const jetSpan = w + 76;
  const patrol = ((w * 0.1 + 73 + time * jetSpan * 5) % jetSpan) - 58;
  alienShip(
    ctx,
    far,
    h * 0.28 + Math.sin(time * fullTurn * 10 + 1) * 1.6,
    0.68,
    true,
    ms,
  );
  alienShip(
    ctx,
    near,
    h * 0.47 + Math.sin(time * fullTurn * 12) * 2.3,
    1,
    false,
    ms,
  );
  jet(ctx, patrol, h * 0.54 + Math.sin(time * fullTurn * 8 + 0.5) * 2.4, ms);
}

function ridge(
  ctx: Canvas,
  w: number,
  floor: number,
  peaks: number[],
  color: string,
) {
  for (let x = 0; x < w; x += 5) {
    const along = (x / w) * (peaks.length - 1);
    const i = Math.floor(along);
    const peak = peaks[i] + (peaks[i + 1] - peaks[i]) * (along - i);
    const height = Math.round(peak / 3) * 3;
    pixel(ctx, color, x, floor - height, 5, height);
  }
}

function landscape(
  ctx: Canvas,
  w: number,
  h: number,
  floor: number,
  ms: number,
) {
  const haze = ctx.createLinearGradient(0, 0, 0, floor);
  haze.addColorStop(0, sky);
  haze.addColorStop(0.48, "#172945");
  haze.addColorStop(1, "#43596b");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 3; i++) {
    const lane = w + 160;
    const laps = i === 1 ? 2 : 1;
    const x =
      ((35 + w * (0.34 + i * 0.37) + (ms / sceneryCycle) * lane * laps) %
        lane) -
      80;
    cloud(
      ctx,
      x,
      Math.round(h * (0.19 + i * 0.08)),
      i === 1 ? 2 : 1,
      i === 1 ? "#405a70" : "#354d65",
    );
  }

  ridge(ctx, w, floor, [14, 28, 51, 36, 43, 26, 63, 48, 71, 40], "#263c52");
  ridge(ctx, w, floor, [7, 12, 9, 21, 15, 30, 16, 37, 25, 45, 34], "#24493f");
  skyTraffic(ctx, w, h, ms);

  // The silhouettes stay in the distance while the tiles pass under Mario.
  for (const [position, size] of [
    [0.4, 12],
    [0.69, 15],
    [0.92, 22],
  ]) {
    const x = Math.round(w * position);
    pixel(ctx, "#203b39", x, floor - size, 20, size);
    pixel(ctx, "#2c4b45", x - 1, floor - size, 21, 2);
    pixel(ctx, "#172e30", x + 5, floor - size + 5, 3, 6);
    pixel(ctx, "#172e30", x + 12, floor - size + 5, 3, 6);
  }

  pixel(ctx, "#22322f", 0, floor, w, h - floor);
  pixel(ctx, "#607053", 0, floor, w, 2);
  pixel(ctx, "#3d4d3d", 0, floor + 2, w, 2);
  const shift = Math.floor(ms * scrollSpeed);
  const phase = shift % tileWidth;
  const first = Math.floor(shift / tileWidth);
  for (let tile = -1; tile * tileWidth + phase < w; tile++) {
    const x = tile * tileWidth + phase;
    const step =
      (((tile - first) % tileVariants) + tileVariants) % tileVariants;
    pixel(ctx, "#495d46", x, floor, 1, 6);
    pixel(ctx, "#7b8660", x + 3, floor, 5 + step, 1);
    pixel(ctx, "#3a4640", x, floor + 5 + step, 9, 2);
    pixel(ctx, "#182723", x + 6, floor + 7 + step, 8, 2);
    pixel(ctx, "#33483d", x + 8, floor + 13, 4, 3);
    if (step < 3) pixel(ctx, "#91a46a", x + 2, floor - 2, 3, 2);
  }
}

function pickup(ctx: Canvas, x: number, y: number, index: number) {
  const { color } = cells[index];
  pixel(ctx, "#09131f", x - 5, y - 5, 11, 11);
  pixel(ctx, "#20334a", x - 4, y - 4, 9, 8);
  pixel(ctx, "#6d91a4", x - 4, y - 5, 9, 1);
  pixel(ctx, "#3a5a76", x - 5, y - 4, 1, 8);
  pixel(ctx, color, x - 3, y + 4, 7, 1);
  for (const [row, bits] of pickupLetters[index].entries()) {
    for (let column = 0; column < bits.length; column++) {
      if (bits[column] === "1")
        pixel(ctx, color, x - 3 + column * 2, y - 3 + row, 2, 1);
    }
  }
}

const stride = [
  [-5, 4, -4, 6],
  [-2, 2, 5, 4],
  [4, -5, 6, -4],
] as const;

type WeaponPose = {
  index: number;
  muzzleX: number;
  muzzleY: number;
  kick: number;
  braced: boolean;
};

function weaponPose(
  index: number,
  x: number,
  floor: number,
  time: number,
  frame: number,
): WeaponPose {
  const cell = cells[index];
  const ages = cell.shots.map((shot) => time - cell.at - shot);
  const braced = ages.some(
    (age) => age >= -100 && age < (index === 1 ? 425 : 175),
  );
  const recoil = ages.some(
    (age) => age >= (index === 1 ? 76 : 0) && age < (index === 1 ? 122 : 46),
  );
  const kick = recoil ? (index === 2 ? 3 : 1) : 0;
  const reach = index === 1 ? 25 : index === 0 ? 23 : 21;
  return {
    index,
    muzzleX: x - reach + kick,
    muzzleY: floor - (braced ? 16 : 14 + (frame % 2)) - (kick > 1 ? 1 : 0),
    kick,
    braced,
  };
}

function runner(
  ctx: Canvas,
  x: number,
  floor: number,
  pose: number,
  held: WeaponPose | undefined,
  sprite?: HTMLImageElement,
) {
  if (sprite && sprite.width >= 48 && sprite.height >= 32) {
    ctx.save();
    const frame = pose * 16;
    ctx.translate(x, floor);
    ctx.scale(-1, 1);
    if (held) {
      // Keep the original head and running legs. Draw the equipped pose between them.
      ctx.drawImage(
        sprite,
        frame,
        0,
        16,
        12,
        -8 - held.kick,
        -28 + (held.braced ? 1 : 0),
        14,
        11,
      );
      ctx.drawImage(sprite, frame, 19, 16, 13, -8, -11, 14, 11);
    } else {
      ctx.drawImage(sprite, frame, 0, 16, 32, -8, -28, 14, 28);
    }
    ctx.restore();
    if (held)
      drawHeldWeapon(ctx, x, floor, held, "#b13425", "#6a6b04", "#e39d25");
    return;
  }

  const [front, back, frontY, backY] = stride[pose];
  const y = floor - (pose % 3 === 1 ? 1 : 0);
  const ink = "#142038";

  pixel(ctx, "#172b30", x - 8, floor + 1, 16, 2);
  for (const [foot, step, trouser] of [
    [back, backY, "#27565e"],
    [front, frontY, "#39858a"],
  ] as const) {
    pixel(ctx, ink, x - 3, y - 10, 7, 5);
    pixel(ctx, trouser, x + Math.round(foot / 2) - 2, y - 7, 5, 4);
    pixel(ctx, trouser, x + foot - 2, y - 6 + step / 2, 4, 3);
    pixel(ctx, ink, x + foot - 4, y - 3 + step / 3, 6, 3);
    pixel(ctx, "#8dacac", x + foot - 4, y - 3 + step / 3, 4, 1);
  }

  pixel(ctx, ink, x - 5, y - 17, 11, 9);
  pixel(ctx, "#3da2a4", x - 4, y - 16, 7, 6);
  pixel(ctx, "#77c2ae", x - 4, y - 16, 2, 4);
  pixel(ctx, "#285765", x + 3, y - 16, 5, 6);
  pixel(ctx, "#eaa65a", x - 4, y - 18, 9, 2);
  pixel(ctx, "#d68045", x + 5, y - 18 + (pose % 2), 5, 2);
  pixel(ctx, ink, x - 7, y - 26, 12, 8);
  pixel(ctx, "#64b8b5", x - 5, y - 27, 8, 3);
  pixel(ctx, "#347782", x - 6, y - 25, 10, 3);
  pixel(ctx, "#e8b181", x - 7, y - 22, 7, 4);
  pixel(ctx, ink, x - 8, y - 23, 10, 2);
  pixel(ctx, "#b6ebdc", x - 7, y - 23, 4, 1);

  const hand = x - (held ? 8 : 4 + (pose % 3 === 0 ? 2 : 0));
  pixel(ctx, "#519a97", hand, y - 15, 7, 3);
  pixel(ctx, "#e8b181", hand - 2, y - 15, 3, 3);
  if (held)
    drawHeldWeapon(ctx, x, floor, held, "#3da2a4", "#285765", "#e8b181");
}

function somersault(
  ctx: Canvas,
  x: number,
  floor: number,
  progress: number,
  sprite?: HTMLImageElement,
) {
  const arch = 4 * progress * (1 - progress);
  const lift = Math.round(arch * 33);
  const tuck = Math.min(1, arch * 1.7);
  const rotation = progress * progress * (3 - 2 * progress);
  const shadow = Math.round(14 - arch * 6);
  pixel(ctx, "#172b30", x - shadow / 2, floor + 1, shadow, 2);

  ctx.save();
  ctx.translate(x, floor - lift - 14);
  ctx.rotate(-rotation * fullTurn);
  ctx.scale(1 - tuck * 0.08, 1 - tuck * 0.3);
  runner(ctx, 0, 14, 1, undefined, sprite);
  ctx.restore();
}

function drawHeldWeapon(
  ctx: Canvas,
  x: number,
  floor: number,
  { index, muzzleX: left, muzzleY: y, kick, braced }: WeaponPose,
  shirt: string,
  overalls: string,
  skin: string,
) {
  const shoulder = x + kick;
  const stock = shoulder - 3;
  const hand = stock - 5;
  const foregrip = left + 7;
  const ink = "#111922";
  pixel(ctx, shirt, shoulder - 5, floor - 18, 10, 8);
  pixel(ctx, overalls, shoulder - 2, floor - 16, 5, 6);
  pixel(ctx, shirt, shoulder + 1, floor - 18, 6, 5);
  pixel(ctx, overalls, shoulder - 5, floor - 11, 11, 2);

  // The far arm goes beneath the receiver. The near hand wraps over its edge.
  pixel(ctx, shirt, shoulder - 6, y + 1, 7, 4);
  pixel(ctx, skin, hand, y + 2, 6, 3);
  pixel(ctx, skin, foregrip, y + 2, 6, 2);
  pixel(ctx, ink, left, y - 1, stock - left + 4, 4);
  pixel(ctx, "#58666a", left + 1, y - 1, stock - left, 2);
  pixel(ctx, "#28363d", stock - 7, y - 3, 9, 6);
  pixel(ctx, "#8a9490", stock - 6, y - 2, 7, 1);

  if (index === 0) {
    pixel(ctx, "#74817a", left + 2, y - 2, 9, 2);
    pixel(ctx, ink, stock - 7, y + 2, 5, 5);
    pixel(ctx, "#b99659", stock - 6, y + 3, 2, 3);
  } else if (index === 1) {
    pixel(ctx, "#233965", left, y - 3, 5, 7);
    pixel(ctx, "#8eaad3", left + 1, y - 2, 3, 1);
    pixel(ctx, braced ? "#9addff" : "#507cab", left + 5, y, 7, 2);
  } else {
    pixel(ctx, "#a4a29a", left + 1, y - 2, 10, 1);
    pixel(ctx, "#8c523a", foregrip - 2 + kick, y + 1, 7, 2);
    pixel(ctx, "#be9069", foregrip - 1 + kick, y + 1, 5, 1);
  }
  pixel(ctx, skin, foregrip + 3, y + 2, 3, 2);
  pixel(ctx, skin, hand + 3, y + 1, 3, 3);
  pixel(ctx, shirt, shoulder - 2, y + 3, 5, 2);
}

// Each effect is drawn at the hero canvas’s native pixel resolution.
function machineBurst(
  ctx: Canvas,
  x: number,
  y: number,
  age: number,
  shot: number,
) {
  if (age < 45) {
    const tip = age < 22 ? 11 : 8;
    pixel(ctx, "#ec7735", x - tip, y - 2, tip + 3, 5);
    pixel(ctx, "#ffc257", x - tip + 2, y - 3, tip - 2, 7);
    pixel(ctx, "#fffadc", x - tip + 1, y - 1, tip, 3);
    pixel(ctx, "#ffe29b", x - 2, y - 5, 3, 11);
  }
  const distance = 7 + Math.round(age * 0.5);
  const angle = ((Math.round(shot / 70) % 3) - 1) * 0.037;
  const row = y + Math.round(distance * angle);
  pixel(ctx, "#bd4b28", x - distance, row, 10, 3);
  pixel(ctx, "#ffad48", x - distance, row, 6, 2);
  pixel(ctx, "#fff5be", x - distance, row, 3, 2);
  pixel(
    ctx,
    "#be9364",
    x + 10 + age / 25,
    y - 5 - age / 24 + (age * age) / 3800,
    2,
    1,
  );
}

function laser(ctx: Canvas, x: number, y: number, age: number) {
  if (age < 76) {
    const radius = 2 + Math.floor(age / 18);
    pixel(ctx, "#4367e8", x - radius, y - radius, radius * 2, radius * 2 + 1);
    pixel(ctx, "#c6f4ff", x - 2, y - 2, 5, 5);
    return;
  }

  const active = age - 76;
  const length = Math.min(145, 5 + Math.floor(active * 5));
  const end = x - length;
  const thickness =
    active > 286
      ? Math.max(1, 5 - Math.floor((active - 286) / 16))
      : 4 + (Math.floor(active / 34) % 2);
  pixel(ctx, "#29369a", end, y - thickness, length, thickness * 2 + 1);
  pixel(
    ctx,
    "#426dff",
    end,
    y - Math.ceil(thickness / 2),
    length,
    thickness + 1,
  );
  pixel(ctx, "#b8e7ff", end, y - 1, length, thickness > 2 ? 3 : 1);
  pixel(ctx, "#ffffff", end + 3, y, Math.max(0, length - 5), 1);
  for (let spark = 0; spark < 7; spark++) {
    const dx = (Math.floor(active * 0.35) + spark * 23) % length;
    const sign = spark % 2 === 0 ? 1 : -1;
    pixel(ctx, "#778fff", end + dx, y + sign * (thickness + (spark % 3)), 3, 1);
  }
  pixel(ctx, "#77b2ff", x - 5, y - thickness, 7, thickness * 2 + 1);
  pixel(ctx, "#e4f5ff", x - 4, y - 2, 5, 5);
}

function shotgun(ctx: Canvas, x: number, y: number, age: number) {
  if (age < 106) {
    const reach = Math.min(49, 12 + Math.floor(age * 1.25));
    const recession = Math.max(0, Math.floor((age - 48) / 4));
    for (let dx = recession; dx < reach; dx += 2) {
      const shape = Math.sin((dx / reach) * 2.95) * 0.83 + 0.19;
      const serration = ((Math.floor(dx * 1.5 + age / 20) % 5) - 2) * 0.64;
      const width = Math.max(1, Math.round(shape * reach * 0.28 + serration));
      const core = Math.max(1, Math.floor(width * 0.73));
      pixel(ctx, "#d46939", x - dx, y - width, 2, width * 2 + 1);
      pixel(ctx, "#ffb14e", x - dx, y - core, 2, core * 2 + 1);
      if (age < 82 && dx < reach - 4)
        pixel(
          ctx,
          "#fff6d5",
          x - dx,
          y - Math.floor(core * 0.72),
          2,
          Math.floor(core * 1.44) + 1,
        );
    }
  }
  if (age < 48) return;

  const decay = (age - 48) / 230;
  ctx.globalAlpha *= 1 - decay;
  for (let i = 0; i < 7; i++) {
    const drift = 24 + i * 3 + (age - 48) * (0.08 + i * 0.007);
    const rise = (i - 3) * (2 + decay * 5) - decay * 4;
    const size = 3 + (i % 3) + Math.floor(decay * 4);
    pixel(ctx, "#775b52", x - drift - 2, y + rise, size, 4);
    pixel(ctx, "#af9380", x - drift, y + rise - 2, size - 1, 4);
    if (i % 2 === 0) pixel(ctx, "#f6ba64", x - drift - 4, y + rise, 2, 1);
  }
}

function fire(
  ctx: Canvas,
  { index, muzzleX: x, muzzleY: y }: WeaponPose,
  time: number,
) {
  const cell = cells[index];
  const opacity = ctx.globalAlpha;
  for (const shot of cell.shots) {
    const age = time - cell.at - shot;
    if (age < 0) continue;
    if (index === 0 && age < 230) machineBurst(ctx, x, y, age, shot);
    if (index === 1 && age < 425) laser(ctx, x, y, age);
    if (index === 2 && age < 272) shotgun(ctx, x, y, age);
    ctx.globalAlpha = opacity;
  }
}
export function drawArcadeScene(
  ctx: Canvas,
  w: number,
  h: number,
  elapsed: number,
  still: boolean,
  sprites?: ArcadeSprites,
) {
  const time = elapsed % cycle;
  const floor = Math.max(1, h - 19);
  const runnerX = Math.round(w * 0.73);
  ctx.imageSmoothingEnabled = false;
  landscape(ctx, w, h, floor, elapsed % sceneryCycle);

  // Keep the last pickup equipped across the beat boundary. Before the first
  // pass, the runner starts unarmed.
  let equipped = elapsed >= cycle ? cells.length - 1 : -1;
  let equippedTime = time + cycle;
  let nextPickup = Number.POSITIVE_INFINITY;
  for (const [index, cell] of cells.entries()) {
    const age = time - cell.at;
    if (age >= 0) {
      equipped = index;
      equippedTime = time;
      if (age < 240) {
        for (let i = 0; i < 5; i++) {
          pixel(
            ctx,
            cell.color,
            runnerX + ((i - 2) * age) / 44,
            floor - 10 - age / 15 + (i % 2) * 4,
            2,
            2,
          );
        }
      }
    }

    const until = age < 0 ? -age : cycle - age;
    nextPickup = Math.min(nextPickup, until);
    const x = still
      ? Math.round(runnerX - (index + 1) * w * 0.15)
      : Math.round(runnerX - until * scrollSpeed);
    if (x < -7) continue;
    const bob = Math.round(Math.sin((time / cycle) * fullTurn * 8 + index) * 2);
    const y = floor - 10 + bob;
    const sprite = sprites?.pickups[index];
    if (sprite) ctx.drawImage(sprite, x - 6, y - 6, 12, 12);
    else pickup(ctx, x, y, index);
  }

  const jump = (jumpDuration + landingLead - nextPickup) / jumpDuration;
  if (!still && jump > 0 && jump < 1) {
    somersault(ctx, runnerX, floor, jump, sprites?.runner);
    return;
  }

  const pose = still
    ? 0
    : Math.floor(
        ((elapsed % sceneryCycle) / sceneryCycle) * runningFramesPerSceneryCycle,
      ) % stride.length;
  const held =
    equipped >= 0
      ? weaponPose(equipped, runnerX, floor, equippedTime, pose)
      : undefined;
  runner(ctx, runnerX, floor, pose, held, sprites?.runner);
  if (held) fire(ctx, held, equippedTime);
  ctx.globalAlpha = 1;
}
