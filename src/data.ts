export type Metric = {
  label: string;
  target: number;
  suffix?: string;
  decimals?: number;
  compact?: boolean;
};

export type ImageAsset = {
  src: string;
  alt: string;
  caption?: string;
};

export type CaseStory = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  projectNote: string;
  metrics: Metric[];
  images: ImageAsset[];
};

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
  image: ImageAsset;
  annotation: string;
};

export type Service = {
  number: string;
  title: string;
  description: string;
  detail: string;
  image: ImageAsset;
};

export type FieldNote = ImageAsset & {
  note: string;
  meta: string;
  category: string;
};

export const navItems = [
  { label: "Approach", href: "#approach" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Notes", href: "#notes" },
  { label: "Contact", href: "#contact" },
];

export const heroImages: ImageAsset[] = [
  {
    src: "assets/hero-table.webp",
    alt: "Warm restaurant table with glassware, plates, and a blank menu paper.",
    caption: "Table before service.",
  },
  {
    src: "assets/hero-street.webp",
    alt: "Quiet local street with an old wall, shop entrance, and a blurred passerby.",
    caption: "A street with memory.",
  },
  {
    src: "assets/hero-notes.webp",
    alt: "Studio table with paper notes, pencils, and contact sheet fragments.",
    caption: "Notes become formats.",
  },
  {
    src: "assets/hero-hands.webp",
    alt: "Hands arranging tactile materials on a studio table in natural light.",
    caption: "Hands before claims.",
  },
];

export const manifestoStats: Metric[] = [
  { label: "field shoots directed", target: 42 },
  { label: "story angles built", target: 180, suffix: "+" },
  { label: "local brands repositioned", target: 12 },
];

export const caseStories: CaseStory[] = [
  {
    id: "01",
    eyebrow: "FIELD 01 / RESTAURANT / WEEKEND RITUAL",
    title: "The restaurant became a weekend habit.",
    description:
      "Daily prep, handwritten menus, and regular guests became the rhythm of the campaign.",
    projectNote:
      "A campaign diary built from the room before service, the table language, and the small ritual people already loved.",
    metrics: [
      { label: "rituals documented", target: 18 },
      { label: "short scenes edited", target: 24 },
      { label: "weekend bookings", target: 31, suffix: "%" },
    ],
    images: [
      {
        src: "assets/case-restaurant-01.webp",
        alt: "Small restaurant dining room with warm evening light and lived-in tables.",
        caption: "The room, not the logo.",
      },
      {
        src: "assets/case-restaurant-02.webp",
        alt: "Restaurant kitchen prep scene with hands, herbs, and plates.",
        caption: "Prep became the recurring hook.",
      },
      {
        src: "assets/case-restaurant-03.webp",
        alt: "Warm tabletop detail with blank menu paper, glassware, and candlelight.",
        caption: "A menu people could remember.",
      },
    ],
  },
  {
    id: "02",
    eyebrow: "FIELD 02 / LOCAL ROUTE / TRAVEL NOTE",
    title: "A quiet street became a saved route.",
    description:
      "Markets, old walls, shop signs, and breakfast stops were edited into a route people wanted to keep.",
    projectNote:
      "A local route field guide, built from weathered corners, hand-written stops, and food worth walking for.",
    metrics: [
      { label: "stops mapped", target: 16 },
      { label: "reader saves", target: 68_000, compact: true },
      { label: "route edits", target: 14 },
    ],
    images: [
      {
        src: "assets/case-route-01.webp",
        alt: "Old local street with weathered walls, small shops, and morning light.",
        caption: "The street set the pace.",
      },
      {
        src: "assets/case-route-02.webp",
        alt: "Street market detail with hands and local food in documentary light.",
        caption: "Markets gave the story texture.",
      },
      {
        src: "assets/case-route-03.webp",
        alt: "Aged building detail with a blank signboard in warm afternoon light.",
        caption: "Saved for later.",
      },
    ],
  },
  {
    id: "03",
    eyebrow: "FIELD 03 / MAKER ARCHIVE / MATERIAL STORY",
    title: "The making process became the product story.",
    description:
      "Hands, materials, folds, errors, and rituals gave the product a voice beyond the product photo.",
    projectNote:
      "An archive of touch, material, and pace. The object became easier to understand once the making stayed visible.",
    metrics: [
      { label: "material scenes", target: 32 },
      { label: "maker posts", target: 18 },
      { label: "return visits", target: 3.4, suffix: "x", decimals: 1 },
    ],
    images: [
      {
        src: "assets/case-maker-01.webp",
        alt: "Maker workbench with hands crafting an object in natural light.",
        caption: "Hands as the first narrator.",
      },
      {
        src: "assets/case-maker-02.webp",
        alt: "Hands wrapping a handmade object with paper and string.",
        caption: "Packaging became a scene.",
      },
      {
        src: "assets/case-maker-03.webp",
        alt: "Material details on a studio table with cloth, wood, paper, and ceramics.",
        caption: "The material did the talking.",
      },
    ],
  },
];

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Listen to the place",
    description: "We watch how people move, speak, order, make, wait, and repeat.",
    annotation: "Stand still long enough for patterns to show up.",
    image: {
      src: "assets/note-market.webp",
      alt: "Morning market produce baskets and hands in natural light.",
    },
  },
  {
    number: "02",
    title: "Collect the details",
    description: "We gather rituals, routes, menus, materials, gestures, and repeated phrases.",
    annotation: "A repeatable format starts as one memorable detail.",
    image: {
      src: "assets/note-menu.webp",
      alt: "Blank menu paper on a restaurant table with glassware and linen.",
    },
  },
  {
    number: "03",
    title: "Shape the story",
    description: "We edit those details into a point of view people can recognize and remember.",
    annotation: "The frame should feel like someone was invited in.",
    image: {
      src: "assets/hero-street.webp",
      alt: "Quiet local street with an old wall, shop entrance, and a blurred passerby.",
    },
  },
  {
    number: "04",
    title: "Build the rhythm",
    description: "We turn the story into a journal, series, campaign, or calendar that can continue.",
    annotation: "One story becomes a calendar only when the rules are clear.",
    image: {
      src: "assets/note-table.webp",
      alt: "Studio table with papers, pencils, fabric, and contact sheets.",
    },
  },
];

export const services: Service[] = [
  {
    number: "01",
    title: "Story Direction",
    description: "Editorial territories, story angles, campaign framing, and field prompts.",
    detail: "For brands that need a point of view before they need a content calendar.",
    image: {
      src: "assets/hero-notes.webp",
      alt: "Studio table with paper notes, pencils, and contact sheet fragments.",
    },
  },
  {
    number: "02",
    title: "Field Photography",
    description: "Documentary photo direction for restaurants, shops, routes, studios, and makers.",
    detail: "Small crews, specific prompts, real people, and no generic content day energy.",
    image: {
      src: "assets/case-restaurant-02.webp",
      alt: "Restaurant kitchen prep scene with hands, herbs, and plates.",
    },
  },
  {
    number: "03",
    title: "Short-form Editing",
    description: "Social-first edits, recurring formats, captions, hooks, and publishing rhythm.",
    detail: "A series gives people something to recognize, save, and return to.",
    image: {
      src: "assets/case-route-01.webp",
      alt: "Old local street with weathered walls, small shops, and morning light.",
    },
  },
  {
    number: "04",
    title: "Campaign Journals",
    description: "Seasonal campaign diaries, field reports, launch stories, and archive pages.",
    detail: "For places that need the campaign to feel collected, not announced.",
    image: {
      src: "assets/note-table.webp",
      alt: "Studio table with papers, pencils, fabric, and contact sheets.",
    },
  },
  {
    number: "05",
    title: "Brand Voice Notes",
    description: "Tone, captions, recurring phrases, editorial rules, and seasonal publishing notes.",
    detail: "A practical voice guide for the people who keep posting after the shoot.",
    image: {
      src: "assets/note-hands.webp",
      alt: "Maker's hands holding tactile cloth or material.",
    },
  },
];

export const fieldNotes: FieldNote[] = [
  {
    src: "assets/note-menu.webp",
    alt: "Blank menu paper on a restaurant table with glassware and linen.",
    note: "Before service.",
    meta: "Table, evening prep",
    category: "MENU",
  },
  {
    src: "assets/note-market.webp",
    alt: "Morning market produce baskets and hands in natural light.",
    note: "The street people remember.",
    meta: "Morning market",
    category: "STREET",
  },
  {
    src: "assets/note-table.webp",
    alt: "Studio table with papers, pencils, fabric, and contact sheets.",
    note: "Materials tell first.",
    meta: "Studio table",
    category: "NOTES",
  },
  {
    src: "assets/note-corner.webp",
    alt: "Quiet street corner with weathered wall and shop edge.",
    note: "A route worth saving.",
    meta: "Old corner",
    category: "ROUTE",
  },
  {
    src: "assets/note-coffee.webp",
    alt: "Coffee being poured into a cup under warm light.",
    note: "The quiet part of the story.",
    meta: "Coffee pour",
    category: "TABLE",
  },
  {
    src: "assets/note-hands.webp",
    alt: "Maker's hands holding tactile cloth or material.",
    note: "Real work, real texture.",
    meta: "Maker hands",
    category: "HANDS",
  },
];

