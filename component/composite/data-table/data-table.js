// Info: DataTable composite. The data table from data (`DataTable.js`, its
// Default story): a TableContainer (`title`, `description`) holding its
// children (a TableToolbar, as the story's container holds it before the
// table) and a Table (`size`, `useZebraStyles`, `isSortable`) with one
// head row of TableHeader cells from `headers` (`{ key, header }`) and a
// body row of TableCell cells per entry of `rows` (`{ id, <key>: value }`).
// Sortable, a press on a head cell sorts the rows by its column
// (`state/sorting.js`: the same column cycles none, ascending,
// descending, none; another column starts ascending; numbers compare as
// numbers, strings by the locale with numeric runs), starting from
// `sortKey` and `sortDirection`; `onSort` is told `{ key, direction }`.

import SPEC from './spec.data-table.js';


/********************************************************************
DataTable factory.

@param {Object} ctx - Component context

@return {Function} - The DataTable component
*********************************************************************/
export default function DataTable (ctx) {

  // Bind the injected React and the utilities, and declare the next sort direction
  const React = ctx.React;
  const Utils = ctx.Utils;
  const NEXT = Object.freeze({ ASC: 'DESC', DESC: 'NONE', NONE: 'ASC' });


  /********************************************************************
  Compare two cells as the upstream's default sort does.

  @param {*} a - A cell value
  @param {*} b - The other

  @return {Number} - The order
  *********************************************************************/
  function compare (a, b) {

    // Numbers by value, everything else as text with numeric runs
    if (Utils.isNumber(a) && Utils.isNumber(b)) {
      return a - b;
    }

    // Compare other values as text, with numbers in their order
    return String(Utils.isNullOrUndefined(a) ? '' : a).localeCompare(String(Utils.isNullOrUndefined(b) ? '' : b), 'en', { numeric: true });

  }


  /********************************************************************
  DataTable component.

  @param {Object} props - See `api.data-table.js`

  @return {Object} - React element
  *********************************************************************/
  function DataTableComponent (props) {

    // Init the data and the sort
    const headers = Utils.isArray(props.headers) ? props.headers.filter(Utils.isObject) : [];
    const rows = Utils.isArray(props.rows) ? props.rows.filter(Utils.isObject) : [];
    const sortable = props.isSortable === true;
    const [sort, setSort] = React.useState({
      direction: Utils.isString(props.sortKey) && NEXT[props.sortDirection] !== undefined ? props.sortDirection : 'NONE',
      key: Utils.isString(props.sortKey) ? props.sortKey : null
    });
    const onSort = props.onSort;
    const press = function (key) {

      // Return the press handler of one header
      return function () {
        // Move the pressed column to its next direction
        const direction = sort.key === key ? NEXT[sort.direction] : 'ASC';
        setSort({ direction: direction, key: key });

        // Tell the parent about the new sort
        if (typeof onSort === 'function') {
          onSort({ direction: direction, key: key });
        }
      };
    };

    // The rows in the sort's order
    const ordered = !sortable || sort.key === null || sort.direction === 'NONE' ? rows : rows.slice().sort(function (a, b) {
      // Compare the two rows by the sorted column
      const order = compare(a[sort.key], b[sort.key]);

      // Return the order, reversed for the descending direction
      return sort.direction === 'DESC' ? -order : order;
    });

    // The head and the body from data
    const R = ctx.Registry;
    const head = React.createElement(R.TableHead, { key: 'head' },
      React.createElement(R.TableRow, null, headers.map(function (header) {
        // Return the header of this column, with its sort when the table sorts
        return React.createElement(R.TableHeader, sortable ? {
          isSortHeader: sort.key === header.key,
          key: header.key,
          onPress: press(header.key),
          sortDirection: sort.key === header.key ? sort.direction : 'NONE'
        } : { key: header.key }, header.header);
      })));
    const body = React.createElement(R.TableBody, { key: 'body' }, ordered.map(function (row, index) {
      // Return the row of this record
      return React.createElement(R.TableRow, { key: Utils.isString(row.id) ? row.id : 'row-' + index },
        headers.map(function (header) {
          // Return the cell of this column
          return React.createElement(R.TableCell, { key: header.key }, row[header.key]);
        }));
    }));
    const table = Utils.isEmptyArray(headers) ? null : React.createElement(R.Table, {
      accessibilityLabel: Utils.isString(props.accessibilityLabel) ? props.accessibilityLabel : (Utils.isString(props.title) ? props.title : undefined),
      isSortable: sortable,
      key: 'table',
      size: props.size,
      useZebraStyles: props.useZebraStyles === true
    }, head, body);

    // Return the container with the children and the table
    return React.createElement(R.TableContainer, { description: props.description, testID: props.testID, title: props.title }, props.children, table);

  }

  // Name the component for the inspector
  DataTableComponent.displayName = 'DataTable';

  // Return the component
  return DataTableComponent;

}

DataTable.spec = SPEC;
