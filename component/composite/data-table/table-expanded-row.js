// Info: TableExpandedRow member. The child row under an expanded
// TableExpandRow (`TableExpandedRow.js`,
// `expandable/_data-table-expandable.scss:41-123`): one cell across the
// table, `control.data_table_expanded_padding_start` from the start
// (`control.data_table_expanded_padding_start_selection` in a table with a
// selection column, `:81-92`), its content `control.data_table_expanded_padding_top` over
// `control.data_table_expanded_padding_bottom` (a text in
// `type.data_table_cell` and `color.data_table_cell_label`), its rule
// below in `color.data_table_expand_border`. It draws only while the row
// before it is expanded, shares that row's hover
// (`color.data_table_row_container_hover` and the hovered labels), and
// under a selected row takes the hover fill with a rule above in
// `color.data_table_row_border_selected` (`:438-446`). It must be composed
// inside DataTable.

import SPEC from './spec.table-expanded-row.js';
import { createBodyContext, createCellContext, createRowContext, createTableContext } from './data-table-context.js';
import { blockPaddings } from './data-table-layout.js';


/********************************************************************
TableExpandedRow factory.

@param {Object} ctx - Component context

@return {Function} - The TableExpandedRow component
*********************************************************************/
export default function TableExpandedRow (ctx) {

  // Bind the injected React, the utilities, the host elements and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;
  const TableContext = createTableContext(ctx);
  const BodyContext = createBodyContext(ctx);
  const RowContext = createRowContext(ctx);
  const CellContext = createCellContext(ctx);


  /********************************************************************
  TableExpandedRow component.

  @param {Object} props - See `api.table-expanded-row.js`

  @return {Object} - React element
  *********************************************************************/
  function TableExpandedRowComponent (props) {

    // Init the row's parent: drawn only while it is expanded
    const table = React.useContext(TableContext);
    const body = React.useContext(BodyContext);
    const place = Utils.isObject(props.place) ? props.place : null;
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('TableExpandedRow', name);
    };
    const rowKey = place === null ? null : place.rowKey;
    const hovered = rowKey !== null && body.hovered === rowKey;
    const selected = place !== null && place.selected === true;
    const setHovered = body.setHovered;

    // Draw nothing while the parent row is closed
    if (place !== null && place.expanded !== true) {
      return null;
    }

    // The pointer over the child row is over its parent too
    const pointer = typeof setHovered !== 'function' || rowKey === null ? {} : {
      onPointerEnter: function () {

        // Keep the parent row as the hovered one
        setHovered(rowKey);
      },
      onPointerLeave: function () {

        // Clear the hover only when the parent row still has it
        setHovered(function (current) {
          // Return the hovered row, or none when it was the parent
          return current === rowKey ? null : current;
        });
      }
    };

    // The content: a text in the cell's type, or the children
    const active = hovered || selected;
    const text = Utils.isString(props.children) ? props.children : null;
    const content = text === null ? props.children : React.createElement(Text, {
      dataSet: { part: 'label' },
      dir: 'auto',
      style: [ctx.textPresentation(ctx.typeStyle('data_table_cell')), { color: ctx.color(active ? 'data_table_cell_label_hover' : 'data_table_cell_label') }]
    }, text);
    const ruleWidth = metric('ruleWidth');
    // The cell takes its size's block paddings as every cell does
    // (`_data-table.scss:637-640,679-684,749-752`)
    const block = blockPaddings(metric, table === null ? 'lg' : table.size, false);
    // Under a selected parent the rule above lies on the parent's clear
    // rule (`expandable/_data-table-expandable.scss:438-446`): it takes no
    // room
    const above = selected ? React.createElement(View, {
      'aria-hidden': true,
      key: 'above',
      pointerEvents: 'none',
      style: { backgroundColor: ctx.color('data_table_row_border_selected'), end: 0, height: ruleWidth, position: 'absolute', start: 0, top: 0 }
    }) : null;
    const cell = React.createElement(CellContext.Provider, { value: { afterExpand: false, column: 0, followsSelection: false, span: true } },
      React.createElement(View, {
        dataSet: { part: 'childCell' },
        role: 'cell',
        style: {
          backgroundColor: active ? ctx.color('data_table_row_container_hover') : 'transparent',
          borderBottomColor: ctx.color('data_table_expand_border'),
          borderBottomWidth: ruleWidth,
          flexGrow: 1,
          // The last child row under a selected parent holds a bottom space
          // of its own (`expandable/_data-table-expandable.scss:448-453`)
          paddingBottom: block.bottom + (selected && place.last === true ? metric('paddingBottom') : 0),
          paddingEnd: metric('paddingInline'),
          paddingStart: metric(table !== null && table.selection ? 'paddingStartSelection' : 'paddingStart'),
          paddingTop: block.top,
          position: 'relative'
        }
      }, React.createElement(View, {
        dataSet: { part: 'childContent' },
        style: { paddingBottom: metric('paddingBottom'), paddingTop: metric('paddingTop') }
      }, content), above));

    // Return the content row with its look
    return React.createElement(RowContext.Provider, { value: { active: active, bottom: 'data_table_expand_border', expanded: false, head: false, top: null } },
      React.createElement(View, Object.assign({
        dataSet: { part: 'childRow' },
        role: 'row',
        testID: props.testID,
        style: { flexDirection: 'row' }
      }, pointer), cell));

  }

  // Name the component for the inspector
  TableExpandedRowComponent.displayName = 'TableExpandedRow';

  // Return the component
  return TableExpandedRowComponent;

}

TableExpandedRow.spec = SPEC;
