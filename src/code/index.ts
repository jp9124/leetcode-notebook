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
import { LC75_A } from './lc75-a'
import { LC75_B } from './lc75-b'
import { LC75_C } from './lc75-c'
import { LC75_D } from './lc75-d'
import { LC75_E } from './lc75-e'
import { LC75_F } from './lc75-f'
import { LC75_G } from './lc75-g'

const tables: ImplTable[] = [ARRAY, STRING, BINARY, MATRIX_STACK, LINKED_LIST, HEAP, TREE, GRAPHS, GRAPHS2, GREEDY_BT, DP, LC75_A, LC75_B, LC75_C, LC75_D, LC75_E, LC75_F, LC75_G]

export const IMPLS: Record<string, ImplEntry> = Object.assign({}, ...tables)
