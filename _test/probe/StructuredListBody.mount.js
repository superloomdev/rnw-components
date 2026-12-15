// Info: Upstream mount for the StructuredListBody probe (Plan 0162 U7): the
// body row group of a whole list (`structured-list-shell.js`); its last row
// closes it with a bottom rule (`_structured-list.scss:79-82`).

import { BODY_WIDTH, LIST_PARTS, LIST_STATES, list } from './structured-list-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: Object.freeze({ 'default': LIST_STATES['default'], 'selected': LIST_STATES.selected, 'selectedLast': LIST_STATES.selectedLast }),
  target: '.cds--structured-list-tbody',
  interactions: Object.freeze([]),
  parts: LIST_PARTS,
  mount: list,
  cells: Object.freeze([])
});
