import type { JSX } from 'react'
import type { Lang } from '../lang'

const words = (s: string) => new Set(s.split(/\s+/).filter(Boolean))
const KW: Record<Lang, Set<string>> = {
  python: words('def return for in if elif else while not and or None True False class import from continue break lambda is del yield with as pass global nonlocal'),
  cpp: words('auto bool break case char class const continue default delete do double else enum false for if inline int long namespace new nullptr operator private public return short signed sizeof static struct switch template this true typedef typename unsigned using void while size_t'),
  java: words('boolean break case char class continue default do double else extends false final for if implements import int long new null private public return short static this true void while var char byte float interface package protected super switch throw throws try catch'),
  js: words('break case class const continue default delete do else false for function if in let new null of return switch this true typeof undefined var while yield static get set'),
  rust: words('as break const continue else enum false fn for if impl in let loop match mut pub ref return self Self struct trait true type use where while mod crate dyn move unsafe'),
}
const BUILTIN: Record<Lang, Set<string>> = {
  python: words('len range enumerate min max set sorted print self dict list tuple sum abs zip map int str any all reversed'),
  cpp: words('std vector string unordered_map unordered_set map set priority_queue queue deque stack pair sort min max swap reverse size push_back pop_back emplace_back make_pair tie greater less abs accumulate'),
  java: words('String List ArrayList Map HashMap Set HashSet TreeMap Deque ArrayDeque PriorityQueue Queue LinkedList Arrays Collections Math Integer Character StringBuilder Long Boolean'),
  js: words('Math Map Set Array Object Number String JSON Infinity console BigInt'),
  rust: words('Vec String HashMap HashSet BTreeMap BTreeSet VecDeque BinaryHeap Option Some None Ok Err Box Rc RefCell Reverse i32 i64 u8 u32 usize isize bool char f64 str'),
}

function highlight(line: string, lang: Lang) {
  const out: JSX.Element[] = []
  const com = lang === 'python' ? '#.*$' : '\\/\\/.*$'
  const re = new RegExp(`(${com})|('(?:\\\\.|[^'\\\\])*'|"(?:\\\\.|[^"\\\\])*"|\`[^\`]*\`)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b[A-Za-z_]\\w*\\b)|(\\s+)|(.)`, 'g')
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(line))) {
    const [t, c, str, num, id] = m
    let cls = ''
    if (c) cls = 'tk-com'
    else if (str) cls = lang === 'rust' && /^'[A-Za-z_]\w+$/.test(str) ? '' : 'tk-str'
    else if (num) cls = 'tk-num'
    else if (id) {
      if (KW[lang].has(id)) cls = 'tk-kw'
      else if (BUILTIN[lang].has(id)) cls = 'tk-fn'
      else if (/^\s*[(!]/.test(line.slice(re.lastIndex))) cls = 'tk-call'
      else if (lang !== 'python' && /^[A-Z]/.test(id)) cls = 'tk-type'
    }
    out.push(cls ? <span key={k++} className={cls}>{t}</span> : <span key={k++}>{t}</span>)
  }
  return out
}

export function CodeBlock({ code, active, lang = 'python' }: { code: string; active?: number | number[]; lang?: Lang }) {
  const on = new Set(Array.isArray(active) ? active : active !== undefined ? [active] : [])
  return (
    <pre className="code">
      {code.split('\n').map((l, i) => (
        <div key={i} className={'code-line' + (on.has(i + 1) ? ' is-active' : '')}>
          <span className="ln">{i + 1}</span>
          <span>{highlight(l, lang)}</span>
        </div>
      ))}
    </pre>
  )
}
