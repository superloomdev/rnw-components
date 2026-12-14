// Info: Upstream mount for the StructuredListHead probe (Plan 0162 U7): the
// head row group of a whole list (`structured-list-shell.js`), plain and
// with the radio marker's empty leading head cell (`StructuredList.js` Row
// `head && selection`).

import { BODY_WIDTH, LIST_PARTS, LIST_STATES, list } from './structured-list-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: Object.freeze({ 'default': LIST_STATES['default'], 'condensed': LIST_STATES.condensed, 'radio': Object.assign({}, LIST_STATES.radio, { $interactions: [] }) }),
  target: '.cds--structured-list-thead',
  interactions: Object.freeze([]),
  parts: LIST_PARTS,
  mount: list,
  cells: Object.freeze([
    { part: 'headCells', index: 0, prop: 'paddingTop', cell: 'control.structured_list_padding_condensed', state: 'condensed' }
  ])
});
