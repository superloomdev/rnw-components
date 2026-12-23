// Info: UiPanelItem composite. One item of a UI panel
// (`UiPanelItem/index.tsx`): a row at least `control.ui_panel_item_min_height`
// tall, its optional start glyph, its text in `type.ui_panel_item_label`
// and `color.ui_panel_item_label` (`_label_disabled` disabled), an optional
// end glyph and, with nested items, a chevron (down closed, up open). Open,
// the row takes `color.ui_panel_item_container_open` and a
// `control.ui_panel_item_indicator_width` bar in `color.ui_panel_item_indicator`
// at its start, and the nested items draw under it, each a row
// `control.ui_panel_item_nested_padding_icon` from the start with a glyph and
// `control.ui_panel_item_nested_padding` without, its text in
// `type.ui_panel_item_nested_label`. Pressed, a row takes
// `color.ui_panel_item_container_active`; keyboard focus draws the
// `border.width_02` ring in `color.focus` inside it.
// The upstream's own prop for the nested items is `children`; ours is
// `items`, since a React component's `children` are its child elements.

import SPEC from './spec.ui-panel-item.js';


/********************************************************************
UiPanelItem factory.

@param {Object} ctx - Component context

@return {Function} - The UiPanelItem component
*********************************************************************/
export default function UiPanelItem (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, View } = ctx.ReactNative;
  const { useButton } = ctx.behaviors;
  const metric = function (name) {

    // Return the metric of this component
    return ctx.metric('UiPanelItem', name);
  };


  /********************************************************************
  A glyph in its seat (`:113-115`).

  @param {String} key   - The seat's part name
  @param {String} name  - The semantic icon name
  @param {String} color - The glyph's color leaf

  @return {Object} - React element
  *********************************************************************/
  function glyphSeat (key, name, color) {

    // The seat's padding around the glyph
    const padding = metric('iconPadding');

    // Return the seat with its glyph
    return React.createElement(View, {
      dataSet: { part: key },
      key: key,
      style: { paddingBottom: padding, paddingEnd: padding, paddingStart: padding, paddingTop: padding }
    }, React.createElement(ctx.Registry.Icon, { color: color, name: name, size: metric('iconSize') }));

  }


  /********************************************************************
  A pressable row: the item's own, or a nested item's.

  @param {Object} props - { part, open, disabled, label, onPress,
                          onLongPress, expanded, paddingStart, testID, children }

  @return {Object} - React element
  *********************************************************************/
  function Row (props) {

    // Init the row's state and fill
    const disabled = props.disabled === true;
    const interaction = useButton({ accessibilityLabel: props.label, disabled: disabled, onPress: props.onPress });
    const state = interaction.state;
    let fill;

    // Fill the row by its state
    if (state.pressed === true && !disabled) {
      fill = ctx.color('ui_panel_item_container_active');
    } else if (props.open === true) {
      // An open row has its own fill
      fill = ctx.color('ui_panel_item_container_open');
    }

    // Read the width of the focus ring
    const focusWidth = metric('focusWidth');

    // The row
    return React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      'aria-expanded': props.expanded,
      dataSet: { part: props.part },
      onLongPress: disabled ? undefined : props.onLongPress,
      testID: props.testID,
      style: {
        alignItems: 'flex-start',
        backgroundColor: fill,
        flexDirection: 'row',
        minHeight: metric('minHeight'),
        outlineColor: state.focusVisible === true ? ctx.color('focus') : undefined,
        outlineOffset: state.focusVisible === true ? -focusWidth : undefined,
        outlineStyle: state.focusVisible === true ? 'solid' : 'none',
        outlineWidth: state.focusVisible === true ? focusWidth : undefined,
        paddingStart: props.paddingStart,
        position: 'relative'
      }
    }), props.children);

  }


  /********************************************************************
  UiPanelItem component.

  @param {Object} props - See `api.ui-panel-item.js`

  @return {Object} - React element
  *********************************************************************/
  function UiPanelItemComponent (props) {

    // Init the nested items and the open state
    const nested = (Utils.isArray(props.items) ? props.items : []).filter(function (item) {
      // Keep only the visible items
      return item.hidden !== true;
    });
    const hasNested = !Utils.isEmptyArray(nested);
    const [open, setOpen] = React.useState(props.openOnLoad === true && hasNested);
    const disabled = props.disabled === true;
    const color = disabled ? 'ui_panel_item_label_disabled' : 'ui_panel_item_label';
    const textStyle = {
      flexBasis: 'auto',
      flexGrow: 1,
      flexShrink: 1,
      paddingBottom: metric('paddingBlock'),
      paddingEnd: metric('paddingInline'),
      paddingStart: metric('paddingInline'),
      paddingTop: metric('paddingBlock')
    };

    // A press calls the item, then opens or closes it, or tells the panel (`:131-144`)
    const press = function (event) {

      // Tell the parent about the press
      if (typeof props.onPress === 'function') {
        props.onPress(event);
      }

      // Open or close a row that has nested items
      if (hasNested) {
        setOpen(!open);
      } else if (typeof props.noChildrenPressCallback === 'function') {
        // A row with no nested item tells the panel
        props.noChildrenPressCallback();
      }
    };

    // The item's row
    const row = React.createElement(Row, {
      disabled: disabled,
      expanded: hasNested ? open : undefined,
      label: props.text,
      onLongPress: props.onLongPress,
      onPress: press,
      open: open,
      part: 'row',
      testID: props.testID
    }, open ? React.createElement(View, {
      'aria-hidden': true,
      dataSet: { part: 'indicator' },
      key: 'indicator',
      style: { backgroundColor: ctx.color('ui_panel_item_indicator'), bottom: 0, position: 'absolute', start: 0, top: 0, width: metric('indicatorWidth') }
    }) : null,
    Utils.isString(props.leftIcon) ? glyphSeat('leftIcon', props.leftIcon, color) : null,
    React.createElement(ctx.Registry.Text, { breakMode: props.textBreakMode, color: color, key: 'text', style: textStyle, type: 'ui_panel_item_label' }, props.text),
    Utils.isString(props.rightIcon) ? glyphSeat('rightIcon', props.rightIcon, color) : null,
    hasNested ? glyphSeat('chevron', open ? 'chevron_up' : 'chevron_down', color) : null);

    // The nested items, while open (`:151-189`)
    const children = open ? nested.map(function (item, index) {
      // Choose the color of the nested label
      const nestedColor = disabled || item.disabled === true ? 'ui_panel_item_label_disabled' : 'ui_panel_item_label';

      // Return the row of the nested item
      return React.createElement(Row, {
        disabled: item.disabled,
        key: index,
        label: item.text,
        onLongPress: item.onLongPress,
        onPress: function (event) {

          // Tell the entry about its press
          if (typeof item.onPress === 'function') {
            item.onPress(event);
          }

          // Tell the panel about the press
          if (typeof props.noChildrenPressCallback === 'function') {
            props.noChildrenPressCallback();
          }
        },
        paddingStart: Utils.isString(item.leftIcon) ? metric('nestedPaddingIcon') : metric('nestedPadding'),
        part: 'nested',
        testID: item.testID
      }, Utils.isString(item.leftIcon) ? glyphSeat('leftIcon', item.leftIcon, nestedColor) : null,
      React.createElement(ctx.Registry.Text, { breakMode: item.textBreakMode, color: item.disabled === true ? 'ui_panel_item_label_disabled' : color, key: 'text', style: textStyle, type: 'ui_panel_item_nested_label' }, item.text),
      Utils.isString(item.rightIcon) ? glyphSeat('rightIcon', item.rightIcon, nestedColor) : null);
    }) : null;

    // The item and its nested items
    return React.createElement(View, { dataSet: { part: 'item' } }, row, children);

  }

  // Name the component for the inspector
  UiPanelItemComponent.displayName = 'UiPanelItem';

  // Return the component
  return UiPanelItemComponent;

}

UiPanelItem.spec = SPEC;
