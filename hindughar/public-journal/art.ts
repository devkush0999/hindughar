// Original riverside illustration. Fixed seed keeps rebuilds identical.
let seed = 715;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const times = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
const group = (x: number, y: number, s: number, content: string) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${content}</g>`;
const path = (fill: string, d: string) => `<path fill="${fill}" d="${d}"/>`;
const rect = (fill: string, x: number, y: number, w: number, h: number) =>
  `<rect fill="${fill}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const deep = "#592039",
  wine = "#812d3e",
  red = "#b94c35",
  rust = "#d96736",
  sun = "#ffb657",
  light = "#ffdf91";
function shrine(x: number, y: number, s: number) {
  return group(
    x,
    y,
    s,
    `
 <path stroke="${deep}" stroke-width="2.4" d="M0-301V-243"/>
 ${path("#e84812", "M1-298c24-13 38 11 72 2l-22 10 14 10c-30 7-45-14-64 0Z")}
 ${path(deep, "M-10-235q0-10 10-12q-6-7 0-15q6 8 1 15q10 2 10 12Z")}
 ${times(3, (i) => rect(i === 1 ? sun : deep, -12 - i * 4, -236 + i * 5, 24 + i * 8, 5))}
 ${path(wine, "M-54-65Q-45-170-11-221H11Q45-170 54-65Z")}
 ${path(rust, "M-51-65Q-45-170-11-221H1L16-65Z")}
 ${times(21, (i) => {
   const w = Math.round(12 + i * 2.8 - i * i * 0.043);
   return (
     rect(i % 2 ? deep : red, -w, -219 + 7 * i, 2 * w, 3) +
     rect(sun, -w, -218 + 7 * i, w * 0.59, 1.8)
   );
 })}
 ${path(deep, "M-22-70L-4-222H4L22-70Z")}${path(sun, "M-17-70L-3-222H2L13-70Z")}
 ${times(14, (i) => rect(red, -3 - i * 0.94, -205 + i * 10, 5 + i * 1.7, 3))}
 ${times(4, (i) => rect([deep, sun, red, deep][i], -55 - i * 3, -75 + i * 4, 110 + i * 6, 4))}
 ${rect(rust, -52, -59, 104, 59)}${rect(wine, 10, -59, 42, 59)}
 ${times(5, (i) => group(i * 21 - 42, 0, 1, path(i < 3 ? deep : "#471c31", "M-8 0v-34q0-9 8-13 8 4 8 13V0Z") + rect(i < 3 ? light : rust, -10, -53, 2, 53)))}
 ${rect(deep, -60, -6, 120, 8)}`,
  );
}
function pavilion(x: number, y: number, s: number) {
  return group(
    x,
    y,
    s,
    path(wine, "M-34-37L-9-63h18l25 26z") +
      path(sun, "M-34-37L-9-63h10l-9 26z") +
      rect(deep, -37, -39, 74, 5) +
      rect(red, -31, -34, 62, 34) +
      times(3, (i) =>
        group(
          i * 20 - 20,
          0,
          1,
          path(deep, "M-8 0V-17q0-9 8-12 8 3 8 12V0Z") +
            rect(light, -10, -34, 2, 34),
        ),
      ) +
      path(deep, "M-7-61L0-82 7-61Z"),
  );
}
function trees(x: number, y: number, size: number, fill: string) {
  return group(
    x,
    y,
    size,
    times(42, () => {
      const x = rand() * 132 - 66;
      return `<circle fill="${fill}" cx="${x}" cy="${Math.abs(x) * 0.28 - rand() * 28}" r="${rand() * 16 + 7}"/>`;
    }) + rect(fill, -67, 4, 134, 29),
  );
}
function bell(x: number, h: number, s: number) {
  return group(
    x,
    0,
    s,
    `<path stroke="${wine}" stroke-width="2" d="M0 0V${h}"/>` +
      times(Math.floor(h / 9), (i) => rect("#dc9147", -2, i * 9, 4, 5)) +
      group(
        0,
        h,
        1,
        path(wine, "M-21 40q8-5 8-17t9-12Q-9 1 0 0q9 1 4 11 9 0 9 12t8 17Z") +
          path(sun, "M-16 37q7-5 7-15t8-10l-3 25Z") +
          rect(rust, -14, 26, 28, 3) +
          rect(deep, -21, 39, 42, 3) +
          '<circle cy="44" r="4" fill="#8c3d32"/>',
      ),
  );
}
const steps = times(
  11,
  (i) =>
    rect(i % 2 ? deep : rust, 450 - i * 9, 435 + i * 4, 580, 4) +
    rect(i % 2 ? red : light, 394 - i * 9, 435 + i * 4, 114, 4),
);
export const scene = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 650" preserveAspectRatio="xMidYMax meet">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#ffbb78"/><stop offset=".68" stop-color="#fff0ad"/><stop offset="1" stop-color="#fc9049"/></linearGradient>
<linearGradient id="river" x2="0" y2="1"><stop stop-color="#ffcb75"/><stop offset="1" stop-color="#ec8564"/></linearGradient>
<linearGradient id="shade"><stop stop-color="#fffbf2"/><stop offset=".38" stop-color="#fffbf2" stop-opacity=".12"/><stop offset=".69" stop-color="#fffbf2" stop-opacity="0"/></linearGradient>
<radialGradient id="glow"><stop stop-color="#fffbd0"/><stop offset="1" stop-color="#ffce70" stop-opacity="0"/></radialGradient></defs>
${rect("url(#sky)", 0, 0, 1000, 650)}
<circle cx="420" cy="316" r="310" fill="url(#glow)"/><circle cx="420" cy="316" r="101" fill="#fffaCE"/>
${times(28, () => group(rand() * 960, 90 + rand() * 280, rand() + 0.3, '<ellipse rx="78" ry="2.1" fill="#fff7c2" opacity=".52"/>'))}
${times(28, (i) => group(i * 38, 355 + rand() * 66, 0.54 + rand() * 0.7, path("#efaa61", "M-28 99V0h13Q-13-35 0-49Q13-35 15 0h13v99Z")))}
${times(12, (i) => trees(i * 94, 411 + rand() * 15, 0.9, "#dd8146"))}
${rect("url(#river)", 0, 438, 1000, 212)}
${times(115, () => {
  let y = rand() * 210;
  return rect(
    "#ffef9f",
    420 + (rand() - 0.6) * (75 + y * 0.7),
    438 + y,
    rand() * 59,
    rand() * 4,
  );
})}
${path("#cc6256", "M470 475H1000V650H710l14-21-146-12 73-23-154-34 32-33-107-24Z")}
${times(195, () => rect(rand() > 0.4 ? "#fed78a" : "#ea9362", rand() * 1000, 445 + rand() * 200, rand() * 67, rand() * 3))}
${trees(535, 414, 0.8, red)}${trees(928, 366, 1.8, wine)}
${shrine(840, 411, 0.97)}${shrine(560, 420, 0.81)}${shrine(703, 413, 1.25)}
${rect(wine, 509, 408, 491, 39)}${pavilion(485, 435, 1.03)}${pavilion(605, 435, 1.56)}${pavilion(783, 435, 1.42)}${pavilion(919, 435, 1.09)}
${steps}
${trees(1010, 400, 1.14, deep)}
${times(7, (i) => group(268 + i * 37, 167 + Math.sin(i * 2) * 32 + i * 4, rand() * 0.7 + 0.54, path(wine, "M-15 0Q-8-3 0 4Q8-6 16-5Q5-1 0 9Q-5 2-15 0")))}
${group(335, 548, 0.95, path(deep, "M-68-16Q-10 3 68-19L43 0h-82Z") + rect(red, -34, 3, 87, 2) + path(deep, "M-9-4q-3-16 6-24h7l9 22Z") + '<circle cy="-33" r="6" fill="#592039"/><path stroke="#592039" stroke-width="3" d="M-10-27L31 10"/>')}
${bell(851, 89, 0.78)}${bell(915, 100, 1.08)}${bell(971, 73, 0.81)}
${path(deep, "M688 650Q803 583 1000 554V650Z")}${trees(987, 593, 1.6, deep)}
${times(13, (i) => group(776 + rand() * 224, 610 + rand() * 40, 0.45 + rand() * 0.7, path("#d96029", "M-18 0H18Q10 15 0 15Q-12 15-18 0Z") + path("#fff1a0", "M0 0Q-9-5 1-21Q9-3 0 0Z")))}
${rect("url(#shade)", 0, 0, 1000, 650)}</svg>`;
