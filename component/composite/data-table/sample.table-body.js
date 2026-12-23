// Info: TableBody sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts in a Table. Mirrors
// `recipes/probe/TableBody.mount.js` and the rows' outcomes it holds: plain
// (hover is the reference's target), zebra, a selected row first, in the
// middle and last, and an expandable body with one row expanded.

import { COLUMNS, CONTAINER, EXPANSION, ROWS, rowsWith } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One frozen state: a body in a table with these props.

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
function body (label, rows, table) {

  // Return the state of a body in its table
  return state(label, { rows: rows }, Object.assign({ columns: COLUMNS, rows: rows }, table), [['Table', Object.assign({ columns: COLUMNS }, table)]]);

}

const EXPANDABLE = rowsWith({ 'row-0': { isExpanded: false }, 'row-1': { expansion: EXPANSION, isExpanded: true }, 'row-2': { isExpanded: false } });

export default Object.freeze([
  body('default', ROWS, {}),
  body('zebra', ROWS, { useZebraStyles: true }),
  body('selectedFirst', rowsWith({ 'row-0': { isSelected: true } }), {}),
  body('selected', rowsWith({ 'row-1': { isSelected: true } }), {}),
  body('selectedLast', rowsWith({ 'row-2': { isSelected: true } }), {}),
  body('expanded', EXPANDABLE, { expandable: true })
]);
