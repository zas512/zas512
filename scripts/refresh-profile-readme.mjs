import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const assets = resolve(root, "public/readme");
const user = "zas512";
const profile = "https://github.com/" + user;
const api = "https://api.github.com/users/" + user;
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;"
      })[c]
  );
const fmt = (n) => n.toLocaleString("en-US");
const pal = ["#342e41", "#574371", "#76569b", "#a77ed7", "#d4b2ff"];
const get = async (url, parse = "text", headers = {}) => {
  const res = await fetch(url, {
    headers: { "User-Agent": "zas512-profile-readme", ...headers },
    signal: AbortSignal.timeout(15000)
  });
  if (!res.ok) throw new Error(new URL(url).hostname + ": HTTP " + res.status);
  return res[parse]();
};
const label = (x, y, value, size = 13, fill = "#d7cedf") =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" fill="' +
  fill +
  '" font-family="system-ui, sans-serif" font-size="' +
  size +
  '">' +
  esc(value) +
  "</text>";
const rect = (x, y, w, h, c, r = 2) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  c +
  '"/>';
const svg = (title, h, body, w = 720) =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
  w +
  " " +
  h +
  '" width="' +
  w +
  '" height="' +
  h +
  '" role="img"><title>' +
  esc(title) +
  "</title>" +
  rect(0, 0, w, h, "#1e1926", 15) +
  body +
  "</svg>\n";
const heading = (name, note) =>
  label(20, 28, name, 17, "#f6effb") + label(20, 48, note, 11, "#beb1ca");
const [account, repos, events, calendar, page, template] = await Promise.all([
  get(api, "json"),
  get(api + "/repos?type=owner&per_page=100", "json"),
  get(api + "/events/public?per_page=100", "json"),
  get("https://github.com/users/" + user + "/contributions"),
  get(profile),
  readFile(resolve(root, "README.md"), "utf8")
]);
const attr = (tag, name) =>
  tag.match(new RegExp("(?:^|\\s)" + name + '="([^"]*)"'))?.[1];
const tips = new Map(
  [
    ...calendar.matchAll(
      /<tool-tip\b([^>]+)>\s*(No|[\d,]+) contributions?\b[^<]*<\/tool-tip>/g
    )
  ].map(([, tag, count]) => [
    attr(tag, "for"),
    Number(count.replaceAll(",", "")) || 0
  ])
);
const days = [...calendar.matchAll(/<td\b([^>]*\bdata-date="[^"]+"[^>]*)>/g)]
  .map(([, tag]) => ({
    date: attr(tag, "data-date"),
    week: Number(attr(tag, "data-ix")),
    level: Number(attr(tag, "data-level")),
    count: tips.get(attr(tag, "id"))
  }))
  .filter(
    (d) =>
      /^\d{4}-\d\d-\d\d$/.test(d.date) &&
      Number.isInteger(d.week) &&
      Number.isInteger(d.level) &&
      d.level >= 0 &&
      d.level <= 4
  )
  .sort((a, b) => a.date.localeCompare(b.date))
  .map((d) => ({ ...d, day: new Date(d.date).getUTCDay() }));
if (
  days.length < 350 ||
  days.length > 375 ||
  days.some((d) => d.count === undefined)
)
  throw new Error(
    "GitHub calendar incomplete; leaving existing assets untouched."
  );
const start = days[0].date,
  end = days.at(-1).date;
const sum = days.reduce((n, d) => n + d.count, 0);
let run = 0,
  longest = 0;
for (const day of days) {
  run = day.count ? run + 1 : 0;
  longest = Math.max(run, longest);
}
if (!days.at(-1).count)
  for (let i = days.length - 2; i >= 0 && days[i].count; i--) run++;
const lang = new Map();
for (const repo of repos)
  if (repo.language && !repo.fork)
    lang.set(repo.language, (lang.get(repo.language) || 0) + 1);
const langs = [...lang]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .slice(0, 5);
const weeks = Array.from(
  { length: 1 + Math.max(...days.map((d) => d.week)) },
  (_, i) => days.filter((d) => d.week === i).reduce((n, d) => n + d.count, 0)
);
const max = Math.max(1, ...weeks);
const centered = (x, y, value, size, fill = "#e7deee") =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" text-anchor="middle" fill="' +
  fill +
  '" font-family="system-ui,sans-serif" font-size="' +
  size +
  '">' +
  esc(value) +
  "</text>";
const stats =
  heading("Contribution streak", start + " to " + end + " | streaks in days") +
  rect(105, 66, 1, 68, "#43364f") +
  rect(214, 66, 1, 68, "#43364f") +
  '<circle cx="160" cy="95" r="25" fill="#2b2035" stroke="#e492c9" stroke-width="2.5"/>' +
  centered(63, 102, fmt(sum), 22, "#f7eeff") +
  centered(63, 139, "Total contributions", 9) +
  centered(160, 102, fmt(run), 22, "#fff1fa") +
  centered(160, 139, "Current streak", 10) +
  centered(257, 102, fmt(longest), 22, "#f7eeff") +
  centered(257, 139, "Longest streak", 10);
const grid = days
  .map((d) => rect(20 + d.week * 12.7, 62 + d.day * 12, 9, 9, pal[d.level]))
  .join("");
const gradient = [
  "#f7ad58",
  "#eb827e",
  "#d76ab0",
  "#b27ae8",
  "#8b91f9",
  "#80b8f8"
];
const block = (d) => {
  const x = 38 + d.week * 8.3 + d.day * 8.6,
    y = 186 + d.week * 3.25 - d.day * 5.1;
  const h = d.count ? Math.min(48, 4 + Math.sqrt(d.count) * 5) : 1;
  const top = d.count
    ? gradient[Math.min(gradient.length - 1, Math.floor(d.week / 9))]
    : "#40344c";
  return (
    "<g><title>" +
    d.date +
    ": " +
    d.count +
    '</title><path d="M' +
    x +
    " " +
    (y - h) +
    ' l7 -3.6 8 2.8 -7 3.6z" fill="' +
    top +
    '"/><path d="M' +
    x +
    " " +
    (y - h) +
    " l8 2.8 v" +
    h +
    ' l-8 -2.8z" fill="' +
    top +
    '" opacity=".72"/><path d="M' +
    (x + 8) +
    " " +
    (y - h + 2.8) +
    " l7 -3.6 v" +
    h +
    ' l-7 3.6z" fill="' +
    top +
    '" opacity=".48"/></g>'
  );
};
const kindCounts = [
  ["Push", (e) => e.type === "PushEvent"],
  ["Issue", (e) => e.type === "IssuesEvent"],
  ["PR", (e) => e.type === "PullRequestEvent"],
  ["Review", (e) => e.type === "PullRequestReviewEvent"],
  [
    "Repo",
    (e) => e.type === "CreateEvent" && e.payload?.ref_type === "repository"
  ]
].map(([name, match]) => [
  name,
  events.filter((e) => e.public && match(e)).length
]);
const peak = Math.max(1, ...kindCounts.map(([, n]) => n));
const radarPoint = (i, f) => [
  575 + Math.sin((i * 2 * Math.PI) / 5) * 57 * f,
  143 - Math.cos((i * 2 * Math.PI) / 5) * 57 * f
];
const radarPoly = (points, fill, stroke) =>
  '<polygon points="' +
  points.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ") +
  '" fill="' +
  fill +
  '" stroke="' +
  stroke +
  '" stroke-width="1"/>';
const radar =
  centered(575, 49, "Recent public events", 13) +
  [0.25, 0.5, 0.75, 1]
    .map((f) =>
      radarPoly(
        kindCounts.map((_, i) => radarPoint(i, f)),
        "none",
        "#655573"
      )
    )
    .join("") +
  radarPoly(
    kindCounts.map(([, n], i) => radarPoint(i, n / peak)),
    "#efb87655",
    "#f8b97c"
  ) +
  kindCounts
    .map(([name, n], i) => {
      const [x, y] = radarPoint(i, 1.34);
      return centered(x, y + 4, name + " " + n, 10);
    })
    .join("");
const langTotal = [...lang.values()].reduce((a, b) => a + b, 0);
const topLangs = langs.slice(0, 4);
const other = langTotal - topLangs.reduce((a, [, n]) => a + n, 0);
const breakdown = other ? [...topLangs, ["Other", other]] : topLangs;
let offset = 0;
const circumference = 2 * Math.PI * 39;
let donut =
  '<circle cx="83" cy="415" r="39" fill="none" stroke="#40344c" stroke-width="15"/>';
donut += breakdown
  .map(([name, n], i) => {
    const arc = (n / langTotal) * circumference,
      previous = offset;
    offset += arc;
    return (
      '<circle cx="83" cy="415" r="39" fill="none" stroke="' +
      gradient[i] +
      '" stroke-width="15" stroke-dasharray="' +
      arc +
      " " +
      (circumference - arc) +
      '" stroke-dashoffset="' +
      -previous +
      '" transform="rotate(-90 83 415)"><title>' +
      esc(name) +
      ": " +
      n +
      "</title></circle>" +
      rect(150, 382 + i * 17, 8, 8, gradient[i]) +
      label(165, 390 + i * 17, name + " · " + n, 11)
    );
  })
  .join("");
const iso =
  heading(
    "GitHub activity in 3D",
    start + " to " + end + " · daily contribution calendar"
  ) +
  [...days]
    .sort((a, b) => a.week * 3.25 - a.day * 5.1 - (b.week * 3.25 - b.day * 5.1))
    .map(block)
    .join("") +
  radar +
  label(26, 350, "Repository languages", 14, "#f7eeff") +
  label(26, 363, "Primary language of public, non-fork repos", 11) +
  donut +
  label(396, 423, fmt(sum) + " contributions", 24, "#ffc18c") +
  label(
    396,
    448,
    fmt(account.public_repos) +
      " public repositories · " +
      fmt(account.followers) +
      " followers",
    12
  );
const skyline =
  heading("Contribution skyline", "Weekly totals | " + start + " to " + end) +
  rect(20, 139, 680, 1, "#635170") +
  weeks
    .map((w, i) => {
      const h = Math.max(2, Math.round((w / max) * 75)),
        x = 22 + i * 12.7;
      return (
        rect(x, 139 - h, 8, h, w ? pal[3] : pal[0], 1) +
        rect(x + 6, 139 - h, 2, h, w ? pal[4] : pal[0], 1)
      );
    })
    .join("");
const snake =
  heading(
    "Contribution snake",
    "An animated pass through the same GitHub calendar."
  ) +
  grid +
  '<style>.snake{animation:crawl 12s linear infinite}@keyframes crawl{0%{transform:translate(0,0)}26%{transform:translate(610px,0)}33%{transform:translate(610px,36px)}62%{transform:translate(0,36px)}69%{transform:translate(0,72px)}100%{transform:translate(610px,72px)}}@media(prefers-reduced-motion:reduce){.snake{animation:none}}</style><g class="snake">' +
  rect(19, 61, 32, 11, "#aeebc6", 5) +
  '<circle cx="45" cy="65" r="1.2" fill="#1e1926"/></g>';
const intro = svg(
  "Full-stack engineering · AI and voice · Production systems",
  42,
  '<style>.type{animation:reveal 2s steps(46,end) both}@keyframes reveal{from{transform:scaleX(0)}to{transform:scaleX(1)}}@media(prefers-reduced-motion:reduce){.type{animation:none}}</style><defs><clipPath id="type"><rect class="type" width="410" height="42"/></clipPath></defs><g clip-path="url(#type)">' +
    label(
      15,
      26,
      "Welcome to my GitHub profile. I am Zain Ali.",
      13,
      "#e7cdfb"
    ) +
    "</g>",
  410
);
const dev = svg(
  "Zain Ali · Developer card",
  125,
  heading("Zain Ali", "FULL-STACK ENGINEER  /  ISLAMABAD, PAKISTAN") +
    label(
      20,
      77,
      "Web apps, real-time calling, and applied AI",
      15,
      "#f6effb"
    ) +
    label(
      20,
      102,
      "github.com/zas512  /  zainali-dev.vercel.app",
      11,
      "#beb1ca"
    ),
  450
);
const glyphs = [
  ...page.matchAll(/<img\b[^>]*\bdata-hovercard-type="achievement"[^>]*>/g)
]
  .map(([tag]) => ({
    src: attr(tag, "src"),
    name: attr(tag, "alt")?.replace(/^Achievement: /, ""),
    link: attr(tag, "data-hovercard-url")?.split("/detail")[0]
  }))
  .filter(
    (g) =>
      g.name &&
      g.src?.startsWith("https://github.githubassets.com/assets/") &&
      g.link?.startsWith("/users/" + user + "/achievements/")
  );
const achievements = [...new Map(glyphs.map((g) => [g.name, g])).values()];
if (!achievements.length)
  throw new Error(
    "Public achievements unavailable; leaving existing assets untouched."
  );
const eventNames = {
  PushEvent: "Pushed to",
  PullRequestEvent: "Updated a pull request in",
  PullRequestReviewEvent: "Reviewed a pull request in",
  IssuesEvent: "Updated an issue in",
  ReleaseEvent: "Published a release in",
  CreateEvent: "Created a branch, tag, or repository in"
};
const seen = new Set();
const recent = events
  .filter(
    (e) =>
      e.public &&
      Object.hasOwn(eventNames, e.type) &&
      /^[\w.-]+\/[\w.-]+$/.test(e.repo?.name || "") &&
      /^\d{4}-\d\d-\d\d/.test(e.created_at || "")
  )
  .filter((e) => {
    const key = [e.type, e.repo.name, e.created_at.slice(0, 10)].join("/");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  })
  .slice(0, 5);
const wrap = (name, content) =>
  "<!-- " + name + ":start -->\n" + content + "\n<!-- " + name + ":end -->";
const replace = (m, key, val) => {
  const re = new RegExp(
    "<!-- " + key + ":start -->[\\s\\S]*?<!-- " + key + ":end -->"
  );
  if (!re.test(m)) throw new Error("Missing README section: " + key);
  return m.replace(re, () => wrap(key, val));
};
let md = replace(
  template,
  "recent",
  recent.length === 0
    ? "No recent public development events returned by GitHub."
    : recent
        .map(
          (e) =>
            "- **" +
            e.created_at.slice(0, 10) +
            "** · " +
            eventNames[e.type] +
            " [" +
            e.repo.name +
            "](https://github.com/" +
            e.repo.name +
            ")"
        )
        .join("\n")
);
md = replace(
  md,
  "achievements",
  "<p>\n" +
    achievements
      .map(
        (g) =>
          '  <a href="https://github.com' +
          esc(g.link) +
          '"><img src="' +
          esc(g.src) +
          '" width="64" alt="' +
          esc(g.name) +
          '" /></a>'
      )
      .join("\n") +
    "\n</p>"
);
md = replace(
  md,
  "snapshot",
  "<sub>GitHub data through " +
    end +
    ". Contribution totals reflect the visible profile calendar, not time spent coding.</sub>"
);
const safeTrack = (t) =>
  t &&
  t.name &&
  Array.isArray(t.artists) &&
  /^https:\/\/open\.spotify\.com\/track\/[a-zA-Z0-9]+$/.test(
    t.external_urls?.spotify || ""
  );
const song = (t) =>
  '<a href="' +
  esc(t.external_urls.spotify) +
  '">' +
  esc(t.name) +
  "</a> · " +
  esc(t.artists.map((a) => a.name).join(", "));
if (process.argv.includes("--wakatime")) {
  if (!process.env.WAKATIME_API_KEY)
    throw new Error("Set WAKATIME_API_KEY before using --wakatime.");
  const headers = {
    Authorization:
      "Basic " + Buffer.from(process.env.WAKATIME_API_KEY).toString("base64")
  };
  const waka = await get(
    "https://wakatime.com/api/v1/users/current/stats/last_7_days",
    "json",
    headers
  );
  const data = waka.data;
  if (!data?.human_readable_total)
    throw new Error(
      "WakaTime weekly total missing; leaving existing assets untouched."
    );
  const rows = [
    ["Languages", data.languages],
    ["Editors", data.editors],
    ["Operating systems", data.operating_systems]
  ]
    .map(
      ([title, items]) =>
        "<li><strong>" +
        title +
        ":</strong> " +
        (items || [])
          .slice(0, 3)
          .map((i) => esc(i.name) + " (" + esc(i.text) + ")")
          .join(", ") +
        "</li>"
    )
    .join("");
  md = replace(
    md,
    "wakatime",
    "<p><strong>Last 7 days:</strong> " +
      esc(data.human_readable_total) +
      "</p><ul>" +
      rows +
      "</ul>"
  );
}
if (process.argv.includes("--spotify")) {
  if (!process.env.SPOTIFY_ACCESS_TOKEN)
    throw new Error("Set SPOTIFY_ACCESS_TOKEN before using --spotify.");
  const headers = {
    Authorization: "Bearer " + process.env.SPOTIFY_ACCESS_TOKEN
  };
  const [plays, top] = await Promise.all([
    get(
      "https://api.spotify.com/v1/me/player/recently-played?limit=5",
      "json",
      headers
    ),
    get(
      "https://api.spotify.com/v1/me/top/tracks?limit=3&time_range=short_term",
      "json",
      headers
    )
  ]);
  const last = plays.items?.map((p) => p.track).filter(safeTrack) || [];
  const fav = top.items?.filter(safeTrack) || [];
  const playback = await fetch(
    "https://api.spotify.com/v1/me/player/currently-playing",
    { headers, signal: AbortSignal.timeout(15000) }
  );
  if (!playback.ok)
    throw new Error("Spotify playback: HTTP " + playback.status);
  const current = playback.status === 204 ? null : await playback.json();
  md = replace(
    md,
    "spotify",
    "<p><strong>Playing at refresh:</strong> " +
      (current?.is_playing && safeTrack(current.item)
        ? song(current.item)
        : "No track playing") +
      "</p><p><strong>Recently played:</strong> " +
      (last.map(song).join(" / ") || "None returned") +
      "</p><p><strong>Top tracks:</strong> " +
      (fav.map(song).join(" / ") || "None returned") +
      "</p>"
  );
}
await mkdir(assets, { recursive: true });
const recent30 = days.slice(-30).reduce((n, d) => n + d.count, 0);
const pill = (x, w, name, value) =>
  rect(x, 0, w, 24, "#282030", 5) +
  label(x + 8, 15, name, 10) +
  rect(x + w - 54, 0, 54, 24, "#7349a0", 5) +
  centered(x + w - 27, 15, value, 10, "#fff");
const profileBadges =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 546 24" width="546" height="24" role="img"><title>GitHub account and contribution badges</title>' +
  pill(0, 125, "Joined", account.created_at.slice(0, 4)) +
  pill(132, 126, "Public repos", fmt(account.public_repos)) +
  pill(265, 133, "Last 30 days", fmt(recent30)) +
  pill(405, 141, "Calendar total", fmt(sum)) +
  "</svg>\n";
const languageCard =
  heading("Top languages", "Primary language across public, non-fork repos") +
  langs
    .map(
      ([name, n], i) =>
        label(20, 77 + i * 20, name, 11) +
        rect(
          107,
          68 + i * 20,
          Math.round((157 * n) / (langs[0]?.[1] || 1)),
          8,
          pal[3],
          4
        ) +
        centered(294, 77 + i * 20, n, 11)
    )
    .join("");
const cadence = weeks.map((n, i) => [18 + i * 5.65, 134 - (n / max) * 51]);
const detailCard =
  heading("Profile summary", "@" + user + " on GitHub") +
  label(20, 76, fmt(sum) + " contributions", 19, "#f5eafb") +
  '<polyline points="' +
  cadence.map((p) => p.join(",")).join(" ") +
  '" fill="none" stroke="#ca94ee" stroke-width="1.6"/>' +
  label(
    20,
    157,
    fmt(account.public_repos) +
      " public repos  /  " +
      fmt(account.followers) +
      " followers",
    11
  );
const series = weeks.map((n, i) => [22 + i * 12.85, 193 - (n / max) * 113]);
const graph =
  heading("Contribution activity", "Weekly totals | " + start + " to " + end) +
  '<defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#d765b9" stop-opacity=".55"/><stop offset="1" stop-color="#d765b9" stop-opacity=".04"/></linearGradient></defs>' +
  [80, 118, 155, 193].map((y) => rect(22, y, 676, 1, "#362741", 0)).join("") +
  '<polygon fill="url(#area)" points="22,193 ' +
  series.map((p) => p.join(",")).join(" ") +
  " " +
  series.at(-1)[0] +
  ',193"/>' +
  '<polyline fill="none" stroke="#e796d4" stroke-width="2" points="' +
  series.map((p) => p.join(",")).join(" ") +
  '"/>' +
  label(22, 216, start, 10) +
  centered(664, 216, end, 10);
const files = {
  "typing.svg": intro,
  "profile-badges.svg": profileBadges,
  "top-languages.svg": svg("Top languages", 175, languageCard, 320),
  "profile-details.svg": svg("GitHub profile summary", 175, detailCard, 320),
  "activity-graph.svg": svg("Weekly GitHub contribution activity", 228, graph),
  "github-stats.svg": svg(
    "GitHub total contributions, current streak and longest streak",
    175,
    stats,
    320
  ),
  "devcard.svg": dev,
  "contribution-3d.svg": svg(
    "3D GitHub calendar, primary repository languages and recent public event mix",
    480,
    iso
  ),
  "skyline.svg": svg("Weekly GitHub contribution skyline", 158, skyline),
  "contribution-snake.svg": svg(
    "Animated GitHub contribution calendar",
    160,
    snake
  )
};
await Promise.all(
  Object.entries(files).map(([name, body]) =>
    writeFile(resolve(assets, name), body)
  )
);
await writeFile(resolve(root, "README.md"), md.replace(/\r\n/g, "\n"));
console.log(
  "Refreshed " +
    days.length +
    " calendar days, " +
    achievements.length +
    " achievements, " +
    recent.length +
    " public events, and " +
    Object.keys(files).length +
    " SVGs."
);
