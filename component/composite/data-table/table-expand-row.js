// Info: TableExpandRow member. A parent row (`TableExpandRow.js`,
// `expandable/_data-table-expandable.scss`): the expand cell first (the
// column's geometry in `data-table-layout.js` `expandCell`), its button
// (`onExpand`, `isExpanded`, its `accessibilityLabel`) turning the chevron
// up while the row is expanded, then its cells. It is hovered, selected
// and zebra as a TableRow (`data-table-rows.js`); the first row of an
// expandable table and an expanded row draw their rules in
// `color.data_table_expand_border`, and an expanded row draws none under
// its expand cell (`:248-251`), where its child row goes on. Its
// children follow the expand cell, then a TableCell per text of `cells`. The
// TableExpandedRow after it shares its hover. It must be composed inside
// DataTable.

import SPEC from './spec.table-expand-row.js';
import { createBodyContext, createCellContext, createRowContext, createTableContext } from './data-table-context.js';
import { cellPlaces, createExpandButton, expandCell, rowHeight, sizeOf, useColumnReport } from './data-table-layout.js';
import { rowLook } from './data-table-rows.js';


/********************************************************************
TableExpandRow factory.

@param {Object} ctx - Component context

@return {Function} - The TableExpandRow component
*********************************************************************/
export default function TableExpandRow (ctx) {

  // Bind the injected React, the utilities, the host elements and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const TableContext = createTableContext(ctx);
  const BodyContext = createBodyContext(ctx);
  const RowContext = createRowContext(ctx);
  const CellContext = createCellContext(ctx);
  const ExpandButton = createExpandButton(ctx);
  const NO_PLACE = Object.freeze({ first: false, index: 0, last: false, rowKey: null });


  /********************************************************************
  TableExpandRow component.

  @param {Object} props - See `api.table-expand-row.js`

  @return {Object} - React element
  *********************************************************************/
  function TableExpandRowComponent (props) {

    // Init the row's place and look
    const table = React.useContext(TableContext);
    const body = React.useContext(BodyContext);
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('TableExpandRow', name);
    };
    const place = Utils.isObject(props.place) ? props.place : NO_PLACE;
    const size = sizeOf(table === null ? 'lg' : table.size);
    const expanded = props.isExpanded === true;
    const hovered = place.rowKey !== null && body.hovered === place.rowKey;
    const look = rowLook({ expandable: true, expanded: expanded, first: place.first, hovered: hovered, index: place.index, last: place.last, selected: props.isSelected === true, zebra: table !== null && table.zebra });

    // The pointer over the row
    const setHovered = body.setHovered;
    const pointer = typeof setHovered !== 'function' ? {} : {
      onPointerEnter: function () {

        // Keep this row as the hovered one
        setHovered(place.rowKey);
      },
      onPointerLeave: function () {

        // Clear the hover only when this row still has it
        setHovered(function (current) {
          // Return the hovered row, or none when it was this one
          return current === place.rowKey ? null : current;
        });
      }
    };

    // The expand cell: no rule under it while the row is expanded
    const cell = expandCell(metric, size);
    const ruleWidth = metric('ruleWidth');
    const sizer = useColumnReport(ctx, { column: 0, fixed: cell.width, inline: 0, report: table === null ? null : table.report, text: null });
    const expandCellElement = React.createElement(View, {
      dataSet: { part: 'expandCell' },
      key: 'expand',
      role: 'cell',
      style: {
        borderBottomColor: expanded || look.bottom === null ? 'transparent' : ctx.color('data_table_border'),
        borderBottomWidth: ruleWidth,
        borderTopColor: look.top === null ? 'transparent' : ctx.color(look.top),
        borderTopWidth: look.top === null ? 0 : ruleWidth,
        paddingBottom: cell.bottom,
        paddingStart: cell.start,
        paddingTop: cell.top,
        width: cell.width
      }
    }, React.createElement(ExpandButton, { accessibilityLabel: props.accessibilityLabel, expanded: expanded, key: 'button', metric: metric, onPress: props.onExpand }), sizer);

    // The cells after it, each told its column and its neighbours
    const elements = React.Children.toArray(props.children).concat(Utils.isArray(props.cells) ? props.cells.map(function (text, index) {
      // Return the cell of this text
      return React.createElement(ctx.Registry.TableCell, { key: 'data-' + index }, text);
    }) : []).filter(function (element) {
      // Keep only the elements
      return React.isValidElement(element);
    });
    const places = cellPlaces(ctx.Registry, elements, true);
    const cells = elements.map(function (element, index) {
      // Return the cell with its place in the row
      return React.createElement(CellContext.Provider, {
        key: element.key === null ? 'cell-' + index : element.key,
        value: { afterExpand: places[index].afterExpand, column: index + 1, followsSelection: places[index].followsSelection, span: false }
      }, element);
    });

    // Return the row with its look shared by its cells
    return React.createElement(RowContext.Provider, { value: { active: look.active, bottom: look.bottom, expanded: expanded, head: false, top: look.top } },
      React.createElement(View, Object.assign({
        dataSet: { part: 'row' },
        role: 'row',
        testID: props.testID,
        style: {
          backgroundColor: look.fill === null ? 'transparent' : ctx.color(look.fill),
          flexDirection: 'row',
          minHeight: rowHeight(metric, size)
        }
      }, pointer), expandCellElement, cells));

  }

  // Name the component for the inspector
  TableExpandRowComponent.displayName = 'TableExpandRow';

  // Return the component
  return TableExpandRowComponent;

}

TableExpandRow.spec = SPEC;
