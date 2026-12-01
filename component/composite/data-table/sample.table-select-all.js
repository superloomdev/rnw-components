// Info: TableSelectAll sample states for the showcase, the browser gates
// and the docs. `requires_parent`: it mounts in the head row of a Table
// with a selection column. Mirrors `recipes/probe/TableSelectAll.mount.js`:
// no row selected, some (mixed), every row, at xs, sm, md and xl, and
// after the expand column (an expanded selected row below).

import { COLUMNS, EXPANSION, ROWS, rowsWith } from './sample.table.js';
import { memberState } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One state of the member.

@param {String} label   - The state's label
@param {Object} changes - Row id -> the props it adds
@param {Object} table   - The table's props

@return {Object} - The state
*********************************************************************/
function selectAll (label, changes, table) {

  const rows = rowsWith(changes);
  const checked = rows.filter(function (row) {
    return row.isSelected === true;
  }).length;
  const props = { checked: checked > 0 && checked === rows.length, indeterminate: checked > 0 && checked < rows.length };
  const data = Object.freeze(Object.assign({ columns: COLUMNS, rows: rows, selection: 'checkbox' }, table));
  return memberState(label, props, data,
    [['Table', Object.assign({ rows: rows, selection: 'checkbox' }, table)], ['TableHead', {}], ['TableRow', Object.assign({ cells: COLUMNS }, table.expandable === true ? { expandable: true } : {})]]);

}

const EXPANDED = Object.freeze({
  'row-0': Object.freeze({ isExpanded: false }),
  'row-1': Object.freeze({ expansion: EXPANSION, isExpanded: true, isSelected: true }),
  'row-2': Object.freeze({ isExpanded: false })
});
const ALL = Object.freeze(ROWS.reduce(function (out, row) {
  out[row.id] = { isSelected: true };
  return out;
}, {}));

export default Object.freeze([
  selectAll('default', {}, {}),
  selectAll('some', { 'row-1': { isSelected: true } }, {}),
  selectAll('all', ALL, {}),
  selectAll('xs', { 'row-1': { isSelected: true } }, { size: 'xs' }),
  selectAll('sm', { 'row-1': { isSelected: true } }, { size: 'sm' }),
  selectAll('md', { 'row-1': { isSelected: true } }, { size: 'md' }),
  selectAll('xl', { 'row-1': { isSelected: true } }, { size: 'xl' }),
  selectAll('expand', EXPANDED, { expandable: true })
]);
