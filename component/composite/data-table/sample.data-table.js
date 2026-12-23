// Info: DataTable sample states for the showcase, the browser gates and the
// docs. Mirrors `recipes/probe/DataTable.mount.js`: the Default story's
// table plain, titled, sortable at rest (hover and focus are the
// reference's targets), sorted up and down, zebra, at xs and xl.

export const FRAME = Object.freeze({ width: 800 });

export const HEADERS = Object.freeze([
  Object.freeze({ key: 'name', header: 'Name' }),
  Object.freeze({ key: 'protocol', header: 'Protocol' }),
  Object.freeze({ key: 'port', header: 'Port' })
]);
export const ROWS = Object.freeze([
  Object.freeze({ id: 'row-0', name: 'Gateway', protocol: 'HTTPS', port: '443' }),
  Object.freeze({ id: 'row-1', name: 'Balancer', protocol: 'HTTP', port: '80' }),
  Object.freeze({ id: 'row-2', name: 'Proxy', protocol: 'TCP', port: '8080' })
]);

const TABLE = Object.freeze({ accessibilityLabel: 'Load balancers', headers: HEADERS, rows: ROWS });


/********************************************************************
One frozen state.

@param {String} label - The state's label
@param {Object} props - Its props over the table's data

@return {Object} - The state
*********************************************************************/
function state (label, props) {

  // Return the state over the shared table data
  return Object.freeze({ label: label, props: Object.freeze(Object.assign({}, TABLE, props)) });

}

export default Object.freeze([
  state('default', {}),
  state('titled', { description: 'Traffic routing for every region', title: 'Load balancers' }),
  state('sortable', { isSortable: true }),
  state('sortAscending', { isSortable: true, sortDirection: 'ASC', sortKey: 'name' }),
  state('sortDescending', { isSortable: true, sortDirection: 'DESC', sortKey: 'name' }),
  state('zebra', { useZebraStyles: true }),
  state('xs', { size: 'xs' }),
  state('xl', { size: 'xl' })
]);
