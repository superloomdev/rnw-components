// Info: TableExpandRow sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts in the body of an
// expandable Table. Mirrors `recipes/probe/TableExpandRow.mount.js`: a
// parent row collapsed (hover and the button's focus are the reference's
// targets), expanded, selected, at xs, md and xl.

import { COLUMNS, CONTAINER, ROWS } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One frozen state: a parent row alone in the body of a table with these props.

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
function expandRow (label, props, table) {

  // Build the record of the row
  const data = { cells: ROWS[0].cells, id: 'row-0', isExpanded: props.isExpanded === true, isSelected: props.isSelected === true };

  // Return the state of one expandable row in its table
  return state(label, Object.assign({ accessibilityLabel: 'Expand row', cells: ROWS[0].cells, isExpanded: false }, props), Object.assign({ columns: COLUMNS, expandable: true, rows: [data] }, table),
    [['Table', Object.assign({ columns: COLUMNS, expandable: true }, table)], ['TableBody', {}]]);

}

export default Object.freeze([
  expandRow('default', {}, {}),
  expandRow('expanded', { isExpanded: true }, {}),
  expandRow('selected', { isSelected: true }, {}),
  expandRow('xs', {}, { size: 'xs' }),
  expandRow('md', {}, { size: 'md' }),
  expandRow('xl', {}, { size: 'xl' })
]);
