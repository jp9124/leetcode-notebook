/** Renders `backtick` spans as inline code. */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/(`[^`]+`)/g).map((s, i) => (s.startsWith('`') ? <code key={i}>{s.slice(1, -1)}</code> : s))}</>
}
