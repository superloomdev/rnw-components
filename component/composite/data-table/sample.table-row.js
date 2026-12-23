// Info: TableRow sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts in the body of a
// Table. Mirrors `recipes/probe/TableRow.mount.js`: a row at rest (hover is
// the reference's target), selected, at xs and xl.

import { COLUMNS, CONTAINER, ROWS } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One frozen state: a row alone in the body of a table with these props.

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
function row (label, props, table) {

  // Build the record of the row
  const data = Object.assign({ id: 'row-0', cells: ROWS[0].cells }, props.isSelected === true ? { isSelected: true } : {});

  // Return the state of one row in its table
  return state(label, Object.assign({ cells: ROWS[0].cells }, props), Object.assign({ columns: COLUMNS, rows: [data] }, table),
    [['Table', Object.assign({ columns: COLUMNS }, table)], ['TableBody', {}]]);

}

export default Object.freeze([
  row('default', {}, {}),
  row('selected', { isSelected: true }, {}),
  row('xs', {}, { size: 'xs' }),
  row('xl', {}, { size: 'xl' })
]);
