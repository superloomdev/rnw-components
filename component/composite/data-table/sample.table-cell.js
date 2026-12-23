// Info: TableCell sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts in a row of a Table.
// Mirrors `recipes/probe/TableCell.mount.js`: a body cell at every size.

import { COLUMNS, CONTAINER, ROWS } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One frozen state: a cell alone in a table with these props.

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
function cell (label, table) {

  // Return the state of one cell in a table of one column
  return state(label, { children: ROWS[0].cells[0] }, Object.assign({ columns: [COLUMNS[0]], rows: [{ id: 'row-0', cells: [ROWS[0].cells[0]] }] }, table),
    [['Table', Object.assign({ columns: [COLUMNS[0]] }, table)], ['TableBody', {}], ['TableRow', {}]]);

}

export default Object.freeze([
  cell('default', {}),
  cell('xs', { size: 'xs' }),
  cell('sm', { size: 'sm' }),
  cell('md', { size: 'md' }),
  cell('xl', { size: 'xl' })
]);
