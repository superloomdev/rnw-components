// Info: TableCell member. One body cell (`TableCell.js`,
// `data-table/_data-table.scss:185-189,255-265`): its text in
// `type.data_table_cell` and `color.data_table_cell_label`
// (`color.data_table_cell_label_hover` in a hovered or selected row),
// `control.data_table_cell_padding_inline` in from each side
// (`control.data_table_expand_padding_start` from the start after an expand
// cell and a selection cell), the block
// paddings of the table's size with its text in the middle (at the top at
// xl), and the row's rules in `border.width_01`. Its width is its
// column's: a text cell hands the table its min-content and max-content
// widths (`data-table-layout.js`). `colSpan` (the child row's) spans the
// table. It must be composed inside DataTable.

import SPEC from './spec.table-cell.js';
import { createCellContext, createRowContext, createTableContext } from './data-table-context.js';
import { blockPaddings, useColumnReport } from './data-table-layout.js';


/********************************************************************
TableCell factory.

@param {Object} ctx - Component context

@return {Function} - The TableCell component
*********************************************************************/
export default function TableCell (ctx) {

  // Bind the injected React, the utilities, the host elements and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;
  const TableContext = createTableContext(ctx);
  const RowContext = createRowContext(ctx);
  const CellContext = createCellContext(ctx);


  /********************************************************************
  TableCell component.

  @param {Object} props - See `api.table-cell.js`

  @return {Object} - React element
  *********************************************************************/
  function TableCellComponent (props) {

    // Init the cell's place and form
    const table = React.useContext(TableContext);
    const row = React.useContext(RowContext);
    const place = React.useContext(CellContext);
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('TableCell', name);
    };
    const size = table === null ? 'lg' : table.size;
    const block = blockPaddings(metric, size, false);
    const inline = metric('paddingInline');
    // After an expand cell and a selection cell the start is the expand
    // column's (`expandable/_data-table-expandable.scss:232-240`)
    const start = place.followsSelection === true ? metric('expandPaddingStart') : inline;
    const ruleWidth = metric('ruleWidth');
    const span = props.colSpan !== undefined || place.span === true;

    // The text, measured for its column
    const text = Utils.isString(props.children) || Utils.isNumber(props.children) ? String(props.children) : null;
    const type = ctx.textPresentation(ctx.typeStyle('data_table_cell'));
    const sizer = useColumnReport(ctx, {
      column: span ? null : place.column,
      inline: start + inline,
      report: table === null ? null : table.report,
      text: text,
      type: type
    });
    const content = text === null ? props.children : React.createElement(Text, {
      dataSet: { part: 'label' },
      dir: 'auto',
      key: 'label',
      style: [type, { color: ctx.color(row.active ? 'data_table_cell_label_hover' : 'data_table_cell_label') }]
    }, text);

    // The width: its column's, the table's when it spans
    const width = table === null ? null : span ? table.spanWidth : table.widthOf(place.column);
    const bottom = row.bottom;

    // Return the cell with its padding, its width and its rules
    return React.createElement(View, {
      dataSet: { part: 'cell' },
      role: 'cell',
      testID: props.testID,
      style: {
        borderBottomColor: bottom === null ? 'transparent' : ctx.color(bottom),
        borderBottomWidth: ruleWidth,
        borderTopColor: row.top === null ? 'transparent' : ctx.color(row.top),
        borderTopWidth: row.top === null ? 0 : ruleWidth,
        flexBasis: width === null ? 'auto' : undefined,
        flexGrow: width === null ? 1 : 0,
        flexShrink: width === null ? 1 : 0,
        justifyContent: block.atTop ? 'flex-start' : 'center',
        paddingBottom: block.bottom,
        paddingEnd: inline,
        paddingStart: start,
        paddingTop: block.top,
        position: 'relative',
        width: width === null ? undefined : width
      }
    }, content, sizer);

  }

  // Name the component for the inspector
  TableCellComponent.displayName = 'TableCell';

  // Return the component
  return TableCellComponent;

}

TableCell.spec = SPEC;
