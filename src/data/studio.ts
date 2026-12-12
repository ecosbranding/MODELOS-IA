export type ModelId = "sergio" | "natalia" | "pareja";
export type GarmentId = "camiseta" | "pantalon" | "completo";
export type StyleId = "lifestyle" | "editorial" | "ecommerce" | "urbano";
export type PoseVariant =
  | "stand"
  | "walk"
  | "turn"
  | "back"
  | "lean"
  | "sit"
  | "hands"
  | "embrace";

export interface ModelInfo {
  id: ModelId;
  index: string;
  name: string;
  firstName: string;
  role: string;
  meta: string;
  image?: string;
  pairImages?: string[];
  imageAlt: string;
}

export const SERGIO_IDENTITY = `Sergio Perdomo — A real Colombian man with authentic Colombian-Latino appearance, apparent age 27 to 29 years, height 1.75 m, naturally athletic and proportionate build — not exaggerated fitness, not a bodybuilder. Broad shoulders, wide back, proportionate chest, naturally narrow waist, flat abdomen with subtle natural definition. Proportionate arms and forearms with a natural masculine look. Proportionate, naturally toned legs. Light brown olive Latino-Colombian skin. Dark brown wavy hair with a natural middle part / soft wolf cut. A very handsome, natural masculine Latino face: defined but natural jawline, marked cheekbones, straight Latino nose, thick natural eyebrows, medium masculine lips, a natural masculine Latino gaze.`;

export const NATALIA_IDENTITY = `Natalia Carvajal — A real Colombian woman with authentic Colombian-Latina appearance, apparent age 23 to 25 years, height 1.65 m, proportionate athletic commercial Latin figure, Colombian fashion-model type. Soft shoulders, delicate natural collarbones, natural proportionate bust, defined waist, proportionate hips with a soft hourglass shape, naturally lifted glutes, toned proportionate legs. Light brown olive Latino-Colombian skin. Long wavy dark brown hair with a soft caramel balayage. A very beautiful, natural feminine Latina face: soft cheekbones, a fine natural Latino nose, naturally full lips, a soft feminine jawline. Very natural editorial lifestyle makeup.`;

export const MODELS: ModelInfo[] = [
  {
    id: "sergio",
    index: "01",
    name: "Sergio Perdomo",
    firstName: "Sergio",
    role: "Modelo masculino",
    meta: "1.75 m · 27–29 años",
    image: "/images/sergio.jpg",
    imageAlt: "Retrato editorial de Sergio Perdomo, modelo masculino de LEM MODA",
  },
  {
    id: "natalia",
    index: "02",
    name: "Natalia Carvajal",
    firstName: "Natalia",
    role: "Modelo femenina",
    meta: "1.65 m · 23–25 años",
    image: "/images/natalia.jpg",
    imageAlt: "Retrato editorial de Natalia Carvajal, modelo femenina de LEM MODA",
  },
  {
    id: "pareja",
    index: "03",
    name: "Sergio + Natalia",
    firstName: "La pareja",
    role: "Modo pareja",
    meta: "Química real · lifestyle",
    image: "/images/pareja.jpg",
    imageAlt: "Sergio y Natalia, pareja real de modelos de LEM MODA",
  },
];

export interface GarmentType {
  id: GarmentId;
  name: string;
  framing: string;
  description: string;
  noun: string;
  prompt: string;
}

export const GARMENTS: GarmentType[] = [
  {
    id: "camiseta",
    name: "Solo camiseta",
    framing: "Cabeza → cadera",
    description:
      "Plano medio o plano tórax que muestra cuello, hombros, mangas, sisa, pecho, costados y estampado completo.",
    noun: "t-shirt",
    prompt: `FRAMING — MEDIUM SHOT / CHEST PLANE: vertical composition from just above the top of the head down to the hip line. The entire featured top must be fully visible and legible: neckline, shoulders, sleeve construction, armholes and side seams, chest, sides, hem, and the complete print or design. Do not crop the top, do not cover it with crossed arms, hair or a bag. Leave a little breathing room above the head and below the hips. The face and the featured garment are both hero elements.`,
  },
  {
    id: "pantalon",
    name: "Solo pantalón",
    framing: "Cintura → zapatos",
    description:
      "Encuadre desde la cintura hasta los zapatos: pretina, pasadores, tiro, cadera, piernas, bota, caída y largo.",
    noun: "pair of pants",
    prompt: `FRAMING — WAIST-DOWN FULL-LENGTH: vertical composition from the waistband down to the shoes, with the feet fully inside the frame. The featured pants must be fully visible and legible: waistband, belt loops, fly, rise, hips, thighs, knees, leg silhouette, hem, fall, drape and full length, together with the footwear. The upper body may only appear partially at the top edge; never crop the pants.`,
  },
  {
    id: "completo",
    name: "Cuerpo completo",
    framing: "Cabeza → pies",
    description:
      "Plano completo de pies a cabeza para vender el look entero: camiseta, pantalón y calzado.",
    noun: "complete outfit",
    prompt: `FRAMING — FULL BODY, HEAD TO TOE: vertical composition showing the complete look from the top of the head to the soles of the shoes, with a little breathing room around the silhouette. The full outfit — top, bottom and footwear — must be visible; do not crop the feet, head or hands.`,
  },
];

export interface PoseInfo {
  id: string;
  group: ModelId;
  title: string;
  detail: string;
  prompt: string;
  variant: PoseVariant;
}

export const POSES: Record<ModelId, PoseInfo[]> = {
  sergio: [
    {
      id: "sergio-peso",
      group: "sergio",
      title: "Peso en una pierna",
      detail: "De pie, girado 12–20°, una mano en el bolsillo y la otra relajada.",
      variant: "stand",
      prompt: `Sergio stands naturally with his weight relaxed on one leg, the other knee slightly loose, torso turned 12 to 20 degrees away from the camera. One hand rests casually inside his front pocket, while the other arm hangs relaxed at his side with naturally soft fingers. Shoulders are low and relaxed, his head has a slight natural tilt, and his gaze returns to the camera with a calm, real masculine expression. Natural contrapposto, never stiff or symmetrical.`,
    },
    {
      id: "sergio-caminando",
      group: "sergio",
      title: "Caminando hacia cámara",
      detail: "Paso natural y casual, con movimiento real de brazos y tela.",
      variant: "walk",
      prompt: `Sergio is captured mid-step, walking casually toward the camera at a natural everyday pace. One heel is lifting, his weight transfers naturally through the stride, and his arms swing softly at his sides without posing. His shoulders stay relaxed, the fabric of the garment moves naturally with the body, and he looks toward the camera with a calm, authentic masculine expression. Candid, effortless, human.`,
    },
    {
      id: "sergio-tres-cuartos",
      group: "sergio",
      title: "Tres cuartos, plano americano",
      detail: "Cuerpo semi girado 3/4, mirada relajada al objetivo.",
      variant: "turn",
      prompt: `American-shot framing. Sergio's body is semi-turned three-quarters away from the camera, with one leg naturally forward and his weight on the back leg. His shoulders are asymmetric and relaxed, hands rest in a natural, unforced position, and his chin is neutral. He looks directly into the lens with a relaxed, confident masculine expression. Elegant, spontaneous and grounded.`,
    },
    {
      id: "sergio-sobre-hombro",
      group: "sergio",
      title: "Sobre el hombro",
      detail: "De espaldas, girando sutilmente la mirada por encima del hombro.",
      variant: "back",
      prompt: `Sergio is turned away from the camera, showing his back and the natural drape of the garment. His weight rests on one leg, his shoulders are relaxed, and his head turns subtly over one shoulder so that his jawline and one eye are visible. One hand rests naturally near his pocket. The posture is loose and natural — not a rigid catalogue back shot.`,
    },
    {
      id: "sergio-perfil",
      group: "sergio",
      title: "Perfil natural",
      detail: "Perfil lateral relajado, mostrando la caída real de la prenda.",
      variant: "lean",
      prompt: `A natural side-profile photograph of Sergio. He stands evenly but relaxed, chin level and calm, one hand resting loosely at his side, the other naturally near his front pocket. His chest is open, his posture is upright without being military-stiff, and his expression is introspective and natural. The side silhouette, shoulder line and garment drape are clearly visible.`,
    },
    {
      id: "sergio-apoyo",
      group: "sergio",
      title: "Apoyo urbano relajado",
      detail: "Recargado ligeramente hacia un lado, actitud urbana sin rigidez.",
      variant: "lean",
      prompt: `Sergio leans lightly against a clean neutral studio wall with one shoulder, keeping most of his weight on one leg. His ankles are relaxed, one knee bent slightly, and both hands rest in a natural, casual position. His head tilts a few degrees, his gaze is calm and direct, and the whole posture reads as relaxed modern urban ease rather than a staged mannequin pose.`,
    },
    {
      id: "sergio-manga",
      group: "sergio",
      title: "Ajuste de la manga",
      detail: "Una mano ajustando suavemente la manga mientras mira a cámara.",
      variant: "stand",
      prompt: `Sergio raises one hand to gently adjust the sleeve or hem of his t-shirt, with a natural wrist and a relaxed elbow. His other arm stays loose at his side. His head is slightly tilted, his eyes move calmly toward the camera and a subtle, genuine expression appears. The gesture must feel absent-minded and human, never styled or theatrical, leaving the sleeve construction and fabric texture clearly visible.`,
    },
  ],
  natalia: [
    {
      id: "natalia-contrapposto",
      group: "natalia",
      title: "Contrapposto natural",
      detail: "Peso en una pierna, cadera suave y hombro contrario adelante.",
      variant: "stand",
      prompt: `Natalia stands in a natural contrapposto: her weight rests fully on one leg while the other stays softly bent, her hip shifts gently to one side and the opposite shoulder comes slightly forward. Arms are relaxed with naturally soft hands, one lightly resting near her hip without posing. Her head tilts slightly, shoulders are low, and she looks at the camera with a warm, real, unforced expression. A soft feminine S-curve, never exaggerated.`,
    },
    {
      id: "natalia-oreja",
      group: "natalia",
      title: "Mano tras la oreja",
      detail: "Girada 3/4, acomodando suavemente el cabello detrás de la oreja.",
      variant: "turn",
      prompt: `Natalia is turned three-quarters toward the camera. She gently tucks a strand of hair behind her ear with one hand, elbow soft and wrist natural; her other arm hangs relaxed. Her head has a slight, natural tilt and her gaze meets the camera with an effortless soft expression. The gesture looks private and habitual, like a real moment between shots, never a rehearsed beauty pose.`,
    },
    {
      id: "natalia-caminando",
      group: "natalia",
      title: "Caminar suave",
      detail: "Caminando hacia cámara con movimiento natural de cadera.",
      variant: "walk",
      prompt: `Natalia walks gently toward the camera with a natural, unhurried stride. One foot crosses slightly in front, her hips move naturally with the step, and her arms swing softly close to her body. The garment moves with her, her shoulders are relaxed, her chin is level and her gaze is confident and natural. Spontaneous, real movement and true fashion-session energy.`,
    },
    {
      id: "natalia-espalda",
      group: "natalia",
      title: "De espaldas con giro",
      detail: "Mostrando la espalda y la caída de la prenda, con un giro sutil.",
      variant: "back",
      prompt: `Natalia stands with her back to the camera so the back of the look and the natural drape of the fabric are clearly visible. Her weight rests on one leg with a slight hip shift, and she turns her head gently over her shoulder toward the camera. One hand rests loosely at her side or lightly near her waist. Her posture is relaxed and feminine, never stiff or square to the camera.`,
    },
    {
      id: "natalia-sentada",
      group: "natalia",
      title: "Sentada de lado",
      detail: "En el piso, piernas juntas hacia un lado. Ideal para pantalón.",
      variant: "sit",
      prompt: `Natalia sits on the studio floor in side profile, both legs bent and together, swept to one side. Her torso is slightly forward and relaxed, one hand rests naturally on the floor or near her shins, and her head turns softly toward the camera. The leg line, rise, knees, drape and full length of the garment are clearly readable. Natural, editorial and comfortable, not contrived.`,
    },
    {
      id: "natalia-s",
      group: "natalia",
      title: "Curva en S",
      detail: "Plano americano con curva suave y mirada serena al objetivo.",
      variant: "stand",
      prompt: `American-shot framing. Natalia's body creates a gentle natural S-curve: weight on one leg, hip subtly shifted, shoulders relaxed and asymmetric. One arm hangs loosely, the other rests with soft fingers near her waist. Her head tilts slightly and her gaze is soft, direct and serene. Elegant, modern and completely human — no stiff symmetrical catalogue stance.`,
    },
  ],
  pareja: [
    {
      id: "pareja-manos-camino",
      group: "pareja",
      title: "De la mano, caminando",
      detail: "Hacia cámara, tomados de la mano, mirándose y sonriendo.",
      variant: "hands",
      prompt: `Sergio and Natalia walk together toward the camera holding hands. Their stride is naturally synchronized, their bodies angled slightly inward toward each other, and they turn their heads to look at one another with genuine, relaxed smiles. Their free arms hang naturally, their fingers interlace comfortably, and the closeness reads as a real couple — not two models placed side by side.`,
    },
    {
      id: "pareja-costado",
      group: "pareja",
      title: "Caminando de costado",
      detail: "Como si caminaran por la calle, muy cerca uno del otro.",
      variant: "walk",
      prompt: `Sergio and Natalia walk together across the frame in profile, as if strolling down a quiet street. They stay very close, shoulders almost touching, hands naturally connected or brushing, moving at the same easy rhythm. Their expressions are relaxed and absorbed in the moment, perhaps sharing a quiet laugh. Candid documentary-like couple energy, no posing for the lens.`,
    },
    {
      id: "pareja-abrazo-atras",
      group: "pareja",
      title: "Abrazo por detrás",
      detail: "Él la abraza por la cintura; ella descansa sobre su pecho.",
      variant: "embrace",
      prompt: `Sergio stands close behind Natalia, wrapping both arms naturally around her waist. She rests her back softly against his chest and relaxes her shoulders into him. They look toward the camera, or off to one side, with calm, genuine expressions. His chin is near her temple, their bodies fit together comfortably, and the affection feels real, familiar and unforced.`,
    },
    {
      id: "pareja-cabeza-pecho",
      group: "pareja",
      title: "Cabeza sobre el pecho",
      detail: "Ella recuesta su cabeza sobre el pecho u hombro de él.",
      variant: "embrace",
      prompt: `Natalia rests the side of her head softly on Sergio's chest or shoulder, her eyes calm and her expression tender. He holds her close with one arm around her shoulders and the other around her waist, his cheek resting gently near her hair. Both look toward the camera or slightly off-camera. The embrace is warm, protective and completely natural, with real couple intimacy.`,
    },
    {
      id: "pareja-frente-frente",
      group: "pareja",
      title: "Frente a frente",
      detail: "Muy cerca; ella mira hacia arriba y él hacia ella, con complicidad.",
      variant: "embrace",
      prompt: `Sergio and Natalia stand facing each other, very close. She lifts her eyes to look up at him, and he looks down into her eyes with a private, playful complicity. His hands rest lightly at her waist or upper arms, while her hands rest softly on his forearms. Shoulders relaxed, slight smiles, a genuine micro-moment of connection — nothing theatrical.`,
    },
    {
      id: "pareja-manos-cintura",
      group: "pareja",
      title: "Manos en la cintura",
      detail: "Él detrás de ella, con ambas manos en su cintura.",
      variant: "embrace",
      prompt: `Sergio stands directly behind Natalia with both hands resting naturally on her waist. She faces the camera with a soft, genuine smile, her head slightly tilted back toward him, one hand resting over his hand. Their silhouettes overlap naturally, bodies relaxed and close. Warm, honest couple portraiture with real chemistry and no catalogue stiffness.`,
    },
    {
      id: "pareja-piso-abrazo",
      group: "pareja",
      title: "Sentados, ella sobre él",
      detail: "En el piso; ella recostada sobre el pecho u hombro de Sergio.",
      variant: "sit",
      prompt: `Sergio and Natalia sit together on the studio floor, very relaxed. She leans back into his chest, resting her head against his shoulder, while his arm wraps loosely around her. Their legs settle in comfortable, natural positions, and both look toward the camera or share a quiet look. Intimate, unhurried and completely believable.`,
    },
    {
      id: "pareja-piso-lado",
      group: "pareja",
      title: "Sentados lado a lado",
      detail: "Ligeramente girados a cámara, piernas relajadas y naturales.",
      variant: "sit",
      prompt: `Sergio and Natalia sit on the floor side by side, slightly turned toward the camera. Their legs are relaxed and naturally arranged — one knee up, the other extended — and their hands rest close together, perhaps lightly touching. They lean subtly toward each other with easy, genuine expressions. A candid, editorial couple-lifestyle frame.`,
    },
    {
      id: "pareja-tres-cuartos",
      group: "pareja",
      title: "Tres cuartos, él detrás",
      detail: "Él ligeramente detrás; ella inclina la cabeza hacia él.",
      variant: "stand",
      prompt: `Both stand in a three-quarter view, Sergio positioned slightly behind Natalia. She inclines her head gently toward him, one shoulder relaxing back against his chest, while his hand rests naturally at her waist. Their expressions are calm and connected, with a subtle shared smile. Elegant couple editorial, intimate but composed.`,
    },
    {
      id: "pareja-risa",
      group: "pareja",
      title: "Risa espontánea",
      detail: "Riéndose entre ellos hacia un lado. Foto espontánea real.",
      variant: "hands",
      prompt: `A spontaneous moment captured mid-session: Sergio and Natalia laugh together, looking off to one side at something outside the frame. Their heads lean toward each other, shoulders loose, hands naturally touching or intertwined. The laughter is real and unposed — slightly imperfect, alive, like a genuine behind-the-scenes fashion photograph.`,
    },
    {
      id: "pareja-beso-frente",
      group: "pareja",
      title: "Beso en la frente",
      detail: "Él besa suavemente la parte superior de la cabeza de ella.",
      variant: "embrace",
      prompt: `Sergio gently kisses the top of Natalia's head or her forehead, his lips barely touching her hair, his eyes softly closed. She relaxes into him with a tender, content expression, her hand resting on his chest or arm. His other hand cups the back of her head or rests at her waist. Tender, respectful and deeply real.`,
    },
    {
      id: "pareja-mano-pecho",
      group: "pareja",
      title: "Mano sobre el pecho",
      detail: "Ella posa una mano en el pecho de él; ambos se miran de cerca.",
      variant: "embrace",
      prompt: `Natalia places one hand gently on Sergio's chest while they look at each other from very close. Her other hand rests at his waist; his hands settle naturally on her waist or forearms. Their faces are near, expressions soft and playful, with a quiet smile that suggests a real conversation. Genuine, magnetic couple chemistry.`,
    },
    {
      id: "pareja-caminata-lenta",
      group: "pareja",
      title: "Caminata lenta juntos",
      detail: "Muy juntos, caminando lentamente hacia la cámara de la mano.",
      variant: "hands",
      prompt: `Sergio and Natalia move slowly toward the camera hand in hand, bodies very close. Their pace is calm and natural, shoulders soft, heads occasionally leaning toward one another. Their expressions are serene and comfortable rather than posed for the lens. The image should feel like a still from a real couple's lifestyle campaign.`,
    },
    {
      id: "pareja-editorial",
      group: "pareja",
      title: "Editorial urbano couple",
      detail: "Estilo editorial urbano moderno, relajado y natural.",
      variant: "embrace",
      prompt: `Modern editorial couple-lifestyle direction. Sergio and Natalia stand close in a relaxed, contemporary pose: his arm loosely around her waist, her shoulder resting against him, both captured slightly off-guard. Their faces are calm and natural, with genuine micro-expressions and real physical ease. The frame should feel like a premium urban fashion campaign about a real couple, never a stiff two-person catalogue lineup.`,
    },
  ],
};

export interface StyleInfo {
  id: StyleId;
  name: string;
  tagline: string;
  description: string;
  gradient: string;
  dark?: boolean;
  prompt: string;
}

export const STYLES: StyleInfo[] = [
  {
    id: "lifestyle",
    name: "Natural Lifestyle",
    tagline: "Suave · cercano",
    description: "Luz natural de estudio, fondo beige crema y una sesión de marca moderna colombiana.",
    gradient: "linear-gradient(135deg, #f2e9dc 0%, #ddcfba 58%, #c8b69d 100%)",
    prompt: `PHOTOGRAPHIC STYLE — NATURAL LIFESTYLE: premium natural-lifestyle fashion campaign for a modern Colombian clothing brand. Soft, diffused natural daylight, like a large window in a bright studio, gently wrapping the subject. Warm light-beige or pearl-grey seamless studio backdrop with subtle tonal falloff. Relaxed, approachable, current styling with premium fabric texture. It must feel like a real brand session, not a catalogue template.`,
  },
  {
    id: "editorial",
    name: "Editorial de Moda",
    tagline: "Magazine · producido",
    description: "Estilo revista, iluminación producida y presencia de pose más elegante.",
    gradient: "linear-gradient(135deg, #34312a 0%, #5b5346 52%, #b6a48a 100%)",
    dark: true,
    prompt: `PHOTOGRAPHIC STYLE — FASHION EDITORIAL: contemporary fashion-magazine editorial. Controlled, produced studio lighting with a soft directional key light, gentle fill and sculpted, elegant shadow. Refined composition with elevated negative space and a more intentional, elegant pose presence. Premium fashion-publication aesthetic, understated luxury, sophisticated tonal range.`,
  },
  {
    id: "ecommerce",
    name: "Catálogo Premium",
    tagline: "Limpio · vendedor",
    description: "Iluminación limpia y definición total de la prenda, ideal para e-commerce.",
    gradient: "linear-gradient(135deg, #faf8f3 0%, #eae4d9 55%, #d1c7b7 100%)",
    prompt: `PHOTOGRAPHIC STYLE — PREMIUM E-COMMERCE CATALOG: high-end e-commerce fashion photography. Clean, bright, even lighting with excellent definition of the garment, fabric and stitching. True-to-life color accuracy and natural contrast. Crisp, premium product presentation designed to sell the clothing. Minimal pearl-grey or light beige seamless studio background, no distractions.`,
  },
  {
    id: "urbano",
    name: "Urban Street Style",
    tagline: "Calle · aesthetic",
    description: "Fondo neutro urbano, luz exterior suave y energía de campaña actual.",
    gradient: "linear-gradient(135deg, #77736b 0%, #9b968c 50%, #c9c3b8 100%)",
    dark: true,
    prompt: `PHOTOGRAPHIC STYLE — URBAN STREET STYLE: modern urban street-style campaign. Neutral aesthetic urban backdrop — warm concrete, stone walls, quiet modern architecture or a calm city sidewalk — softly blurred with shallow depth of field. Soft overcast or late-afternoon daylight with natural highlights and gentle shadows. Relaxed contemporary styling, spontaneous real-city energy and elevated fashion-campaign quality, never a tourist snapshot.`,
  },
];

export interface QuickDirection {
  label: string;
  text: string;
}

export const QUICK_DIRECTIONS: QuickDirection[] = [
  { label: "También por la espalda", text: "Incluye también una toma del look por la espalda." },
  { label: "Más romántico", text: "Haz la pose más romántica y cercana, con química natural de pareja." },
  { label: "Caminando y riendo", text: "Que estén caminando y riéndose de forma espontánea." },
  { label: "Más tiro del pantalón", text: "Que se vea mejor el tiro y el calce del pantalón." },
  { label: "Pose más relajada", text: "Haz la pose aún más relajada, humana y espontánea." },
  { label: "Estilo urbano", text: "Quiero un estilo de sesión urbana moderna." },
  { label: "Más naturalidad", text: "Evita cualquier sensación artificial; quiero máxima naturalidad." },
  { label: "Textura de la tela", text: "Resalta la textura real de la tela y los detalles de confección." },
];

export const MAX_FREE_TEXT = 500;

export const STEP_META = [
  { id: "paso-modelo", label: "Modelo", caption: "Identidad base" },
  { id: "paso-prenda", label: "Prenda", caption: "Producto y encuadre" },
  { id: "paso-pose", label: "Pose", caption: "Dirección corporal" },
  { id: "paso-instrucciones", label: "Instrucciones", caption: "Dirección libre" },
  { id: "paso-estilo", label: "Estilo", caption: "Acabado fotográfico" },
] as const;

export const ASPECT_RATIO = "3:4";

export function getModel(id: ModelId): ModelInfo {
  return MODELS.find((model) => model.id === id) ?? MODELS[0];
}

export function getGarment(id: GarmentId): GarmentType {
  return GARMENTS.find((garment) => garment.id === id) ?? GARMENTS[0];
}

export function getStyle(id: StyleId): StyleInfo {
  return STYLES.find((style) => style.id === id) ?? STYLES[0];
}
