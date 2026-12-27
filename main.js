"use strict";

/* ============================================================
   YOUR PICTURES
   To use your own photo, put it in an "images" folder beside
   index.html and set photo, e.g.  photo: "images/family.jpg"
   Leave photo as "" to keep the illustration.
   ============================================================ */

// Small drawing helpers for the illustrations (240 × 180 canvas)
const R = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const P = (d, f, s = "none", w = 0) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T = (x, y, text, size, f = "#11576b") => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold">${text}</text>`;
const scene = (top, bottom, body, id) =>
  `<svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>${R(0, 0, 240, 180, `url(#${id})`)}${body}</svg>`;
const person = (x, y, s, shirt) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${C(0, 0, 13, "#c98e62")}${P("M-13-2Q-12-18 0-16Q14-17 13 0Q4-10-13-2Z", "#2f2320")}${P("M-18 52V30Q-18 16 0 16T18 30V52Z", shirt)}${P("M-5 4Q0 8 5 4", "none", "#5a3425", 2)}</g>`;
const heart = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8C-22-8-10-24 0-12C10-24 22-8 0 8Z" fill="${f}"/>`;

const items = [
  {
    title: "Ipon 2027",
    about: "This is my savings goal for the year. Ipon means setting money aside on purpose, so there is something ready for needs, emergencies and future plans.",
    how: "Save a set amount regularly, track it, and think twice before spending on wants.",
    photo: "", x: 45, y: 40, w: 300, r: -7,
    prayer: "Lord, teach me to save with discipline and to be a faithful steward. I am building my ipon one peso at a time.",
    verse: "“Commit thy works unto the Lord, and thy thoughts shall be established.” — Proverbs 16:3",
    art: () => scene("#e6fbfd", "#a8e4ec",
      R(20, 90, 110, 52, "#e8b04a", 5) + R(32, 72, 110, 52, "#7cc7a1", 5) + R(44, 54, 110, 52, "#8fb4e8", 5) + C(99, 80, 17, "#fff") + T(99, 88, "₱", 24) +
      R(160, 66, 62, 86, "rgba(255,255,255,.75)", 14) + R(166, 54, 50, 14, "#9aaab4", 4) + C(178, 134, 11, "#f4c542") + C(200, 138, 11, "#f4c542") + C(190, 120, 11, "#f4c542") + T(191, 98, "IPON", 16) +
      R(22, 154, 196, 12, "#fff", 6) + R(22, 154, 140, 12, "#e2a62c", 6), "g0")
  },
  {
    title: "Family Health",
    about: "This frame is for my family's health, safety and time together. They are one of the biggest reasons I keep going.",
    how: "Pray for them daily, make time for them, and encourage healthy habits at home.",
    photo: "", x: 390, y: 30, w: 300, r: 4,
    prayer: "Father, cover my family with Your protection. Keep us healthy, close, and full of love.",
    verse: "“As for me and my house, we will serve the Lord.” — Joshua 24:15",
    art: () => scene("#bdeaf7", "#fdf3d6",
      C(200, 32, 20, "#ffd86b") + P("M0 140Q60 110 130 135T240 128V180H0Z", "#8fd3a7") +
      person(62, 82, 1.45, "#1b8fa8") + person(130, 88, 1.35, "#f08a8a") + person(182, 108, 1, "#f4c542") + person(98, 112, .9, "#7b9fe0") + heart(122, 40, 1.3, "#ef6f86"), "g1")
  },
  {
    title: "Thesis Completed",
    about: "A thesis is a research study that shows what we have learned. This goal is to finish ours well and defend it with confidence.",
    how: "Work in small steps with my group, meet deadlines, welcome feedback and practice for the defense.",
    photo: "", x: 915, y: 40, w: 300, r: -4,
    prayer: "Lord, give me and my group clear minds, patience, and courage to finish our research and defend it well.",
    verse: "“I can do all things through Christ which strengtheneth me.” — Philippians 4:13",
    art: () => scene("#d9f8fb", "#b8dcef",
      R(0, 138, 240, 42, "#c9a27a") + R(82, 56, 128, 82, "#34495e", 7) + R(89, 63, 114, 68, "#fff") + R(68, 138, 156, 10, "#9aaab4", 4) +
      T(146, 84, "DEFENSE", 14) + R(104, 94, 84, 5, "#3fc1d4") + R(104, 105, 68, 5, "#c5d4da") + R(104, 116, 76, 5, "#c5d4da") +
      `<g transform="rotate(-9 45 100)">${R(16, 62, 56, 76, "#fff", 3)}${R(24, 74, 40, 5, "#11576b")}${R(24, 88, 40, 3, "#9aaab4")}${R(24, 97, 34, 3, "#9aaab4")}${R(24, 106, 40, 3, "#9aaab4")}</g>` +
      C(206, 34, 20, "#e2a62c") + P("M196 34l7 8 13-15", "none", "#fff", 5), "g2")
  },
  {
    title: "Latin Honors",
    about: "Latin honors recognize outstanding grades at graduation, usually as Cum Laude, Magna Cum Laude or Summa Cum Laude. Each school sets its own requirements.",
    how: "Know my school's requirements, protect my grades and give every subject my best.",
    photo: "", x: 1245, y: 35, w: 305, r: 6,
    prayer: "I offer my studies to You, Lord. May my hard work bloom into honors that give You glory and make my family proud.",
    verse: "“Whatsoever ye do, do it heartily, as to the Lord.” — Colossians 3:23",
    art: () => scene("#cfeefa", "#fff0c9",
      person(120, 70, 1.9, "#1c3550") + P("M70 46L120 24L170 46L120 66Z", "#14283c") + P("M162 49V88", "none", "#f4c542", 4) + C(162, 92, 6, "#f4c542") +
      P("M104 108L120 138L136 108", "none", "#e2a62c", 6) + C(120, 144, 14, "#f4c542") + T(120, 150, "★", 17, "#fff") +
      R(176, 122, 54, 20, "#fffbea", 8) + R(197, 120, 9, 24, "#ef6f86") + T(42, 92, "✦", 30, "#e2a62c") + T(202, 40, "✦", 24, "#e2a62c"), "g3")
  },
  {
    title: "Cell Group Restoration",
    about: "A cell group is a small group that meets to pray, study the Bible and care for one another. This goal is to be whole and close again.",
    how: "Pray for each member, reach out, invite gently and show up faithfully.",
    photo: "", x: 20, y: 385, w: 345, r: 5,
    prayer: "Father, gather us again. Restore our cell group, heal what was broken, and set our hearts on fire for You.",
    verse: "“Where two or three are gathered together in my name, there am I in the midst of them.” — Matthew 18:20",
    art: () => scene("#ffe9b8", "#9fdbe6",
      C(120, 52, 44, "rgba(255,255,255,.7)") + R(114, 20, 12, 60, "#b58620", 3) + R(98, 36, 44, 12, "#b58620", 3) +
      person(40, 108, 1.15, "#1b8fa8") + person(93, 96, 1.15, "#f08a8a") + person(148, 96, 1.15, "#7b9fe0") + person(201, 108, 1.15, "#67b98a") +
      R(88, 154, 64, 18, "#8a5a3c", 3) + P("M92 156Q106 148 120 157Q134 148 148 156V166Q134 160 120 168Q106 160 92 166Z", "#fff"), "g4")
  },
  {
    title: "God First",
    about: "This is the foundation of the whole board: putting my relationship with God above every other plan.",
    how: "Begin the day in prayer, read the Bible, worship and trust His timing.",
    photo: "", x: 1235, y: 380, w: 340, r: -5,
    prayer: "Lord, be first in my mornings, my plans, and my heart. Draw me closer to You every day of 2027.",
    verse: "“Seek ye first the kingdom of God, and his righteousness.” — Matthew 6:33",
    art: () => scene("#8fd3ee", "#fff2cc",
      P("M120 0L40 180H80ZM120 0L160 180H200ZM120 0L108 180H132Z", "rgba(255,255,255,.45)") +
      R(111, 16, 18, 94, "#8a5a3c", 3) + R(83, 40, 74, 17, "#8a5a3c", 3) +
      P("M24 126Q74 102 120 130Q166 102 216 126V166Q166 146 120 172Q74 146 24 166Z", "#11576b") +
      P("M32 120Q76 100 118 128V162Q76 138 32 156ZM208 120Q164 100 122 128V162Q164 138 208 156Z", "#fff") +
      P("M46 130Q74 120 104 136M46 143Q74 133 104 149M136 136Q164 120 194 130M136 149Q164 133 194 143", "none", "#9aaab4", 2.5), "g5")
  },
  {
    title: "Academic Excellence",
    about: "This is about learning well, not only getting high grades, especially in programming and my other studies.",
    how: "Keep a study schedule, practice coding often, ask questions and rest properly.",
    photo: "", x: 40, y: 760, w: 330, r: -4,
    prayer: "Grant me focus and wisdom. May every study session and every line of code grow my skill.",
    verse: "“If any of you lack wisdom, let him ask of God.” — James 1:5",
    art: () => scene("#d6f6fa", "#aacde8",
      R(26, 26, 150, 108, "#16323f", 9) + R(36, 38, 46, 6, "#3fc1d4") + R(48, 52, 80, 6, "#f4d584") + R(48, 66, 58, 6, "#f08a8a") + R(60, 80, 74, 6, "#8fe0b0") + R(48, 94, 40, 6, "#3fc1d4") + R(36, 108, 52, 6, "#f4d584") +
      R(88, 134, 26, 18, "#9aaab4") + R(62, 150, 78, 8, "#9aaab4", 4) +
      C(204, 58, 28, "#fff") + T(204, 68, "A+", 27, "#e2645a") + R(174, 140, 54, 13, "#f08a8a", 2) + R(170, 154, 60, 13, "#3fc1d4", 2) + R(0, 167, 240, 13, "#c9a27a"), "g6")
  },
  {
    title: "Becoming My Best",
    about: "This frame stands for personal growth: confidence, discipline and self-love.",
    how: "Keep small promises to myself, speak to myself kindly and learn from mistakes.",
    photo: "", x: 395, y: 880, w: 290, r: 5,
    prayer: "I am fearfully and wonderfully made. I choose confidence, discipline, and kindness toward myself.",
    verse: "“I am fearfully and wonderfully made.” — Psalm 139:14",
    art: () => scene("#ffd9e3", "#c9f4f8",
      C(120, 62, 40, "#ffe39a") + P("M0 180L70 112L112 140L168 78L240 150V180Z", "#3f9fb4") + P("M168 78V42", "none", "#8a5a3c", 4) + P("M170 42L204 52L170 64Z", "#ef6f86") +
      person(84, 92, .95, "#7b5fc0") + heart(46, 48, 1.2, "#ef6f86") + T(202, 112, "✦", 26, "#fff"), "g7")
  },
  {
    title: "IT Career",
    about: "This is my hope for a career in technology and software development, leading to good opportunities and financial independence.",
    how: "Build projects, create a portfolio, learn new skills and look for internships or job openings.",
    photo: "", x: 715, y: 865, w: 320, r: -3,
    prayer: "Lord, open the right doors in tech. Let me build software that helps people and provides for my future.",
    verse: "“For I know the thoughts that I think toward you… thoughts of peace.” — Jeremiah 29:11",
    art: () => scene("#1b6f86", "#3fc1d4",
      R(38, 30, 164, 104, "#fff", 9) + R(38, 30, 164, 18, "#dfe7ec", 8) + C(50, 39, 4, "#ef6f86") + C(63, 39, 4, "#f4c542") + C(76, 39, 4, "#67b98a") +
      T(120, 96, "&lt;/&gt;", 40) + R(70, 110, 100, 7, "#c9f4f8", 3) + P("M20 138H220L206 152H34Z", "#dfe7ec") +
      R(160, 126, 62, 42, "#8a5a3c", 6) + P("M178 126v-9h26v9", "none", "#8a5a3c", 5) + R(184, 140, 14, 9, "#f4c542", 2), "g8")
  },
  {
    title: "Healthy & Whole",
    about: "Wellness means caring for the body and the mind: movement, good food, rest and peace.",
    how: "Move regularly, eat balanced meals, sleep enough and make time to recharge.",
    photo: "", x: 1060, y: 880, w: 290, r: 6,
    prayer: "Help me care for the body and mind You gave me, with movement, nourishing food, rest, and peace.",
    verse: "“I will both lay me down in peace, and sleep.” — Psalm 4:8",
    art: () => scene("#e4fbe9", "#b9ebee",
      C(62, 112, 40, "#fff") + C(62, 112, 30, "#8fd3a7") + C(50, 102, 11, "#ef6f86") + C(74, 120, 11, "#f4a142") + C(73, 98, 9, "#f4d584") +
      P("M150 40v30M186 40v30M150 55h36M140 44v22M196 44v22", "none", "#11576b", 8) +
      R(150, 96, 38, 66, "#3fc1d4", 10) + R(160, 84, 18, 14, "#11576b", 3) + P("M20 44h22l8-16 12 32 9-16h24", "none", "#ef6f86", 4), "g9")
  },
  {
    title: "Travel & Memories",
    about: "This frame is for seeing beautiful places and making memories with the people I love.",
    how: "Set aside a travel fund, plan ahead and enjoy each moment.",
    photo: "", x: 1260, y: 750, w: 310, r: -6,
    prayer: "Lord, bless my journeys. Let me see the beauty You made and come home with joyful memories.",
    verse: "“The Lord shall preserve thy going out and thy coming in.” — Psalm 121:8",
    art: () => scene("#7fd0f0", "#fde9c4",
      C(190, 42, 22, "#ffd86b") + R(0, 100, 240, 46, "#2aa7bd") + P("M0 136Q80 118 150 142T240 138V180H0Z", "#f6dca6") +
      P("M58 156Q70 108 62 72", "none", "#8a5a3c", 8) + P("M62 72Q30 56 14 82Q40 70 62 72Q42 36 16 42Q48 46 62 72Q76 34 108 40Q78 50 62 72Q96 58 110 86Q88 70 62 72", "#3a9d6e") +
      P("M108 42l38-8-14-18 9-2 27 15 20-4q10 3-2 9l-21 6-17 23-8 1 6-20-24 6z", "#fff"), "g10")
  },
  {
    title: "Answered Prayers",
    about: "This stands for the blessings and breakthroughs I am trusting God for, including peace, happiness and restoration.",
    how: "Keep praying, write down my requests, and give thanks as each one is answered.",
    photo: "", x: 712, y: 40, w: 180, r: 3,
    prayer: "Thank You in advance, Lord, for breakthroughs, restoration, peace, and happiness in Your perfect timing.",
    verse: "“All things, whatsoever ye shall ask in prayer, believing, ye shall receive.” — Matthew 21:22",
    art: () => scene("#c9b8f0", "#ffe6b0",
      P("M0 150Q120 40 240 150", "none", "#ef8f9f", 9) + P("M12 154Q120 58 228 154", "none", "#f4d584", 9) + P("M24 158Q120 76 216 158", "none", "#7fd0d8", 9) +
      P("M88 70Q104 36 122 64Q130 40 164 34Q156 70 134 78Q146 92 172 88Q148 112 118 96L96 104L102 90Q84 88 76 72Z", "#fff") + C(92, 75, 3, "#11576b") +
      heart(52, 56, .9, "#ef6f86") + T(200, 70, "✦", 30, "#fff") + T(120, 160, "Amen", 24), "g11")
  }
];

const phrases = [
  ["Ipon 2027", 60, 318, -5, "gold"], ["Financial Abundance", 205, 345, 3, "torn"], ["Healthy Family", 465, 310, -3, "aqua"],
  ["Thesis Completed", 955, 310, 4, "gold"], ["Latin Honors", 1285, 322, -4, "torn"], ["Cell Group Restoration", 70, 708, -4, "aqua"],
  ["Academic Excellence", 85, 1125, 3, "torn"], ["God First", 1385, 695, 5, "gold"], ["Answered Prayers", 700, 288, -2, "torn"],
  ["Financial Freedom", 376, 752, -4, "gold wrap"], ["Stronger Faith", 1083, 488, 4, "aqua wrap"], ["Successful Future", 725, 1140, -2, "torn"],
  ["Healing and Restoration", 378, 488, -4, "torn wrap"], ["Peace and Happiness", 1083, 730, -3, "gold wrap"], ["Blessed Beyond Measure", 376, 838, 3, "aqua wrap"],
  ["God's Perfect Timing", 1070, 838, -3, "torn wrap"], ["Dreams Come True", 1345, 1100, 4, "aqua"], ["2027 Is My Year", 1080, 1140, -4, "gold"]
];

/* ---------- Build the collage ---------- */
const $ = (id) => document.getElementById(id);
const decor = $("decor"), photos = $("photos");

function add(cls, x, y, html = "", r = 0, extra = {}) {
  const el = document.createElement("div");
  el.className = cls;
  el.innerHTML = html;
  Object.assign(el.style, { left: x + "px", top: y + "px" }, extra);
  el.style.setProperty("--r", r + "deg");
  decor.appendChild(el);
  return el;
}

const butterfly = (color = "#2f9fd6") =>
  `<svg viewBox="0 0 60 48" width="1em"><g fill="${color}" stroke="#fff" stroke-width="1.5"><path d="M29 24C20-4-4 2 4 18Q8 27 29 26ZM31 24C40-4 64 2 56 18Q52 27 31 26Z"/><path d="M29 26C10 24 6 46 19 45Q27 43 29 28ZM31 26C50 24 54 46 41 45Q33 43 31 28Z"/></g><rect x="28.5" y="14" width="3" height="28" rx="1.5" fill="#11576b"/></svg>`;

[[120, 330], [640, 60], [1180, 580], [330, 1000]].forEach(([x, y], i) => add("cloud", x, y, "", 0, { animationDelay: -i * 3 + "s" }));

[["Pray first,<br>then plan. ♡", 376, 398, -5], ["Discipline<br>today, freedom<br>tomorrow.", 376, 618, 3],
 ["Trust the<br>process ✨", 1074, 405, 4], ["Salamat, Lord,<br>for what's<br>coming!", 1074, 582, -3]]
  .forEach(([t, x, y, r]) => add("note", x, y, t, r));

phrases.forEach(([t, x, y, r, style]) => add("phrase " + style, x, y, t, r));

// Butterflies, hearts, doves, crosses, ribbons
[[345, 130, -15], [1205, 250, 18], [1185, 790, -20], [690, 1075, 12]]
  .forEach(([x, y, r]) => add("sticker", x, y, butterfly(), r, { fontSize: "54px" }));
[["💙", 355, 240, -10, 38], ["🤍", 1050, 860, 12, 40], ["💙", 1210, 560, 8, 34], ["🕊️", 530, 365, -8, 66], ["🕊️", 990, 365, 8, 58],
 ["🎀", 1530, 15, 14, 52], ["🎀", 15, 12, -18, 52], ["🤍", 660, 250, 6, 32], ["☁️", 1205, 100, 0, 46]]
  .forEach(([c, x, y, r, s]) => add("sticker", x, y, c, r, { fontSize: s + "px" }));
[[505, 690], [885, 240], [1545, 660], [380, 1130]].forEach(([x, y]) =>
  add("sticker", x, y, `<svg width="34" height="48" viewBox="0 0 34 48"><path d="M13 0h8v13h13v8H21v27h-8V21H0v-8h13Z" fill="#e2b13c" stroke="#fff" stroke-width="2"/></svg>`));

// Sparkles at fixed, spread-out positions
for (let i = 0; i < 46; i++) {
  add("spark", (i * 373 + 60) % 1570, (i * 241 + 30) % 1170, i % 3 ? "✦" : "✧", 0,
    { fontSize: 16 + (i % 5) * 6 + "px", animationDelay: -(i % 9) * .3 + "s" });
}

const artFor = (item) => item.photo ? `<img src="${item.photo}" alt="${item.title}">` : item.art();

items.forEach((item, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "photo";
  b.dataset.i = i;
  b.setAttribute("aria-label", "Enlarge: " + item.title);
  Object.assign(b.style, { left: item.x + "px", top: item.y + "px", width: item.w + "px" });
  b.style.setProperty("--r", item.r + "deg");
  b.style.setProperty("--t", 5 + (i % 4) + "s");
  b.style.setProperty("--d", -i * .7 + "s");
  b.innerHTML = `<i class="tape"></i>${artFor(item)}<span>${item.title}</span>`;
  photos.appendChild(b);
});

// Butterflies flying across the screen
for (let i = 0; i < 5; i++) {
  const f = document.createElement("div");
  f.className = "fly";
  f.style.top = 12 + i * 17 + "%";
  f.style.setProperty("--t", 18 + i * 4 + "s");
  f.style.setProperty("--d", -i * 5 + "s");
  f.style.setProperty("--s", 24 + (i % 3) * 8 + "px");
  f.innerHTML = butterfly(i % 2 ? "#67c9e8" : "#2f86d6");
  $("butterflies").appendChild(f);
}

/* ---------- Envelopes, letter and verse ---------- */
// King James Version
const verses = [
  ["The Lord bless thee, and keep thee.", "Numbers 6:24"],
  ["For with God nothing shall be impossible.", "Luke 1:37"],
  ["I can do all things through Christ which strengtheneth me.", "Philippians 4:13"],
  ["Commit thy works unto the Lord, and thy thoughts shall be established.", "Proverbs 16:3"],
  ["Trust in the Lord with all thine heart; and lean not unto thine own understanding.", "Proverbs 3:5"],
  ["The Lord is my shepherd; I shall not want.", "Psalm 23:1"],
  ["Be still, and know that I am God.", "Psalm 46:10"],
  ["God is our refuge and strength, a very present help in trouble.", "Psalm 46:1"],
  ["This is the day which the Lord hath made; we will rejoice and be glad in it.", "Psalm 118:24"],
  ["Delight thyself also in the Lord; and he shall give thee the desires of thine heart.", "Psalm 37:4"],
  ["Thy word is a lamp unto my feet, and a light unto my path.", "Psalm 119:105"],
  ["Weeping may endure for a night, but joy cometh in the morning.", "Psalm 30:5"],
  ["Casting all your care upon him; for he careth for you.", "1 Peter 5:7"],
  ["Fear thou not; for I am with thee.", "Isaiah 41:10"],
  ["They that wait upon the Lord shall renew their strength.", "Isaiah 40:31"],
  ["Behold, I will do a new thing; now it shall spring forth.", "Isaiah 43:19"],
  ["His compassions fail not. They are new every morning: great is thy faithfulness.", "Lamentations 3:22-23"],
  ["My grace is sufficient for thee.", "2 Corinthians 12:9"],
  ["Therefore, if anyone is in Christ, he is a new creation. The old has gone; the new has come.", "2 Corinthians 5:17"],
  ["All things work together for good to them that love God.", "Romans 8:28"],
  ["Rejoice always. Pray without ceasing.", "1 Thessalonians 5:16-17"],
  ["Be strong and courageous. Do not be afraid", "Joshua 1:9"],
  ["Come unto me, all ye that labour and are heavy laden, and I will give you rest.", "Matthew 11:28"],
  ["Let all your things be done with charity.", "1 Corinthians 16:14"]
];

// A random verse for each visitor; the same person keeps their verse on revisits
function myVerse() {
  let n = -1;
  try { n = Number(localStorage.getItem("mensaheraVerse") ?? -1); } catch (e) {}
  if (!verses[n]) {
    n = Math.floor(Math.random() * verses.length);
    try { localStorage.setItem("mensaheraVerse", n); } catch (e) {}
  }
  return verses[n];
}
const [verse, ref] = myVerse();
$("verseText").textContent = "“" + verse + "”";
$("verseRef").textContent = "— " + ref;

function show(id) {
  ["screen1", "screen2", "screen3"].forEach((s) => ($(s).hidden = s !== id));
  if (id) $(id).scrollTop = 0;
}

let opening = null;
$("envelope1").addEventListener("click", () => {
  if (opening) return;
  $("envelope1").classList.add("open");
  opening = setTimeout(() => {
    show("screen2");
    $("letterTitle").focus({ preventScroll: true });
  }, 1700);
});

// YES moves around the envelope; the third click opens the board
const spots = [["50%", "88%", 0], ["80%", "13%", 10], ["18%", "50%", -10]];
let clicks = 0;

function placeYes() {
  const [left, top, turn] = spots[clicks];
  Object.assign($("yesBtn").style, { left, top, rotate: turn + "deg" });
  $("yesHint").textContent = ["Tap YES", "Oops, it moved! Tap it again ♡", "One last time!"][clicks];
}

$("thanksBtn").addEventListener("click", () => { clicks = 0; placeYes(); show("screen3"); });

$("yesBtn").addEventListener("click", () => {
  if (++clicks < spots.length) return placeYes();
  clicks = 0;
  show(null);
  $("app").hidden = false;
  fit();
});

$("replayBtn").addEventListener("click", () => {
  clearTimeout(opening);
  opening = null;
  $("envelope1").classList.remove("open");
  $("app").hidden = true;
  show("screen1");
  $("envelope1").focus();
});

/* ---------- Zoom and pan ---------- */
const viewport = $("viewport"), stage = $("stage");
const W = 1600, H = 1200, MAX = 3;
let scale = 1, tx = 0, ty = 0, minScale = .2, par = { x: 0, y: 0 };

function render(smooth = false) {
  const vw = viewport.clientWidth, vh = viewport.clientHeight;
  const w = W * scale, h = H * scale;
  // Centre when smaller than the screen; otherwise do not let it leave the screen
  tx = w <= vw ? (vw - w) / 2 : Math.min(40, Math.max(vw - w - 40, tx));
  ty = h <= vh ? (vh - h) / 2 : Math.min(80, Math.max(vh - h - 80, ty));
  stage.classList.toggle("smooth", smooth);
  stage.style.transform = `translate(${tx + par.x}px, ${ty + par.y}px) scale(${scale})`;
}

function fit() {
  minScale = Math.min(viewport.clientWidth / W, (viewport.clientHeight - 70) / H) * .98;
  scale = minScale;
  tx = ty = 0;
  render();
  ty -= 30; // leave room for the controls
  stage.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
}

function zoomAt(factor, cx = viewport.clientWidth / 2, cy = viewport.clientHeight / 2, smooth = false) {
  const next = Math.min(MAX, Math.max(minScale, scale * factor));
  tx = cx - (cx - tx) * (next / scale);
  ty = cy - (cy - ty) * (next / scale);
  scale = next;
  render(smooth);
}

$("zoomIn").addEventListener("click", () => zoomAt(1.35, undefined, undefined, true));
$("zoomOut").addEventListener("click", () => zoomAt(1 / 1.35, undefined, undefined, true));
$("zoomFit").addEventListener("click", fit);
addEventListener("resize", () => { if (!$("app").hidden) fit(); });

viewport.addEventListener("wheel", (e) => {
  e.preventDefault();
  zoomAt(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY);
}, { passive: false });

// Drag to move, pinch to zoom. A tap that did not move opens the picture.
const pointers = new Map();
let moved = 0, pinch = 0, tapped = null;

viewport.addEventListener("pointerdown", (e) => {
  if (e.button > 0) return;
  if (pointers.size === 0) { moved = 0; tapped = e.target.closest(".photo"); }
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  viewport.setPointerCapture(e.pointerId);
});

viewport.addEventListener("pointermove", (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX;
  p.y = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  if (pointers.size === 1) {
    tx += dx;
    ty += dy;
    viewport.classList.add("dragging");
    render();
  } else if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch) zoomAt(dist / pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
    pinch = dist;
    moved += 100; // a pinch is never a tap
  }
});

function release(e) {
  if (!pointers.delete(e.pointerId)) return;
  pinch = 0;
  viewport.classList.remove("dragging");
  if (e.type === "pointerup" && pointers.size === 0 && moved < 10 && tapped) openModal(items[tapped.dataset.i], tapped);
}
viewport.addEventListener("pointerup", release);
viewport.addEventListener("pointercancel", release);

// Keyboard: Enter or Space on a focused picture (these clicks have detail 0)
photos.addEventListener("click", (e) => {
  const b = e.target.closest(".photo");
  if (b && e.detail === 0) openModal(items[b.dataset.i], b);
});
// Stop the browser scrolling the board when an off-screen picture gets focus
viewport.addEventListener("scroll", () => { viewport.scrollLeft = viewport.scrollTop = 0; });

/* ---------- Gentle parallax (mouse only) ---------- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addEventListener("mousemove", (e) => {
    if (pointers.size || !$("modal").hidden) return;
    par = { x: (e.clientX / innerWidth - .5) * -14, y: (e.clientY / innerHeight - .5) * -10 };
    stage.classList.add("smooth");
    stage.style.transform = `translate(${tx + par.x}px, ${ty + par.y}px) scale(${scale})`;
  });
}

/* ---------- Enlarged picture ---------- */
let lastFocus = null;

function openModal(item, from) {
  lastFocus = from;
  $("modalArt").innerHTML = artFor(item);
  $("modalTitle").textContent = item.title;
  $("modalAbout").textContent = item.about;
  $("modalHow").textContent = item.how;
  $("modalPrayer").textContent = item.prayer;
  $("modalVerse").textContent = item.verse;
  $("modal").hidden = false;
  document.querySelector(".modal-card").scrollTop = 0;
  $("closeModal").focus();
}

function closeModal() {
  $("modal").hidden = true;
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

$("closeModal").addEventListener("click", closeModal);
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeModal(); });
addEventListener("keydown", (e) => {
  if ($("modal").hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "Tab") { e.preventDefault(); $("closeModal").focus(); }
});

/* ---------- Fullscreen ---------- */
const root = document.documentElement;
if (!root.requestFullscreen && !root.webkitRequestFullscreen) $("fullBtn").hidden = true; // e.g. iPhone Safari

$("fullBtn").addEventListener("click", () => {
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  } else {
    (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
  }
});
