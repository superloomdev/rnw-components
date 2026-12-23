// Info: Table member. The table itself (`data-table/_data-table.scss:126-130`,
// `Table.js`): as wide as its container, its columns sized from every
// row's cells by the browser's automatic table layout
// (`data-table-layout.js`), inside a horizontal scroller (`:38-41`) that
// scrolls once the columns' min-content widths pass its width. It holds a
// TableHead and a TableBody and gives every member its form: `size`
// (`xs` / `sm` / `md` / `lg` / `xl`, the row heights `size.*` and their
// paddings), `useZebraStyles` (every second body row in
// `color.data_table_zebra_container`) and `isSortable` (every head cell a
// sort button). From data it draws a head row from `columns` (with an
// expand column first under `expandable`, then a selection column under
// `selection`, `checkbox` or `radio`) before its children and a body from
// `rows` after them (TableHead and TableBody's data; a selected row's
// selection control is checked). It must be composed inside DataTable.

import SPEC from './spec.table.js';
import { createTableContext } from './data-table-context.js';
import { distributeColumns, sizeOf } from './data-table-layout.js';


/********************************************************************
Table factory.

@param {Object} ctx - Component context

@return {Function} - The Table component
*********************************************************************/
export default function Table (ctx) {

  // Bind the injected React, the utilities, the host elements and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { ScrollView, View } = ctx.ReactNative;
  const TableContext = createTableContext(ctx);


  /********************************************************************
  Table component.

  @param {Object} props - See `api.table.js`

  @return {Object} - React element
  *********************************************************************/
  function TableComponent (props) {

    // Init the table's width and its cells' measures
    const [width, setWidth] = React.useState(null);
    const [measures, setMeasures] = React.useState({});

    // A cell hands in its column's widths, or withdraws them
    const report = React.useCallback(function (key, entry) {
      // Change the measures with this report
      setMeasures(function (previous) {
        // Read the last report of the cell
        const before = previous[key];

        // Remove the widths of a cell that went away
        if (entry === null) {
          // Keep the state when the cell had no report
          if (before === undefined) {
            return previous;
          }

          // Copy the measures without this cell
          const next = Object.assign({}, previous);
          delete next[key];

          // Return the measures that are left
          return next;
        }

        // Keep the state when nothing changed
        if (before !== undefined && before.column === entry.column && before.fixed === entry.fixed && before.min === entry.min && before.max === entry.max && before.selection === entry.selection) {
          return previous;
        }

        // Return the measures with the new report
        return Object.assign({}, previous, { [key]: entry });
      });
    }, []);

    // The columns: the widest cell of each; a fixed column is its width
    const entries = Object.keys(measures).map(function (key) {
      // Return the report of this cell
      return measures[key];
    });
    const count = entries.reduce(function (most, entry) {
      // Return the larger column count
      return Math.max(most, entry.column + 1);
    }, 0);
    const columns = [];

    // Start each column with no width
    for (let index = 0; index < count; index = index + 1) {
      columns.push({ fixed: null, max: 0, min: 0 });
    }

    // Widen each column to its cells
    for (const entry of entries) {
      // Read the column of the cell
      const column = columns[entry.column];

      // Keep the largest fixed width
      if (entry.fixed !== null) {
        column.fixed = Math.max(column.fixed === null ? 0 : column.fixed, entry.fixed);
      }

      // Keep the largest measured widths
      column.min = Math.max(column.min, entry.min);
      column.max = Math.max(column.max, entry.max);
    }

    // Add the smallest widths of the columns
    const minimum = columns.reduce(function (total, column) {
      // Return the sum with this column
      return total + column.min;
    }, 0);
    // Past the columns' min-content widths the table keeps them and scrolls
    const room = width === null ? null : Math.max(width, minimum);
    const widths = room === null || count === 0 ? null : distributeColumns(columns, room);

    // The context every member reads: a body selection cell gives the
    // table its selection column (`expandable/_data-table-expandable.scss:81-92`
    // `tbody:has(td.cds--table-column-checkbox)`)
    const table = {
      report: report,
      selection: entries.some(function (entry) {
        // Return true for a cell of the selection
        return entry.selection === true;
      }),
      size: sizeOf(props.size),
      sortable: props.isSortable === true,
      spanWidth: widths === null ? null : widths.reduce(function (total, value) {
        // Return the sum with this width
        return total + value;
      }, 0),
      widthOf: function (column) {

        // Return the width of the column, or none before the measure
        return widths === null || widths[column] === undefined ? null : widths[column];
      },
      zebra: props.useZebraStyles === true
    };

    // The head and the body from data, around the children; a selection
    // column's head checkbox is checked when every row is, mixed when some
    // are
    const selection = props.selection === 'checkbox' || props.selection === 'radio' ? props.selection : null;
    const dataRows = Utils.isArray(props.rows) ? props.rows.filter(Utils.isObject) : [];
    const checked = dataRows.filter(function (row) {
      // Keep only the selected rows
      return row.isSelected === true;
    }).length;
    const head = Utils.isArray(props.columns) ? React.createElement(ctx.Registry.TableHead, {
      columns: props.columns,
      expandable: props.expandable === true,
      key: 'head',
      selectAll: Utils.isObject(props.selectAll) ? props.selectAll : { checked: checked > 0 && checked === dataRows.length, indeterminate: checked > 0 && checked < dataRows.length },
      selection: selection
    }) : null;
    const body = Utils.isArray(props.rows) ? React.createElement(ctx.Registry.TableBody, { key: 'body', rows: props.rows, selection: selection }) : null;

    // Measure the room: the columns share it
    const onLayout = function (event) {

      // Read the measured width of the table
      const next = event.nativeEvent.layout.width;

      // Keep the width only when it changed
      if (next !== width) {
        setWidth(next);
      }
    };

    // Return the scrolling table with its data shared by its parts
    return React.createElement(TableContext.Provider, { value: table },
      React.createElement(ScrollView, {
        contentContainerStyle: { minWidth: '100%' },
        dataSet: { part: 'content' },
        horizontal: true,
        onLayout: onLayout,
        style: { width: '100%' }
      }, React.createElement(View, {
        'aria-label': Utils.isString(props.accessibilityLabel) ? props.accessibilityLabel : undefined,
        dataSet: { part: 'table' },
        role: 'table',
        testID: props.testID,
        style: { width: room === null ? '100%' : room }
      }, head, props.children, body)));

  }

  // Name the component for the inspector
  TableComponent.displayName = 'Table';

  // Return the component
  return TableComponent;

}

Table.spec = SPEC;
