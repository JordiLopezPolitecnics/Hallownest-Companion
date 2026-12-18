import type { HkIconId } from '../components/HollowKnightIcon';

export type HkThemeId = 'void' | 'lifeblood' | 'grimm' | 'godhome';

export type ScreenId =
  | 'main-menu'
  | 'guide'
  | 'bestiary'
  | 'areas'
  | 'items'
  | 'quests'
  | 'game-map'
  | 'progress-tracker'
  | 'settings';

export const HK_IMAGES = {
  hallownestEmblem:
    'https://lh3.googleusercontent.com/aida/ALJJyrB2Fw7JYl_eZd2XnfTi7KP0TMZtt-DZQjrK85hSYd8T3HtvvF7DAApbBUfLHEI-KEZCBRfCESu4seyuYwBndkvzwdHd3A6duyLLZABPI3V1GfqXB7YVsl8g7iapeXn2gzei0A6EySZ_2KA8u9KHXSgg9y7T4MHlQlyIJREzF8tPx5mIU6fNZpuE9wX3HF-o42u36L1camsDCpQxOZIEwLy5V627EzOj4FV5Cf0lGmxLOaNz9DbgzQjhJbW9zw',
  voidEmblem: '/src/assets/images/void_hollow_knight_emblem_1797596601977.jpg',
  lifebloodEmblem: '/src/assets/images/lifeblood_butterfly_emblem_1797596604269.jpg',
  grimmEmblem: '/src/assets/images/grimm_troupe_emblem_1797596606038.jpg',
  godhomeEmblem: '/src/assets/images/godhome_godseeker_emblem_1797596603326.jpg',
  knightHead:
    'https://lh3.googleusercontent.com/aida/ALJJyrCeDE8KyRceWsKSJW2GAI3_gT1QExtq7v8n2Hhc2k_Oq2DZtSLuw9pxLlmC-vMwseqnZYsw_WnhCX7hU0mn2Mn0hJvxWuuw8e3ytPTqeo5MYfqczQv5Zrx-V_aCMzaH64Kg3uTQHi0-pPLacxYCqWDkeS-hq1qWdwQLIqDoer7L5-jOsHqPqOzSaY-16zrcW4D_NwK6PI45k4Rabijhfqj0YPc8IQoRe0KaqY_HZeVlUd-NwA8_OWRxRWZgZIzlhz-a',
  crawlid:
    'https://lh3.googleusercontent.com/aida/ALJJyrApJEAoI09XxLxfwcJRu5cgEf2fkMON3Tv39UU5eWGj-jqW9tB-LMofxcPaIhGfVxn3ln-Gsm1FfwxEwYb_ty6SAFVjKG3_tQwfEk1VYd3hHyX31G1nkYdZz3UKNlek4fJGtyoj0Gp4lUMMXZWOlnkP9eC_0nLm2XvUYapXchIVDznm8SWY6UkWGba8qeJW_LQRE4lTqB-Q992jgRQrFcNkxUykhZ8SKAqfcLELM3q4lWDut_X7xokoYg',
  vengefly:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJ7beyAuq_0UjT1KTZ8360hBRKJ8pyuNybSO8qFZ5WHJE2gjox0rjyPemW7HeeViebH9C9sMeh_WF9xw5kzoQHvaZq309JcivZOQ8lPZMudUW_evs3J_QY1El4YeUBnnxI2FsOcp12P4_lhIyRjM59GsuBzOXv-DDfqG3wtm5Z4Akob8PYUFW2yIUy9ZCy2kS4loOLij_ri4zTjK-mQ7fcNPC3PIrUvVhqL0373Tb9T0xGW0wiwkUzSw',
  mossKnight:
    'https://lh3.googleusercontent.com/aida/ALJJyrBKe7wCfteGjgZZ5lJf-Yw7h8fvaRKiqyA-NH59wAb_-IFW5xWYpMF0C8-avwSr9mBaljUlLm_i_WEaaDLG8q5eRK5ION7ncfQyWbaRAkuDYLwmgWUnN7SiiEhuo_Xxu9_UHYHbpl13h-UMcOxEfP1G96qht-TcU2Te-ntepLOp_wtudestv_-rTUzJ1oX6a-et0TX2eU5BwhMXHc_LLe_cfuVa-uVp-oKRx1-W5OTsMOt9en72vrE9bLn36Z0',
  mantisWarrior:
    'https://lh3.googleusercontent.com/aida/ALJJyrBaIDqQhm-5MfHD5_vTu8LAl-MB2krYKrfOOXsEtqsg8zjJRrpOEYS6Qh3j6Q71ZXLJ2DgElbbU1TQCO5eF8I6JOL6cAtTgvaRKQMiiaS5bBSQvxhEXYX5kirX6M2Py7cqUjSIHN3WAFpzNtqLd1jNHrjxAxYYZac-5Ab9og6OEEX5VSLbiE_EmlzoeECnuccecbozH0UddYjJ_XeoT4wWiP9l-Z_l8m4oEtR94BPUFQDHmbh5fRiZD3tCXGaA4-eo',
  waywardCompass:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqD9e4XdPyQiaFltztiZSoKzuXo8EV2naeZyy0xaHQwN2tv28HqWadawTgQ07IUQZHiQEBxQUyDr0wLxYhVJSKWUQ_7kSeNqTa2eijg5RocdOLr5biUlN1Gr9FpxhHFUlycX76V7lKwp1cZr-8n0xItjK2H7gc_RbcMP0LpwC1PjghQ7unZhf5JuBmi3pm0Q6AJOgEYCIV528N_zn3Vjos8iBmvFB7otYXrkM1aA8Jy5NnOA9F6sp9pstfnEK--Q',
  mothwingCloak:
    'https://lh3.googleusercontent.com/aida/ALJJyrBM7x2ljymxGjpIBv6RKysMahGNRxZ6_kLm3bV81zNl46RYRmkLlN6FPD4Q1Yi6OAFo1KRsNSdIkochhCufBFTCzletDbORjd-x70ClBGI4c5zeDl_4Rzy4lEUz9Oaj35QtZO6a-wLxV8xHvpiMD4fLC3feFvuVSuTMvkAe_KpJXtZYBOBZchFb2GE7HxhVM1xhrXvB3cWXhqQOeExahhxGnOqByoxn_giOvu_1jl2LOdy1fQbG0QsOB0IfQIwM',
  quickSlash:
    'https://lh3.googleusercontent.com/aida/ALJJyrCCUOEfo8Moi65_pn_LXTgQW7loqGMl5RlG6RHYtIa1ulbgFSUCcgfh7Fma4stNo98g5A--JqlYGTRiRnYV-efQ-o6TJ80CvdCuFKJp5Ssnv8YeNf8CKOymT2eNmELOjs2fogqVA1n0UD-2_M6OE_ydmKj4XakBtnij2TgumAdA1V56QAidYYzf-lbysIg9E9VYlUK-ro35S2RM3EZu4GBnTRkeAASPPKCJx1M1iybqP6cQQbw7z9frf1ZN',
  dreamNail:
    'https://lh3.googleusercontent.com/aida/ALJJyrDn5rEHRdXViJw-h0mHFEA6MPLwyreZGWW5IvqQqLhxray5kh2AzyaDssCtWhtlgPotyaqTNzlceeZbB4WHW2BB9VXpdjwP5lPIoL1houw3pzqkkvDw5xXaZyjtIQapGmQHNAkcrRRk4EeA54I3bM6GuOGVggQhKxUMaqyK8T3ijv0ihUAAF8xpIVtPU8GMDHp3ydxOJbifCDrTGrIejoY7382g2ls0GOxG7MzxAEvlGfqLOjo4F7OdBVg',
} as const;

export interface BestiaryEntry {
  id: string;
  name: string;
  hp: string;
  summary: string;
  image: string;
  fallbackKind: 'crawlid' | 'vengefly' | 'mossKnight' | 'mantisWarrior';
  region: string;
  geoDrop: string;
  hunterNote: string;
  killsRequired: number;
}

export const BESTIARY_ENTRIES: BestiaryEntry[] = [
  {
    id: 'crawlid',
    name: 'Crawlid',
    hp: '8 HP',
    summary: 'Timid scavenger wandering Forgotten Crossroads.',
    image: HK_IMAGES.crawlid,
    fallbackKind: 'crawlid',
    region: 'Forgotten Crossroads',
    geoDrop: '2 Geo',
    hunterNote: 'Scuttles blindly along cavern floors, avoiding predators by retreating into tight cracks.',
    killsRequired: 35,
  },
  {
    id: 'vengefly',
    name: 'Vengefly',
    hp: '8 HP',
    summary: 'Flying predator that lunges at intruders on sight.',
    image: HK_IMAGES.vengefly,
    fallbackKind: 'vengefly',
    region: 'Forgotten Crossroads & Greenpath',
    geoDrop: '3 Geo',
    hunterNote: 'A shrill screech precedes its dive. Often nests near the Vengefly King’s territory.',
    killsRequired: 30,
  },
  {
    id: 'moss-knight',
    name: 'Moss Knight',
    hp: '40 HP',
    summary: 'Shielded Greenpath sentinel guarding sacred groves.',
    image: HK_IMAGES.mossKnight,
    fallbackKind: 'mossKnight',
    region: 'Greenpath',
    geoDrop: '14 Geo',
    hunterNote: 'Blocks frontal nail strikes with a leaf-carved shield; wait for its lunge or leap behind it.',
    killsRequired: 12,
  },
  {
    id: 'mantis-warrior',
    name: 'Mantis Warrior',
    hp: '25 HP',
    summary: 'Agile blade-bearer of the proud Mantis Village.',
    image: HK_IMAGES.mantisWarrior,
    fallbackKind: 'mantisWarrior',
    region: 'Fungal Wastes',
    geoDrop: '10 Geo',
    hunterNote: 'Honors worthy challengers—once the Mantis Lords yield, these warriors bow rather than attack.',
    killsRequired: 25,
  },
];

export interface AreaEntry {
  id: string;
  name: string;
  icon: HkIconId;
  benches: number;
  summary: string;
  connections: string;
  highlights: string;
  mapPinId?: string;
  isLateGameSpoiler?: boolean;
  spoilerNote?: string;
}

export const AREA_ENTRIES: AreaEntry[] = [
  {
    id: 'dirtmouth',
    name: 'Dirtmouth',
    icon: 'area-dirtmouth',
    benches: 1,
    summary: 'Quiet fading town above the well · 1 Bench',
    connections: 'Forgotten Crossroads, Crystal Peak',
    highlights: 'Elderbug, Iselda & Cornifer’s Map Shop, Sly’s Shop, Stag Station.',
    mapPinId: 'slys-shop',
  },
  {
    id: 'crossroads',
    name: 'Forgotten Crossroads',
    icon: 'area-crossroads',
    benches: 4,
    summary: 'Crumbling central caverns · 4 Benches',
    connections: 'Dirtmouth, Greenpath, Fungal Wastes, Resting Grounds, City of Tears',
    highlights: 'Black Egg Temple, Salubra’s Charm Shop, Grubfather, False Knight.',
    mapPinId: 'crossroads-stag',
  },
  {
    id: 'greenpath',
    name: 'Greenpath',
    icon: 'area-greenpath',
    benches: 3,
    summary: 'Lush acid pools & mossy shrines · 3 Benches',
    connections: 'Forgotten Crossroads, Fog Canyon, Queen’s Gardens, Howling Cliffs',
    highlights: 'Hornet Protector duel, Lake of Unn, Hunter’s Den, Stone Sanctuary.',
    mapPinId: 'hornet-protector',
  },
  {
    id: 'fungal',
    name: 'Fungal Wastes',
    icon: 'area-fungal',
    benches: 4,
    summary: 'Spore-filled caves & Mantis Village · 4 Benches',
    connections: 'Forgotten Crossroads, Fog Canyon, City of Tears, Deepnest, Royal Waterways',
    highlights: 'Mantis Claw, Mantis Lords arena, Leg Eater, Bretta’s alcove.',
    mapPinId: 'mantis-lords',
  },
  {
    id: 'city',
    name: 'City of Tears',
    icon: 'area-city',
    benches: 6,
    summary: 'Rain-swept capital & Soul Sanctum · 6 Benches',
    connections: 'Forgotten Crossroads, Fungal Wastes, Royal Waterways, Kingdom’s Edge, Resting Grounds',
    highlights: 'Nailsmith, Relic Seeker Lemm, Soul Master, Watcher’s Spire.',
    mapPinId: 'lemm',
  },
  {
    id: 'abyss',
    name: 'The Abyss',
    icon: 'area-abyss',
    benches: 0,
    summary: 'Deepest void beneath Ancient Basin · 0 Benches',
    connections: 'Ancient Basin (requires King’s Brand)',
    highlights: 'Shade Cloak vessel fountain, Abyss Shriek shrine, Lifeblood Core chamber.',
    mapPinId: 'palace-grounds',
    isLateGameSpoiler: true,
    spoilerNote: 'Birthplace memory reveals the origin of the Vessels and transforms Kingsoul into Void Heart.',
  },
];

export interface ItemEntry {
  id: string;
  name: string;
  badge: string;
  summary: string;
  image: string;
  fallbackKind: 'waywardCompass' | 'mothwingCloak' | 'quickSlash' | 'dreamNail';
  location: string;
  detail: string;
  isLateGameSpoiler?: boolean;
}

export const ITEM_ENTRIES: ItemEntry[] = [
  {
    id: 'wayward-compass',
    name: 'Wayward Compass',
    badge: '1 Notch',
    summary: 'Reveals your exact location on the Hallownest map.',
    image: HK_IMAGES.waywardCompass,
    fallbackKind: 'waywardCompass',
    location: 'Iselda’s Shop in Dirtmouth (220 Geo)',
    detail: 'Essential early exploration charm that pins the Knight’s position onto Cornifer’s parchment.',
  },
  {
    id: 'mothwing-cloak',
    name: 'Mothwing Cloak',
    badge: 'Ability',
    summary: 'Dash swiftly forward along the ground or in mid-air.',
    image: HK_IMAGES.mothwingCloak,
    fallbackKind: 'mothwingCloak',
    location: 'Greenpath, after defeating Hornet Protector',
    detail: 'Unlocks lateral traversal across wide chasms and rapid evasion during boss encounters.',
  },
  {
    id: 'quick-slash',
    name: 'Quick Slash',
    badge: '3 Notches',
    summary: 'Greatly increases nail attack speed in combat.',
    image: HK_IMAGES.quickSlash,
    fallbackKind: 'quickSlash',
    location: 'Kingdom’s Edge (hidden chamber below Oro’s hut)',
    detail: 'Allows rapid consecutive strikes, accelerating Soul gain and staggering aggressive foes.',
  },
  {
    id: 'dream-nail',
    name: 'Dream Nail',
    badge: 'Relic',
    summary: 'Cuts the veil between waking and dream realms.',
    image: HK_IMAGES.dreamNail,
    fallbackKind: 'dreamNail',
    location: 'Resting Grounds (awarded by the Seer)',
    detail: 'Extracts Essence, reads hidden thoughts, and awakens at 1,800 Essence to enter sealed memories.',
    isLateGameSpoiler: true,
  },
];

export interface QuestEntry {
  id: string;
  title: string;
  region: string;
  icon: HkIconId;
  summary: string;
  reward: string;
  steps: string;
  isLateGameSpoiler?: boolean;
}

export const QUEST_ENTRIES: QuestEntry[] = [
  {
    id: 'rescue-bretta',
    title: 'Rescue Bretta',
    region: 'Fungal Wastes',
    icon: 'quest-bretta',
    summary: 'Find her below Mantis Village for a Mask Shard.',
    reward: 'Mask Shard & Dirtmouth Bench Companion',
    steps: 'Use Mantis Claw along the thorny shafts east of Mantis Village to reach her cavern and speak with her.',
  },
  {
    id: 'delicate-flower',
    title: 'Delicate Flower',
    region: 'Queen’s Gardens',
    icon: 'quest-flower',
    summary: 'Carry the fragile bloom without taking damage.',
    reward: 'Mask Shard from the Grey Mourner',
    steps: 'Accept the flower in Resting Grounds and walk—without using Stagways or Dreamgate—to the Traitor’s Child grave.',
  },
  {
    id: 'grimm-troupe',
    title: 'The Grimm Troupe',
    region: 'Dirtmouth',
    icon: 'quest-grimm',
    summary: 'Gather scarlet flames to complete the ritual.',
    reward: 'Upgraded Grimmchild & Charm Notch',
    steps: 'Ignite the Nightmare Lantern in Howling Cliffs, equip Grimmchild, and defeat the Troupe’s nightmare acolytes.',
    isLateGameSpoiler: true,
  },
  {
    id: 'hunters-mark',
    title: 'Hunter’s Mark',
    region: 'Greenpath',
    icon: 'quest-hunter',
    summary: 'Complete every entry in the Hunter’s Journal.',
    reward: 'Hunter’s Mark Keepsake',
    steps: 'Decipher all required Hallownest creatures, then return to the Hunter’s cavern in Greenpath.',
  },
  {
    id: 'seers-ascension',
    title: 'Seer’s Ascension',
    region: 'Resting Grounds',
    icon: 'quest-seer',
    summary: 'Gather 2,400 Essence to hear her final words.',
    reward: 'Awakened Dream Nail & Ascend Achievement',
    steps: 'Challenge Dream Warriors and Dream Bosses across Hallownest, returning to the Seer at key Essence milestones.',
    isLateGameSpoiler: true,
  },
];

export type MapPinCategory = 'location' | 'boss' | 'shop';

export interface MapPin {
  id: string;
  type: MapPinCategory;
  title: string;
  region: string;
  note: string;
  cx: number;
  cy: number;
  isLateGameSpoiler?: boolean;
}

export const MAP_PINS: MapPin[] = [
  {
    id: 'slys-shop',
    type: 'shop',
    title: 'Sly’s Shop',
    region: 'Dirtmouth',
    note: 'Sells Lumafly Lantern, Gathering Swarm, and Mask Shards.',
    cx: 142,
    cy: 34,
  },
  {
    id: 'crossroads-stag',
    type: 'location',
    title: 'Crossroads Stag',
    region: 'Forgotten Crossroads',
    note: 'Central Stagway hub connecting Hallownest’s upper regions.',
    cx: 206,
    cy: 82,
  },
  {
    id: 'hornet-protector',
    type: 'boss',
    title: 'Hornet Protector',
    region: 'Greenpath',
    note: 'Defeat to unlock the Mothwing Cloak dash ability.',
    cx: 44,
    cy: 84,
  },
  {
    id: 'mantis-lords',
    type: 'boss',
    title: 'Mantis Lords',
    region: 'Fungal Wastes',
    note: 'Grants access to Deepnest and earns the Mantis tribe’s respect.',
    cx: 106,
    cy: 142,
  },
  {
    id: 'lemm',
    type: 'shop',
    title: 'Relic Seeker Lemm',
    region: 'City of Tears',
    note: 'Buys Wanderer’s Journals, Hallownest Seals, and King’s Idols.',
    cx: 202,
    cy: 142,
  },
  {
    id: 'soul-master',
    type: 'boss',
    title: 'Soul Master',
    region: 'City of Tears',
    note: 'Defeat in Soul Sanctum to claim Desolate Dive.',
    cx: 256,
    cy: 140,
  },
  {
    id: 'palace-grounds',
    type: 'location',
    title: 'Palace Grounds',
    region: 'Ancient Basin',
    note: 'Use Awakened Dream Nail on the Kingsmould corpse.',
    cx: 178,
    cy: 212,
    isLateGameSpoiler: true,
  },
  {
    id: 'hornet-sentinel',
    type: 'boss',
    title: 'Hornet Sentinel',
    region: 'Kingdom’s Edge',
    note: 'Guards the King’s Brand needed to open the Abyss.',
    cx: 282,
    cy: 210,
    isLateGameSpoiler: true,
  },
];

export type TrackerCategory = 'charms' | 'upgrades' | 'bosses';

export interface TrackerItem {
  id: string;
  category: TrackerCategory;
  name: string;
  location: string;
  defaultChecked: boolean;
  isLateGameSpoiler?: boolean;
}

export const TRACKER_ITEMS: TrackerItem[] = [
  {
    id: 'wayward-compass',
    category: 'charms',
    name: 'Wayward Compass',
    location: 'Iselda',
    defaultChecked: true,
  },
  {
    id: 'quick-slash',
    category: 'charms',
    name: 'Quick Slash',
    location: 'Kingdom’s Edge',
    defaultChecked: true,
  },
  {
    id: 'unbreakable-strength',
    category: 'charms',
    name: 'Unbreakable Strength',
    location: 'Divine',
    defaultChecked: false,
  },
  {
    id: 'void-heart',
    category: 'charms',
    name: 'Void Heart',
    location: 'The Abyss',
    defaultChecked: false,
    isLateGameSpoiler: true,
  },
  {
    id: 'monarch-wings',
    category: 'upgrades',
    name: 'Monarch Wings',
    location: 'Ancient Basin',
    defaultChecked: true,
  },
  {
    id: 'pure-nail',
    category: 'upgrades',
    name: 'Pure Nail',
    location: 'Nailsmith',
    defaultChecked: false,
  },
  {
    id: 'mantis-lords',
    category: 'bosses',
    name: 'Mantis Lords',
    location: 'Fungal Wastes',
    defaultChecked: true,
  },
  {
    id: 'nkg',
    category: 'bosses',
    name: 'Nightmare King Grimm',
    location: 'Dirtmouth',
    defaultChecked: false,
    isLateGameSpoiler: true,
  },
];

export interface ThemeOption {
  id: HkThemeId;
  name: string;
  subtitle: string;
  icon: HkIconId;
  accentHex: string;
  swatches: { hex: string; label: string }[];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'void',
    name: 'Void',
    subtitle: 'Abyssal obsidian & infection orange',
    icon: 'theme-void',
    accentHex: '#FF8E2A',
    swatches: [
      { hex: '#121316', label: 'Ground' },
      { hex: '#1E2022', label: 'Surface' },
      { hex: '#E2E2E6', label: 'Text' },
      { hex: '#FF8E2A', label: 'Infection Accent' },
      { hex: '#A7C9F5', label: 'Soul Secondary' },
    ],
  },
  {
    id: 'lifeblood',
    name: 'Lifeblood',
    subtitle: 'Deep cavern navy & luminous cyan',
    icon: 'theme-lifeblood',
    accentHex: '#4CC9F0',
    swatches: [
      { hex: '#09131D', label: 'Ground' },
      { hex: '#112233', label: 'Surface' },
      { hex: '#D8F3FF', label: 'Text' },
      { hex: '#4CC9F0', label: 'Lifeblood Accent' },
      { hex: '#2D6A9F', label: 'Cocoon Secondary' },
    ],
  },
  {
    id: 'grimm',
    name: 'Grimm',
    subtitle: 'Troupe charcoal & scarlet flame',
    icon: 'theme-grimm',
    accentHex: '#E63946',
    swatches: [
      { hex: '#160B0E', label: 'Ground' },
      { hex: '#241217', label: 'Surface' },
      { hex: '#F5DCE0', label: 'Text' },
      { hex: '#E63946', label: 'Scarlet Accent' },
      { hex: '#9E2A3B', label: 'Lantern Secondary' },
    ],
  },
  {
    id: 'godhome',
    name: 'Godhome',
    subtitle: 'Pantheon slate & gilded ivory',
    icon: 'theme-godhome',
    accentHex: '#E9C46A',
    swatches: [
      { hex: '#16140C', label: 'Ground' },
      { hex: '#232014', label: 'Surface' },
      { hex: '#F4EFE0', label: 'Text' },
      { hex: '#E9C46A', label: 'Godseeker Accent' },
      { hex: '#A68A46', label: 'Attuned Secondary' },
    ],
  },
];

export interface KnightRouteReply {
  answer: string;
  screen: ScreenId;
  label: string;
  pinId?: string;
}

const KNIGHT_ROUTES: Array<KnightRouteReply & { keys: string[] }> = [
  {
    keys: ['hornet protector', 'greenpath', 'mothwing'],
    answer: 'Hornet Protector awaits in Greenpath; defeating her grants the Mothwing Cloak.',
    screen: 'game-map',
    label: 'Game Map',
    pinId: 'hornet-protector',
  },
  {
    keys: ['soul master', 'sanctum', 'desolate dive'],
    answer: 'Soul Master resides atop the Soul Sanctum in the City of Tears.',
    screen: 'game-map',
    label: 'Game Map',
    pinId: 'soul-master',
  },
  {
    keys: ['dung defender', 'ogrima', 'waterways', 'boss', 'hornet', 'mantis lords', 'sly', 'lemm', 'shop', 'map', 'bench', 'stag', 'palace'],
    answer: 'Dung Defender guards the Royal Waterways below the City of Tears.',
    screen: 'game-map',
    label: 'Game Map',
  },
  {
    keys: ['bestiary', 'crawlid', 'vengefly', 'moss knight', 'mantis warrior', 'creature', 'enemy', 'hunter'],
    answer: 'Creature sprites and Hunter notes are recorded in the Bestiary.',
    screen: 'bestiary',
    label: 'Bestiary',
  },
  {
    keys: ['area', 'dirtmouth', 'crossroads', 'fungal', 'city of tears', 'deepnest', 'kingdom', 'basin', 'region', 'abyss'],
    answer: 'Explore Hallownest’s regions and bench counts in Areas.',
    screen: 'areas',
    label: 'Areas',
  },
  {
    keys: ['item', 'charm', 'compass', 'cloak', 'quick slash', 'dream nail', 'relic', 'nail'],
    answer: 'Charms, abilities, and relics are cataloged in Items.',
    screen: 'items',
    label: 'Items',
  },
  {
    keys: ['quest', 'flower', 'grimm', 'grub', 'quirrel', 'seer', 'npc', 'cornifer', 'bretta'],
    answer: 'Follow wanderer arcs and tasks in Quests.',
    screen: 'quests',
    label: 'Quests',
  },
  {
    keys: ['progress', 'track', '112', 'percent', 'completion', 'check', 'void heart', 'strength', 'wings'],
    answer: 'Mark off your collected charms and bosses in Progress Tracker.',
    screen: 'progress-tracker',
    label: 'Tracker',
  },
  {
    keys: ['theme', 'void', 'lifeblood', 'godhome', 'setting', 'mute', 'color', 'spoiler'],
    answer: 'Switch themes and companion preferences in Settings.',
    screen: 'settings',
    label: 'Settings',
  },
];

export function askTheKnight(query: string, fallbackScreen: ScreenId = 'game-map'): KnightRouteReply {
  const q = query.trim().toLowerCase();
  const match = KNIGHT_ROUTES.find((route) =>
    route.keys.some((k) => q.includes(k))
  );
  if (match) {
    return {
      answer: match.answer,
      screen: match.screen,
      label: match.label,
      pinId: match.pinId,
    };
  }
  return {
    answer:
      'The Knight tilts its head. Try asking about Dung Defender, charms, areas, quests, or 112% progress.',
    screen: fallbackScreen,
    label: fallbackScreen === 'guide' ? 'Guide' : 'Game Map',
  };
}
