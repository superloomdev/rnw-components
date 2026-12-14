// Info: Upstream mount for the StructuredListCell probe (Plan 0162 U7): the
// cells of a whole list (`structured-list-shell.js`) in each padding rule
// and each width distribution, with and without `noWrap`.

import { BODY_WIDTH, LIST_PARTS, LIST_STATES, list } from './structured-list-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: Object.freeze({
    'default': LIST_STATES['default'],
    'condensed': LIST_STATES.condensed,
    'flush': LIST_STATES.flush,
    'wraps': LIST_STATES.wraps,
    'wrapsAll': LIST_STATES.wrapsAll,
    'twoColumns': LIST_STATES.twoColumns,
    'selected': LIST_STATES.selected
  }),
  target: '.cds--structured-list-td',
  interactions: Object.freeze([]),
  parts: LIST_PARTS,
  mount: list,
  cells: Object.freeze([
    { part: 'cells', index: 2, prop: 'paddingRight', cell: 'control.structured_list_padding_inline', state: 'wraps' }
  ])
});
