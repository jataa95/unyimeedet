/**
 * All copy and artwork data for the site lives here.
 * Titles, media, sizes and the quoted lines come from the artist's own captions.
 * Sizes are recorded as the artist lists them; set `unit` once it is confirmed.
 */

export const site = {
  name: "Unyime Edet",
  handle: "unyimeedet_",
  role: "Figurative painter",
  media: "Oil & Watercolour",
  email: "unyimemosesedet2018@gmail.com",
  instagram: "https://www.instagram.com/unyimeedet_/",
  url: "https://unyimeedet.vercel.app",
  year: 2026,
  unit: "in",
  tagline: "Portraits in oil and watercolour of gaze, stillness, and the light people carry.",
  builtBy: { name: "oj.dzn", href: "https://ojdzn.vercel.app" },
};

export type View = { src: string; alt: string; w: number; h: number; caption?: string };

export type Work = {
  slug: string;
  no: string;
  title: string;
  medium: string;
  size: string;
  tag: string;
  note: string;
  image: View;
  views: View[];
};

const v = (src: string, w: number, h: number, alt: string, caption?: string): View => ({ src: `/works/${src}.webp`, w, h, alt, caption });

export const works: Work[] = [
  {
    slug: "supplication",
    no: "01",
    title: "Supplication",
    medium: "Oil on canvas",
    size: "55 × 60",
    tag: "Spirit",
    note: "A small figure in stripes, head bowed against a cool green room, a crown of red hair the only heat in the frame.",
    image: v("supplication", 1423, 1541, "Oil painting of a young girl in a striped dress with bright red hair, head bowed, standing in a teal-green room."),
    views: [v("supplication", 1423, 1541, "Supplication, full view.", "Full view")],
  },
  {
    slug: "eyes-on-target",
    no: "02",
    title: "Eyes on Target",
    medium: "Oil on canvas",
    size: "48 × 44",
    tag: "Focus",
    note: "“When your eye be single, your whole body is full of light.” A man in a gold kaftan lines up the shot over red baize.",
    image: v("eyes", 1408, 1259, "Oil painting of a man in a gold kaftan and red embroidered cap leaning over a red snooker table with a cue."),
    views: [
      v("eyes", 1408, 1259, "Eyes on Target, full view.", "Full view"),
      v("eyes-studio", 1440, 1293, "Eyes on Target hanging on the timber wall of the studio beside a crate.", "On the studio wall"),
      v("artist-eyes", 1440, 1293, "Unyime Edet seated on a stool, studying Eyes on Target on the studio wall.", "With the artist"),
      v("eyes-sketch-full", 788, 708, "The first charcoal drawing for Eyes on Target on a toned orange ground.", "The first drawing"),
    ],
  },
  {
    slug: "just-the-way-you-are",
    no: "03",
    title: "Just the Way You Are",
    medium: "Oil on canvas",
    size: "30 × 32",
    tag: "Womanhood",
    note: "A woman in a red gele against near-black. The sitter is a poet, and wrote a piece in answer to the painting.",
    image: v("justway", 1411, 1567, "Oil portrait of a woman wearing a bright red head wrap against a dark background, looking straight out."),
    views: [
      v("justway", 1411, 1567, "Just the Way You Are, full view.", "Full view"),
      v("justway-wall2", 1440, 1598, "Just the Way You Are pinned to the studio wall beside another canvas.", "Pinned in the studio"),
      v("justway-wall", 1440, 1598, "Just the Way You Are on the timber wall with the palette table below.", "Beside the palette"),
      v("justway-lean", 1440, 1594, "The unstretched canvas leaning against a wall under a larger red painting.", "Unstretched"),
    ],
  },
  {
    slug: "a-safe-zone",
    no: "04",
    title: "A Safe Zone",
    medium: "Oil on canvas",
    size: "38 × 46",
    tag: "Home",
    note: "Wrapped in white linen among house plants, she glances toward the window. A painting about the room that holds you.",
    image: v("safezone", 1337, 1600, "Oil painting of a woman draped in white cloth standing among monstera and house plants, looking over her shoulder."),
    views: [
      v("safezone", 1337, 1600, "A Safe Zone, full view.", "Full view"),
      v("safezone-room", 1440, 1723, "A Safe Zone hanging beside a sheer curtain with a monstera below.", "In the room"),
      v("safezone-wall", 1440, 1723, "A Safe Zone hanging on a grey wall.", "On the wall"),
      v("safezone-angle", 1440, 1723, "A Safe Zone seen at an angle, showing the canvas edge.", "From the side"),
    ],
  },
  {
    slug: "the-stare",
    no: "05",
    title: "The Stare",
    medium: "Oil on canvas",
    size: "27 × 29",
    tag: "Soul",
    note: "A level, unhurried look. Palette-knife greys break into blocks around a dotted white blouse and a single turquoise bead.",
    image: v("stare", 1420, 1539, "Oil portrait of a woman with full dark hair in a dotted white blouse and beaded necklace against blocky grey-blue strokes."),
    views: [
      v("stare", 1420, 1539, "The Stare, full view.", "Full view"),
      v("stare-studio", 1440, 1560, "The Stare as an unstretched canvas in the studio, raw edges showing.", "Unstretched"),
    ],
  },
];

export const watercolours: Work[] = [
  {
    slug: "the-gaze",
    no: "06",
    title: "The Gaze",
    medium: "Watercolour on paper",
    size: "21 × 24",
    tag: "Watercolour",
    note: "Pigment pooled and left to bloom. The face is found where the water was held back.",
    image: v("gaze", 1365, 1600, "Watercolour portrait of a man in a patterned cap, built from loose blooms of orange, red and teal pigment on white paper."),
    views: [
      v("gaze", 1365, 1600, "The Gaze, full view.", "Full view"),
      v("gaze-board", 1366, 1600, "The Gaze stapled to the drawing board.", "On the board"),
      v("gaze-angle", 1366, 1600, "The Gaze photographed at an angle while still wet.", "Still wet"),
    ],
  },
  {
    slug: "states-of-existence",
    no: "07",
    title: "States of Existence",
    medium: "Watercolour on paper",
    size: "21 × 24",
    tag: "Watercolour",
    note: "A figure in a patterned scarf, hand to brow. Three gestures for the past, the present and the future.",
    image: v("states", 1366, 1600, "Watercolour of a figure in a pink patterned scarf with one hand pressed to the brow, olive washes dripping down the paper."),
    views: [
      v("states", 1366, 1600, "States of Existence, full view.", "Full view"),
      v("states-board", 1366, 1600, "States of Existence on the drawing board, full sheet with staples.", "Full sheet"),
    ],
  },
];

export const allWorks = [...works, ...watercolours];

export const states = [
  { when: "The past", word: "Reminisced" },
  { when: "The present", word: "Overwhelmed" },
  { when: "The future", word: "Vague" },
];

export const themes = ["Gaze", "Stillness", "Womanhood", "Supplication", "Home", "Light", "Soul", "Memory", "Spirit", "Presence"];

export const process = [
  {
    no: "01",
    title: "The drawing",
    body: "Every painting starts as a loose drawing on a warm, toned ground. Gesture, proportion and the tilt of a head get settled before any colour goes down.",
    image: v("eyes-sketch-full", 788, 708, "Charcoal underdrawing of a man with a snooker cue, drawn on an orange-toned canvas with construction lines."),
  },
  {
    no: "02",
    title: "Finding the form",
    body: "Planes of the face are blocked in with angular strokes. The geometry of a cap, a cheekbone or a fold of cloth carries the structure.",
    image: v("eyes-sketch-detail", 828, 744, "Close view of the charcoal drawing of the head and patterned cap."),
  },
  {
    no: "03",
    title: "Holding the light",
    body: "The darks deepen and the light is placed last: a lit forehead, a gold sleeve, a red table. That light is what the eye goes to first.",
    image: v("eyes", 1408, 1259, "The finished painting Eyes on Target."),
  },
];

export type Film = { src: string; poster: string; title: string; caption: string; w: number; h: number };

export const films: Film[] = [
  { src: "/film/justway-process.mp4", poster: "/film/justway-process.webp", title: "Just the Way You Are", caption: "From the first line to the wall", w: 720, h: 800 },
  { src: "/film/eyes-process.mp4", poster: "/film/eyes-process.webp", title: "Eyes on Target", caption: "Building the gold", w: 720, h: 646 },
  { src: "/film/states-process.mp4", poster: "/film/states-process.webp", title: "States of Existence", caption: "Watercolour, wet into wet", w: 720, h: 844 },
  { src: "/film/states-desk.mp4", poster: "/film/states-desk.webp", title: "At the desk", caption: "Notes beside the work", w: 720, h: 844 },
  { src: "/film/studio-tour.mp4", poster: "/film/studio-tour.webp", title: "The studio", caption: "Paper, palette, window light", w: 720, h: 842 },
];

export const details = [
  { src: "/works/detail-supplication.webp", title: "A crown of red", from: "Supplication" },
  { src: "/works/detail-eyes.webp", title: "Geometry of a cap", from: "Eyes on Target" },
  { src: "/works/detail-justway.webp", title: "Light on the cheek", from: "Just the Way You Are" },
  { src: "/works/detail-gaze.webp", title: "Pigment as weather", from: "The Gaze" },
  { src: "/works/detail-safezone.webp", title: "Linen and a hand", from: "A Safe Zone" },
  { src: "/works/detail-stare.webp", title: "One turquoise bead", from: "The Stare" },
  { src: "/works/detail-states.webp", title: "A hand to the brow", from: "States of Existence" },
];

export const artistFacts = [
  { k: "Practice", v: "Figurative painting" },
  { k: "Media", v: "Oil on canvas · Watercolour on paper" },
  { k: "Illustration", v: "Half of a Yellow Sun, illustrated edition" },
  { k: "Commissions", v: "Open, by enquiry" },
];

export const faqs = [
  {
    q: "Are the paintings for sale?",
    a: "Some are available and some are already with collectors. Ask about any piece and the studio will confirm whether it is available, its price and delivery.",
  },
  {
    q: "Do you take portrait commissions?",
    a: "Yes, in oil or watercolour. Tell the studio a little about the person, the size you have in mind and send a few photographs. Composition gets agreed before any paint goes down.",
  },
  {
    q: "Oil or watercolour: which suits a commission?",
    a: "Oil is built up in layers on canvas. It is rich, durable and works well at larger sizes. Watercolour is quicker and more luminous, lets the paper show through, and is framed under glass. The studio can help you choose.",
  },
  {
    q: "How long does a commission take?",
    a: "That depends on size, medium and what is already on the easel. You will get a realistic timeline before you commit.",
  },
  {
    q: "Can a painting be shipped to me?",
    a: "Ask about delivery to your city. The studio will advise on packing, crating and the options available for your location.",
  },
  {
    q: "How do I care for the work?",
    a: "Hang oils away from direct sun, heat and damp, and dust them gently with a soft dry brush. Frame watercolours behind UV-filtering glass and keep them out of strong daylight.",
  },
];

export const nav = [
  { no: "01", label: "Works", href: "#works" },
  { no: "02", label: "Watercolour", href: "#watercolour" },
  { no: "03", label: "Artist", href: "#artist" },
  { no: "04", label: "Studio", href: "#studio" },
  { no: "05", label: "FAQ", href: "#faq" },
];
