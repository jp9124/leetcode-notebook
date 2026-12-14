import type { Problem } from '../types'
import { recorder } from '../viz/helpers'

function accountList(input: any): string[][] {
  const v = input?.accounts
  if (!Array.isArray(v) || v.length < 1 || v.length > 6 || !v.every((a) => Array.isArray(a) && a.length >= 2 && a.length <= 5 && a.every((x: unknown) => typeof x === 'string' && x.length > 0 && x.length <= 30)))
    throw new Error('"accounts" must be 1–6 lists like ["Name", "email", ...] with 1–4 emails each')
  return v
}

export const accountsMerge: Problem = {
  id: 721,
  slug: 'accounts-merge',
  title: 'Accounts Merge',
  difficulty: 'Medium',
  category: 'Graphs',
  prompt: 'Each account is [name, email, email, …]. Two accounts belong to the same person if they share any email. Merge them and return each person as [name, sorted emails…].',
  intuition: 'Shared emails link accounts into groups, which is a connected-components problem. Use union-find over the emails. Inside an account, union every email with the account\'s first email. When all accounts are done, each email\'s root identifies its person. Group by root, then sort.',
  steps: ['For each account: register each email (parent = itself), remember its owner name, and union it with the account\'s first email.', 'Group every email by find(email).', 'For each group: [owner name] + sorted emails.'],
  time: 'O(E log E) for the sorting, with near-constant union-find',
  space: 'O(E)',
  concepts: ['union-find', 'hash-map', 'sorting'],
  pitfalls: ['Two different people can share a name. Merge on emails, never on names.', 'Path compression (parent[x] = parent[parent[x]]) keeps the find chains short.'],
  code: `def accountsMerge(accounts):
    parent = {}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    owner = {}
    for acc in accounts:
        name, first = acc[0], acc[1]
        for email in acc[1:]:
            parent.setdefault(email, email)
            owner[email] = name
            parent[find(email)] = find(first)
    groups = {}
    for email in parent:
        groups.setdefault(find(email), []).append(email)
    return [[owner[root]] + sorted(emails) for root, emails in groups.items()]`,
  examples: [
    { label: 'Classic', input: { accounts: [['John', 'johnsmith@mail.com', 'john_newyork@mail.com'], ['John', 'johnsmith@mail.com', 'john00@mail.com'], ['Mary', 'mary@mail.com'], ['John', 'johnnybravo@mail.com']] } },
    { label: 'Chain', input: { accounts: [['Ann', 'a@x', 'b@x'], ['Ann', 'c@x', 'd@x'], ['Ann', 'b@x', 'c@x']] } },
  ],
  visualize(input) {
    const accounts = accountList(input)
    const { frames, push } = recorder()
    const parent = new Map<string, string>()
    const owner = new Map<string, string>()
    const find = (x: string) => {
      while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x)!)!); x = parent.get(x)! }
      return x
    }
    const roots = () => [...parent.keys()].map((e): [string, string] => [e, find(e)])
    const snap = (note: string, line: number, hot?: string, acc?: number) => push({ note, line, aux: [{ kind: 'list', label: 'accounts', items: accounts.map((a) => a.join(' ')), hot: acc !== undefined ? [acc] : [] }, { kind: 'map', label: 'email → root', entries: roots(), hot }] })
    snap('Each email starts as its own group.', 2)
    accounts.forEach((acc, i) => {
      const [name, first] = acc
      for (const email of acc.slice(1)) {
        if (!parent.has(email)) parent.set(email, email)
        owner.set(email, name)
        const rf = find(first), re = find(email)
        const merged = rf !== re
        parent.set(re, rf)
        snap(email === first ? `${email} is this account's first email, the anchor its other emails join.` : merged ? `${email} shares an account with ${first}: union their groups.` : `${email} is already in ${first}'s group.`, 14, email, i)
      }
    })
    const groups = new Map<string, string[]>()
    for (const email of parent.keys()) { const r = find(email); if (!groups.has(r)) groups.set(r, []); groups.get(r)!.push(email) }
    const res = [...groups].map(([r, emails]) => [owner.get(r)!, ...[...emails].sort()])
    push({ note: `${res.length} distinct people. Each group's emails are sorted.`, line: 18, aux: [{ kind: 'list', label: 'merged', items: res.map((a) => a.join(' ')) }], vars: { result: JSON.stringify(res) } })
    return frames
  },
}
