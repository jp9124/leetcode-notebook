import type { JSX } from 'react'
const KW = new Set(['def', 'return', 'for', 'in', 'if', 'elif', 'else', 'while', 'not', 'and', 'or', 'None', 'True', 'False', 'class', 'import', 'from', 'continue', 'break', 'lambda', 'is', 'del'])
const BUILTIN = new Set(['len', 'range', 'enumerate', 'min', 'max', 'set', 'sorted', 'print', 'self'])

function highlight(line: string) {
  const out: JSX.Element[] = []
  const re = /(#.*$)|('[^']*'|"[^"]*")|(\b\d+\b)|(\b[A-Za-z_]\w*\b)|(\s+)|(.)/g
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(line))) {
    const [t, com, str, num, id] = m
    const cls = com ? 'tk-com' : str ? 'tk-str' : num ? 'tk-num' : id ? (KW.has(id) ? 'tk-kw' : BUILTIN.has(id) ? 'tk-fn' : line.slice(re.lastIndex).startsWith('(') ? 'tk-call' : '') : ''
    out.push(cls ? <span key={k++} className={cls}>{t}</span> : <span key={k++}>{t}</span>)
  }
  return out
}

export function CodeBlock({ code, active }: { code: string; active?: number }) {
  return (
    <pre className="code">
      {code.split('\n').map((l, i) => (
        <div key={i} className={'code-line' + (active === i + 1 ? ' is-active' : '')}>
          <span className="ln">{i + 1}</span>
          <span>{highlight(l)}</span>
        </div>
      ))}
    </pre>
  )
}
