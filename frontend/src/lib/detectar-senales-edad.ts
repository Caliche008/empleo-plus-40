/** Señales textuales explícitas; no clasifica legalmente ni deduce edad. */
const REGLAS = [
  /\b(?:edad m[aá]xima|m[aá]ximo de edad|l[ií]mite de edad|edad l[ií]mite)\s*(?:de\s*|:\s*)?\d{1,2}\s*a[nñ]os?/gi,
  /\b(?:edad(?:es)?\s*(?:entre|de)\s*\d{1,2}\s*(?:y|a|-)\s*\d{1,2}\s*a[nñ]os|entre\s*\d{1,2}\s*y\s*\d{1,2}\s*a[nñ]os\s+de\s+edad)/gi,
  /\b(?:menor(?:es)?|mayor(?:es)?)\s+de\s+\d{1,2}\s+a[nñ]os\s+de\s+edad/gi,
  /\b(?:tener|edad)\s+(?:hasta|m[aá]ximo(?:\s+de)?)\s+\d{1,2}\s+a[nñ]os/gi,
  /\b(?:solo|s[oó]lo|[uú]nicamente)\s+(?:personas\s+)?j[oó]venes\b/gi,
];
export function detectarSenalesEdad(texto: string): string[] {
  return [...new Set(REGLAS.flatMap(regla => [...texto.slice(0, 20000).matchAll(regla)].map(m => m[0])))];
}
