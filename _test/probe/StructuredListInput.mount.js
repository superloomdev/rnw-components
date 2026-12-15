// Info: Upstream mount for the StructuredListInput probe (Plan 0162 U7): the
// hidden radio of each selection row (`StructuredList.js` Input,
// `cds--visually-hidden`); what it draws is its row's checkmark when checked
// (`_structured-list.scss:194-201`) and the row's focus ring while it holds
// focus (`:26-28`).

import { BODY_WIDTH, LIST_PARTS, LIST_STATES, list } from './structured-list-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: Object.freeze({
    'default': Object.assign({}, LIST_STATES.selection, { $interactions: [] }),
    'checked': LIST_STATES.selected,
    'focus': LIST_STATES.selectionFocus,
    'radio': LIST_STATES.radioSelected,
    'radioFocus': LIST_STATES.radioFocus
  }),
  target: '.cds--structured-list-input',
  interactions: Object.freeze([]),
  parts: LIST_PARTS,
  mount: list,
  cells: Object.freeze([])
});
