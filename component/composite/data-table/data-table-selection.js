// Info: The selection cell TableSelectAll and TableSelectRow draw
// (`TableSelectAll.js`, `TableSelectRow.js`,
// `data-table/_data-table.scss:450-532`): a cell of the selection column,
// fixed at its width (`data-table-layout.js` `selectionCell`), holding the
// library's Checkbox or RadioButton with its label hidden, the label
// naming the control. A checkbox stands in its label box, its box
// `control.data_table_checkbox_box_top` below the box's top. In the head
// the cell paints the head's fill; in the body it draws the row's rules as
// a TableCell does, and none under it while its row is expanded after the
// expand cell (`expandable/_data-table-expandable.scss:223-228`).

import { createCellContext, createRowContext, createTableContext } from './data-table-context.js';
import { selectionCell, sizeOf, useColumnReport } from './data-table-layout.js';


/********************************************************************
The selection cell.

@param {Object} ctx - Component context

@return {Function} - The component: props { owner, head, radio, checked,
                     indeterminate, disabled, onSelect, label, testID }
*********************************************************************/
export function createSelectionCell (ctx) {

  // Bind the injected React, the host elements and the shared contexts
  const React = ctx.React;
  const { View } = ctx.ReactNative;
  const TableContext = createTableContext(ctx);
  const RowContext = createRowContext(ctx);
  const CellContext = createCellContext(ctx);


  /********************************************************************
  The selection cell.

  @param {Object} props - { owner, head, radio, checked, indeterminate,
                          disabled, onSelect, label, testID }

  @return {Object} - React element
  *********************************************************************/
  function SelectionCell (props) {

    // Init the cell's place and geometry
    const table = React.useContext(TableContext);
    const row = React.useContext(RowContext);
    const place = React.useContext(CellContext);
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric(props.owner, name);
    };
    const radio = props.radio === true;
    const head = props.head === true;
    const cell = selectionCell(metric, sizeOf(table === null ? 'lg' : table.size), { afterExpand: place.afterExpand, radio: radio });
    const sizer = useColumnReport(ctx, { column: place.column, fixed: cell.width, inline: 0, report: table === null ? null : table.report, selection: !head, text: null });

    // The control, its label hidden
    const onSelect = props.onSelect;
    const onChange = typeof onSelect === 'function' ? function (next) {
      // Pass the new value to the handler
      onSelect(next);
    } : undefined;
    const control = radio
      ? React.createElement(ctx.Registry.RadioButton, { checked: props.checked === true, disabled: props.disabled === true, hideLabel: true, label: props.label, onChange: onChange, testID: props.testID })
      : React.createElement(ctx.Registry.Checkbox, { checked: props.checked === true, disabled: props.disabled === true, hideLabel: true, indeterminate: props.indeterminate === true, label: props.label, onChange: onChange, testID: props.testID });

    // The rules: the row's in the body, none under it while its row is
    // expanded after the expand cell
    const ruleWidth = metric('ruleWidth');
    const bottom = head || (row.expanded === true && place.afterExpand === true) ? null : row.bottom;
    const top = head ? null : row.top;

    // Return the cell with its control and its rules
    return React.createElement(View, {
      dataSet: { part: head ? 'selectAll' : 'selectCell' },
      role: head ? 'columnheader' : 'cell',
      style: {
        backgroundColor: head ? ctx.color('data_table_head_container') : 'transparent',
        borderBottomColor: bottom === null ? 'transparent' : ctx.color(bottom),
        borderBottomWidth: head ? 0 : ruleWidth,
        borderTopColor: top === null ? 'transparent' : ctx.color(top),
        borderTopWidth: top === null ? 0 : ruleWidth,
        justifyContent: cell.atTop ? 'flex-start' : 'center',
        paddingBottom: cell.bottom,
        paddingEnd: cell.end,
        paddingStart: cell.start,
        paddingTop: cell.top,
        width: cell.width
      }
    }, React.createElement(View, {
      dataSet: { part: 'selectLabel' },
      key: 'label',
      style: radio ? { marginEnd: -metric('radioEndOffset') } : { minHeight: cell.labelHeight, paddingTop: metric('boxTop') }
    }, control), sizer);

  }

  // Name the component for the inspector
  SelectionCell.displayName = 'SelectionCell';

  // Return the cell component
  return SelectionCell;

}
