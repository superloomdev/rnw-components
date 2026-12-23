// Info: TableHeader member. One head cell (`TableHeader.js`,
// `data-table/_data-table.scss:239-253`): its label in
// `type.data_table_head` and `color.data_table_head_label`,
// `control.data_table_cell_padding_inline` in from each side
// (`control.data_table_expand_padding_start` from the start after an expand
// cell and a selection cell), the head
// label's block paddings of the table's size, in the middle of the row (at
// the top at xl). Sortable (the table's `isSortable`, or its own) the cell
// is one sort button (`sort/_data-table-sort.scss`): the label at
// `control.data_table_cell_padding_inline` from the start with a line as
// tall as its type (`:39-56` `line-height: 1`) and no tracking (the
// browser's `button { letter-spacing: normal }`, which the button's `font:
// inherit` at `:47` and `utilities/_button-reset.scss:14-32` leave in
// place; probe: 'Name' 38.14 against 38.78 tracked), then the arrow
// (`control.data_table_sort_icon_size`, `control.data_table_sort_icon_gap`
// either side, `control.data_table_sort_icon_top_xl` below the top at xl)
// in `color.data_table_sort_icon` at the end: the up arrow while the
// column sorts the rows (`isSortHeader` and `sortDirection` 'ASC', turned
// for 'DESC'), the two-way arrow, drawn only under the pointer or focus,
// while it does not (`:164-208`). The button takes
// `color.data_table_sort_container_hover` under the pointer,
// `color.data_table_sort_container_active` while it sorts, and the
// `border.width_02` ring in `color.focus` inside its box while focused
// (`:58-60`). It must be composed inside DataTable.

import SPEC from './spec.table-header.js';
import { createCellContext, createTableContext } from './data-table-context.js';
import { blockPaddings, rowHeight, useColumnReport } from './data-table-layout.js';


/********************************************************************
TableHeader factory.

@param {Object} ctx - Component context

@return {Function} - The TableHeader component
*********************************************************************/
export default function TableHeader (ctx) {

  // Bind the injected React, the utilities, the host elements, the behaviors and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, Text, View } = ctx.ReactNative;
  const { useInteractionState } = ctx.behaviors;
  const TableContext = createTableContext(ctx);
  const CellContext = createCellContext(ctx);
  const DIRECTIONS = Object.freeze({ ASC: 'ascending', DESC: 'descending', NONE: 'none' });


  /********************************************************************
  TableHeader component.

  @param {Object} props - See `api.table-header.js`

  @return {Object} - React element
  *********************************************************************/
  function TableHeaderComponent (props) {

    // Init the cell's place and form
    const table = React.useContext(TableContext);
    const place = React.useContext(CellContext);
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('TableHeader', name);
    };
    const size = table === null ? 'lg' : table.size;
    const sortable = props.isSortable === true || (props.isSortable !== false && table !== null && table.sortable);
    const direction = props.isSortHeader === true && Utils.isString(props.sortDirection) && DIRECTIONS[props.sortDirection] !== undefined ? props.sortDirection : 'NONE';
    const sorted = sortable && direction !== 'NONE';
    const block = blockPaddings(metric, size, true);
    const inline = metric('paddingInline');
    // After an expand cell and a selection cell the start is the expand
    // column's (`expandable/_data-table-expandable.scss:232-240`)
    const start = place.followsSelection === true ? metric('expandPaddingStart') : inline;
    const iconSize = metric('iconSize');
    const iconGap = metric('iconGap');
    const interaction = useInteractionState({ disabled: !sortable, onPress: sortable ? props.onPress : undefined });

    // The label: a sort button's line is as tall as its type and its
    // letters untracked
    const text = Utils.isString(props.children) || Utils.isNumber(props.children) ? String(props.children) : null;
    const base = ctx.typeStyle('data_table_head');
    const type = ctx.textPresentation(sortable ? Object.assign({}, base, { letterSpacing: 0, lineHeight: base.fontSize }) : base);
    const sizer = useColumnReport(ctx, {
      column: place.column,
      inline: sortable ? inline + iconGap * 2 + iconSize : start + inline,
      report: table === null ? null : table.report,
      text: text,
      type: type
    });
    const label = text === null ? props.children : React.createElement(Text, {
      dataSet: { part: 'label' },
      dir: 'auto',
      key: 'label',
      numberOfLines: sortable ? 1 : undefined,
      style: [type, { color: ctx.color('data_table_head_label') }]
    }, text);

    // The width: its column's
    const width = table === null ? null : table.widthOf(place.column);
    // Every head cell paints the head's fill (`_data-table.scss:239-243`)
    const cellStyle = {
      backgroundColor: ctx.color('data_table_head_container'),
      flexBasis: width === null ? 'auto' : undefined,
      flexGrow: width === null ? 1 : 0,
      flexShrink: width === null ? 1 : 0,
      position: 'relative',
      width: width === null ? undefined : width
    };

    // Draw a plain header when the column does not sort
    if (!sortable) {
      return React.createElement(View, {
        dataSet: { part: 'headCell' },
        role: 'columnheader',
        testID: props.testID,
        style: Object.assign(cellStyle, { justifyContent: block.atTop ? 'flex-start' : 'center', paddingEnd: inline, paddingStart: start })
      }, React.createElement(View, { dataSet: { part: 'headerLabel' }, key: 'label', style: { paddingBottom: block.bottom, paddingTop: block.top } }, label), sizer);
    }

    // The sort button: its fill, the arrow and the focus ring
    const state = interaction.state;
    let fill = 'data_table_head_container';

    // Fill the button by its state
    if (state.hovered === true) {
      fill = 'data_table_sort_container_hover';
    } else if (sorted) {
      // A sorted column has its own fill
      fill = 'data_table_sort_container_active';
    }

    // Build the arrow of the direction
    const arrow = React.createElement(View, {
      'aria-hidden': true,
      dataSet: { part: sorted ? 'sortIcon' : 'sortIconUnsorted' },
      key: 'arrow',
      style: {
        marginEnd: iconGap,
        marginStart: iconGap,
        marginTop: block.atTop ? metric('iconTopXl') : 0,
        opacity: sorted || state.hovered === true || state.focused === true ? 1 : 0,
        transform: direction === 'DESC' ? [{ rotate: '180deg' }] : undefined
      }
    }, React.createElement(ctx.Registry.Icon, { color: 'data_table_sort_icon', name: sorted ? 'arrow_up' : 'arrows_vertical', size: iconSize }));
    // The ring is mounted at rest, clear until focus paints it, and the
    // button draws no browser outline of its own
    const ring = React.createElement(View, {
      'aria-hidden': true,
      dataSet: { part: 'ring' },
      key: 'ring',
      pointerEvents: 'none',
      style: { borderColor: state.focused === true ? ctx.color('focus') : 'transparent', borderWidth: metric('focusWidth'), bottom: 0, end: 0, position: 'absolute', start: 0, top: 0 }
    });
    // A sort button fills its row, and the collapsed rule under the head
    // lends the cell half of its width (probe: the sortable head 48.5)
    return React.createElement(View, {
      'aria-sort': DIRECTIONS[direction],
      dataSet: { part: 'headCell' },
      role: 'columnheader',
      testID: props.testID,
      style: Object.assign(cellStyle, { minHeight: rowHeight(metric, size) + metric('ruleWidth') / 2 })
    }, React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      dataSet: { part: 'sort' },
      key: 'sort',
      role: 'button',
      style: {
        alignItems: block.atTop ? 'flex-start' : 'center',
        backgroundColor: ctx.color(fill),
        flexDirection: 'row',
        flexGrow: 1,
        justifyContent: 'space-between',
        outlineStyle: 'none',
        paddingStart: inline,
        position: 'relative'
      }
    }), React.createElement(View, { dataSet: { part: 'headerLabel' }, key: 'label', style: { flexShrink: 1, paddingBottom: block.bottom, paddingTop: block.top } }, label), arrow, ring), sizer);

  }

  // Name the component for the inspector
  TableHeaderComponent.displayName = 'TableHeader';

  // Return the component
  return TableHeaderComponent;

}

TableHeader.spec = SPEC;
