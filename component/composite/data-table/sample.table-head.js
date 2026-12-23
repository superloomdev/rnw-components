// Info: TableHead sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts in a Table in its
// container. Mirrors `recipes/probe/TableHead.mount.js`: the head of a
// plain table at lg, xs and xl, and of a sortable one.

import { COLUMNS, CONTAINER, ROWS } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One frozen state: a head in a table with these props.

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
A state of a head.
*********************************************************************/
function head (label, table) {

  // Return the state of a head in its table
  return state(label, { columns: COLUMNS }, Object.assign({ columns: COLUMNS, rows: ROWS }, table), [['Table', Object.assign({ rows: ROWS }, table)]]);

}

export default Object.freeze([
  head('default', {}),
  head('xs', { size: 'xs' }),
  head('xl', { size: 'xl' }),
  head('sortable', { isSortable: true })
]);
