// Info: TableSelectRow sample states for the showcase, the browser gates
// and the docs. `requires_parent`: it mounts first in a body row of a
// Table with a selection column. Mirrors `recipes/probe/TableSelectRow.mount.js`:
// a checkbox unchecked (hover and focus are the reference's targets) and
// checked (its row selected), at sm and xl, a radio unchecked, checked and
// at xl, and after the expand cell collapsed and expanded (no rule under
// it).

import { COLUMNS, ROWS } from './sample.table.js';
import { memberState } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One state of the member.

@param {String} label - The state's label
@param {Object} props - Its props { checked, radio }
@param {Object} table - The table's props { size, expandable, isExpanded }

@return {Object} - The state
*********************************************************************/
function selectRow (label, props, table) {

  // Read the kind of the control and build the record of the row
  const selection = props.radio === true ? 'radio' : 'checkbox';
  const checked = props.checked === true;
  const expandable = table.expandable === true;
  const size = table.size === undefined ? {} : { size: table.size };
  const row = Object.assign({ cells: ROWS[0].cells, id: 'row-0', isSelected: checked }, expandable ? { isExpanded: table.isExpanded === true } : {});
  const data = Object.freeze(Object.assign({ columns: COLUMNS, expandable: expandable, rows: [row], selection: selection }, size));
  const parent = expandable
    ? ['TableExpandRow', { accessibilityLabel: 'Expand row', cells: ROWS[0].cells, isExpanded: table.isExpanded === true, isSelected: checked }]
    : ['TableRow', { cells: ROWS[0].cells, isSelected: checked }];

  // Return the state of the control in its row
  return memberState(label, Object.assign({ accessibilityLabel: 'Select row' }, props), data,
    [['Table', Object.assign({ columns: COLUMNS, expandable: expandable, selectAll: { checked: checked, indeterminate: false }, selection: selection }, size)], ['TableBody', {}], parent]);

}

export default Object.freeze([
  selectRow('default', {}, {}),
  selectRow('checked', { checked: true }, {}),
  selectRow('sm', {}, { size: 'sm' }),
  selectRow('xl', { checked: true }, { size: 'xl' }),
  selectRow('radio', { radio: true }, {}),
  selectRow('radioChecked', { checked: true, radio: true }, {}),
  selectRow('radioXl', { checked: true, radio: true }, { size: 'xl' }),
  selectRow('expand', {}, { expandable: true }),
  selectRow('expanded', { checked: true }, { expandable: true, isExpanded: true })
]);
