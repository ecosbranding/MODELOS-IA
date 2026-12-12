import {
  NATALIA_IDENTITY,
  SERGIO_IDENTITY,
  type GarmentType,
  type ModelInfo,
  type PoseInfo,
  type StyleInfo,
} from "../data/studio";

export interface PromptInput {
  model: ModelInfo;
  pose: PoseInfo;
  garment: GarmentType;
  style: StyleInfo;
  color: string;
  design: string;
  hasReference: boolean;
  referenceName?: string;
  freeText: string;
}

const COLOUR_TRANSLATIONS: Record<string, string> = {
  negro: "black",
  blanco: "white",
  hueso: "bone",
  crudo: "raw off-white",
  crema: "cream",
  beige: "beige",
  arena: "sand",
  marfil: "ivory",
  gris: "grey",
  "gris perla": "pearl grey",
  "gris claro": "light grey",
  "gris oscuro": "charcoal",
  plata: "silver",
  plateado: "silver",
  azul: "blue",
  "azul marino": "navy blue",
  "azul claro": "light blue",
  celeste: "sky blue",
  denim: "denim blue",
  verde: "green",
  oliva: "olive green",
  khaki: "khaki",
  caqui: "khaki",
  menta: "mint green",
  rojo: "red",
  vino: "wine red",
  borgona: "burgundy",
  borgoña: "burgundy",
  rosado: "pink",
  rosa: "pink",
  terracota: "terracotta",
  naranja: "orange",
  mostaza: "mustard",
  amarillo: "yellow",
  cafe: "brown",
  café: "brown",
  marron: "brown",
  marrón: "brown",
  chocolate: "chocolate brown",
  camel: "camel",
  marino: "navy blue",
  morado: "purple",
  lila: "lilac",
  purpura: "purple",
  púrpura: "purple",
  dorado: "gold",
  transparente: "translucent",
};

function translateColour(colour: string): string {
  const clean = colour.trim();
  if (!clean) return "";
  const normalized = clean.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const keys = Object.keys(COLOUR_TRANSLATIONS).sort((a, b) => b.length - a.length);
  const match = keys.find((key) => {
    const plainKey = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return normalized.includes(plainKey);
  });

  return match ? `${COLOUR_TRANSLATIONS[match]} (${clean})` : clean;
}

const PAIR_DIRECTION = `COUPLE DIRECTION — REAL CHEMISTRY, NOT TWO MODELS SIDE BY SIDE: Sergio and Natalia are a real, loving couple photographed during a relaxed lifestyle session. They must never look like two professional models standing next to each other, posing stiffly for a catalogue. Their body language must feel familiar and connected: weight leaning subtly toward one another, natural physical proximity, relaxed shoulders, an arm or hand that finds the other without thinking, genuine micro-expressions, real complicity. Their interaction should read the way it does in a natural Pinterest or Instagram couple session — spontaneous, tender, human and slightly imperfect.`;

function identityBlock(input: PromptInput): string {
  if (input.model.id === "sergio") {
    return `SUBJECT — FIXED IDENTITY (DO NOT CHANGE):\n${SERGIO_IDENTITY}\n\nIDENTITY LOCK — HIGHEST PRIORITY: This is the exact same Sergio Perdomo in every photograph. Preserve his exact face, facial structure, bone structure, eye shape and spacing, nose, lips, jawline, hairline, hair colour, skin tone and body proportions. Do not change, beautify, rejuvenate, slim, widen, reshape or recolour his face. He must remain immediately recognisable as the same person from any angle and in any lighting. If face-reference images of Sergio are attached, follow them exactly as the absolute identity reference.`;
  }

  if (input.model.id === "natalia") {
    return `SUBJECT — FIXED IDENTITY (DO NOT CHANGE):\n${NATALIA_IDENTITY}\n\nIDENTITY LOCK — HIGHEST PRIORITY: This is the exact same Natalia Carvajal in every photograph. Preserve her exact face, facial structure, bone structure, eye shape and spacing, nose, lips, jawline, hairline, hair colour and balayage, skin tone and body proportions. Do not change, beautify, rejuvenate, slim, widen, reshape or recolour her face. She must remain immediately recognisable as the same person from any angle and in any lighting. If face-reference images of Natalia are attached, follow them exactly as the absolute identity reference.`;
  }

  return `SUBJECTS — FIXED IDENTITIES (DO NOT CHANGE):\n${SERGIO_IDENTITY}\n\n${NATALIA_IDENTITY}\n\nIDENTITY LOCK — HIGHEST PRIORITY: These are the exact same two people in every photograph: Sergio Perdomo and Natalia Carvajal. Preserve both faces, facial structures, eye shapes, noses, lips, jawlines, hairlines, hair colours, skin tones and body proportions exactly. Do not change, beautify, rejuvenate, slim, widen, reshape or recolour either face. They must remain immediately recognisable as the same individuals from any angle and in any lighting. There must be exactly two people in the image, with no additional or duplicated person. If face-reference images of Sergio and Natalia are attached, follow them exactly as the absolute identity reference.\n\n${PAIR_DIRECTION}`;
}

function garmentBlock(input: PromptInput): string {
  const color = translateColour(input.color);
  const design = input.design.trim();
  const colorLine = color
    ? `Exact colour: ${color}.`
    : `Exact colour: keep the garment's real colour; if no reference is provided, use a refined neutral off-white or stone tone from the LEM MODA palette.`;
  const designLine = design
    ? `Exact design, print and details: ${design}.`
    : `Exact design, print and details: keep the garment minimal, well finished and true to the reference; if no reference is provided, use discreet, premium LEM MODA branding only.`;

  const referenceBlock = input.hasReference
    ? `A real product photograph of the exact garment is attached to this prompt${input.referenceName ? ` (reference file: ${input.referenceName})` : ""}. Use it as the one and only garment reference: replicate the exact garment, fabric, colour, wash, cut, fit, seams, stitching, hardware, logo, print, print placement, print scale and finish. Do not redesign, recolour, simplify, add or remove any detail. If any written description conflicts with the reference photo, the reference photo always wins.`
    : `There is no garment reference image: construct the garment faithfully from the written description, keeping the fabric, seams, stitching and finish realistic and premium.`;

  return `GARMENT — MUST BE REPRODUCED EXACTLY:\nFeatured garment: a ${input.garment.noun} from the LEM MODA collection.\n${colorLine}\n${designLine}\n${referenceBlock}\nThe garment is the commercial hero: its cut, proportions, fabric weave, natural creases, colour and design must stay accurate and clearly readable. Do not invent logos or alter the design.`;
}

function garmentContextForCouple(input: PromptInput): string {
  if (input.model.id !== "pareja") return "";
  return `STYLING FOR TWO: Both people appear in the same frame wearing a coherent premium LEM MODA look. The featured ${input.garment.noun} is worn by the person it fits best, and the second person wears a complementary tonal piece from the same collection that does not compete with or hide the featured garment. The two outfits must feel like one editorial story.`;
}

function lightningBlock(input: PromptInput): string {
  const background =
    input.style.id === "urbano"
      ? `Neutral aesthetic urban background — warm concrete, stone, quiet modern architecture or a calm city sidewalk — softly blurred with shallow depth of field and no distracting elements, crowds, signs or text.`
      : `Clean, seamless studio background in pearl grey or warm light beige, with a very subtle tonal falloff. No props, furniture, patterns or distractions.`;

  return `LIGHTING & BACKGROUND:\nProfessional, soft fashion-session lighting, as if produced with a large diffused source and a subtle fill card. Natural catchlights in the eyes, gentle directional shadow that shapes the face, realistic skin specularity and true-to-life colour. No harsh on-camera flash, no flat lighting, no over-lit face.\nBackground: ${background}`;
}

export function buildMasterPrompt(input: PromptInput): string {
  const freeText = input.freeText.trim();
  const isCouple = input.model.id === "pareja";

  const blocks = [
    `LEM MODA — MASTER PROMPT / FASHION CAMPAIGN BRIEF`,
    `Output: one single photograph · Vertical 3:4 · ${input.style.name} · Model: ${input.model.name}`,
    `TASK: Create an ultra-photorealistic fashion campaign photograph for LEM MODA, a modern Colombian clothing brand. Follow every instruction with extreme precision. The final image must look like a real photograph made by a professional fashion photographer during a real studio session with real human models — never like an AI-generated image.`,
    identityBlock(input),
    input.garment.prompt,
    garmentBlock(input),
    garmentContextForCouple(input),
    `POSE & BODY DIRECTION — FOLLOW EXACTLY:\n${input.pose.prompt}\n\nUniversal pose rules: natural contrapposto with the body weight clearly carried on one leg, relaxed low shoulders, an unforced hip shift, a slight natural head tilt, calm facial muscles and anatomically correct hands with relaxed fingers. The stance must never be rigid, symmetrical, robotic, military-straight or mannequin-like. Let the pose breathe; capture the moment just before or after the "official" pose.`,
    isCouple
      ? `CHEMISTRY CHECK FOR THIS FRAME: Their proximity must be natural and their interaction must have a believable emotional reason. Hands should rest where a real partner's hands would rest. Capture a real moment of connection, not a pose demonstration.`
      : `PRESENCE CHECK FOR THIS FRAME: The subject must feel like a real person being photographed, not a model demonstrating a pose. Keep the expression relaxed, present and human.`,
    input.style.prompt,
    lightningBlock(input),
    `CAMERA, COMPOSITION & FINISH:\nShot on a professional full-frame camera with an 85 mm portrait lens at f/2.8 — or f/4 for a full-body look so the complete garment stays sharp. Eye-level perspective, natural lens compression, no wide-angle distortion. Vertical 3:4 composition, balanced framing with intentional breathing room, the face and the featured garment in crisp focus. Natural colour grading, true-to-life skin tones, subtle fine film grain, premium fashion-campaign finish.`,
    `REALISM CHECKLIST — NON-NEGOTIABLE:\n100% real, natural human beings with real skin: visible pores, fine texture, subtle tone variation and natural highlights. Natural hair strands and baby hairs, realistic fabric weave, weight, folds and creases, accurate contact shadows, anatomically correct hands with five fingers, natural nails and real micro-expressions. Preserve authentic human asymmetry. Absolutely no plastic skin, no airbrushed face, no excessive retouching, no CGI or 3D render look, no doll or mannequin appearance, no fake smile and no generic AI aesthetic.`,
    freeText
      ? `ADDITIONAL CLIENT DIRECTION — FOLLOW FAITHFULLY:\n"""${freeText}"""\n(The direction above may be written in Spanish; understand its intent precisely and translate it into the image without altering the locked identities, the garment fidelity or the realism requirements.)`
      : "",
    `AVOID — STRICT:\nAny change to the locked faces, different or reconstructed face, plastic or over-retouched skin, CGI/3D/doll/mannequin look, stiff or symmetrical catalogue pose, fake forced smile, dead eyes, deformed hands or fingers, extra limbs, distorted body or proportions, warped or redesigned garment, invented logo, wrong print placement or scale, generic AI image, low quality, heavy HDR, coloured filters, added text and watermarks.`,
    `FINAL OUTPUT: A single photorealistic vertical 3:4 fashion campaign photograph for LEM MODA, indistinguishable from a real professional fashion session, with the exact same fixed identities, the exact featured garment and natural human energy.`,
  ];

  return blocks.filter(Boolean).join("\n\n");
}

export function buildNegativePrompt(input: PromptInput): string {
  const base = [
    "different face",
    "changed face",
    "altered facial identity",
    "reconstructed face",
    "beautified face",
    "face morphing",
    "different person",
    "inconsistent identity",
    "plastic skin",
    "waxy skin",
    "overly retouched skin",
    "airbrushed face",
    "CGI appearance",
    "3D render appearance",
    "mannequin",
    "doll",
    "stiff pose",
    "rigid posture",
    "symmetrical catalogue pose",
    "cheap catalogue pose",
    "fake forced smile",
    "dead eyes",
    "empty expression",
    "deformed hands",
    "deformed fingers",
    "extra fingers",
    "missing fingers",
    "fused limbs",
    "deformed body",
    "distorted anatomy",
    "incorrect proportions",
    "generic AI image",
    "low quality",
    "over-editing",
    "heavy HDR",
    "oversharpened",
    "blurry",
    "low resolution",
    "cartoon",
    "illustration",
    "anime",
    "painting",
    "digital art",
    "extra limbs",
    "extra person",
    "duplicate person",
    "cloned face",
    "warped eyes",
    "asymmetrical eyes",
    "floating objects",
    "messy background",
    "text",
    "watermark",
    "logo artifacts",
    "coloured filters",
    "distorted clothing",
    "warped fabric",
    "wrong fabric",
    "wrong garment colour",
    "cropped garment",
  ];

  const contextual: string[] = [];

  if (input.model.id === "pareja") {
    contextual.push(
      "two strangers posing together",
      "no chemistry",
      "rigid side-by-side stance",
      "awkward distance between the couple",
      "fake affection",
      "staged romance",
      "more than two people",
      "mismatched couple",
      "identical twins",
    );
  } else {
    contextual.push("more than one person", "unrelated person in frame");
  }

  if (input.hasReference) {
    contextual.push(
      "redesigned garment",
      "recoloured garment",
      "missing print",
      "wrong print placement",
      "wrong print scale",
      "invented logo",
      "warped logo",
      "altered neckline",
      "altered sleeves",
      "altered hem",
      "missing stitch details",
    );
  }

  if (input.garment.id === "camiseta") {
    contextual.push("cropped t-shirt", "hidden print", "covered neckline", "fabric covering the shirt");
  } else if (input.garment.id === "pantalon") {
    contextual.push("cropped pants", "hidden waistband", "missing shoes", "distorted leg line", "wrong rise");
  } else {
    contextual.push("cropped feet", "cropped head", "missing shoes", "incomplete outfit");
  }

  if (input.style.id === "urbano") {
    contextual.push("generic crowded street", "tourist snapshot", "recognisable brand signage");
  }

  return [...base, ...contextual].join(", ");
}

export function buildPromptFile(
  input: PromptInput,
  context: { poseTitle: string; color: string; design: string },
): string {
  const date = new Date().toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return `LEM MODA — ESTUDIO VIRTUAL DE MODELOS
Sesión de dirección · ${date}
Formato: vertical 3:4 · Salida: 1 fotografía de campaña

Modelo: ${input.model.name}
Prenda: ${input.garment.name} · Encuadre ${input.garment.framing}
Color: ${context.color || "a definir"}
Diseño: ${context.design || "a definir"}
Pose: ${context.poseTitle}
Estilo: ${input.style.name}
Referencia de prenda: ${input.hasReference ? input.referenceName ?? "adjunta" : "sin archivo adjunto"}
Instrucciones: ${input.freeText.trim() || "sin instrucciones adicionales"}

────────────────────────────────────────
PROMPT MAESTRO (INGLÉS)
────────────────────────────────────────

${buildMasterPrompt(input)}

────────────────────────────────────────
PROMPT NEGATIVO
────────────────────────────────────────

${buildNegativePrompt(input)}

────────────────────────────────────────
CÓMO USARLO
────────────────────────────────────────
1. Copia el prompt maestro y pégalo en Google Gemini / Nano Banana.
2. Adjunta la foto real de la prenda y, si las tienes, fotos de referencia de los modelos.
3. Genera en formato vertical 3:4. Revisa que el rostro y la prenda se mantengan.
`;
}
