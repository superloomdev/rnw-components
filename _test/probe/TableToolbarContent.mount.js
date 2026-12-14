// Info: Upstream mount for the TableToolbarContent probe (Plan 0162 U9): the toolbar's content row (`action/_data-table-action.scss:56-65`) at lg and sm, and hidden under the batch bar (`:329-336`).
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['toolbar', 'toolbarSm', 'batch']);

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
    { part: 'toolbarContent', prop: 'height', cell: 'size.size_large', state: 'toolbar' },
    { part: 'toolbarContent', prop: 'height', cell: 'size.size_small', state: 'toolbarSm' },
    { part: 'toolbarButton', prop: 'height', cell: 'size.size_large', state: 'toolbar' }
  ])
});
