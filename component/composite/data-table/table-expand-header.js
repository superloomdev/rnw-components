// Info: TableExpandHeader member. The expand column's head cell
// (`TableExpandHeader.js`; the column's geometry in
// `data-table-layout.js` `expandCell`): blank, or with `enableToggle` the
// expand-all button (`onExpand`, `isExpanded`, its `accessibilityLabel`),
// drawn as each row's expand button. It must be composed inside DataTable.

import SPEC from './spec.table-expand-header.js';
import { createCellContext, createTableContext } from './data-table-context.js';
import { createExpandButton, expandCell, useColumnReport } from './data-table-layout.js';


/********************************************************************
TableExpandHeader factory.

@param {Object} ctx - Component context

@return {Function} - The TableExpandHeader component
*********************************************************************/
export default function TableExpandHeader (ctx) {

  // Bind the injected React, the host elements, the shared contexts and the shared parts
  const React = ctx.React;
  const { View } = ctx.ReactNative;
  const TableContext = createTableContext(ctx);
  const CellContext = createCellContext(ctx);
  const ExpandButton = createExpandButton(ctx);


  /********************************************************************
  TableExpandHeader component.

  @param {Object} props - See `api.table-expand-header.js`

  @return {Object} - React element
  *********************************************************************/
  function TableExpandHeaderComponent (props) {

    // Init the column's cell
    const table = React.useContext(TableContext);
    const place = React.useContext(CellContext);
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('TableExpandHeader', name);
    };
    const toggle = props.enableToggle === true;
    const cell = expandCell(metric, table === null ? 'lg' : table.size);
    const sizer = useColumnReport(ctx, { column: place.column, fixed: cell.width, inline: 0, report: table === null ? null : table.report, text: null });
    const button = toggle ? React.createElement(ExpandButton, { accessibilityLabel: props.accessibilityLabel, expanded: props.isExpanded === true, key: 'button', metric: metric, onPress: props.onExpand }) : null;

    // Return the header cell with its button
    return React.createElement(View, {
      dataSet: { part: 'expandHeader' },
      role: 'columnheader',
      testID: props.testID,
      style: { backgroundColor: ctx.color('data_table_head_container'), paddingBottom: cell.bottom, paddingStart: cell.start, paddingTop: cell.top, width: cell.width }
    }, button, sizer);

  }

  // Name the component for the inspector
  TableExpandHeaderComponent.displayName = 'TableExpandHeader';

  // Return the component
  return TableExpandHeaderComponent;

}

TableExpandHeader.spec = SPEC;
