// Info: BottomToolbarPrimaryAction composite. A bottom toolbar with one
// raised primary action (`BottomToolbarPrimaryAction/index.tsx`):
// `control.bottom_toolbar_primary_action_bar_height` tall (at least, under a text scale) in
// `color.bottom_toolbar_container` under a `border.width_01` rule; the
// action a `control.bottom_toolbar_primary_action_size` round in
// `color.bottom_toolbar_primary_action_container` (`_container_active`
// pressed, `_container_disabled` disabled) raised
// `control.bottom_toolbar_primary_action_raise` above the bar,
// `control.bottom_toolbar_primary_action_margin` either side, its glyph in
// `color.bottom_toolbar_primary_action_icon`; the actions before it kept at
// the start and those after it at the end, as BottomToolbar draws them (a
// text action fills its share). `position` puts the action at the centre,
// the start or the end.

import SPEC from './spec.bottom-toolbar-primary-action.js';
import { barHeightOf, createGlyphButton, createTextAction } from './mobile-parts.js';


/********************************************************************
BottomToolbarPrimaryAction factory.

@param {Object} ctx - Component context

@return {Function} - The BottomToolbarPrimaryAction component
*********************************************************************/
export default function BottomToolbarPrimaryAction (ctx) {

  // Bind the injected React, the utilities, the host elements, the behaviors and the glyph button
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, View } = ctx.ReactNative;
  const { useButton } = ctx.behaviors;
  const GlyphButton = createGlyphButton(ctx);
  const TextAction = createTextAction(ctx);
  const OWNER = 'BottomToolbarPrimaryAction';
  const metric = function (name) {

    // Return the metric of this component
    return ctx.metric(OWNER, name);
  };


  /********************************************************************
  The actions of one side, kept at its edge (`:79-111`).

  @param {Array}  items - The side's items
  @param {String} side  - 'start' | 'end'

  @return {Object} - React element
  *********************************************************************/
  function group (items, side) {

    // Init the link's padding
    const padding = metric('linkPadding');

    // The side's row
    return React.createElement(View, {
      dataSet: { part: 'group' },
      key: side,
      style: { flexBasis: 0, flexDirection: 'row', flexGrow: 1, flexShrink: 1, justifyContent: side === 'start' ? 'flex-start' : 'flex-end' }
    }, (Utils.isArray(items) ? items : []).map(function (item, index) {
      // Read if the item is a glyph or a text
      const glyph = Utils.isString(item.icon);

      // Return the item in its seat
      return React.createElement(View, {
        dataSet: { part: 'item' },
        key: index,
        style: glyph ? { width: metric('itemSize') } : { flexBasis: 0, flexGrow: 1, flexShrink: 1 }
      }, glyph ? React.createElement(GlyphButton, {
        color: 'bottom_toolbar_icon',
        colorDisabled: 'bottom_toolbar_icon_disabled',
        disabled: item.disabled,
        icon: item.icon,
        label: item.text,
        onLongPress: item.onLongPress,
        onPress: item.onPress,
        owner: OWNER,
        testID: item.testID
      }) : React.createElement(TextAction, {
        align: item.alignItem === 'left' || item.alignItem === 'right' ? item.alignItem : 'center',
        color: 'bottom_toolbar_link',
        disabled: item.disabled,
        onLongPress: item.onLongPress,
        onPress: item.onPress,
        owner: OWNER,
        padding: { paddingBottom: padding, paddingEnd: padding, paddingStart: padding, paddingTop: padding },
        testID: item.testID,
        text: item.text,
        type: 'bottom_toolbar_link'
      }));
    }));

  }


  /********************************************************************
  The raised primary action (`:112-127`).

  @param {Object} props - The component's props

  @return {Object} - React element
  *********************************************************************/
  function PrimaryAction (props) {

    // Init the action's state and fill
    const disabled = props.disabled === true;
    const interaction = useButton({ accessibilityLabel: props.text, disabled: disabled, onPress: props.onPress });
    const state = interaction.state;
    let fill = 'bottom_toolbar_primary_action_container';

    // Fill the action by its state
    if (disabled) {
      fill = 'bottom_toolbar_primary_action_container_disabled';
    } else if (state.pressed === true) {
      // A pressed action has the active fill
      fill = 'bottom_toolbar_primary_action_container_active';
    }

    // Read the size of the action and of its ring
    const size = metric('actionSize');
    const focusWidth = metric('focusWidth');

    // The round and its glyph
    return React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      dataSet: { part: 'action' },
      onLongPress: disabled ? undefined : props.onLongPress,
      style: {
        backgroundColor: ctx.color(fill),
        borderRadius: size,
        height: size,
        marginEnd: metric('actionMargin'),
        marginStart: metric('actionMargin'),
        marginTop: -metric('actionRaise'),
        outlineColor: state.focusVisible === true ? ctx.color('focus') : undefined,
        outlineOffset: state.focusVisible === true ? -focusWidth : undefined,
        outlineStyle: state.focusVisible === true ? 'solid' : 'none',
        outlineWidth: state.focusVisible === true ? focusWidth : undefined,
        paddingBottom: metric('actionPadding'),
        paddingEnd: metric('actionPadding'),
        paddingStart: metric('actionPadding'),
        paddingTop: metric('actionPadding'),
        width: size
      }
    }), React.createElement(View, { 'aria-hidden': true, dataSet: { part: 'actionGlyph' } },
      React.createElement(ctx.Registry.Icon, {
        color: disabled ? 'bottom_toolbar_primary_action_icon_disabled' : 'bottom_toolbar_primary_action_icon',
        name: props.icon,
        size: metric('actionIconSize')
      })));

  }


  /********************************************************************
  BottomToolbarPrimaryAction component.

  @param {Object} props - See `api.bottom-toolbar-primary-action.js`

  @return {Object} - React element
  *********************************************************************/
  function BottomToolbarPrimaryActionComponent (props) {

    // Init the action and its sides in the position's order (`:131-156`)
    const action = React.createElement(PrimaryAction, Object.assign({ key: 'action' }, props));
    let content = [group(props.leftItems, 'start'), action, group(props.rightItems, 'end')];

    // Order the groups by the position of the action
    if (props.position === 'left') {
      content = [action, group(props.rightItems, 'end')];
    } else if (props.position === 'right') {
      // An action at the right has its items at the left
      content = [group(props.leftItems, 'start'), action];
    }

    // The bar
    return React.createElement(View, {
      role: 'toolbar',
      testID: props.testID,
      style: Object.assign({
        backgroundColor: ctx.color('bottom_toolbar_container'),
        borderTopColor: ctx.color('bottom_toolbar_border'),
        borderTopWidth: metric('ruleWidth'),
        flexDirection: 'row',
        position: 'relative',
        width: '100%'
      }, barHeightOf(ctx, metric('height')))
    }, content);

  }

  // Name the component for the inspector
  BottomToolbarPrimaryActionComponent.displayName = 'BottomToolbarPrimaryAction';

  // Return the component
  return BottomToolbarPrimaryActionComponent;

}

BottomToolbarPrimaryAction.spec = SPEC;
