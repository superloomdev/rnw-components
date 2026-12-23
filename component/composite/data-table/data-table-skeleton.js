// Info: DataTableSkeleton composite. The data table's loading placeholder
// (`DataTableSkeleton.js`, `skeleton/_data-table-skeleton.scss`): in its
// container (`control.data_table_container_padding_top`), with
// `showHeader` the header's bars (the title
// `control.data_table_skeleton_title_width` by
// `control.data_table_skeleton_title_height`, the description
// `control.data_table_skeleton_description_width` by
// `control.data_table_skeleton_bar_height`,
// `control.data_table_skeleton_description_gap` below it) on the header's
// fill and paddings, with `showToolbar` a toolbar (`color.data_table_toolbar_container`,
// `size.size_large` tall) holding a button's bar
// (`control.button_skeleton_width`) at its end; then a table of
// `columnCount` equal columns: a head row whose cells hold the `headers`'
// labels or a bar (`control.data_table_skeleton_bar_width` by
// `control.data_table_skeleton_bar_height` in
// `color.data_table_skeleton_head_bar` under the placeholder's fill, as
// upstream's span holds the skeleton's layer in `color.skeleton_container`, `:23-55`), and `rowCount` rows of a bar per
// cell under the row rule (`color.data_table_border`), every second row in
// `color.data_table_zebra_container` with `zebra`. The row heights follow
// `size` (`size.*`), and a body cell's block paddings too; every cell is
// `control.data_table_cell_padding_inline` in from each side with its bar
// in the middle.

import SPEC from './spec.data-table-skeleton.js';
import { blockPaddings, rowHeight, sizeOf } from './data-table-layout.js';


/********************************************************************
DataTableSkeleton factory.

@param {Object} ctx - Component context

@return {Function} - The DataTableSkeleton component
*********************************************************************/
export default function DataTableSkeleton (ctx) {

  // Bind the injected React, the utilities and the host elements
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;


  /********************************************************************
  A positive whole count, or the default.

  @param {*}      value    - The prop
  @param {Number} fallback - The default

  @return {Number} - The count
  *********************************************************************/
  function countOf (value, fallback) {

    // A number above zero, floored
    return Utils.isNumber(value) && value > 0 ? Math.floor(value) : fallback;

  }


  /********************************************************************
  DataTableSkeleton component.

  @param {Object} props - See `api.data-table-skeleton.js`

  @return {Object} - React element
  *********************************************************************/
  function DataTableSkeletonComponent (props) {

    // Init the form
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('DataTableSkeleton', name);
    };
    const rows = countOf(props.rowCount, 5);
    const columns = countOf(props.columnCount, 5);
    const headers = Utils.isArray(props.headers) ? props.headers : null;
    const size = sizeOf(props.size);
    const height = rowHeight(metric, size);
    // A body cell takes its size's block paddings (`_data-table.scss:637-640,679-684,749-752`)
    const block = blockPaddings(metric, size, false);
    const inline = metric('paddingInline');
    const barWidth = metric('barWidth');
    const barHeight = metric('barHeight');
    const Placeholder = ctx.Registry.SkeletonPlaceholder;
    const cellStyle = { flexBasis: 0, flexGrow: 1, flexShrink: 1, justifyContent: 'center', paddingEnd: inline, paddingStart: inline };

    // The header's bars and the toolbar's button
    const header = props.showHeader === false ? null : React.createElement(View, {
      dataSet: { part: 'header' },
      key: 'header',
      style: { backgroundColor: ctx.color('data_table_header_container'), paddingBottom: metric('headerPaddingBottom'), paddingEnd: metric('headerPaddingInline'), paddingStart: metric('headerPaddingInline'), paddingTop: metric('headerPaddingTop') }
    }, React.createElement(Placeholder, { height: metric('titleHeight'), key: 'title', width: metric('titleWidth') }),
    React.createElement(View, { key: 'description', style: { marginTop: metric('descriptionGap') } }, React.createElement(Placeholder, { height: barHeight, width: metric('descriptionWidth') })));
    const toolbar = props.showToolbar === false ? null : React.createElement(View, {
      dataSet: { part: 'toolbar' },
      key: 'toolbar',
      style: { alignItems: 'stretch', backgroundColor: ctx.color('data_table_toolbar_container'), flexDirection: 'row', height: metric('toolbarHeight'), justifyContent: 'flex-end' }
    }, React.createElement(Placeholder, { height: metric('toolbarHeight'), width: metric('buttonWidth') }));

    // The head row: a label or a bar per column
    const headCells = [];

    // Add one head cell for each column
    for (let index = 0; index < columns; index = index + 1) {
      const label = headers !== null && Utils.isObject(headers[index]) && Utils.isString(headers[index].header) ? headers[index].header : null;
      headCells.push(React.createElement(View, { dataSet: { part: 'headCell' }, key: index, role: 'columnheader', style: Object.assign({ backgroundColor: ctx.color('data_table_head_container') }, cellStyle) },
        label === null
          ? React.createElement(View, { dataSet: { part: 'headBar' }, style: { backgroundColor: ctx.color('data_table_skeleton_head_bar'), height: barHeight, width: barWidth } }, React.createElement(View, { 'aria-hidden': true, style: { backgroundColor: ctx.color('skeleton_container'), bottom: 0, end: 0, position: 'absolute', start: 0, top: 0 } }))
          : React.createElement(Text, { dataSet: { part: 'label' }, dir: 'auto', style: [ctx.textPresentation(ctx.typeStyle('data_table_head')), { color: ctx.color('data_table_head_label') }] }, label)));
    }

    // Build the head from its cells
    const head = React.createElement(View, { dataSet: { part: 'head' }, key: 'head', role: 'rowgroup', style: { backgroundColor: ctx.color('data_table_head_container') } },
      React.createElement(View, { dataSet: { part: 'headRow' }, role: 'row', style: { flexDirection: 'row', minHeight: height } }, headCells));

    // The body rows: a bar per cell under the rule
    const rule = metric('ruleWidth');
    const bodyRows = [];

    // Add one row for each count
    for (let row = 0; row < rows; row = row + 1) {
      // Read if the row has the stripe
      const odd = props.zebra === true && row % 2 === 1;
      const cells = [];

      // Add one bar for each column
      for (let column = 0; column < columns; column = column + 1) {
        cells.push(React.createElement(View, {
          dataSet: { part: 'cell' },
          key: column,
          role: 'cell',
          style: Object.assign({ borderBottomColor: ctx.color(props.zebra === true ? (odd ? 'data_table_zebra_container' : 'data_table_container') : 'data_table_border'), borderBottomWidth: rule, paddingBottom: block.bottom, paddingTop: block.top }, cellStyle)
        }, React.createElement(Placeholder, { height: barHeight, width: barWidth })));
      }

      // Add the row with its cells
      bodyRows.push(React.createElement(View, {
        dataSet: { part: 'row' },
        key: row,
        role: 'row',
        style: { backgroundColor: odd ? ctx.color('data_table_zebra_container') : 'transparent', flexDirection: 'row', minHeight: height }
      }, cells));
    }

    // Build the body from its rows
    const body = React.createElement(View, { dataSet: { part: 'rowGroup' }, key: 'body', role: 'rowgroup', style: { backgroundColor: ctx.color('data_table_container') } }, bodyRows);

    // Return the busy container with the head and the body
    return React.createElement(View, {
      'aria-busy': true,
      dataSet: { part: 'container' },
      testID: props.testID,
      style: { paddingTop: metric('paddingTop'), width: '100%' }
    }, header, toolbar, React.createElement(View, { dataSet: { part: 'table' }, key: 'table', role: 'table' }, head, body));

  }

  // Name the component for the inspector
  DataTableSkeletonComponent.displayName = 'DataTableSkeleton';

  // Return the component
  return DataTableSkeletonComponent;

}

DataTableSkeleton.spec = SPEC;
