// Info: StructuredListWrapper composite. A table of rows
// (`structured-list/_structured-list.scss:31-38`): as wide as its container,
// its columns sized from every row's cells by the browser's automatic table
// layout (`structured-list-layout.js`). It draws a head from `columns` and a
// body from `rows`, then its children (a StructuredListHead, a
// StructuredListBody). With `selection` a body row is pressed to select it
// (one at a time, `selectedInitialRow` first): `marker` 'check' draws each
// row's hidden radio and a trailing checkmark in
// `control.structured_list_marker_column`, 'radio' a leading radio glyph
// column. `isFlush` acts only without `selection` (upstream's
// `isFlush && !selection`).

import SPEC from './spec.structured-list-wrapper.js';
import { createTableContext } from './structured-list-context.js';
import { distributeColumns } from './structured-list-layout.js';


/********************************************************************
StructuredListWrapper factory.

@param {Object} ctx - Component context

@return {Function} - The StructuredListWrapper component
*********************************************************************/
export default function StructuredListWrapper (ctx) {

  // Bind the injected React, the utilities, the host elements, the behaviors and the list context
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const { focusNode } = ctx.behaviors;
  const TableContext = createTableContext(ctx);
  const MARKERS = Object.freeze(['check', 'radio']);


  /********************************************************************
  StructuredListWrapper component.

  @param {Object} props - See `api.structured-list-wrapper.js`

  @return {Object} - React element
  *********************************************************************/
  function StructuredListWrapperComponent (props) {

    // Init the list's form
    const selection = props.selection === true;
    const marker = selection ? (Utils.inArray(MARKERS, props.marker) ? props.marker : 'check') : null;
    const [selected, setSelected] = React.useState(Utils.isString(props.selectedInitialRow) ? props.selectedInitialRow : null);
    const [hovered, setHovered] = React.useState(null);
    const [width, setWidth] = React.useState(null);
    const [measures, setMeasures] = React.useState({});
    const order = React.useRef([]);
    const inputs = React.useRef({});
    const onSelect = props.onSelect;

    // Select a row; a step moves to the next or previous row and focuses it
    const select = React.useCallback(function (id) {
      // Keep the selected row
      setSelected(id);

      // Tell the parent about the selected row
      if (typeof onSelect === 'function') {
        onSelect(id);
      }
    }, [onSelect]);
    const step = React.useCallback(function (id, delta) {
      // Read the rows in their order
      const ids = order.current;

      // Leave when the list has no row
      if (Utils.isEmptyArray(ids)) {
        return;
      }

      // Select and focus the next row, past the end to the first one
      const at = ids.indexOf(id);
      const next = ids[((at === -1 ? 0 : at + delta) % ids.length + ids.length) % ids.length];
      select(next);
      focusNode(inputs.current[next]);
    }, [select]);

    // A cell hands in its column's min-content and max-content widths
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
        if (before !== undefined && before.column === entry.column && before.min === entry.min && before.max === entry.max) {
          return previous;
        }

        // Return the measures with the new report
        return Object.assign({}, previous, { [key]: entry });
      });
    }, []);

    // The columns: the widest cell of each; a marker column is fixed at its
    // width where a body row draws its glyph, and a head-only radio column
    // is the empty head cell's paddings, an automatic column
    const markerWidth = ctx.metric('StructuredListWrapper', 'markerColumn');
    const entries = Object.keys(measures).map(function (key) {
      // Return the report of this cell
      return measures[key];
    });
    const dataColumns = entries.reduce(function (count, entry) {
      // Return the larger column count
      return Utils.isNumber(entry.column) ? Math.max(count, entry.column + 1) : count;
    }, 0);
    const offset = marker === 'radio' ? 1 : 0;
    const markerColumn = function (name) {

      // Find the cells of the marker column
      const cells = entries.filter(function (entry) {
        // Return true for a cell of this column
        return entry.column === name;
      });
      const fixed = cells.some(function (entry) {
        // Return true for a cell with the fixed width
        return entry.fixed === true;
      });
      const width = cells.reduce(function (widest, entry) {
        // Return the larger width
        return Math.max(widest, entry.max);
      }, 0);

      // Return the fixed column, or an automatic one
      return fixed ? { fixed: markerWidth, max: markerWidth, min: Math.max(markerWidth, width) } : { fixed: null, max: width, min: width };
    };
    const columns = [];

    // Start each column with no width
    for (let index = 0; index < dataColumns; index = index + 1) {
      columns.push({ fixed: null, max: 0, min: 0 });
    }

    // Widen each column to its cells
    for (const entry of entries) {
      // Read only the cells of a data column
      if (Utils.isNumber(entry.column)) {
        // Keep the largest measured widths
        const column = columns[entry.column];
        column.min = Math.max(column.min, entry.min);
        column.max = Math.max(column.max, entry.max);
      }
    }

    // Put the radio column first
    if (marker === 'radio') {
      columns.unshift(markerColumn('radio'));
    }

    // Put the check column last
    if (marker === 'check') {
      columns.push(markerColumn('check'));
    }

    // Share the width between the columns
    const widths = width === null || dataColumns === 0 ? null : distributeColumns(columns, width);

    // The context every member reads
    const table = {
      condensed: props.isCondensed === true,
      flush: props.isFlush === true && !selection,
      hovered: hovered,
      inputs: inputs.current,
      marker: marker,
      offset: offset,
      order: order,
      report: report,
      select: select,
      selected: selected,
      selection: selection,
      setHovered: setHovered,
      step: step,
      widthOf: function (column) {

        // Find the column, with the check at the end
        const at = column === 'check' ? columns.length - 1 : column;

        // Return the width of the column, or none before the measure
        return widths === null || widths[at] === undefined ? null : widths[at];
      }
    };

    // Measure the table's width: the columns share it
    const onLayout = function (event) {

      // Read the measured width of the list
      const next = event.nativeEvent.layout.width;

      // Keep the width only when it changed
      if (next !== width) {
        setWidth(next);
      }
    };

    // Build the head and body from data, then the children
    const head = Utils.isArray(props.columns) ? React.createElement(ctx.Registry.StructuredListHead, { columns: props.columns, key: 'head' }) : null;
    const body = Utils.isArray(props.rows) ? React.createElement(ctx.Registry.StructuredListBody, { key: 'body', rows: props.rows }) : null;

    // Return the list with its state shared by its parts
    return React.createElement(TableContext.Provider, { value: table },
      React.createElement(View, {
        'aria-label': Utils.isString(props.accessibilityLabel) ? props.accessibilityLabel : undefined,
        dataSet: { part: 'root' },
        onLayout: onLayout,
        role: 'table',
        testID: props.testID,
        style: { width: '100%' }
      }, head, body, props.children));

  }

  // Name the component for the inspector
  StructuredListWrapperComponent.displayName = 'StructuredListWrapper';

  // Return the component
  return StructuredListWrapperComponent;

}

StructuredListWrapper.spec = SPEC;
