import type { IssueId, PropType, SketchScript } from './sketches';

export type BackgroundPattern =
  | 'crosshatch'
  | 'halftone'
  | 'sunburst'
  | 'stripes'
  | 'waves'
  | 'blueprint'
  | 'confetti'
  | 'gradient'
  | 'dotted';

export type SceneLocation =
  | 'aviation'
  | 'civic'
  | 'treasury'
  | 'media'
  | 'science'
  | 'kitchen'
  | 'harbor'
  | 'theater'
  | 'archive'
  | 'garden'
  | 'court'
  | 'market';

export type CharacterVariant = 'classic' | 'formal' | 'field' | 'winter' | 'festive' | 'noir' | 'sleek' | 'retro';

export type CharacterPose = 'upright' | 'lean' | 'gesture' | 'hunch' | 'arms-crossed' | 'startled' | 'reclining' | 'kneeling';

export type SceneComposition = 'balanced' | 'spotlight' | 'grim-left' | 'beam-left' | 'procession';

export type SupportingCameo =
  | 'none'
  | 'clerk'
  | 'guard'
  | 'reporter'
  | 'intern'
  | 'mouse-lawyer'
  | 'pigeon'
  | 'duke'
  | 'chef'
  | 'cat';

export type SceneMotif =
  | 'radar-sweep'
  | 'paper-stack'
  | 'hanging-clock'
  | 'globe'
  | 'podium'
  | 'arch'
  | 'moon'
  | 'steam'
  | 'confetti'
  | 'ledger'
  | 'lamp'
  | 'waves';

export interface ScenePalette {
  id: string;
  name: string;
  location: SceneLocation;
  sky: [string, string, string];
  paper: string;
  ink: string;
  accent: string;
  accentAlt: string;
  body: { grim: string; beam: string };
  hair: { grim: string; beam: string };
  tint: string;
}

export interface ProceduralScene {
  issueId: IssueId;
  sketchId: string;
  seed: number;
  salt: number;
  palette: ScenePalette;
  pattern: BackgroundPattern;
  location: SceneLocation;
  composition: SceneComposition;
  grimVariant: CharacterVariant;
  beamVariant: CharacterVariant;
  grimPose: CharacterPose;
  beamPose: CharacterPose;
  cameo: SupportingCameo;
  motif: SceneMotif;
  propLabel: string;
  livingTint: string;
  bannerTilt: number;
  fingerprint: string;
}

const PALETTES: ScenePalette[] = [
  {
    id: 'aviation-dusk',
    name: 'Dusk Runway',
    location: 'aviation',
    sky: ['#c7dbe4', '#5f7d92', '#1e2c3f'],
    paper: '#f4ebd9',
    ink: '#241a20',
    accent: '#d9822b',
    accentAlt: '#2f6187',
    body: { grim: '#8c3637', beam: '#466f7a' },
    hair: { grim: '#373036', beam: '#e1e0d2' },
    tint: '#b8d4e3',
  },
  {
    id: 'aviation-copper',
    name: 'Copper Altimeter',
    location: 'aviation',
    sky: ['#d9c9a8', '#9a6b48', '#2f2a32'],
    paper: '#f6ecd8',
    ink: '#2b1d20',
    accent: '#2f7d78',
    accentAlt: '#c25b3f',
    body: { grim: '#7c3d3f', beam: '#3f6f68' },
    hair: { grim: '#2f2a30', beam: '#ded3ba' },
    tint: '#dcc7a1',
  },
  {
    id: 'civic-ember',
    name: 'Civic Ember',
    location: 'civic',
    sky: ['#d8c7b0', '#7c6152', '#2a2530'],
    paper: '#f5ead5',
    ink: '#231a1d',
    accent: '#b83a2e',
    accentAlt: '#2c5d73',
    body: { grim: '#7f3a3c', beam: '#4d6b74' },
    hair: { grim: '#332b31', beam: '#e6ddc8' },
    tint: '#d9c1a5',
  },
  {
    id: 'civic-teal',
    name: 'Committee Teal',
    location: 'civic',
    sky: ['#c3d8d4', '#5a7f7e', '#1f2f33'],
    paper: '#f2ecd9',
    ink: '#201b21',
    accent: '#d58a2b',
    accentAlt: '#9c4035',
    body: { grim: '#834248', beam: '#3f6d70' },
    hair: { grim: '#302a31', beam: '#ddd8c5' },
    tint: '#b3d1c2',
  },
  {
    id: 'treasury-brass',
    name: 'Brass Reserve',
    location: 'treasury',
    sky: ['#e2cf9f', '#9b7438', '#2c241d'],
    paper: '#f7edd2',
    ink: '#281d19',
    accent: '#2f6f63',
    accentAlt: '#b23b2f',
    body: { grim: '#7d3c34', beam: '#456c62' },
    hair: { grim: '#2f2723', beam: '#e4dcc4' },
    tint: '#e2c17f',
  },
  {
    id: 'treasury-plum',
    name: 'Plum Coffer',
    location: 'treasury',
    sky: ['#d6c2cb', '#7a5567', '#2a2030'],
    paper: '#f4eadf',
    ink: '#251a22',
    accent: '#c79a3d',
    accentAlt: '#2f6670',
    body: { grim: '#7f3a4a', beam: '#4a6473' },
    hair: { grim: '#31262f', beam: '#e1dac8' },
    tint: '#d6b6d1',
  },
  {
    id: 'media-cobalt',
    name: 'Cobalt Broadcast',
    location: 'media',
    sky: ['#c1d1e6', '#516e9b', '#1d2538'],
    paper: '#f2ecd8',
    ink: '#1f1c29',
    accent: '#e16a3d',
    accentAlt: '#e0b23f',
    body: { grim: '#7d3740', beam: '#41647f' },
    hair: { grim: '#2c2838', beam: '#e3ddc7' },
    tint: '#b9c9e2',
  },
  {
    id: 'media-coral',
    name: 'Coral Bulletin',
    location: 'media',
    sky: ['#edd0c3', '#b46f60', '#37252c'],
    paper: '#f7ead9',
    ink: '#281b20',
    accent: '#2e6f80',
    accentAlt: '#d9a63a',
    body: { grim: '#863c3b', beam: '#3f6b72' },
    hair: { grim: '#332a2a', beam: '#e5ddc8' },
    tint: '#e7a57d',
  },
  {
    id: 'science-cyan',
    name: 'Cyan Observatory',
    location: 'science',
    sky: ['#bcd9dd', '#3f7782', '#142a33'],
    paper: '#f0ecdb',
    ink: '#1a2227',
    accent: '#d4832f',
    accentAlt: '#b13f4d',
    body: { grim: '#7c3c45', beam: '#3b6b70' },
    hair: { grim: '#292c33', beam: '#dfe3d5' },
    tint: '#a9d2d3',
  },
  {
    id: 'science-violet',
    name: 'Violet Laboratory',
    location: 'science',
    sky: ['#d4c8e2', '#6d5d91', '#211f36'],
    paper: '#f3ecde',
    ink: '#231d2a',
    accent: '#d2a13b',
    accentAlt: '#3d7f79',
    body: { grim: '#7c3d4b', beam: '#3f617a' },
    hair: { grim: '#2d2936', beam: '#dedcc9' },
    tint: '#c2b6df',
  },
  {
    id: 'kitchen-sage',
    name: 'Sage Pantry',
    location: 'kitchen',
    sky: ['#d7dcc0', '#7d8b61', '#2b3022'],
    paper: '#f7eedb',
    ink: '#26211c',
    accent: '#bf4a32',
    accentAlt: '#356a78',
    body: { grim: '#7c4038', beam: '#4d6d60' },
    hair: { grim: '#302a22', beam: '#e6dfc9' },
    tint: '#c9d3a8',
  },
  {
    id: 'kitchen-rouge',
    name: 'Rouge Patisserie',
    location: 'kitchen',
    sky: ['#efd3c6', '#b27366', '#392529'],
    paper: '#f8eedb',
    ink: '#281b1e',
    accent: '#2f7180',
    accentAlt: '#d6a23a',
    body: { grim: '#8a3d3a', beam: '#436a6d' },
    hair: { grim: '#332625', beam: '#e7dcc7' },
    tint: '#f2c185',
  },
  {
    id: 'harbor-navy',
    name: 'Navy Harbor',
    location: 'harbor',
    sky: ['#c5d8de', '#527f8c', '#182a34'],
    paper: '#f1ebda',
    ink: '#1d2228',
    accent: '#d87d3b',
    accentAlt: '#a93e3e',
    body: { grim: '#7f3a42', beam: '#3e6a72' },
    hair: { grim: '#2a2d31', beam: '#e0dece' },
    tint: '#aecfd9',
  },
  {
    id: 'harbor-sunset',
    name: 'Sunset Pier',
    location: 'harbor',
    sky: ['#e8cbb6', '#b07058', '#34252d'],
    paper: '#f7eada',
    ink: '#261b20',
    accent: '#2f6c82',
    accentAlt: '#d7a340',
    body: { grim: '#823d43', beam: '#426971' },
    hair: { grim: '#32282c', beam: '#e6dcc6' },
    tint: '#e8b98f',
  },
  {
    id: 'theater-plum',
    name: 'Plum Curtain',
    location: 'theater',
    sky: ['#d4c1d1', '#6d4a66', '#241d30'],
    paper: '#f4ebdc',
    ink: '#241a24',
    accent: '#d3a23c',
    accentAlt: '#b1434d',
    body: { grim: '#7f3948', beam: '#4b6077' },
    hair: { grim: '#302631', beam: '#e3dbc6' },
    tint: '#d6b6d1',
  },
  {
    id: 'theater-gold',
    name: 'Gold Marquee',
    location: 'theater',
    sky: ['#ecd5b2', '#ab7e43', '#33261f'],
    paper: '#f8eed8',
    ink: '#2a1d1b',
    accent: '#356d78',
    accentAlt: '#bf3f35',
    body: { grim: '#7e3d36', beam: '#456b6e' },
    hair: { grim: '#32281f', beam: '#e6ddc5' },
    tint: '#e2c17f',
  },
  {
    id: 'archive-sepia',
    name: 'Sepia Archive',
    location: 'archive',
    sky: ['#e0d2bd', '#a18c6e', '#332b26'],
    paper: '#f6eedb',
    ink: '#28201c',
    accent: '#356f76',
    accentAlt: '#b24136',
    body: { grim: '#7d3b38', beam: '#486b6c' },
    hair: { grim: '#302720', beam: '#e5ddc9' },
    tint: '#d9c8aa',
  },
  {
    id: 'archive-teal',
    name: 'Teal Records',
    location: 'archive',
    sky: ['#c6d9d5', '#5d817b', '#1f2f2e'],
    paper: '#f3ecdb',
    ink: '#21201e',
    accent: '#cf8a35',
    accentAlt: '#9d3f3b',
    body: { grim: '#7f3d41', beam: '#42706c' },
    hair: { grim: '#2e2b28', beam: '#e0ddca' },
    tint: '#b8d4c7',
  },
  {
    id: 'garden-olive',
    name: 'Olive Green',
    location: 'garden',
    sky: ['#d9dcc2', '#868f60', '#2c3022'],
    paper: '#f6eedc',
    ink: '#25211b',
    accent: '#bb4b39',
    accentAlt: '#316d79',
    body: { grim: '#7d3f36', beam: '#4d6860' },
    hair: { grim: '#312a22', beam: '#e5dec8' },
    tint: '#cbd3a4',
  },
  {
    id: 'garden-rose',
    name: 'Rose Arbor',
    location: 'garden',
    sky: ['#efd5cd', '#b47b74', '#39282b'],
    paper: '#f8edde',
    ink: '#291c1f',
    accent: '#2d6f74',
    accentAlt: '#d3a03c',
    body: { grim: '#843d40', beam: '#446a6d' },
    hair: { grim: '#332727', beam: '#e6ddc8' },
    tint: '#e8b6b0',
  },
  {
    id: 'court-burgundy',
    name: 'Burgundy Bench',
    location: 'court',
    sky: ['#dec7c2', '#8d5a55', '#302226'],
    paper: '#f6ebdb',
    ink: '#271b1e',
    accent: '#c7a03e',
    accentAlt: '#2f6a72',
    body: { grim: '#7d3a3e', beam: '#45686d' },
    hair: { grim: '#322526', beam: '#e6dcc7' },
    tint: '#d8b3aa',
  },
  {
    id: 'court-slate',
    name: 'Slate Tribunal',
    location: 'court',
    sky: ['#cfd6d9', '#687b83', '#232c33'],
    paper: '#f2ecdb',
    ink: '#202126',
    accent: '#d58d38',
    accentAlt: '#a53f44',
    body: { grim: '#7e3d43', beam: '#44676f' },
    hair: { grim: '#2c2c31', beam: '#e1decb' },
    tint: '#bdcbd1',
  },
  {
    id: 'market-aubergine',
    name: 'Aubergine Bazaar',
    location: 'market',
    sky: ['#d9c8db', '#7c5a82', '#2b2133'],
    paper: '#f5ebdc',
    ink: '#251b26',
    accent: '#c99a3b',
    accentAlt: '#3a6f70',
    body: { grim: '#7d3b4b', beam: '#46636f' },
    hair: { grim: '#30262f', beam: '#e3dbc8' },
    tint: '#d0b8d8',
  },
  {
    id: 'market-mustard',
    name: 'Mustard Market',
    location: 'market',
    sky: ['#e7d8ac', '#a88a45', '#322a1f'],
    paper: '#f8eed7',
    ink: '#2a211a',
    accent: '#336d78',
    accentAlt: '#b84035',
    body: { grim: '#7f3d36', beam: '#46695f' },
    hair: { grim: '#322a20', beam: '#e6ddc4' },
    tint: '#e7c983',
  },
  {
    id: 'archive-gold',
    name: 'Gold Archive',
    location: 'archive',
    sky: ['#e8d5c2', '#a07862', '#2d241f'],
    paper: '#f5ead5',
    ink: '#221a16',
    accent: '#d4a853',
    accentAlt: '#6b4233',
    body: { grim: '#8a453c', beam: '#523831' },
    hair: { grim: '#352a24', beam: '#e8d5c8' },
    tint: '#d8c5b8',
  },
  {
    id: 'archive-indigo',
    name: 'Indigo Archive',
    location: 'archive',
    sky: ['#6c5c88', '#3a2a52', '#150f25'],
    paper: '#e8d5f5',
    ink: '#251830',
    accent: '#a95aa1',
    accentAlt: '#4f3558',
    body: { grim: '#5c3058', beam: '#412a45' },
    hair: { grim: '#2d223a', beam: '#d5d0e5' },
    tint: '#b3a8c8',
  },
  {
    id: 'civic-gold',
    name: 'Gold Committee',
    location: 'civic',
    sky: ['#e4c899', '#8b6a3c', '#251d15'],
    paper: '#fce8c5',
    ink: '#281e14',
    accent: '#bf7f32',
    accentAlt: '#5a301a',
    body: { grim: '#924825', beam: '#553020' },
    hair: { grim: '#35251f', beam: '#e4d5c8' },
    tint: '#dec895',
  },
  {
    id: 'civic-ink',
    name: 'Ink Civic',
    location: 'civic',
    sky: ['#2d1b33', '#4a3f5a', '#150e29'],
    paper: '#f0e4f0',
    ink: '#1f1528',
    accent: '#7b5a9f',
    accentAlt: '#7b5a9f',
    body: { grim: '#3a254a', beam: '#45355a' },
    hair: { grim: '#251d35', beam: '#d5c8e8' },
    tint: '#c8b8d8',
  },
  {
    id: 'court-gold',
    name: 'Gold Tribunal',
    location: 'court',
    sky: ['#e2d5c8', '#9a785a', '#251d18'],
    paper: '#f5ead5',
    ink: '#221a17',
    accent: '#d4a853',
    accentAlt: '#6b4233',
    body: { grim: '#8a453c', beam: '#523831' },
    hair: { grim: '#352a24', beam: '#e8d5c8' },
    tint: '#d8c5b8',
  },
];

const LOCATION_KEYWORDS: Record<SceneLocation, string[]> = {
  aviation: [
    'plane',
    'planes',
    'air',
    'flight',
    'flights',
    'pilot',
    'terminal',
    'sky',
    'radar',
    'airport',
    'cloud',
    'clouds',
    'zeppelin',
    'aero',
    'runway',
    'baggage',
    'altitude',
    'wing',
    'wings',
  ],
  civic: [
    'ministry',
    'committee',
    'subcommittee',
    'bureau',
    'parliament',
    'council',
    'department',
    'office',
    'ballot',
    'election',
    'citizen',
    'citizens',
    'civil',
    'government',
    'permit',
    'permits',
    'decree',
    'statute',
    'minister',
    'director',
  ],
  treasury: [
    'vault',
    'pension',
    'pensions',
    'fund',
    'funds',
    'coin',
    'coins',
    'budget',
    'ledger',
    'bank',
    'tax',
    'taxes',
    'money',
    'coffer',
    'scrip',
    'finance',
    'hammock',
    'biscuit',
    'reserve',
    'savings',
    'stipend',
  ],
  media: [
    'news',
    'anchor',
    'broadcast',
    'studio',
    'camera',
    'screen',
    'television',
    'cable',
    'globe',
    'press',
    'ticker',
    'headline',
    'headlines',
    'reporter',
    'chyrons',
    'coverage',
  ],
  science: [
    'meteor',
    'meteors',
    'observatory',
    'laboratory',
    'cog',
    'automaton',
    'invention',
    'gadget',
    'gadgets',
    'abacus',
    'machine',
    'oracle',
    'shooting',
    'telescope',
    'experiment',
    'engine',
    'mechanism',
    'star',
    'stars',
  ],
  kitchen: [
    'soup',
    'broth',
    'cake',
    'muffin',
    'muffins',
    'pastry',
    'pretzel',
    'pretzels',
    'biscuit',
    'tea',
    'porridge',
    'kitchen',
    'chef',
    'noodle',
    'turnip',
    'turnips',
    'lingonberry',
    'pudding',
    'confection',
    'bakery',
  ],
  harbor: [
    'dock',
    'docks',
    'harbor',
    'ship',
    'ships',
    'sea',
    'port',
    'fountain',
    'pigeon',
    'pigeons',
    'tide',
    'boat',
    'customs',
    'pier',
    'cloudington',
    'bathhouse',
    'gull',
    'gulls',
  ],
  theater: [
    'stage',
    'theater',
    'theatre',
    'curtain',
    'play',
    'actor',
    'performance',
    'opera',
    'applause',
    'spotlight',
    'marquee',
    'matinee',
    'stanza',
    'verse',
    'ballad',
  ],
  archive: [
    'post-it',
    'postit',
    'backup',
    'record',
    'records',
    'archive',
    'file',
    'files',
    'ledger',
    'ledgers',
    'radiator',
    'note',
    'notes',
    'manifest',
    'manifests',
    'library',
    'scroll',
    'scrolls',
    'quill',
    'parchment',
    'document',
    'documents',
    'clearance',
    'badge',
  ],
  garden: [
    'garden',
    'lawn',
    'croquet',
    'bowls',
    'pitch',
    'park',
    'terrace',
    'green',
    'flower',
    'flowers',
    'pasture',
    'orchard',
    'meadow',
    'hedge',
    'toss',
    'tossing',
  ],
  court: [
    'court',
    'courtroom',
    'judge',
    'gavel',
    'trial',
    'oath',
    'subpoena',
    'bench',
    'witness',
    'tribunal',
    'hearing',
    'inquiry',
    'testimony',
    'lawyer',
    'legal',
  ],
  market: [
    'market',
    'markets',
    'price',
    'prices',
    'trade',
    'stock',
    'stocks',
    'auction',
    'stall',
    'shop',
    'vendor',
    'currency',
    'butter',
    'economy',
    'economists',
    'bazaar',
    'sale',
    'retail',
  ],
};

const PROP_LOCATION_BOOST: Partial<Record<PropType, SceneLocation[]>> = {
  radar: ['aviation', 'science'],
  airplane: ['aviation'],
  phone: ['media', 'civic'],
  'tv-globe': ['media', 'science'],
  clipboard: ['archive', 'civic'],
  postit: ['archive'],
  suitcase: ['harbor', 'aviation'],
  ballot: ['civic', 'market'],
  cake: ['kitchen'],
  committee: ['civic'],
  button: ['science', 'civic'],
  switch: ['science', 'civic'],
};

const LOCATION_PATTERNS: Record<SceneLocation, BackgroundPattern[]> = {
  aviation: ['sunburst', 'waves', 'stripes', 'halftone'],
  civic: ['crosshatch', 'blueprint', 'stripes', 'halftone', 'gradient'],
  treasury: ['crosshatch', 'blueprint', 'halftone', 'sunburst', 'gradient'],
  media: ['halftone', 'sunburst', 'stripes', 'confetti', 'dotted'],
  science: ['blueprint', 'sunburst', 'halftone', 'crosshatch', 'gradient'],
  kitchen: ['waves', 'confetti', 'crosshatch', 'stripes', 'dotted'],
  harbor: ['waves', 'crosshatch', 'stripes', 'halftone', 'gradient'],
  theater: ['sunburst', 'confetti', 'crosshatch', 'stripes', 'dotted'],
  archive: ['crosshatch', 'blueprint', 'stripes', 'halftone', 'gradient'],
  garden: ['confetti', 'waves', 'crosshatch', 'halftone', 'dotted'],
  court: ['blueprint', 'crosshatch', 'stripes', 'sunburst', 'gradient'],
  market: ['confetti', 'halftone', 'stripes', 'crosshatch', 'dotted'],
};

const LOCATION_MOTIFS: Record<SceneLocation, SceneMotif[]> = {
  aviation: ['radar-sweep', 'globe', 'moon', 'waves'],
  civic: ['paper-stack', 'podium', 'hanging-clock', 'arch'],
  treasury: ['ledger', 'arch', 'lamp', 'podium'],
  media: ['globe', 'lamp', 'radar-sweep', 'paper-stack'],
  science: ['moon', 'radar-sweep', 'lamp', 'globe'],
  kitchen: ['steam', 'lamp', 'confetti', 'arch'],
  harbor: ['waves', 'moon', 'globe', 'steam'],
  theater: ['arch', 'confetti', 'lamp', 'podium'],
  archive: ['paper-stack', 'ledger', 'lamp', 'hanging-clock'],
  garden: ['confetti', 'moon', 'arch', 'waves'],
  court: ['arch', 'podium', 'paper-stack', 'hanging-clock'],
  market: ['confetti', 'ledger', 'arch', 'steam'],
};

const LOCATION_CAMEOS: Record<SceneLocation, SupportingCameo[]> = {
  aviation: ['guard', 'reporter', 'intern', 'pigeon'],
  civic: ['clerk', 'intern', 'reporter', 'guard'],
  treasury: ['clerk', 'guard', 'cat', 'intern'],
  media: ['reporter', 'intern', 'clerk', 'cat'],
  science: ['intern', 'clerk', 'cat', 'reporter'],
  kitchen: ['chef', 'clerk', 'cat', 'duke'],
  harbor: ['pigeon', 'guard', 'duke', 'cat'],
  theater: ['duke', 'reporter', 'chef', 'intern'],
  archive: ['clerk', 'mouse-lawyer', 'intern', 'cat'],
  garden: ['duke', 'chef', 'cat', 'intern'],
  court: ['mouse-lawyer', 'clerk', 'guard', 'reporter'],
  market: ['duke', 'chef', 'clerk', 'cat'],
};

const CHARACTER_VARIANTS: CharacterVariant[] = [
  'classic',
  'formal',
  'field',
  'winter',
  'festive',
  'noir',
  'sleek',
  'retro',
];

const CHARACTER_POSES: CharacterPose[] = [
  'upright',
  'lean',
  'gesture',
  'hunch',
  'arms-crossed',
  'startled',
  'reclining',
  'kneeling',
];

const SCENE_COMPOSITIONS: SceneComposition[] = [
  'balanced',
  'balanced',
  'spotlight',
  'grim-left',
  'beam-left',
  'procession',
];

const PROP_LABELS: Record<PropType, string[]> = {
  radar: ['SKYWATCH 3000', 'BUREAU RADAR', 'CLOUD SCANNER'],
  suitcase: ['OVERHEAD BAGGAGE', 'DIPLOMATIC TRUNK', 'LOST & FOUND'],
  phone: ['FLIGHT TRACKER', 'HOLD MUSIC', 'DELAYED 94X'],
  airplane: ['FLIGHT 404', 'SKY-BUS', 'HOLD PATTERN'],
  postit: ['1997 BACKUP', 'DO NOT UNPLUG', 'BUY MILK'],
  'tv-globe': ['LIVE HOUR 9', 'CRISIS CAM', 'STUDIO 4'],
  button: ['DO NOT PRESS', 'MASTER BUTTON', 'COMMITTEE BUTTON'],
  switch: ['ON / OFF', 'CIVIC REBOOT', 'EMERGENCY TOGGLE'],
  clipboard: ['CLASSIFIED', 'COMPLIANCE', 'MEMO OF THE DAY'],
  ballot: ['OUT OF OFFICE', 'CIVIC LEAVE', 'BALLOT BOX'],
  cake: ['INDEX +4%', 'FROSTING FUTURES', 'CELEBRATION'],
  committee: ['SUBCOMMITTEE #7', 'APPROVED', 'REVIEW BOARD'],
};

export function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rand: () => number, items: readonly T[]): T {
  return items[Math.min(items.length - 1, Math.floor(rand() * items.length))];
}

function pickDistinct<T>(rand: () => number, items: readonly T[], avoid: T): T {
  const filtered = items.filter((item) => item !== avoid);
  return filtered.length > 0 ? pick(rand, filtered) : avoid;
}

function storyText(sketch: SketchScript): string {
  const paragraphs = [sketch.article?.deck, ...(sketch.article?.paragraphs ?? [])].filter(
    (p): p is string => Boolean(p),
  );
  return [
    sketch.title,
    sketch.stageBanner,
    sketch.article?.category,
    ...paragraphs,
    sketch.article?.pullQuote,
    sketch.article?.cartoonCaption,
    sketch.propType,
    sketch.id,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function scoreLocation(text: string, propType: PropType, location: SceneLocation): number {
  const tokens = new Set(text.split(/[^a-z0-9-]+/).filter(Boolean));
  let score = 0;
  for (const keyword of LOCATION_KEYWORDS[location]) {
    if (keyword.includes('-') ? text.includes(keyword) : tokens.has(keyword)) {
      score += 1;
    }
  }
  if (PROP_LOCATION_BOOST[propType]?.includes(location)) {
    score += 3;
  }
  return score;
}

export function classifySceneLocation(sketch: SketchScript): SceneLocation {
  const text = storyText(sketch);
  let best: SceneLocation = 'civic';
  let bestScore = -1;
  for (const location of Object.keys(LOCATION_KEYWORDS) as SceneLocation[]) {
    const score = scoreLocation(text, sketch.propType, location);
    if (score > bestScore) {
      best = location;
      bestScore = score;
    }
  }
  return best;
}

function palettesFor(location: SceneLocation): ScenePalette[] {
  return PALETTES.filter((palette) => palette.location === location);
}

function sceneFingerprint(scene: Omit<ProceduralScene, 'fingerprint'>): string {
  return [
    scene.location,
    scene.pattern,
    scene.palette.id,
    scene.composition,
    scene.grimVariant,
    scene.beamVariant,
    scene.grimPose,
    scene.beamPose,
    scene.cameo,
    scene.motif,
  ].join('|');
}

export function buildProceduralScene(
  issueId: IssueId,
  sketch: SketchScript,
  salt = 0,
): ProceduralScene {
  const location = classifySceneLocation(sketch);
  const text = storyText(sketch);
  const seed = (hashString(`${issueId}:${text}`) ^ Math.imul(salt, 0x9e3779b1)) >>> 0;
  const rand = mulberry32(seed);
  const palette = pick(rand, palettesFor(location));
  const pattern = pick(rand, LOCATION_PATTERNS[location]);
  const composition = pick(rand, SCENE_COMPOSITIONS);
  const grimVariant = pick(rand, CHARACTER_VARIANTS);
  const beamVariant = pickDistinct(rand, CHARACTER_VARIANTS, grimVariant);
  const grimPose = pick(rand, CHARACTER_POSES);
  const beamPose = pick(rand, CHARACTER_POSES);
  const motif = pick(rand, LOCATION_MOTIFS[location]);
  const cameo =
    rand() < 0.16 ? 'none' : pick(rand, LOCATION_CAMEOS[location]);
  const propLabel = pick(rand, PROP_LABELS[sketch.propType]);
  const livingTint = palette.tint;
  const bannerTilt = Math.round((rand() * 3.2 - 1.6) * 10) / 10;

  const base = {
    issueId,
    sketchId: sketch.id,
    seed,
    salt,
    palette,
    pattern,
    location,
    composition,
    grimVariant,
    beamVariant,
    grimPose,
    beamPose,
    cameo,
    motif,
    propLabel,
    livingTint,
    bannerTilt,
  };

  return { ...base, fingerprint: sceneFingerprint(base) };
}

export function areScenesSubstantiallySimilar(a: ProceduralScene, b: ProceduralScene): boolean {
  let score = 0;
  if (a.location === b.location) score += 3;
  if (a.palette.id === b.palette.id) score += 3;
  if (a.pattern === b.pattern) score += 2;
  if (a.composition === b.composition) score += 1;
  if (a.grimVariant === b.grimVariant) score += 0.5;
  if (a.beamVariant === b.beamVariant) score += 0.5;
  if (a.grimPose === b.grimPose) score += 0.5;
  if (a.beamPose === b.beamPose) score += 0.5;
  if (a.cameo === b.cameo) score += 0.5;
  if (a.motif === b.motif) score += 0.5;
  return a.fingerprint === b.fingerprint || score >= 7;
}

export function selectProceduralScene(
  issueId: IssueId,
  sketch: SketchScript,
  priorScenes: ProceduralScene[],
  maxAttempts = 20,
): ProceduralScene {
  let fallback = buildProceduralScene(issueId, sketch, 0);
  for (let salt = 0; salt <= maxAttempts; salt += 1) {
    const candidate = buildProceduralScene(issueId, sketch, salt);
    if (!priorScenes.some((prior) => areScenesSubstantiallySimilar(candidate, prior))) {
      return candidate;
    }
    fallback = candidate;
  }
  return fallback;
}

export function describeProceduralScene(scene: ProceduralScene): string {
  return [
    `${scene.palette.name} (${scene.location})`,
    `${scene.pattern} backdrop`,
    `${scene.grimVariant} Grim / ${scene.beamVariant} Beam`,
    `${scene.grimPose} / ${scene.beamPose}`,
    `${scene.motif} motif`,
    scene.cameo === 'none' ? 'no cameo' : `${scene.cameo} cameo`,
  ].join(' · ');
}
