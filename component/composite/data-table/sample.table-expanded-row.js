// Info: TableExpandedRow sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts after an expanded
// row of an expandable Table. Mirrors `recipes/probe/TableExpandedRow.mount.js`:
// the child row (hover is the reference's target, shared with its parent),
// under a selected parent, at xs and xl, and in a table with a selection
// column (its start under the selection column).

import { COLUMNS, CONTAINER, EXPANSION, ROWS } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One frozen state: a child row under its parent in a table with these props.

@param {String} label     - The state's label
@param {Object} props     - Its props
@param {Object} table     - The table it draws in (the reference's data)
@param {Array}  wrappers  - The wrappers inside its container

@return {Object} - The state
*********************************************************************/
function state (label, props, table, wrappers) {

  // Return the state with its upstream table and its wrappers
  return Object.freeze({
    label: label,
    props: Object.freeze(props),
    referenceProps: Object.freeze({ table: Object.freeze(table) }),
    wrappers: Object.freeze([CONTAINER].concat(wrappers.map(function (wrapper) {
      // Return the wrapper with its properties
      return Object.freeze({ component: wrapper[0], props: Object.freeze(wrapper[1]), reference: false });
    })))
  });

}

/********************************************************************
One state of the member.

@param {String} label - The state's label

@return {Object} - The state
*********************************************************************/
function expandedRow (label, parent, table) {

  // Build the record of the parent row
  const data = Object.assign({ cells: ROWS[0].cells, id: 'row-0', isExpanded: true }, parent);

  // Return the state of the content row below its parent
  return state(label, { children: EXPANSION }, Object.assign({ columns: COLUMNS, expandable: true, rows: [Object.assign({ expansion: EXPANSION }, data)] }, table),
    [['Table', Object.assign({ columns: COLUMNS, expandable: true }, table)], ['TableBody', table.selection === undefined ? { rows: [data] } : { rows: [data], selection: table.selection }]]);

}

export default Object.freeze([
  expandedRow('default', {}, {}),
  expandedRow('selected', { isSelected: true }, {}),
  expandedRow('xs', {}, { size: 'xs' }),
  expandedRow('xl', {}, { size: 'xl' }),
  expandedRow('selection', {}, { selection: 'checkbox' })
]);
