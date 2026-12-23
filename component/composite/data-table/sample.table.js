// Info: Table sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts in a DataTable (its container). Mirrors
// `recipes/probe/Table.mount.js`: every size, zebra, sortable. The shared
// data every member's states draw lives here: one word per cell, so no
// cell wraps at the walks' rooms (262, 344), where the columns'
// min-content sum still fits.

export const FRAME = Object.freeze({ width: 800 });

export const COLUMNS = Object.freeze(['Name', 'Protocol', 'Port']);
export const ROWS = Object.freeze([
  Object.freeze({ id: 'row-0', cells: Object.freeze(['Gateway', 'HTTPS', '443']) }),
  Object.freeze({ id: 'row-1', cells: Object.freeze(['Balancer', 'HTTP', '80']) }),
  Object.freeze({ id: 'row-2', cells: Object.freeze(['Proxy', 'TCP', '8080']) })
]);
export const EXPANSION = 'Routes traffic to three servers';
export const CONTAINER = Object.freeze({ component: 'DataTable', props: Object.freeze({}), reference: false });


/********************************************************************
The rows with some of them changed.

@param {Object} changes - Row id -> the props it adds

@return {Array} - The rows
*********************************************************************/
export function rowsWith (changes) {

  // Return the shared rows with their changes
  return Object.freeze(ROWS.map(function (row) {
    // Return the row as it is, or a copy with its changes
    return changes[row.id] === undefined ? row : Object.freeze(Object.assign({}, row, changes[row.id]));
  }));

}


/********************************************************************
One frozen state: a table with these props in its container.

@param {String} label - The state's label
@param {Object} props - The table's props

@return {Object} - The state
*********************************************************************/
function state (label, props) {

  // Build the table over the shared data
  const table = Object.freeze(Object.assign({ columns: COLUMNS, rows: ROWS }, props));

  // Return the state in its container
  return Object.freeze({ label: label, props: table, wrappers: Object.freeze([CONTAINER]) });

}

export default Object.freeze([
  state('default', {}),
  state('xs', { size: 'xs' }),
  state('sm', { size: 'sm' }),
  state('md', { size: 'md' }),
  state('xl', { size: 'xl' }),
  state('zebra', { useZebraStyles: true }),
  state('sortable', { isSortable: true })
]);
