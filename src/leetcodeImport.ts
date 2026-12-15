/**
 * LeetCode has no official export, but while you're logged in this address returns every problem
 * along with your status on it ("ac" = accepted). Another site can't read it for you, so the
 * import page asks you to open it and paste what it shows.
 */
export const LEETCODE_DATA_URL = 'https://leetcode.com/api/problems/all/'

export type ParsedImport = { ok: true; solved: string[] } | { ok: false; error: string }

interface Pair { status?: string | null; stat?: { question__title_slug?: string } }

export function parseLeetCode(text: string): ParsedImport {
  let data: { user_name?: string; stat_status_pairs?: Pair[] } | null
  try { data = JSON.parse(text) } catch { data = null }
  if (!data || !Array.isArray(data.stat_status_pairs)) {
    return { ok: false, error: "That isn't LeetCode's problem data. Make sure you copied the whole page. It's one long block of text starting with {\"user_name\"." }
  }
  if (data.user_name === '') {
    return { ok: false, error: "LeetCode didn't know who you were. Log in to leetcode.com in the same browser, reload the data page and copy it again." }
  }
  const solved = data.stat_status_pairs.flatMap((p) => (p.status === 'ac' && p.stat?.question__title_slug ? [p.stat.question__title_slug] : []))
  return { ok: true, solved }
}
