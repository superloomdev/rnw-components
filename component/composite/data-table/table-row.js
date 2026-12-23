// Info: TableRow member. One row of the table (`TableRow.js`,
// `data-table/_data-table.scss:145-168`): its cells side by side at the
// table's column widths, at least the row height of the table's size
// (`size.*`). In the head it draws its TableHeader cells on the head's
// fill; in the body it is hovered, selected (`isSelected`) and zebra as
// `data-table-rows.js` says. Its children come first, then a TableCell
// per text of `cells` (a TableHeader in the head); in the head
// `expandable` draws the expand column's TableExpandHeader before them.
// Each cell is told its column and its neighbours (`cellPlaces`). It must
// be composed inside DataTable.

import SPEC from './spec.table-row.js';
import { createBodyContext, createCellContext, createRowContext, createSectionContext, createTableContext } from './data-table-context.js';
import { cellPlaces, rowHeight, sizeOf } from './data-table-layout.js';
import { rowLook } from './data-table-rows.js';


/********************************************************************
TableRow factory.

@param {Object} ctx - Component context

@return {Function} - The TableRow component
*********************************************************************/
export default function TableRow (ctx) {

  // Bind the injected React, the utilities, the host elements and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const TableContext = createTableContext(ctx);
  const SectionContext = createSectionContext(ctx);
  const BodyContext = createBodyContext(ctx);
  const RowContext = createRowContext(ctx);
  const CellContext = createCellContext(ctx);
  const NO_PLACE = Object.freeze({ first: false, index: 0, last: false, rowKey: null });


  /********************************************************************
  TableRow component.

  @param {Object} props - See `api.table-row.js`

  @return {Object} - React element
  *********************************************************************/
  function TableRowComponent (props) {

    // Init the row's place
    const table = React.useContext(TableContext);
    const section = React.useContext(SectionContext);
    const body = React.useContext(BodyContext);
    const head = section === 'head';
    const place = Utils.isObject(props.place) ? props.place : NO_PLACE;
    const size = table === null ? 'lg' : table.size;
    const hovered = !head && place.rowKey !== null && body.hovered === place.rowKey;
    const look = head
      ? { active: false, bottom: null, fill: null, top: null }
      : rowLook({ first: place.first, hovered: hovered, index: place.index, last: place.last, selected: props.isSelected === true, zebra: table !== null && table.zebra });

    // The pointer over a body row
    const setHovered = body.setHovered;
    const pointer = head || typeof setHovered !== 'function' ? {} : {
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

    // The cells, each told its column and its neighbours
    const expandHeader = head && props.expandable === true ? [React.createElement(ctx.Registry.TableExpandHeader, { key: 'expand' })] : [];
    const elements = expandHeader.concat(React.Children.toArray(props.children), Utils.isArray(props.cells) ? props.cells.map(function (text, index) {
      // Return the header or the cell of this text
      return React.createElement(head ? ctx.Registry.TableHeader : ctx.Registry.TableCell, { key: 'data-' + index }, text);
    }) : []).filter(function (element) {
      // Keep only the elements
      return React.isValidElement(element);
    });
    const places = cellPlaces(ctx.Registry, elements, false);
    const cells = elements.map(function (element, index) {
      // Return the cell with its place in the row
      return React.createElement(CellContext.Provider, {
        key: element.key === null ? 'cell-' + index : element.key,
        value: { afterExpand: places[index].afterExpand, column: index, followsSelection: places[index].followsSelection, span: false }
      }, element);
    });

    // Return the row with its look shared by its cells
    return React.createElement(RowContext.Provider, { value: { active: look.active, bottom: look.bottom, expanded: false, head: head, top: look.top } },
      React.createElement(View, Object.assign({
        dataSet: { part: head ? 'headRow' : 'row' },
        role: 'row',
        testID: props.testID,
        style: {
          backgroundColor: look.fill === null ? 'transparent' : ctx.color(look.fill),
          flexDirection: 'row',
          minHeight: rowHeight(function (name) {
            // Return the metric of this component
            return ctx.metric('TableRow', name);
          }, sizeOf(size))
        }
      }, pointer), cells));

  }

  // Name the component for the inspector
  TableRowComponent.displayName = 'TableRow';

  // Return the component
  return TableRowComponent;

}

TableRow.spec = SPEC;
