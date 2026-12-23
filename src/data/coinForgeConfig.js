export const PRODUCT_TYPES = [
  {
    id: 'challenge-coin',
    name: 'CHALLENGE COINS',
    badge: 'MOST POPULAR',
    desc: '2D & 3D minted coins with custom edges & plating',
  },
  {
    id: 'lapel-pin',
    name: 'LAPEL PINS',
    badge: null,
    desc: 'Hard or soft enamel pins with clutch backing',
  },
  {
    id: 'duty-badge',
    name: 'DUTY BADGES',
    badge: null,
    desc: 'Solid metal shields, stars & miniature replicas',
  },
  {
    id: 'medal-ribbon',
    name: 'MEDALS & RIBBONS',
    badge: null,
    desc: 'Commemorative service medals with neck drape',
  },
  {
    id: 'bottle-opener',
    name: 'BOTTLE OPENERS',
    badge: null,
    desc: 'Heavyweight tactical coins with cutout opener',
  },
  {
    id: 'vehicle-badge',
    name: 'VEHICLE BADGES',
    badge: null,
    desc: 'Heavy metal automotive emblems with 3M adhesive',
  },
];

export const METAL_FINISHES = [
  {
    id: 'antique-brass',
    label: 'Antique Brass',
    color: '#b89446',
    secondary: '#7a5e23',
    metalness: 0.88,
    roughness: 0.34,
  },
  {
    id: 'polished-gold',
    label: 'Polished Gold',
    color: '#f2c94c',
    secondary: '#c89b2b',
    metalness: 0.96,
    roughness: 0.14,
  },
  {
    id: 'antique-silver',
    label: 'Antique Silver',
    color: '#b8bec6',
    secondary: '#69707a',
    metalness: 0.88,
    roughness: 0.32,
  },
  {
    id: 'dual-plated',
    label: 'Dual Plated',
    color: '#e6c15a',
    secondary: '#c4cbd4',
    metalness: 0.93,
    roughness: 0.2,
  },
  {
    id: 'tactical-black',
    label: 'Tactical Black',
    color: '#2c3036',
    secondary: '#15171a',
    metalness: 0.82,
    roughness: 0.38,
  },
  {
    id: 'rose-copper',
    label: 'Rose Copper',
    color: '#c97d5d',
    secondary: '#874c33',
    metalness: 0.9,
    roughness: 0.26,
  },
];

export const COIN_SHAPES = [
  { id: 'round', label: 'Round' },
  { id: 'shield', label: 'Shield' },
  { id: 'star', label: 'Star' },
  { id: 'dogtag', label: 'Dog Tag' },
  { id: 'hexagon', label: 'Hexagon' },
];

export const EDGE_STYLES = [
  { id: 'rope', label: 'Rope Edge' },
  { id: 'reeded', label: 'Reeded' },
  { id: 'diamond', label: 'Diamond Cut' },
  { id: 'flat', label: 'Flat Laser' },
];

export const EMBLEM_PRESETS = [
  'eagle',
  'shield-crest',
  'wolf',
  'lion',
  'spartan',
  'skull',
  'heart',
  'star',
  'star-badge',
  'anchor',
  'phoenix',
  'dragon',
  'mountain',
  'sword-wings',
  'flag-line',
  'crown',
  'compass',
  'cross',
  'scales',
  'fire-axe',
  'moon-crescent',
  'sunburst',
  'diamond',
  'rose',
  'lightning',
  'trident',
  'clover',
  'infinity',
  'paw',
  'monogram',
];

export const INSPIRATION_PRESETS = [
  {
    title: 'Thin Blue Line Eagle',
    prompt:
      'Antique brass 3D sculpted eagle challenge coin with Thin Blue Line tactical black enamel, rope edge, and text "PROTECT & SERVE" "HONOR FIRST"',
  },
  {
    title: 'Glowing Cyber Wolf',
    prompt:
      'Tactical black and gold dual-plated wolf crest coin with glowing neon cyan accents, diamond cross-cut edge, and epoxy dome',
  },
  {
    title: 'Crimson Heart Emblem',
    prompt:
      'Polished gold commemorative coin with a 3D sculpted heart emblem, crimson red and white enamel, rope edge, and text "HELLO" "FOREVER"',
  },
];

export const EDIT_TABS = [
  { id: 'all', label: 'All' },
  { id: 'front-art', label: 'Front Art' },
  { id: 'rim-text', label: 'Rim Text' },
  { id: 'edge', label: 'Edge' },
  { id: 'metal', label: 'Metal' },
  { id: 'enamel', label: 'Enamel' },
  { id: 'back-art', label: 'Back Art' },
  { id: 'hardware', label: 'Hardware' },
];

export const QUICK_EDIT_CHIPS = [
  'Polished gold & crimson',
  'Tactical black stealth',
  'Antique silver & navy',
  'Add rope edge & epoxy dome',
];

export const DEFAULT_COIN_DESIGN = {
  title: 'Frontline Guardians Coin',
  productType: 'challenge-coin',
  shape: 'round',
  finish: 'antique-brass',
  edgeStyle: 'rope',
  relief: '3d-sculpted',
  frontEmblem: 'eagle',
  backEmblem: 'shield-crest',
  frontTopText: 'FRONTLINE COINS USA',
  frontBottomText: 'HONOR • SERVICE • PRIDE',
  backTopText: 'LAW ENFORCEMENT OWNED',
  backBottomText: 'EST. UNITED STATES',
  centerTag: 'USA',
  centerOverlay: false,
  edgeText: 'PROTECT & SERVE',
  enamelPrimary: '#1b252f',
  enamelSecondary: '#4b5320',
  enamelAccent: '#ffcd01',
  enamelNames: ['Tactical Navy', 'Olive Drab', 'Gold'],
  epoxyDome: false,
  glowInDark: false,
  serialNumber: '001',
  ribbonColors: ['#1b252f', '#ffcd01'],
  aiSummary: 'Antique brass 3D sculpted eagle challenge coin with tactical navy enamel and rope edge.',
};
