// Info: The data table's layout. Upstream draws a CSS table as wide as its
// container (`data-table/_data-table.scss:126-130` `inline-size: 100%`,
// `border-collapse: collapse`, automatic layout) inside a horizontal
// scroller (`:38-41`), so every column takes its width from every row's
// cells by the browser's automatic table width algorithm, the one the
// structured list already draws (`structured-list-layout.js`): each text
// cell hands its table its min-content and max-content widths, padding
// included, through a hidden copy; a column of a fixed width (the expand
// column, a selection column) hands in that width. The rows' heights are
// the `size.*` steps (`:145-149,627-757`: xs 24, sm 32, md 40, lg 48,
// xl 64); a cell's block paddings follow its size: none at lg, where the
// text sits in the middle (`:185-189`), xs 2 / 2, sm and md 7 / 6, xl
// 16 / 16 with the text at the top (`:754-757`); a head label's xs 2,
// sm and md 7, xl 16.

import { distributeColumns } from '../structured-list/structured-list-layout.js';
import { breakRuns } from '../../line-breaks.js';

export { distributeColumns };

export const SIZES = Object.freeze(['xs', 'sm', 'md', 'lg', 'xl']);

// The spec entries every member that draws a row or a cell reads
export const SIZE_SPEC = Object.freeze({
  heightXs: 'size.size_xsmall',
  heightSm: 'size.size_small',
  heightMd: 'size.size_medium',
  heightLg: 'size.size_large',
  heightXl: 'size.size_xlarge'
});
export const BLOCK_SPEC = Object.freeze({
  cellPaddingBlockXs: 'control.data_table_cell_padding_block_xs',
  cellPaddingTopSm: 'control.data_table_cell_padding_top_sm',
  cellPaddingBottomSm: 'control.data_table_cell_padding_bottom_sm',
  cellPaddingBlockXl: 'control.data_table_cell_padding_block_xl',
  headPaddingBlockXs: 'control.data_table_head_padding_block_xs',
  headPaddingBlockSm: 'control.data_table_head_padding_block_sm',
  headPaddingBlockXl: 'control.data_table_head_padding_block_xl'
});
export const SIZE_TOKENS = Object.freeze(['size.size_xsmall', 'size.size_small', 'size.size_medium', 'size.size_large', 'size.size_xlarge']);
export const BLOCK_TOKENS = Object.freeze(Object.keys(BLOCK_SPEC).map(function (key) {
  // Return the token of this padding
  return BLOCK_SPEC[key];
}));


/********************************************************************
The table size a prop names, `lg` by default.

@param {*} value - The prop

@return {String} - One of SIZES
*********************************************************************/
export function sizeOf (value) {

  // Return the size, or the large one for an unknown value
  return SIZES.includes(value) ? value : 'lg';

}


/********************************************************************
A row's height for a size.

@param {Function} metric - The member's metric reader
@param {String}   size   - One of SIZES

@return {Number} - The height
*********************************************************************/
export function rowHeight (metric, size) {

  // Return the height metric that has the name of the size
  return metric('height' + size.charAt(0).toUpperCase() + size.slice(1));

}


/********************************************************************
A cell's or a head label's block paddings for a size, and whether its
content sits at the top (xl) or in the middle.

@param {Function} metric - The member's metric reader (BLOCK_SPEC)
@param {String}   size   - One of SIZES
@param {Boolean}  head   - A head label

@return {Object} - { top, bottom, atTop }
*********************************************************************/
export function blockPaddings (metric, size, head) {

  // Choose the metric family of a head cell or a body cell
  const prefix = head ? 'headPadding' : 'cellPadding';

  // Pad the extra small size equally above and below
  if (size === 'xs') {
    return { atTop: false, bottom: metric(prefix + 'BlockXs'), top: metric(prefix + 'BlockXs') };
  }

  // Pad the small and the medium size with their own metrics
  if (size === 'sm' || size === 'md') {
    return head
      ? { atTop: false, bottom: metric('headPaddingBlockSm'), top: metric('headPaddingBlockSm') }
      : { atTop: false, bottom: metric('cellPaddingBottomSm'), top: metric('cellPaddingTopSm') };
  }

  // Pad the extra large size and align its content to the top
  if (size === 'xl') {
    return { atTop: true, bottom: metric(prefix + 'BlockXl'), top: metric(prefix + 'BlockXl') };
  }

  // Return no padding for a size that centers its content
  return { atTop: false, bottom: 0, top: 0 };

}


/********************************************************************
A cell's share of its column. A text cell measures its text through a
hidden copy (the whole text on one line is its max-content width, the
widest run between break opportunities its min-content width) and hands
the table both plus its inline space; a fixed cell hands in its width; any
other cell hands in nothing. Returns the copy to draw beside the content.

@param {Object} ctx     - Component context
@param {Object} options - { report, column, text, type, inline, fixed,
                          selection }: `selection` marks a body selection
                          cell, so the table knows it has a selection column

@return {Object} - The hidden copy, or null
*********************************************************************/
export function useColumnReport (ctx, options) {

  // Bind what the measured copies need and hold their widths
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;
  const { measureRect } = ctx.behaviors;
  const [sizes, setSizes] = React.useState({ max: null, min: null });
  const maxRef = React.useRef(null);
  const minRef = React.useRef(null);
  const key = React.useId();
  const report = options.report;
  const column = options.column;
  const fixed = Utils.isNumber(options.fixed) ? options.fixed : null;
  const text = options.text;
  const inline = options.inline;
  const selection = options.selection === true;
  // The layout event's width arrives rounded on the web: a copy is read
  // from its fractional box, and a host without one keeps the event's
  const measure = function (which, ref) {

    // Return the layout handler of one copy
    return function (event) {
      // Read the fractional width of the copy, or the width of the event
      const box = measureRect(ref.current);
      const width = box !== null && box.width > 0 ? box.width : event.nativeEvent.layout.width;
      setSizes(function (previous) {
        // Return the same state when the width did not change
        return previous[which] === width ? previous : Object.assign({}, previous, { [which]: width });
      });
    };
  };
  const max = fixed !== null ? fixed : text === null || sizes.max === null ? null : inline + sizes.max;
  const min = fixed !== null ? fixed : text === null || sizes.min === null ? null : inline + sizes.min;
  React.useEffect(function () {
    // Report nothing until both widths are known
    if (typeof report !== 'function' || !Utils.isNumber(column) || max === null || min === null) {
      return undefined;
    }

    // Report the widths of the cell to the table
    report(key, { column: column, fixed: fixed, max: max, min: min, selection: selection });

    // Return the cleanup of the report
    return function () {
      // Withdraw the widths of the cell
      report(key, null);
    };
  }, [report, key, column, fixed, max, min, selection]);

  // Draw no copy for a fixed column or a cell with no text
  if (fixed !== null || text === null) {
    return null;
  }

  // Return the hidden copies: one line, and one line for each unbreakable run
  return React.createElement(View, {
    'aria-hidden': true,
    key: 'sizer',
    pointerEvents: 'none',
    style: { height: 0, opacity: 0, overflow: 'hidden', position: 'absolute', start: 0, top: 0, width: 0 }
  }, React.createElement(View, { style: { flexDirection: 'row', overflow: 'scroll' } },
    React.createElement(Text, { onLayout: measure('max', maxRef), ref: maxRef, style: [options.type, { flexShrink: 0 }] }, text),
    React.createElement(View, { onLayout: measure('min', minRef), ref: minRef, style: { alignItems: 'flex-start', flexShrink: 0 } },
      breakRuns(Utils, text).map(function (run, index) {
        // Return the text of this run
        return React.createElement(Text, { key: index, style: options.type }, run);
      }))));

}

export const EXPAND_SPEC = Object.freeze({
  expandButtonPadding: 'control.data_table_expand_button_padding_inline',
  expandIconSize: 'size.icon_01',
  expandPaddingBlock: 'control.data_table_expand_padding_block',
  expandPaddingBlockMd: 'control.data_table_expand_padding_block_md',
  expandPaddingBlockSm: 'control.data_table_expand_padding_block_sm',
  expandPaddingBottomXl: 'control.data_table_expand_padding_bottom_xl',
  expandPaddingStart: 'control.data_table_expand_padding_start',
  expandPaddingTopXl: 'control.data_table_expand_padding_top_xl',
  focusWidth: 'border.width_02'
});


/********************************************************************
The expand column's cell (`expandable/_data-table-expandable.scss:242-270`,
`data-table/_data-table.scss:471-517`): `control.data_table_expand_padding_start`
from the start and none at the end; its block paddings by size (lg
`control.data_table_expand_padding_block`, xs and sm
`control.data_table_expand_padding_block_sm`, md
`control.data_table_expand_padding_block_md`, xl
`control.data_table_expand_padding_top_xl` over
`control.data_table_expand_padding_bottom_xl`); its button
`control.data_table_expand_button_padding_inline` either side of the
glyph, so the column is as wide as the three and the glyph at every size
(the declared 24 to 40 widths are narrower than the button's content).

@param {Function} metric - The member's metric reader (EXPAND_SPEC)
@param {String}   size   - One of SIZES

@return {Object} - { width, start, top, bottom }
*********************************************************************/
export function expandCell (metric, size) {

  // Compute the width of the expand column
  const start = metric('expandPaddingStart');
  const width = start + metric('expandButtonPadding') * 2 + metric('expandIconSize');

  // Pad the button of the small sizes
  if (size === 'xs' || size === 'sm') {
    return { bottom: metric('expandPaddingBlockSm'), start: start, top: metric('expandPaddingBlockSm'), width: width };
  }

  // Pad the button of the medium size
  if (size === 'md') {
    return { bottom: metric('expandPaddingBlockMd'), start: start, top: metric('expandPaddingBlockMd'), width: width };
  }

  // Pad the button of the extra large size
  if (size === 'xl') {
    return { bottom: metric('expandPaddingBottomXl'), start: start, top: metric('expandPaddingTopXl'), width: width };
  }

  // Return the padding of the large size
  return { bottom: metric('expandPaddingBlock'), start: start, top: metric('expandPaddingBlock'), width: width };

}


/********************************************************************
The expand button (`expandable/_data-table-expandable.scss:259-312`): a
face that fills its cell and holds the chevron in
`color.data_table_expand_icon`, turned down while its row is collapsed
and up while it is expanded, the `border.width_02` ring in `color.focus`
inside it while focused (`:303-306` an inset shadow); its press target
is the face, no smaller than `control.target_min` (`ctx.pressTarget`).

@param {Object} ctx - Component context

@return {Function} - The component: props { metric, expanded, onPress,
                     accessibilityLabel }
*********************************************************************/
export function createExpandButton (ctx) {

  // Bind the injected React, the host elements and the behaviors
  const React = ctx.React;
  const { Pressable, View } = ctx.ReactNative;
  const { useInteractionState } = ctx.behaviors;


  /********************************************************************
  The expand button.

  @param {Object} props - { metric, expanded, onPress, accessibilityLabel }

  @return {Object} - React element
  *********************************************************************/
  function ExpandButton (props) {

    // Init the face and its target
    const interaction = useInteractionState({ onPress: props.onPress });
    const [faceSize, onLayout] = ctx.useFaceSize();
    const focused = interaction.state.focused === true;
    const metric = props.metric;

    // The face: the chevron and the ring, reaching over the cell's rule
    // (`expandable/_data-table-expandable.scss:259-270` `block-size:
    // calc(100% + 1px)`); the target over it
    return React.createElement(View, { key: 'button', style: { flexGrow: 1, marginBottom: -metric('ruleWidth'), position: 'relative' } },
      React.createElement(View, {
        dataSet: { part: 'expandFace' },
        onLayout: onLayout,
        style: { alignItems: 'center', flexGrow: 1, justifyContent: 'center', paddingEnd: metric('expandButtonPadding'), paddingStart: metric('expandButtonPadding') }
      }, React.createElement(View, {
        'aria-hidden': true,
        dataSet: { part: 'expandIcon' },
        key: 'icon',
        style: { transform: [{ rotate: props.expanded ? '270deg' : '90deg' }] }
      }, React.createElement(ctx.Registry.Icon, { color: 'data_table_expand_icon', name: 'chevron_right', size: metric('expandIconSize') })),
      // The ring is mounted at rest, clear until focus paints it
      React.createElement(View, {
        'aria-hidden': true,
        dataSet: { part: 'ring' },
        key: 'ring',
        pointerEvents: 'none',
        style: { borderColor: focused ? ctx.color('focus') : 'transparent', borderWidth: metric('focusWidth'), bottom: 0, end: 0, position: 'absolute', start: 0, top: 0 }
      })),
      React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
        'aria-expanded': props.expanded,
        'aria-label': props.accessibilityLabel,
        dataSet: { part: 'expandButton' },
        key: 'target',
        role: 'button',
        style: ctx.pressTarget(faceSize)
      })));

  }

  // Name the component for the inspector
  ExpandButton.displayName = 'ExpandButton';

  // Return the button component
  return ExpandButton;

}


/********************************************************************
Each cell's neighbours in its row, as the upstream's sibling rules read
them: a cell right after the expand cell
(`expandable/_data-table-expandable.scss:214-221`, a selection cell's
6 / 6) and a cell right after an expand cell and a selection cell
(`:232-240`, its start 8).

@param {Object}  Registry - The component registry
@param {Array}   elements - The row's cells, in order
@param {Boolean} expand   - The row's expand cell stands before them

@return {Array} - { afterExpand, followsSelection } per cell
*********************************************************************/
export function cellPlaces (Registry, elements, expand) {

  // Read the kind of the cell at an index
  const EXPAND = 'expand';
  const typeAt = function (index) {

    // Return the type of an element in the row
    if (index >= 0) {
      return elements[index].type;
    }

    // Return the expand kind for the place before the first element
    return index === -1 && expand ? EXPAND : null;
  };
  const isExpand = function (type) {

    // Return true for an expand cell or its header
    return type === EXPAND || type === Registry.TableExpandHeader;
  };
  const isSelection = function (type) {

    // Return true for a selection cell or its header
    return type === Registry.TableSelectAll || type === Registry.TableSelectRow;
  };

  // Return the place of each cell
  return elements.map(function (element, index) {
    // Tell the cell what is before it
    return { afterExpand: isExpand(typeAt(index - 1)), followsSelection: isSelection(typeAt(index - 1)) && isExpand(typeAt(index - 2)) };
  });

}

// The spec entries of a selection cell (TableSelectAll, TableSelectRow)
export const SELECTION_SPEC = Object.freeze({
  checkboxColumn: 'control.data_table_checkbox_column',
  radioColumn: 'control.data_table_radio_column',
  selectionPaddingStart: 'control.data_table_checkbox_padding_start',
  selectionPaddingEnd: 'control.data_table_checkbox_padding_end',
  selectionPaddingExpand: 'control.data_table_checkbox_padding_inline_expand',
  selectionPaddingBlock: 'control.data_table_checkbox_padding_block',
  selectionPaddingTopXl: 'control.data_table_checkbox_padding_top_xl',
  radioPaddingTopXl: 'control.data_table_radio_padding_top_xl',
  labelHeight: 'control.data_table_checkbox_label_height',
  // A radio's end margin in the table (`data-table/_data-table.scss:534-536`
  // `margin-inline-end: -2px`): its ring centres over 2 more
  radioEndOffset: 'spacing.spacing_01',
  // The table's box margin (2) in place of the checkbox's own (1)
  boxTop: { tokens: ['control.data_table_checkbox_box_top', 'border.width_01'], operation: 'subtract' },
  ruleWidth: 'border.width_01'
});


/********************************************************************
A selection cell's geometry (`data-table/_data-table.scss:450-532,650-730`):
`control.data_table_checkbox_column` wide (`control.data_table_radio_column`
for a radio), `control.data_table_checkbox_padding_start` over
`control.data_table_checkbox_padding_end` (6 / 6 after the expand cell);
its block paddings by size: none at lg and xs, `control.data_table_checkbox_padding_block`
either side at sm and md, all in the middle; at xl
`control.data_table_checkbox_padding_top_xl` from the top
(`control.data_table_radio_padding_top_xl` for a radio) with the control
at the top. A checkbox stands in a label `control.data_table_checkbox_label_height`
tall (the xs row less its rule at xs, `:658-664`).

@param {Function} metric  - The member's metric reader (SELECTION_SPEC, SIZE_SPEC)
@param {String}   size    - One of SIZES
@param {Object}   options - { radio, afterExpand }

@return {Object} - { width, start, end, top, bottom, atTop, labelHeight }
*********************************************************************/
export function selectionCell (metric, size, options) {

  // Read the kind of the control and build the cell with no block padding
  const radio = options.radio === true;
  const inset = options.afterExpand === true;
  const cell = {
    atTop: false,
    bottom: 0,
    end: metric(inset ? 'selectionPaddingExpand' : 'selectionPaddingEnd'),
    labelHeight: radio ? 0 : metric('labelHeight'),
    start: metric(inset ? 'selectionPaddingExpand' : 'selectionPaddingStart'),
    top: 0,
    width: metric(radio ? 'radioColumn' : 'checkboxColumn')
  };

  // Cap the label height of an extra small checkbox
  if (size === 'xs' && !radio) {
    cell.labelHeight = metric('heightXs') - metric('ruleWidth');
  }

  // Pad the small and the medium size
  if (size === 'sm' || size === 'md') {
    cell.top = metric('selectionPaddingBlock');
    cell.bottom = metric('selectionPaddingBlock');
  }

  // Align the control of the extra large size to the top
  if (size === 'xl') {
    cell.atTop = true;
    cell.top = metric(radio ? 'radioPaddingTopXl' : 'selectionPaddingTopXl');
  }

  // Return the layout of the cell
  return cell;

}
