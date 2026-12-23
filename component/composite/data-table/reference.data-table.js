// Info: DataTable measurement reference. Upstream's DataTable is a state
// container whose render prop composes the table; the mount composes the
// Default story's pieces from the same data (`reference.table.js`), the
// rows in the order the DataTable sorts them (`state/sorting.js`).

import { mountTable, partsOf, target } from './reference.table.js';


/********************************************************************
The upstream table for our props.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} props    - Our props

@return {Object} - React element
*********************************************************************/
function mount (React, upstream, props) {

  // Read the keys of the columns
  const keys = props.headers.map(function (header) {
    // Return the key of this header
    return header.key;
  });
  const sorting = props.isSortable === true && typeof props.sortKey === 'string' && (props.sortDirection === 'ASC' || props.sortDirection === 'DESC');
  let rows = props.rows.slice();

  // Put the rows in the order of the sort
  if (sorting) {
    rows.sort(function (a, b) {
      // Compare the two cells as text, with numbers in their order
      return String(a[props.sortKey]).localeCompare(String(b[props.sortKey]), 'en', { numeric: true });
    });

    // Reverse the rows for the descending direction
    if (props.sortDirection === 'DESC') {
      rows = rows.reverse();
    }
  }

  // Return the upstream table with the ordered rows
  return mountTable(React, upstream, {
    columns: props.headers.map(function (header) {
      // Return the label of this header
      return header.header;
    }),
    description: props.description,
    isSortable: props.isSortable === true,
    rows: rows.map(function (row) {
      // Return the cells of this row in the order of the columns
      return { cells: keys.map(function (key) {
        // Return the cell of this column
        return row[key];
      }), id: row.id };
    }),
    size: props.size,
    sort: sorting ? { direction: props.sortDirection, index: keys.indexOf(props.sortKey) } : null,
    title: props.title,
    useZebraStyles: props.useZebraStyles === true
  });

}

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([target('firstRow', ['default']), target('firstSort', ['sortable'])]),
  // Taller than the measurement grid's 160 pitch: the body declares its
  // height so the cell spans its rows
  body: Object.freeze({ width: 800, height: 320, stage: true }),
  mount: mount,
  parts: partsOf(['container', 'header', 'title', 'description', 'table', 'headRow', 'headers', 'headerLabels', 'sorts', 'sortIcons', 'rows', 'cells', 'labels'])
});
