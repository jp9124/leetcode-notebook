import type { ImplEntry, ImplTable } from '../lang'
import { ARRAY } from './array'
import { STRING } from './string'
import { BINARY } from './binary'
import { MATRIX_STACK } from './matrix-stack'
import { LINKED_LIST } from './linked-list'
import { HEAP } from './heap'
import { TREE } from './tree'
import { GRAPHS } from './graphs'
import { GRAPHS2 } from './graphs2'
import { GREEDY_BT } from './greedy-bt'
import { DP } from './dp'

const tables: ImplTable[] = [ARRAY, STRING, BINARY, MATRIX_STACK, LINKED_LIST, HEAP, TREE, GRAPHS, GRAPHS2, GREEDY_BT, DP]

export const IMPLS: Record<string, ImplEntry> = Object.assign({}, ...tables)
