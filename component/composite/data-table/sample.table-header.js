// Info: TableHeader sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts in a head row of a
// Table. Mirrors `recipes/probe/TableHeader.mount.js`: a plain head cell at
// lg, xs, sm and xl, and the sort button at rest (hover and focus are the
// reference's targets), sorted up and down, small and extra large.

import { COLUMNS, CONTAINER, ROWS } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One frozen state: a head cell alone in a table with these props.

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

const ONE = Object.freeze(ROWS.map(function (row) {
  // Return the row with its first cell only
  return Object.freeze({ id: row.id, cells: Object.freeze([row.cells[0]]) });
}));


/********************************************************************
One state of the member.

@param {String} label - The state's label

@return {Object} - The state
*********************************************************************/
function header (label, props, table) {

  // Read the sort of the header
  const sort = props.isSortHeader === true ? { direction: props.sortDirection, index: 0 } : undefined;

  // Return the state of one header in a table of one column
  return state(label, Object.assign({ children: COLUMNS[0] }, props), Object.assign({ columns: [COLUMNS[0]], rows: ONE, sort: sort }, table),
    [['Table', Object.assign({ rows: ONE }, table)], ['TableHead', {}], ['TableRow', {}]]);

}

export default Object.freeze([
  header('default', {}, {}),
  header('xs', {}, { size: 'xs' }),
  header('sm', {}, { size: 'sm' }),
  header('xl', {}, { size: 'xl' }),
  header('sortable', {}, { isSortable: true }),
  header('sortAscending', { isSortHeader: true, sortDirection: 'ASC' }, { isSortable: true }),
  header('sortDescending', { isSortHeader: true, sortDirection: 'DESC' }, { isSortable: true }),
  header('sortableSm', {}, { isSortable: true, size: 'sm' }),
  header('sortableXl', { isSortHeader: true, sortDirection: 'ASC' }, { isSortable: true, size: 'xl' })
]);
