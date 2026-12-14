import type { Lang } from '../lang'
import { STRUCTURES } from './concept-langs/structures'
import { TECHNIQUES } from './concept-langs/techniques'

export interface ConceptLang {
  /** How to get this structure or idiom in the language: the built-ins to reach for, and the gotchas. */
  body: string[]
  ops?: [string, string][]
  snippet: string
}
export type ConceptLangTable = Record<string, Partial<Record<Exclude<Lang, 'python'>, ConceptLang>>>

const tables: ConceptLangTable[] = [STRUCTURES, TECHNIQUES]

export const CONCEPT_LANGS: ConceptLangTable = {}
for (const t of tables) for (const [id, v] of Object.entries(t)) CONCEPT_LANGS[id] = { ...CONCEPT_LANGS[id], ...v }
