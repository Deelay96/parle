/** Unterpfad der App, zum Beispiel «/parle» auf GitHub Pages. Leer im eigenen Serverbetrieb. */
export const BASE = process.env.NEXT_PUBLIC_BASE ?? "";
/** Statische Ausgabe ohne Serverseite: Azure und OpenAI sind dort nicht verfügbar. */
export const STATIC = process.env.NEXT_PUBLIC_STATIC === "1";
