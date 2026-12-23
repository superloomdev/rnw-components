// Info: The data table toolbar's shared parts (`action/_data-table-action.scss`).
// The toolbar is as tall as its size (`:16-27`: xs 24, sm 32, lg 48; md
// and xl draw 48), and every bar, list and button in it takes that
// height (`:484-516`). The batch bar's buttons (TableBatchAction, the
// cancel, select all) are the upstream's primary buttons restyled
// (`:360-420`): `control.data_table_batch_action_padding_inline` either
// side inside a `border.width_01` clear edge, the label in
// `type.data_table_batch_label` and `color.data_table_batch_label`, a
// glyph `control.data_table_batch_icon_gap` after it in
// `color.data_table_batch_icon`, on `color.data_table_batch_container`
// (`color.data_table_batch_action_hover` under the pointer), and while
// focused a `border.width_02` ring in `color.data_table_batch_focus`
// inside the box (`:415-419` `outline-offset: -2px`). The cancel draws a
// rule at its start, `control.data_table_batch_cancel_rule_height` tall
// in the middle, hidden while it or the action before it is under the
// pointer or focused (`:421-449`).

export const TOOLBAR_SIZES = Object.freeze(['xs', 'sm', 'lg']);

// The spec entries every member drawn at the toolbar's height reads
export const TOOLBAR_SPEC = Object.freeze({
  toolbarHeightXs: 'size.size_xsmall',
  toolbarHeightSm: 'size.size_small',
  toolbarHeightLg: 'size.size_large'
});

// The spec entries of a batch button
export const BATCH_SPEC = Object.freeze(Object.assign({
  batchPaddingInline: 'control.data_table_batch_action_padding_inline',
  batchIconGap: 'control.data_table_batch_icon_gap',
  batchIconSize: 'size.icon_01',
  batchEdge: 'border.width_01',
  batchFocusWidth: 'border.width_02',
  batchRuleHeight: 'control.data_table_batch_cancel_rule_height'
}, TOOLBAR_SPEC));

export const BATCH_TOKENS = Object.freeze([
  'control.data_table_batch_action_padding_inline', 'control.data_table_batch_icon_gap', 'size.icon_01', 'border.width_01',
  'border.width_02', 'control.data_table_batch_cancel_rule_height', 'type.data_table_batch_label', 'color.data_table_batch_label',
  'color.data_table_batch_icon', 'color.data_table_batch_container', 'color.data_table_batch_action_hover', 'color.data_table_batch_focus',
  'size.size_xsmall', 'size.size_small', 'size.size_large'
]);


/********************************************************************
The toolbar size a prop names, `lg` by default (md and xl draw lg).

@param {*} value - The prop

@return {String} - One of TOOLBAR_SIZES
*********************************************************************/
export function toolbarSizeOf (value) {

  // Return the size, or the large one for an unknown value
  return TOOLBAR_SIZES.includes(value) ? value : 'lg';

}


/********************************************************************
The toolbar's height for a size.

@param {Function} metric - The member's metric reader (TOOLBAR_SPEC)
@param {String}   size   - One of TOOLBAR_SIZES

@return {Number} - The height
*********************************************************************/
export function toolbarHeight (metric, size) {

  // Return the height metric that has the name of the size
  return metric('toolbarHeight' + size.charAt(0).toUpperCase() + size.slice(1));

}


/********************************************************************
The batch bar's button.

@param {Object} ctx - Component context

@return {Function} - The component: props { metric, size, label, icon,
                     rule, ruleHidden, onPress, part, testID }
*********************************************************************/
export function createBatchButton (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, Text, View } = ctx.ReactNative;
  const { useInteractionState } = ctx.behaviors;


  /********************************************************************
  The batch button.

  @param {Object} props - { metric, size, label, icon, rule, ruleHidden,
                          onPress, part, testID }

  @return {Object} - React element
  *********************************************************************/
  function BatchButton (props) {

    // Init the press and the geometry
    const interaction = useInteractionState({ onPress: props.onPress });
    const state = interaction.state;
    const metric = props.metric;
    const height = toolbarHeight(metric, toolbarSizeOf(props.size));
    const edge = metric('batchEdge');
    const icon = Utils.isString(props.icon) ? React.createElement(View, {
      'aria-hidden': true,
      dataSet: { part: 'actionIcon' },
      key: 'icon',
      style: { marginStart: metric('batchIconGap') }
    }, React.createElement(ctx.Registry.Icon, { color: 'data_table_batch_icon', name: props.icon, size: metric('batchIconSize') })) : null;

    // The cancel's rule at its start, gone under the pointer or focus
    const ruleHeight = metric('batchRuleHeight');
    const rule = props.rule === true ? React.createElement(View, {
      'aria-hidden': true,
      dataSet: { part: 'cancelRule' },
      key: 'rule',
      pointerEvents: 'none',
      style: {
        backgroundColor: ctx.color('data_table_batch_label'),
        height: ruleHeight,
        opacity: state.hovered === true || props.ruleHidden === true ? 0 : 1,
        position: 'absolute',
        start: 0,
        top: (height - ruleHeight) / 2,
        width: edge
      }
    }) : null;
    // The ring is mounted at rest, clear until focus paints it, and the
    // action draws no browser outline of its own
    const ring = React.createElement(View, {
      'aria-hidden': true,
      dataSet: { part: 'ring' },
      key: 'ring',
      pointerEvents: 'none',
      style: { borderColor: state.focused === true ? ctx.color('data_table_batch_focus') : 'transparent', borderWidth: metric('batchFocusWidth'), bottom: -edge, end: -edge, position: 'absolute', start: -edge, top: -edge }
    });

    // Return the button with its focus ring
    return React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      dataSet: { part: Utils.isString(props.part) ? props.part : 'action' },
      role: 'button',
      testID: props.testID,
      style: {
        alignItems: 'center',
        backgroundColor: ctx.color(state.hovered === true ? 'data_table_batch_action_hover' : 'data_table_batch_container'),
        borderColor: 'transparent',
        borderWidth: edge,
        flexDirection: 'row',
        flexShrink: 0,
        minHeight: height,
        outlineStyle: 'none',
        paddingEnd: metric('batchPaddingInline'),
        paddingStart: metric('batchPaddingInline'),
        position: 'relative'
      }
    }), React.createElement(Text, {
      dataSet: { part: 'actionLabel' },
      dir: 'auto',
      key: 'label',
      numberOfLines: 1,
      style: [ctx.textPresentation(ctx.typeStyle('data_table_batch_label')), { color: ctx.color('data_table_batch_label') }]
    }, props.label), icon, rule, ring);

  }

  // Name the component for the inspector
  BatchButton.displayName = 'BatchButton';

  // Return the button component
  return BatchButton;

}
