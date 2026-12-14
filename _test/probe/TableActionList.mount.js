// Info: Upstream mount for the TableActionList probe (Plan 0162 U9): the batch bar's action list (`action/_data-table-action.scss:373-376,488-492`).
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['batch', 'batchSm']);

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: Object.freeze(NAMES.reduce(function (out, name) {
    out[name] = TABLE_STATES[name];
    return out;
  }, {})),
  target: FIRST_ROW,
  interactions: Object.freeze([]),
  parts: TABLE_PARTS,
  mount: table,
  cells: Object.freeze([
    { part: 'actionList', prop: 'height', cell: 'size.size_large', state: 'batch' },
    { part: 'actionList', prop: 'height', cell: 'size.size_small', state: 'batchSm' }
  ])
});
