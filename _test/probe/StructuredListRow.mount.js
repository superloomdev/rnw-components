// Info: Upstream mount for the StructuredListRow probe (Plan 0162 U7): rows
// of a whole list (`structured-list-shell.js`): plain, selection at rest,
// hovered and focused, one selected (and the rule it lends the next row),
// the radio marker unchecked and checked.

import { BODY_WIDTH, INTERACTIONS, LIST_PARTS, LIST_STATES, TARGET, list } from './structured-list-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: Object.freeze({
    'default': LIST_STATES['default'],
    'selection': LIST_STATES.selection,
    'selectionFocus': LIST_STATES.selectionFocus,
    'selected': LIST_STATES.selected,
    'radio': LIST_STATES.radio,
    'radioSelected': LIST_STATES.radioSelected,
    'radioFocus': LIST_STATES.radioFocus,
    'selectedHover': LIST_STATES.selectedHover,
    'selectedLast': LIST_STATES.selectedLast
  }),
  target: TARGET,
  interactions: INTERACTIONS,
  parts: LIST_PARTS,
  mount: list,
  cells: Object.freeze([
    { part: 'rows', index: 0, prop: 'backgroundColor', cell: 'color.structured_list_row_container_hover', state: 'radio', interaction: 'hover' },
    { part: 'rows', index: 1, prop: 'backgroundColor', cell: 'color.structured_list_row_container_selected', state: 'radioSelected' }
  ])
});
