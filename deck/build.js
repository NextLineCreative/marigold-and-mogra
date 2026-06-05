const pptxgen = require("pptxgenjs");

/* ----------------------------------------------------------------------- *
 * Marigold & Mogra — client presentation deck
 * Built with the website's own brand palette so the deck mirrors the product.
 * ----------------------------------------------------------------------- */

const C = {
  forestDeep: "1E2A22",
  forest: "2C3D31",
  fern: "4E6B53",
  sage: "A6B59C",
  sageDeep: "7B8F6F",
  sageSoft: "CAD4C0",
  cream: "FBF6EE",
  creamDeep: "F5ECDC",
  shell: "FDFAF4",
  parchment: "EFE4D2",
  blush: "ECC8C0",
  blushWash: "F8E6E1",
  rose: "BE7468",
  roseDeep: "A4564A",
  gold: "BF9F63",
  goldSoft: "DDC792",
  ink: "322E28",
  inkSoft: "67604F",
  inkFaint: "8D8474",
  white: "FFFFFF",
};

const F = { display: "Georgia", body: "Calibri", light: "Calibri Light" };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.author = "Nextline Creative";
pres.company = "Nextline Creative";
pres.title = "Marigold & Mogra — Website";

const W = 13.33;
const H = 7.5;
const M = 0.7;

const shadow = (o = {}) => ({ type: "outer", color: "1E2A22", blur: 9, offset: 3, angle: 90, opacity: 0.16, ...o });

/** A small five-petal bloom drawn from ovals, centred at (cx, cy). */
function bloom(slide, cx, cy, d, petal, heart) {
  const petalD = d * 0.46;
  const ringR = d * 0.27;
  for (let i = 0; i < 5; i++) {
    const a = (-90 + i * 72) * (Math.PI / 180);
    const px = cx + ringR * Math.cos(a);
    const py = cy + ringR * Math.sin(a);
    slide.addShape(pres.shapes.OVAL, {
      x: px - petalD / 2, y: py - petalD / 2, w: petalD, h: petalD,
      fill: { color: petal }, line: { type: "none" },
    });
  }
  const hd = d * 0.34;
  slide.addShape(pres.shapes.OVAL, {
    x: cx - hd / 2, y: cy - hd / 2, w: hd, h: hd,
    fill: { color: heart }, line: { type: "none" },
  });
}

function pill(slide, x, y, w, h, fill, text, color, size) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: "none" }, rectRadius: h / 2 });
  slide.addText(text, { x, y: y - 0.01, w, h, align: "center", valign: "middle", fontFace: F.body, fontSize: size || 10.5, bold: true, color, charSpacing: 1, margin: 0 });
}

let pageNo = 0;
function footer(slide) {
  pageNo += 1;
  slide.addText("Marigold & Mogra  ·  Website Presentation", { x: M, y: 7.04, w: 6, h: 0.3, fontFace: F.body, fontSize: 9, color: C.inkFaint, margin: 0 });
  slide.addText(String(pageNo).padStart(2, "0"), { x: W - 1.2, y: 7.04, w: 0.5, h: 0.3, align: "right", fontFace: F.body, fontSize: 9, color: C.inkFaint, margin: 0 });
}

/** Light content slide with eyebrow + title and a corner bloom motif. */
function contentSlide(eyebrow, title) {
  const slide = pres.addSlide();
  slide.background = { color: C.shell };
  // corner motif (subtle)
  bloom(slide, W - 1.0, 0.95, 0.9, C.blushWash, C.goldSoft);
  bloom(slide, W - 1.85, 1.5, 0.5, C.sageSoft, C.sage);
  slide.addText(eyebrow.toUpperCase(), { x: M, y: 0.52, w: 9, h: 0.3, fontFace: F.body, fontSize: 11.5, bold: true, color: C.sageDeep, charSpacing: 3, margin: 0 });
  slide.addText(title, { x: M, y: 0.82, w: 10.6, h: 0.8, fontFace: F.display, fontSize: 33, color: C.forest, margin: 0 });
  footer(slide);
  return slide;
}

/* ===================================================================== *
 * SLIDE 1 — Title
 * ===================================================================== */
{
  const s = pres.addSlide();
  s.background = { color: C.forestDeep };
  // faint ring motif (echoes the hero)
  s.addShape(pres.shapes.OVAL, { x: 8.0, y: -1.6, w: 7.2, h: 7.2, fill: { type: "none" }, line: { color: C.fern, width: 1 } });
  s.addShape(pres.shapes.OVAL, { x: 9.0, y: -0.6, w: 5.2, h: 5.2, fill: { type: "none" }, line: { color: C.sageDeep, width: 0.75, dashType: "dash" } });
  bloom(s, 11.0, 5.2, 1.0, C.blush, C.gold);
  bloom(s, 12.1, 6.0, 0.55, C.sage, C.goldSoft);
  bloom(s, 1.4, 6.2, 0.7, C.rose, C.goldSoft);

  s.addText("WEBSITE DESIGN & BUILD  ·  CLIENT PRESENTATION", { x: M, y: 1.55, w: 10, h: 0.4, fontFace: F.body, fontSize: 13, bold: true, color: C.sageSoft, charSpacing: 3, margin: 0 });
  s.addText(
    [
      { text: "Marigold ", options: { color: C.cream } },
      { text: "&", options: { color: C.rose, italic: true } },
      { text: " Mogra", options: { color: C.cream } },
    ],
    { x: M, y: 2.0, w: 11.5, h: 1.6, fontFace: F.display, fontSize: 74, margin: 0 },
  );
  s.addText("Weddings, tended like a garden.", { x: M, y: 3.72, w: 10, h: 0.6, fontFace: F.display, fontSize: 26, italic: true, color: C.blush, margin: 0 });
  s.addText("A garden-rooted Indian wedding atelier  ·  Udaipur", { x: M, y: 4.45, w: 10, h: 0.4, fontFace: F.body, fontSize: 15, color: C.sageSoft, margin: 0 });

  s.addShape(pres.shapes.LINE, { x: M, y: 6.55, w: 4.2, h: 0, line: { color: C.fern, width: 1 } });
  s.addText("Presented by Nextline Creative  ·  2026", { x: M, y: 6.7, w: 8, h: 0.4, fontFace: F.body, fontSize: 12, color: C.sage, margin: 0 });
}

/* ===================================================================== *
 * SLIDE 2 — Overview / the big idea
 * ===================================================================== */
{
  const s = contentSlide("The big idea", "Not a website. A scroll-journey.");
  // left copy
  s.addText(
    "We didn't build a standard multi-page template. The home page is one long, uninterrupted scroll that unfolds as six chapters — a storybook of a wedding coming to life, from the first mehndi to the last vidaai.",
    { x: M, y: 2.05, w: 6.1, h: 1.75, fontFace: F.light, fontSize: 15.5, color: C.ink, lineSpacingMultiple: 1.18, margin: 0 },
  );
  s.addText(
    "A small set of satellite pages — packages, real weddings, FAQ and the inquiry — support that spine. The result feels less like a brochure and more like a brand you can walk through.",
    { x: M, y: 3.95, w: 6.1, h: 1.3, fontFace: F.light, fontSize: 14, color: C.inkSoft, lineSpacingMultiple: 1.18, margin: 0 },
  );
  pill(s, M, 5.5, 1.95, 0.42, C.blushWash, "Chaptered scroll", C.roseDeep, 11);
  pill(s, M + 2.1, 5.5, 2.25, 0.42, C.creamDeep, "Botanical storytelling", C.fern, 11);
  pill(s, M + 4.5, 5.5, 2.1, 0.42, C.sageSoft, "Boutique commerce", C.forest, 11);

  // right — the six chapters on a vine
  const vx = 8.55, vTop = 2.1, vGap = 0.74;
  s.addShape(pres.shapes.LINE, { x: vx, y: vTop, w: 0, h: vGap * 5 + 0.1, line: { color: C.sage, width: 1.5 } });
  const chapters = [
    ["01", "The Seed", "Philosophy"],
    ["02", "Roots", "The founders"],
    ["03", "Tending", "How we work"],
    ["04", "In Bloom", "The packages"],
    ["05", "The Garden", "Real weddings"],
    ["06", "Forever", "Reviews & news"],
  ];
  chapters.forEach((c, i) => {
    const cy = vTop + i * vGap;
    bloom(s, vx, cy, i === 3 ? 0.42 : 0.26, i === 3 ? C.blush : C.sageSoft, i === 3 ? C.gold : C.sage);
    s.addText(
      [
        { text: c[0] + "   ", options: { color: C.sageDeep, fontFace: F.display, fontSize: 12 } },
        { text: c[1], options: { color: C.forest, fontFace: F.display, fontSize: 17 } },
        { text: "   " + c[2], options: { color: C.inkFaint, fontFace: F.body, fontSize: 11 } },
      ],
      { x: vx + 0.4, y: cy - 0.22, w: 4.2, h: 0.44, valign: "middle", margin: 0 },
    );
  });
}

/* ===================================================================== *
 * SLIDE 3 — The growing vine navigation
 * ===================================================================== */
{
  const s = contentSlide("The signature", "A navigation that grows");
  // recreated vine on the left
  const cardX = M, cardY = 2.0, cardW = 3.7, cardH = 4.5;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cardX, y: cardY, w: cardW, h: cardH, fill: { color: C.forestDeep }, line: { type: "none" }, rectRadius: 0.25, shadow: shadow() });
  // wavy vine approximated with a vertical line + buds
  const vx = cardX + 0.7, top = cardY + 0.55, gap = (cardH - 1.1) / 5;
  s.addShape(pres.shapes.LINE, { x: vx, y: top, w: 0, h: gap * 5, line: { color: C.fern, width: 2 } });
  for (let i = 0; i < 6; i++) {
    const cy = top + i * gap;
    const active = i === 2;
    bloom(s, vx, cy, active ? 0.5 : 0.28, active ? C.blush : C.sage, active ? C.gold : C.sageDeep);
    if (active) {
      pill(s, vx + 0.45, cy - 0.18, 1.85, 0.36, C.cream, "Tending", C.forest, 11);
    }
  }
  s.addText("Desktop", { x: cardX, y: cardY + cardH + 0.12, w: cardW, h: 0.3, align: "center", fontFace: F.body, fontSize: 11, bold: true, color: C.sageDeep, charSpacing: 1, margin: 0 });

  // feature rows on the right
  const feats = [
    ["Draws itself on scroll", "A vine on the left edge draws downward as you scroll, tracking your progress through the story."],
    ["Buds that bloom", "Each chapter is a flower bud that blooms when it's active. Tap any bud to jump straight to it."],
    ["A real mobile equivalent", "On phones the vine becomes a slim, bottom-anchored progress stem with bloom dots — not a hamburger."],
    ["Quiet by design", "A tiny ‘Explore’ menu reaches the satellite pages; a monogram always links home."],
  ];
  const fx = 4.95, fTop = 2.05, fH = 1.12;
  feats.forEach((f, i) => {
    const y = fTop + i * fH;
    bloom(s, fx + 0.16, y + 0.22, 0.34, C.blush, C.gold);
    s.addText(f[0], { x: fx + 0.55, y: y - 0.04, w: 7.5, h: 0.4, fontFace: F.display, fontSize: 18, color: C.forest, margin: 0 });
    s.addText(f[1], { x: fx + 0.55, y: y + 0.36, w: 7.6, h: 0.66, fontFace: F.light, fontSize: 13, color: C.inkSoft, lineSpacingMultiple: 1.05, margin: 0 });
  });
}

/* ===================================================================== *
 * SLIDE 4 — The six chapters
 * ===================================================================== */
{
  const s = contentSlide("The home journey", "Six chapters, one love story");
  const data = [
    ["01", "The Seed", "Philosophy & three guiding tenets", C.blush],
    ["02", "Roots", "The founders' story — Meera & Aanya", C.sage],
    ["03", "Tending", "How we work, in four growth stages", C.goldSoft],
    ["04", "In Bloom", "The three packages, as blossoming cards", C.rose],
    ["05", "The Garden", "A real-weddings carousel", C.sageDeep],
    ["06", "Forever", "Reviews & the ‘join the garden’ newsletter", C.gold],
  ];
  const cols = 3, rows = 2;
  const gx = 0.35, gy = 0.35;
  const cw = (W - 2 * M - (cols - 1) * gx) / cols;
  const ch = 1.95;
  const top = 2.05;
  data.forEach((d, i) => {
    const cx = M + (i % cols) * (cw + gx);
    const cy = top + Math.floor(i / cols) * (ch + gy);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: C.white }, line: { color: C.parchment, width: 1 }, rectRadius: 0.16, shadow: shadow({ blur: 7, offset: 2, opacity: 0.1 }) });
    s.addShape(pres.shapes.OVAL, { x: cx + 0.35, y: cy + 0.38, w: 0.7, h: 0.7, fill: { color: d[3] }, line: { type: "none" } });
    s.addText(d[0], { x: cx + 0.35, y: cy + 0.38, w: 0.7, h: 0.7, align: "center", valign: "middle", fontFace: F.display, fontSize: 18, bold: true, color: C.white, margin: 0 });
    s.addText(d[1], { x: cx + 1.25, y: cy + 0.42, w: cw - 1.5, h: 0.5, fontFace: F.display, fontSize: 21, color: C.forest, valign: "middle", margin: 0 });
    s.addText(d[2], { x: cx + 0.4, y: cy + 1.18, w: cw - 0.8, h: 0.62, fontFace: F.light, fontSize: 13, color: C.inkSoft, lineSpacingMultiple: 1.05, margin: 0 });
  });
}

/* ===================================================================== *
 * SLIDE 5 — Information architecture / pages
 * ===================================================================== */
{
  const s = contentSlide("Information architecture", "Every page, mapped");
  // home journey hero card
  const hx = M, hy = 2.15, hw = 4.0, hh = 4.05;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: hx, y: hy, w: hw, h: hh, fill: { color: C.forest }, line: { type: "none" }, rectRadius: 0.22, shadow: shadow() });
  bloom(s, hx + 0.6, hy + 0.7, 0.5, C.blush, C.gold);
  s.addText("THE SPINE", { x: hx + 0.5, y: hy + 1.15, w: hw - 1, h: 0.3, fontFace: F.body, fontSize: 11, bold: true, color: C.sageSoft, charSpacing: 2, margin: 0 });
  s.addText("The Journey", { x: hx + 0.5, y: hy + 1.45, w: hw - 1, h: 0.7, fontFace: F.display, fontSize: 30, color: C.cream, margin: 0 });
  s.addText("/", { x: hx + 0.5, y: hy + 2.15, w: hw - 1, h: 0.35, fontFace: F.body, fontSize: 14, color: C.sage, margin: 0 });
  s.addText("A six-chapter scroll that carries the whole brand story — and the home for the vine navigation.", { x: hx + 0.5, y: hy + 2.55, w: hw - 1, h: 1.45, fontFace: F.light, fontSize: 13, color: C.sageSoft, lineSpacingMultiple: 1.12, margin: 0 });

  // satellite pages
  const sats = [
    ["Packages", "/packages", "Three tiers, comparison & add-ons"],
    ["Real Weddings", "/stories", "A masonry index of six weddings"],
    ["Story pages", "/stories/[slug]", "Six soft, statically-generated stories"],
    ["FAQ", "/faq", "Twelve answers across three themes"],
    ["Inquiry", "/inquiry", "The multi-step ‘love story’ form"],
  ];
  const sx = 5.1, sTop = 2.15, sGap = 0.16;
  const sw = W - M - sx;
  const shh = (4.05 - sGap * 4) / 5;
  sats.forEach((p, i) => {
    const y = sTop + i * (shh + sGap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: sx, y, w: sw, h: shh, fill: { color: C.white }, line: { color: C.parchment, width: 1 }, rectRadius: 0.1, shadow: shadow({ blur: 5, offset: 1, opacity: 0.08 }) });
    s.addShape(pres.shapes.OVAL, { x: sx + 0.28, y: y + shh / 2 - 0.07, w: 0.14, h: 0.14, fill: { color: C.rose }, line: { type: "none" } });
    s.addText(p[0], { x: sx + 0.6, y: y + 0.07, w: 3.3, h: 0.33, valign: "middle", fontFace: F.display, fontSize: 17, color: C.forest, margin: 0 });
    s.addText(p[1], { x: sx + 0.6, y: y + shh - 0.32, w: 3.3, h: 0.26, fontFace: F.body, fontSize: 10.5, italic: true, color: C.sageDeep, margin: 0 });
    s.addText(p[2], { x: sx + 4.05, y, w: sw - 4.25, h: shh, valign: "middle", fontFace: F.light, fontSize: 12.5, color: C.inkSoft, margin: 0 });
  });
  pill(s, sx, 6.45, 4.4, 0.4, C.creamDeep, "16 pages in all · statically generated", C.fern, 11);
}

/* ===================================================================== *
 * SLIDE 6 — Packages
 * ===================================================================== */
{
  const s = contentSlide("Boutique commerce", "Three ways to bloom, in ₹");
  const tiers = [
    { name: "The Mogra", kind: "Month-of coordination", price: "₹2,50,000", note: "from", feats: ["Joins six weeks out", "Run-of-show per function", "Lead coordinator on the day"], hi: false },
    { name: "The Guldasta", kind: "Partial planning & design", price: "₹7,50,000", note: "from", feats: ["Full décor & design direction", "Up to eight vendors curated", "Team across main functions"], hi: true },
    { name: "The Bagh", kind: "Full planning & design", price: "₹18,00,000", note: "from", feats: ["Roka to thank-you notes", "In-house florals & mandap", "On-ground team of six-plus"], hi: false },
  ];
  const gx = 0.4;
  const cw = (W - 2 * M - 2 * gx) / 3;
  const cy = 2.1, chBase = 3.55;
  tiers.forEach((t, i) => {
    const cx = M + i * (cw + gx);
    const ch = t.hi ? chBase + 0.35 : chBase;
    const yy = t.hi ? cy - 0.18 : cy;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: yy, w: cw, h: ch, fill: { color: t.hi ? C.forest : C.white }, line: t.hi ? { type: "none" } : { color: C.parchment, width: 1 }, rectRadius: 0.18, shadow: shadow(t.hi ? { blur: 12, offset: 4, opacity: 0.22 } : { blur: 7, offset: 2, opacity: 0.1 }) });
    if (t.hi) pill(s, cx + cw - 1.85, yy + 0.28, 1.5, 0.34, C.rose, "Most chosen", C.cream, 10);
    const tc = t.hi ? C.cream : C.forest;
    const sc = t.hi ? C.sageSoft : C.sageDeep;
    const bc = t.hi ? C.sageSoft : C.inkSoft;
    bloom(s, cx + 0.55, yy + 0.62, 0.4, t.hi ? C.blush : C.blushWash, C.gold);
    s.addText(t.name, { x: cx + 0.95, y: yy + 0.4, w: cw - 1.2, h: 0.5, fontFace: F.display, fontSize: 23, color: tc, valign: "middle", margin: 0 });
    s.addText(t.kind.toUpperCase(), { x: cx + 0.5, y: yy + 1.0, w: cw - 0.7, h: 0.32, fontFace: F.body, fontSize: 9, bold: true, color: sc, charSpacing: 1, margin: 0 });
    s.addText([
      { text: t.note + "  ", options: { fontFace: F.body, fontSize: 11, color: bc } },
      { text: t.price, options: { fontFace: F.display, fontSize: 26, color: t.hi ? C.gold : C.rose } },
    ], { x: cx + 0.5, y: yy + 1.32, w: cw - 1, h: 0.5, margin: 0 });
    s.addText(
      t.feats.map((f) => ({ text: f, options: { bullet: { indent: 14 }, color: bc, breakLine: true, fontSize: 12.5, fontFace: F.light, paraSpaceAfter: 6 } })),
      { x: cx + 0.5, y: yy + 1.95, w: cw - 0.9, h: ch - 2.1, margin: 0, color: bc },
    );
  });
  s.addText(
    "Plus a side-by-side comparison table and à-la-carte add-ons — mehndi, sangeet, haldi and our décor studio — every figure shown in rupees with Indian lakh / crore formatting.",
    { x: M, y: 6.15, w: 12.0, h: 0.7, fontFace: F.light, fontSize: 13.5, italic: true, color: C.inkSoft, align: "center", margin: 0 },
  );
}

/* ===================================================================== *
 * SLIDE 7 — Real weddings
 * ===================================================================== */
{
  const s = contentSlide("Content that feels real", "Six real weddings, written in full");
  const weddings = [
    ["Aditi & Vikram", "Jagmandir, Udaipur", "Winter · Palace", C.gold],
    ["Fatima & Rohan", "Farmhouse, Delhi", "Autumn · Interfaith", C.rose],
    ["Priya & Arjun", "Morjim, Goa", "Winter · Beach", C.sage],
    ["Ananya & Karthik", "near Kochi, Kerala", "Spring · South-Indian", C.fern],
    ["Simran & Jai", "Chandigarh, Punjab", "Winter · Big & golden", C.roseDeep],
    ["Aaria & Sam", "Kasauli, Himachal", "Spring · Intimate", C.sageDeep],
  ];
  const cols = 3, gx = 0.35, gy = 0.32;
  const cw = (W - 2 * M - (cols - 1) * gx) / cols;
  const ch = 1.78;
  const top = 2.05;
  weddings.forEach((wd, i) => {
    const cx = M + (i % cols) * (cw + gx);
    const cy = top + Math.floor(i / cols) * (ch + gy);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: C.white }, line: { color: C.parchment, width: 1 }, rectRadius: 0.14, shadow: shadow({ blur: 6, offset: 2, opacity: 0.1 }) });
    // accent block (rounded) at top
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: 0.62, fill: { color: wd[3] }, line: { type: "none" }, rectRadius: 0.14 });
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy + 0.31, w: cw, h: 0.31, fill: { color: wd[3] }, line: { type: "none" } });
    bloom(s, cx + cw - 0.5, cy + 0.31, 0.4, C.cream, C.gold);
    s.addText(wd[0], { x: cx + 0.3, y: cy + 0.78, w: cw - 0.6, h: 0.5, fontFace: F.display, fontSize: 19, color: C.forest, margin: 0 });
    s.addText(wd[1], { x: cx + 0.3, y: cy + 1.22, w: cw - 0.6, h: 0.3, fontFace: F.light, fontSize: 13, color: C.inkSoft, margin: 0 });
    s.addText(wd[2].toUpperCase(), { x: cx + 0.3, y: cy + 1.48, w: cw - 0.6, h: 0.26, fontFace: F.body, fontSize: 9.5, bold: true, color: C.sageDeep, charSpacing: 1, margin: 0 });
  });
}

/* ===================================================================== *
 * SLIDE 8 — Inquiry experience
 * ===================================================================== */
{
  const s = contentSlide("Lead capture", "An inquiry that feels like a conversation");
  // phone mock
  const px = M, py = 2.05, pw = 3.0, ph = 4.35;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px, y: py, w: pw, h: ph, fill: { color: C.white }, line: { color: C.parchment, width: 1.25 }, rectRadius: 0.3, shadow: shadow() });
  s.addText("STEP 2 OF 4", { x: px + 0.4, y: py + 0.42, w: pw - 0.8, h: 0.3, fontFace: F.body, fontSize: 9.5, bold: true, color: C.sageDeep, charSpacing: 1.5, margin: 0 });
  s.addText("Now — the day", { x: px + 0.4, y: py + 0.7, w: pw - 0.8, h: 0.5, fontFace: F.display, fontSize: 20, color: C.forest, margin: 0 });
  // bloom-bud progress
  const by = py + 1.45;
  s.addShape(pres.shapes.LINE, { x: px + 0.55, y: by, w: pw - 1.1, h: 0, line: { color: C.sage, width: 1.25 } });
  for (let i = 0; i < 4; i++) {
    const bx = px + 0.55 + i * ((pw - 1.1) / 3);
    const active = i === 1;
    bloom(s, bx, by, active ? 0.42 : 0.24, i <= 1 ? C.blush : C.sageSoft, i <= 1 ? C.gold : C.sage);
  }
  // faux fields
  ["Wedding date", "Guest count", "Where"].forEach((lab, i) => {
    const fy = py + 1.9 + i * 0.62;
    s.addText(lab, { x: px + 0.4, y: fy, w: pw - 0.8, h: 0.22, fontFace: F.body, fontSize: 9.5, bold: true, color: C.inkSoft, margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.4, y: fy + 0.24, w: pw - 0.8, h: 0.3, fill: { color: C.shell }, line: { color: C.sage, width: 0.75 }, rectRadius: 0.07 });
  });
  pill(s, px + pw - 1.5, py + ph - 0.46, 1.1, 0.36, C.forest, "Continue", C.cream, 10);
  s.addText("Mobile", { x: px, y: py + ph + 0.12, w: pw, h: 0.3, align: "center", fontFace: F.body, fontSize: 11, bold: true, color: C.sageDeep, charSpacing: 1, margin: 0 });

  const feats = [
    ["Four gentle steps", "The two of you · the day · the dream · your story — never one intimidating form."],
    ["Validates as you go", "Kind, specific guidance the moment it's needed — never a wall of red at the end."],
    ["Bloom-bud progress", "The brand's flower marks each completed step, so couples always know where they are."],
    ["Reusable & on-brand", "The same tender UI powers the newsletter sign-up. Submissions log cleanly, backend-ready."],
  ];
  const fx = 4.4, fTop = 2.05, fH = 1.12;
  feats.forEach((f, i) => {
    const y = fTop + i * fH;
    bloom(s, fx + 0.16, y + 0.22, 0.34, C.blush, C.gold);
    s.addText(f[0], { x: fx + 0.55, y: y - 0.04, w: 8.1, h: 0.4, fontFace: F.display, fontSize: 18, color: C.forest, margin: 0 });
    s.addText(f[1], { x: fx + 0.55, y: y + 0.36, w: 8.2, h: 0.66, fontFace: F.light, fontSize: 13, color: C.inkSoft, lineSpacingMultiple: 1.05, margin: 0 });
  });
}

/* ===================================================================== *
 * SLIDE 9 — Design system
 * ===================================================================== */
{
  const s = contentSlide("Design system", "A system, not just a skin");
  // palette swatches
  s.addText("PALETTE", { x: M, y: 2.05, w: 4, h: 0.3, fontFace: F.body, fontSize: 11, bold: true, color: C.sageDeep, charSpacing: 2, margin: 0 });
  const sw = [
    ["Cream", "FBF6EE"], ["Blush", "ECC8C0"], ["Sage", "A6B59C"],
    ["Deep green", "2C3D31"], ["Rose", "BE7468"], ["Gold", "BF9F63"],
  ];
  const swW = 1.85, swGap = 0.18;
  sw.forEach((c, i) => {
    const x = M + i * (swW + swGap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.4, w: swW, h: 1.0, fill: { color: c[1] }, line: { color: C.parchment, width: 0.75 }, rectRadius: 0.1 });
    s.addText(c[0], { x, y: 3.45, w: swW, h: 0.26, align: "center", fontFace: F.body, fontSize: 11.5, bold: true, color: C.forest, margin: 0 });
    s.addText("#" + c[1], { x, y: 3.69, w: swW, h: 0.24, align: "center", fontFace: F.body, fontSize: 10, color: C.inkFaint, margin: 0 });
  });

  // typography
  s.addText("TYPEFACES", { x: M, y: 4.35, w: 4, h: 0.3, fontFace: F.body, fontSize: 11, bold: true, color: C.sageDeep, charSpacing: 2, margin: 0 });
  const fonts = [
    ["Cormorant", "Display & chapter titles", F.display, false],
    ["Pinyon Script", "Script flourishes — the &", F.display, true],
    ["EB Garamond", "Warm, legible body copy", F.light, false],
  ];
  const fW = 3.78, fGap = 0.18;
  fonts.forEach((f, i) => {
    const x = M + i * (fW + fGap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.7, w: fW, h: 1.55, fill: { color: C.white }, line: { color: C.parchment, width: 1 }, rectRadius: 0.12, shadow: shadow({ blur: 6, offset: 2, opacity: 0.08 }) });
    s.addText("Aa", { x: x + 0.3, y: 4.85, w: fW - 0.6, h: 0.7, fontFace: f[2], fontSize: 38, italic: f[3], color: C.rose, margin: 0 });
    s.addText(f[0], { x: x + 0.32, y: 5.55, w: fW - 0.6, h: 0.35, fontFace: F.display, fontSize: 17, color: C.forest, margin: 0 });
    s.addText(f[1], { x: x + 0.32, y: 5.9, w: fW - 0.6, h: 0.3, fontFace: F.body, fontSize: 11, color: C.inkSoft, margin: 0 });
  });
  s.addText("Every colour, font, radius & shadow is a Tailwind theme token — zero hard-coded values in components.", { x: M, y: 6.42, w: 12, h: 0.35, fontFace: F.light, fontSize: 12.5, italic: true, color: C.inkSoft, align: "center", margin: 0 });
}

/* ===================================================================== *
 * SLIDE 10 — Tech stack
 * ===================================================================== */
{
  const s = contentSlide("Under the hood", "A modern, durable stack");
  const tech = [
    ["Next.js 15", "App Router · static generation & SSG story pages"],
    ["React 19 + TypeScript", "Strict mode, fully type-safe components"],
    ["Tailwind CSS v4", "Tokenised @theme — every value is a design token"],
    ["Framer Motion", "Scroll-linked draw, reveals & transitions"],
    ["Lenis", "Buttery smooth scroll, reduced-motion safe"],
    ["shadcn / Radix", "Accessible primitives, fully restyled to brand"],
    ["next/font", "Self-hosted Cormorant, Garamond & Pinyon"],
    ["next/image", "Optimised, lazy-loaded imagery with blur-ups"],
  ];
  const cols = 2, gx = 0.4, gy = 0.28;
  const cw = (W - 2 * M - gx) / 2;
  const ch = 0.92;
  const top = 2.1;
  tech.forEach((t, i) => {
    const cx = M + (i % cols) * (cw + gx);
    const cy = top + Math.floor(i / cols) * (ch + gy);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: C.white }, line: { color: C.parchment, width: 1 }, rectRadius: 0.12, shadow: shadow({ blur: 6, offset: 2, opacity: 0.08 }) });
    bloom(s, cx + 0.5, cy + ch / 2, 0.42, C.sageSoft, C.gold);
    s.addText(t[0], { x: cx + 0.95, y: cy + 0.16, w: cw - 1.2, h: 0.34, fontFace: F.display, fontSize: 17.5, color: C.forest, margin: 0 });
    s.addText(t[1], { x: cx + 0.95, y: cy + 0.5, w: cw - 1.2, h: 0.34, fontFace: F.light, fontSize: 12, color: C.inkSoft, margin: 0 });
  });
}

/* ===================================================================== *
 * SLIDE 11 — Engineering quality
 * ===================================================================== */
{
  const s = contentSlide("Quality bar", "Engineered, not just designed");
  const quads = [
    ["Accessibility", C.fern, ["WCAG AA contrast throughout", "Full keyboard navigation & focus", "Honours prefers-reduced-motion", "Semantic landmarks & a skip link"]],
    ["SEO", C.rose, ["Per-page metadata & Open Graph", "WeddingPlanner JSON-LD", "sitemap.xml & robots.txt", "Clean heading hierarchy"]],
    ["Performance", C.gold, ["Statically generated pages", "Lazy-loaded, optimised images", "~102 kB shared JS · no layout shift", "GPU-composited animation"]],
    ["Responsive", C.sageDeep, ["Mobile-first build", "Tested 375 / 768 / 1280 / 1536", "A deliberate mobile nav", "No console errors"]],
  ];
  const cols = 2, gx = 0.4, gy = 0.28;
  const cw = (W - 2 * M - gx) / 2;
  const ch = 2.28;
  const top = 2.0;
  quads.forEach((q, i) => {
    const cx = M + (i % cols) * (cw + gx);
    const cy = top + Math.floor(i / cols) * (ch + gy);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: C.white }, line: { color: C.parchment, width: 1 }, rectRadius: 0.14, shadow: shadow({ blur: 6, offset: 2, opacity: 0.08 }) });
    s.addShape(pres.shapes.OVAL, { x: cx + 0.4, y: cy + 0.36, w: 0.5, h: 0.5, fill: { color: q[1] }, line: { type: "none" } });
    s.addText(q[0], { x: cx + 1.05, y: cy + 0.34, w: cw - 1.3, h: 0.55, valign: "middle", fontFace: F.display, fontSize: 22, color: C.forest, margin: 0 });
    s.addText(
      q[2].map((t) => ({ text: t, options: { bullet: { indent: 14 }, color: C.inkSoft, breakLine: true, fontSize: 12, fontFace: F.light, paraSpaceAfter: 4 } })),
      { x: cx + 0.45, y: cy + 1.0, w: cw - 0.8, h: ch - 1.1, margin: 0, color: C.inkSoft },
    );
  });
}

/* ===================================================================== *
 * SLIDE 12 — By the numbers
 * ===================================================================== */
{
  const s = contentSlide("At a glance", "By the numbers");
  const stats = [
    ["16", "pages shipped"],
    ["6", "journey chapters"],
    ["6", "real-wedding stories"],
    ["3", "pricing tiers"],
    ["12", "FAQs answered"],
    ["~102 kB", "shared JavaScript"],
    ["100%", "TypeScript, strict"],
    ["0", "console errors"],
  ];
  const cols = 4, gx = 0.35, gy = 0.35;
  const cw = (W - 2 * M - (cols - 1) * gx) / cols;
  const ch = 1.85;
  const top = 2.35;
  stats.forEach((st, i) => {
    const cx = M + (i % cols) * (cw + gx);
    const cy = top + Math.floor(i / cols) * (ch + gy);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: i % 2 === 0 ? C.forest : C.white }, line: i % 2 === 0 ? { type: "none" } : { color: C.parchment, width: 1 }, rectRadius: 0.16, shadow: shadow({ blur: 7, offset: 2, opacity: 0.12 }) });
    bloom(s, cx + cw / 2, cy + 0.45, 0.3, i % 2 === 0 ? C.blush : C.sageSoft, C.gold);
    s.addText(st[0], { x: cx + 0.1, y: cy + 0.62, w: cw - 0.2, h: 0.8, align: "center", fontFace: F.display, fontSize: 38, color: i % 2 === 0 ? C.gold : C.rose, margin: 0 });
    s.addText(st[1], { x: cx + 0.1, y: cy + 1.42, w: cw - 0.2, h: 0.32, align: "center", fontFace: F.body, fontSize: 12, color: i % 2 === 0 ? C.sageSoft : C.inkSoft, margin: 0 });
  });
}

/* ===================================================================== *
 * SLIDE 13 — Closing
 * ===================================================================== */
{
  const s = pres.addSlide();
  s.background = { color: C.forestDeep };
  s.addShape(pres.shapes.OVAL, { x: -2.0, y: 2.0, w: 7.0, h: 7.0, fill: { type: "none" }, line: { color: C.fern, width: 1 } });
  bloom(s, 11.4, 1.7, 1.0, C.blush, C.gold);
  bloom(s, 12.3, 2.5, 0.5, C.sage, C.goldSoft);
  bloom(s, 1.9, 5.7, 0.7, C.rose, C.goldSoft);

  s.addText("READY TO BLOOM", { x: M, y: 2.2, w: 10, h: 0.4, fontFace: F.body, fontSize: 13, bold: true, color: C.sageSoft, charSpacing: 3, margin: 0 });
  s.addText("Let's grow it together.", { x: M, y: 2.65, w: 11.5, h: 1.2, fontFace: F.display, fontSize: 56, color: C.cream, margin: 0 });
  s.addText("Weddings, tended like a garden.", { x: M, y: 3.95, w: 10, h: 0.5, fontFace: F.display, fontSize: 22, italic: true, color: C.blush, margin: 0 });

  s.addShape(pres.shapes.LINE, { x: M, y: 5.2, w: 4.2, h: 0, line: { color: C.fern, width: 1 } });
  s.addText([
    { text: "Marigold & Mogra", options: { fontFace: F.display, fontSize: 16, color: C.cream, breakLine: true } },
    { text: "namaste@marigoldandmogra.in  ·  Udaipur, Rajasthan", options: { fontFace: F.body, fontSize: 13, color: C.sageSoft } },
  ], { x: M, y: 5.4, w: 8, h: 0.8, margin: 0, lineSpacingMultiple: 1.2 });
  s.addText("Website designed & built by Nextline Creative", { x: M, y: 6.55, w: 9, h: 0.4, fontFace: F.body, fontSize: 12, color: C.sage, margin: 0 });
}

const out = "C:/Users/Harley/Desktop/D_3/Marigold-and-Mogra-Website-Deck.pptx";
pres.writeFile({ fileName: out }).then(() => console.log("WROTE: " + out));
