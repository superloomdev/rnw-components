// Info: NavigationListItem composite. One row of a navigation list
// (`NavigationListItem/index.tsx`): at least `control.navigation_list_item_min_height`
// tall in `color.navigation_list_item_container` over a `border.width_01`
// rule in `color.navigation_list_item_border` (none on a list's last item);
// an optional selection control in its own seat at either end; then the
// pressable: an optional start glyph in a `control.navigation_list_item_seat_size`
// seat, the text block (the text in `type.navigation_list_item_label`, an
// optional second line in `type.navigation_list_item_subtext` under it or,
// `reverseSubText`, above it), an optional unread dot before the text, and
// at the end an optional value, glyph and chevron, each
// `control.navigation_list_item_end_gap` after the last. The seats sit at
// the text block's top padding, at `control.navigation_list_item_seat_top_reverse`
// with the second line above. Pressed, an item with `onPress` takes
// `color.navigation_list_item_container_active`; keyboard focus draws the
// `border.width_02` ring in `color.focus` inside the pressable (the
// upstream draws none, and a press draws only its fill).

import SPEC from './spec.navigation-list-item.js';


/********************************************************************
NavigationListItem factory.

@param {Object} ctx - Component context

@return {Function} - The NavigationListItem component
*********************************************************************/
export default function NavigationListItem (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, View } = ctx.ReactNative;
  const { useButton } = ctx.behaviors;
  const metric = function (name) {

    // Return the metric of this component
    return ctx.metric('NavigationListItem', name);
  };


  /********************************************************************
  NavigationListItem component.

  @param {Object} props - See `api.navigation-list-item.js`

  @return {Object} - React element
  *********************************************************************/
  function NavigationListItemComponent (props) {

    // Init the item's parts, colors and the seats' top
    const disabled = props.disabled === true;
    const subText = Utils.isString(props.subText) ? props.subText : null;
    const reversed = subText !== null && props.reverseSubText === true;
    const seatTop = reversed ? metric('seatTopReverse') : metric('paddingBlock');
    const label = disabled ? 'navigation_list_item_label_disabled' : 'navigation_list_item_label';
    const secondary = disabled ? 'navigation_list_item_label_disabled' : 'navigation_list_item_subtext';
    const glyph = disabled ? 'navigation_list_item_label_disabled' : 'navigation_list_item_icon';
    const clickable = typeof props.onPress === 'function' || typeof props.onLongPress === 'function';
    const selectable = props.selectableType === 'checkbox' || props.selectableType === 'radio';
    const press = function (event) {

      // Tell the parent about the press
      if (typeof props.onPress === 'function') {
        props.onPress(event, props.id);
      } else if (typeof props.onSelectableRowChange === 'function') {
        // A press on a row with a control changes its selection
        props.onSelectableRowChange(props.selected !== true, props.id);
      }
    };
    const interaction = useButton({ accessibilityLabel: props.text, disabled: disabled, onPress: press });
    const state = interaction.state;
    const focusWidth = metric('focusWidth');

    // A glyph or value seat at the end, at the seats' top
    const endSeat = function (key, child) {

      // Return the seat with its child
      return React.createElement(View, { dataSet: { part: key }, key: key, style: { paddingStart: metric('endGap'), paddingTop: seatTop } }, child);
    };

    // The selection control's seat
    let selection = null;

    // Build the control of a row that can be selected
    if (selectable) {
      const Control = props.selectableType === 'checkbox' ? ctx.Registry.Checkbox : ctx.Registry.RadioButton;
      selection = React.createElement(View, {
        dataSet: { part: 'selection' },
        key: 'selection',
        style: { height: metric('seatSize'), justifyContent: 'center', paddingTop: seatTop, width: metric('seatSize') }
      }, React.createElement(Control, {
        checked: props.selected === true,
        disabled: disabled,
        hideLabel: true,
        label: props.text,
        onChange: function (value) {

          // Tell the parent about the new selection
          if (typeof props.onSelectableRowChange === 'function') {
            props.onSelectableRowChange(value, props.id);
          }
        }
      }));
    }

    // The text block: the text and its second line, the unread dot first
    const lines = [React.createElement(ctx.Registry.Text, { breakMode: props.textBreakMode, color: label, key: 'text', type: 'navigation_list_item_label' }, props.text)];

    // Add the second line
    if (subText !== null) {
      lines.push(React.createElement(ctx.Registry.Text, { breakMode: reversed ? 'tail' : props.textBreakMode, color: secondary, key: 'subText', type: 'navigation_list_item_subtext' }, subText));
    }

    // Put the second line first when the row is reversed
    if (reversed) {
      lines.reverse();
    }

    // Build the dot of an unread row
    const badge = props.unreadBadge === true ? React.createElement(View, {
      'aria-hidden': true,
      dataSet: { part: 'badge' },
      key: 'badge',
      style: {
        backgroundColor: ctx.color('navigation_list_item_badge'),
        borderRadius: metric('badgeSize'),
        height: metric('badgeSize'),
        position: 'absolute',
        start: metric('badgeStart'),
        top: seatTop + metric('badgeOffset'),
        width: metric('badgeSize')
      }
    }) : null;
    const content = React.createElement(View, {
      dataSet: { part: 'content' },
      key: 'content',
      style: {
        flexBasis: 'auto',
        flexGrow: 1,
        flexShrink: 1,
        paddingBottom: metric('paddingBlock'),
        paddingStart: props.unreadBadge === true ? metric('paddingStartUnread') : metric('paddingStart'),
        paddingTop: metric('paddingBlock'),
        position: 'relative'
      }
    }, badge, lines);

    // The pressable: the start glyph, the text block, the end parts
    const pressable = React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      'aria-disabled': disabled ? true : undefined,
      accessibilityLabel: props.text,
      accessibilityRole: 'button',
      dataSet: { part: 'pressable' },
      disabled: disabled,
      key: 'pressable',
      onLongPress: disabled || typeof props.onLongPress !== 'function' ? undefined : function (event) {
        // Tell the parent about the long press
        props.onLongPress(event, props.id);
      },
      style: {
        alignItems: 'flex-start',
        backgroundColor: clickable && state.pressed === true ? ctx.color('navigation_list_item_container_active') : undefined,
        flexBasis: 'auto',
        flexDirection: 'row',
        flexGrow: 1,
        flexShrink: 1,
        outlineColor: state.focusVisible === true ? ctx.color('focus') : undefined,
        outlineOffset: state.focusVisible === true ? -focusWidth : undefined,
        outlineStyle: state.focusVisible === true ? 'solid' : 'none',
        outlineWidth: state.focusVisible === true ? focusWidth : undefined,
        paddingEnd: metric('paddingEnd')
      }
    }),
    Utils.isString(props.leftIcon) ? React.createElement(View, {
      dataSet: { part: 'leftIcon' },
      key: 'leftIcon',
      style: { height: metric('seatSize'), paddingEnd: metric('iconPadding'), paddingStart: metric('iconPadding'), paddingTop: seatTop, width: metric('seatSize') }
    }, React.createElement(ctx.Registry.Icon, { color: glyph, name: props.leftIcon, size: metric('iconSize') })) : null,
    content,
    Utils.isString(props.rightText) ? endSeat('rightText', React.createElement(ctx.Registry.Text, { color: secondary, type: 'navigation_list_item_label' }, props.rightText)) : null,
    Utils.isString(props.rightIcon) ? endSeat('rightIcon', React.createElement(ctx.Registry.Icon, { color: glyph, name: props.rightIcon, size: metric('iconSize') })) : null,
    props.hasChevron === true ? endSeat('chevron', React.createElement(ctx.Registry.Icon, { color: glyph, name: 'chevron_right', size: metric('iconSize') })) : null);

    // The row: the selection seat at its side, the pressable
    const side = props.selectableSide === 'right' ? 'right' : 'left';

    // Return the row with its control at its side
    return React.createElement(View, {
      dataSet: { part: 'item' },
      testID: props.testID,
      style: {
        alignItems: 'flex-start',
        backgroundColor: ctx.color('navigation_list_item_container'),
        borderBottomColor: ctx.color('navigation_list_item_border'),
        borderBottomWidth: props.lastItem === true ? 0 : metric('ruleWidth'),
        flexDirection: 'row',
        minHeight: metric('minHeight')
      }
    }, side === 'left' ? selection : null, pressable, side === 'right' ? selection : null);

  }

  // Name the component for the inspector
  NavigationListItemComponent.displayName = 'NavigationListItem';

  // Return the component
  return NavigationListItemComponent;

}

NavigationListItem.spec = SPEC;
