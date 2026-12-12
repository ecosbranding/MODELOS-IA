const COLOR_MAP: Record<string, string> = {
  negro: "#1b1a17",
  blanco: "#f8f6f0",
  hueso: "#eae3d5",
  crema: "#efe7d8",
  crudo: "#e5dccb",
  beige: "#d8c7ae",
  arena: "#d8cbb7",
  marfil: "#f3ede1",
  gris: "#8d8a83",
  "gris perla": "#d9d7d0",
  "gris claro": "#cfccc4",
  "gris oscuro": "#565450",
  plata: "#c9c7c1",
  azul: "#3e5a75",
  "azul marino": "#232e3f",
  "azul claro": "#9db6c9",
  celeste: "#a7c3d6",
  denim: "#4c6a86",
  verde: "#54604a",
  oliva: "#6b6a4c",
  khaki: "#a49a7d",
  menta: "#b9cbbb",
  rojo: "#93332f",
  vino: "#5d272f",
  borgona: "#612a33",
  rosado: "#d9aeb1",
  rosa: "#d9aeb1",
  terracota: "#b06b4e",
  naranja: "#c07a44",
  mostaza: "#b5964f",
  amarillo: "#d9c169",
  cafe: "#6d4f3a",
  café: "#6d4f3a",
  marron: "#6d4f3a",
  marrón: "#6d4f3a",
  chocolate: "#4d372b",
  camel: "#b48d68",
  caqui: "#a49a7d",
  morado: "#67547c",
  lila: "#bcadc9",
  purpura: "#67547c",
  púrpura: "#67547c",
  dorado: "#b69a5c",
  plateado: "#c9c7c1",
  transparente: "#ede9e1",
};

export function colorToCss(color: string): string | null {
  const normalized = color.trim().toLowerCase();
  if (!normalized) return null;

  if (COLOR_MAP[normalized]) return COLOR_MAP[normalized];

  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(normalized)) return normalized;

  const keys = Object.keys(COLOR_MAP).sort((a, b) => b.length - a.length);
  const match = keys.find((key) => normalized.includes(key));
  if (match) return COLOR_MAP[match];

  return null;
}
