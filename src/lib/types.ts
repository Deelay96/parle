export type Level = "A1" | "A2" | "B1" | "B2";
export type LevelEst = "A0" | Level;
export const LEVELS: Level[] = ["A1", "A2", "B1", "B2"];
export type Skill = "vocabPassive" | "vocabActive" | "listening" | "reading" | "grammar" | "writing" | "speaking" | "pronunciation";
export const SKILL_LABEL: Record<Skill, string> = {
  vocabPassive: "Passiver Wortschatz", vocabActive: "Aktiver Wortschatz", listening: "Hörverständnis",
  reading: "Leseverständnis", grammar: "Grammatik", writing: "Schreiben", speaking: "Freies Sprechen", pronunciation: "Aussprache",
};
export interface Pair { fr: string; de: string }
export interface Vocab {
  id: string; fr: string; de: string; pos: string; gender?: "m" | "f"; article?: string; plural?: string; fem?: string;
  ipa?: string; level: Level; theme: string; ex: Pair[]; syn: string[]; ant: string[]; coll: string[]; icon?: string; custom?: boolean;
}
export interface FixItem { wrong: string; right: string[]; de: string; why: string }
export interface TransformItem { task: string; from: string; to: string[]; de: string; why: string }
export interface Lesson {
  id: string; level: Level; chapter: string; title: string; fr: string; goal: string; intro: string; tip: string; culture: string;
  grammar?: string; fix: FixItem; transform: TransformItem;
}
export type GrammarExercise =
  | { t: "choice"; q: string; de: string; options: string[]; a: string; why: string }
  | { t: "fill"; q: string; de: string; a: string[]; why: string };
export interface GrammarTopic {
  id: string; level: Level; title: string; sub: string; intro: string; explain: string[]; table?: { head: string[]; rows: string[][]; frCols: number[] };
  examples: Pair[]; compare: string; mistakes: { bad: string; good: string; why: string }[]; mnemonic: string; ex: GrammarExercise[]; tag: string;
}
export interface DailySentence extends Pair { id: string; level: Level; parts: Pair[]; pron: string; grammar: string; grammarId?: string }
export interface ScenarioTurn { c: Pair; options: { fr: string; de: string; ok: boolean; why: string }[]; accept?: string[] }
export interface Scenario { id: string; level: Level; title: string; icon: string; role: string; turns: ScenarioTurn[]; end: Pair }
export interface ListeningItem {
  id: string; level: Level; kind: string; title: string; de: string; lines: { s: string; fr: string; de: string }[];
  questions: { q: string; options: string[]; a: number; why: string }[]; key: string[];
}
export interface StoryNode { text: Pair[]; choices?: { fr: string; de: string; to: string }[]; end?: string }
export interface Story { id: string; level: Level; title: string; de: string; start: string; nodes: Record<string, StoryNode> }
export interface PronLesson {
  id: string; title: string; sub: string; how: string; steps: string[]; words: Pair[]; sentence: Pair; minimal: [Pair, Pair][]; compare?: string;
}
export interface PlacementItem {
  id: string; level: Level; skill: "vocabPassive" | "grammar" | "listening" | "reading" | "order" | "writing"; q: string; text?: string; audio?: string;
  options?: string[]; a: string[]; why: string;
}
