/**
 * Centralised imagery. Every photo ID below was verified to return HTTP 200
 * from images.unsplash.com before being committed, so the site ships with no
 * broken images. Swapping a photo is a one-line change here.
 *
 * `unsplash()` bakes a crop + format hint into the source URL; next/image then
 * re-optimises per breakpoint on top of that.
 */
type CropOpts = { w?: number; h?: number; q?: number };

export function unsplash(id: string, { w = 1600, h, q = 72 }: CropOpts = {}) {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    crop: "entropy",
    w: String(w),
    q: String(q),
  });
  if (h) params.set("h", String(h));
  return `https://images.unsplash.com/photo-${id}?${params.toString()}`;
}

/** A tiny, ultra-compressed version of the same photo for blur placeholders. */
export function blurURL(id: string) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=16&q=20&blur=40`;
}

/** Verified photo IDs, grouped by the role they play in the site. */
export const PHOTO = {
  // — Atmospheric / hero / story scenes ——————————————————————————
  ceremonyAisle: "1519225421980-715cb0215aed",
  coupleField: "1465495976277-4387d4b0b4c6",
  receptionTable: "1511285560929-80b456fea0bc",
  vows: "1522673607200-164d1b6ce486",
  ringsBlooms: "1519741497674-611481863552",
  brideBouquet: "1606216794074-735e91aa2c92",
  archway: "1460978812857-470ed1c77af0",
  tablescape: "1469371670807-013ccf25f16a",
  candles: "1490818387583-1baba5e638af",
  wildflowers: "1490750967868-88aa4486c946",
  peonies: "1457089328109-e5d9bd499191",
  rosePetals: "1502691876148-a84978e59af8",
  meadow: "1500382017468-9049fed747ef",
  greenhouse: "1448375240586-882707db888b",
  orchard: "1426604966848-d7adac402bff",
  fernForest: "1501004318641-b39e6451bec6",
  bouquetHands: "1487530811176-3780de880c2d",
  gardenPath: "1469259943454-aa100abba749",
  longTable: "1464366400600-7168b8af9bc3",
  stringLights: "1530023367847-a683933f4172",
  weddingCake: "1525258946800-98cfd641d0de",
  centerpiece: "1606800052052-a08af7148866",
  dahliaCloseup: "1519671482749-fd09be7ccebf",
  flatlayStationery: "1453747063559-36695c8771bd",
  coupleDance: "1464699908537-0954e50791ee",
  toast: "1518709268805-4e9042af9f23",
  placeSetting: "1485463611174-f302f6a5c1c9",
  bridalSuite: "1522413452208-996ff3f3e740",
  ranunculus: "1524863479829-916d8e77f114",
  loveLetters: "1597157639073-69284dc0fdaf",
  hangingFlorals: "1462536943532-57a629f6cc60",
  ceremonyChairs: "1520854221256-17451cc331bf",
  sweetPea: "1551316679-9c6ae9dec224",
  winterEvergreen: "1535254973040-607b474cb50d",
  coastalGrass: "1469474968028-56623f02e42e",
  candlelitDinner: "1505944270255-72b8c68c6a70",
  forestCanopy: "1444703686981-a3abbc4d4fe3",
  pressedFlowers: "1465146344425-f00d5f5c8f07",
  springBranches: "1454944338482-a69bb95894af",
  marigolds: "1490730141103-6cac27aaab94",
  gardenRose: "1519378058457-4c29a0a2efac",

  // — Portraits (team) ————————————————————————————————————————————
  portraitNell: "1573496359142-b8d87734a5a2",
  portraitSaoirse: "1517841905240-472988babdf9",
  portraitTeam1: "1438761681033-6461ffad8d80",
  portraitTeam2: "1500648767791-00dcc994a43e",
  portraitExtra1: "1494790108377-be9c29b29330",
  portraitExtra2: "1534528741775-53994a69daeb",
  portraitExtra3: "1507003211169-0a1dd7228f2d",
} as const;

export type PhotoKey = keyof typeof PHOTO;
