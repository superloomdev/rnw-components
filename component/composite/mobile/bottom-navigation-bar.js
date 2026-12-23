// Info: BottomNavigationBar composite. A row of equal tabs at the bottom of
// a screen (`BottomNavigationBar/index.tsx`): `control.bottom_navigation_bar_height`
// tall in `color.bottom_navigation_bar_container` under a `border.width_01`
// rule; each tab a `control.bottom_navigation_bar_indicator_width` top rule
// (`color.bottom_navigation_bar_indicator` when active, the bar's fill
// otherwise) over its glyph and its label cut with an ellipsis, in
// `color.bottom_navigation_bar_label`, `_label_active` or `_label_disabled`;
// pressed, `color.bottom_navigation_bar_container_active`. Under a host text
// scale above 1 the labels give way to the glyphs (`:84`, `fontScalingActive`).
// Keyboard focus draws the `border.width_02` ring in `color.focus` inside
// the tab; the upstream draws none, and a press draws only its fill.

import SPEC from './spec.bottom-navigation-bar.js';


/********************************************************************
BottomNavigationBar factory.

@param {Object} ctx - Component context

@return {Function} - The BottomNavigationBar component
*********************************************************************/
export default function BottomNavigationBar (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, View } = ctx.ReactNative;
  const { useButton } = ctx.behaviors;
  const metric = function (name) {

    // Return the metric of this component
    return ctx.metric('BottomNavigationBar', name);
  };


  /********************************************************************
  One tab of the bar.

  @param {Object} props - { item, showLabel }

  @return {Object} - React element
  *********************************************************************/
  function Tab (props) {

    // Init the tab's state and its colors
    const item = props.item;
    const disabled = item.disabled === true;
    const active = item.active === true && !disabled;
    const interaction = useButton({ accessibilityLabel: item.text, disabled: disabled, onPress: item.onPress });
    const state = interaction.state;
    let label = 'bottom_navigation_bar_label';

    // Choose the label color by the state of the tab
    if (disabled) {
      label = 'bottom_navigation_bar_label_disabled';
    } else if (active) {
      // The active tab has its own label color
      label = 'bottom_navigation_bar_label_active';
    }

    // Read the press and choose the color of the top rule
    const pressed = state.pressed === true;
    let rule = active ? 'bottom_navigation_bar_indicator' : 'bottom_navigation_bar_container';

    // Show the press in the rule of a tab that is not active
    if (pressed && !active) {
      rule = 'bottom_navigation_bar_container_active';
    }

    // Read the width of the focus ring
    const focusWidth = metric('focusWidth');

    // The tab: its top rule, the glyph, the label
    return React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      'aria-disabled': disabled ? true : undefined,
      'aria-selected': active,
      accessibilityLabel: item.text,
      accessibilityRole: undefined,
      role: 'tab',
      disabled: disabled,
      onLongPress: disabled ? undefined : item.onLongPress,
      testID: item.testID,
      style: {
        backgroundColor: pressed ? ctx.color('bottom_navigation_bar_container_active') : undefined,
        borderTopColor: ctx.color(rule),
        borderTopWidth: metric('indicatorWidth'),
        flexBasis: 0,
        flexGrow: 1,
        flexShrink: 1,
        outlineColor: state.focusVisible === true ? ctx.color('focus') : undefined,
        outlineOffset: state.focusVisible === true ? -focusWidth : undefined,
        outlineStyle: state.focusVisible === true ? 'solid' : 'none',
        outlineWidth: state.focusVisible === true ? focusWidth : undefined,
        paddingEnd: metric('paddingInline'),
        paddingStart: metric('paddingInline'),
        paddingTop: metric('paddingTop')
      }
    }), React.createElement(View, { dataSet: { part: 'icon' }, key: 'icon', style: { alignSelf: 'center' } },
      React.createElement(ctx.Registry.Icon, { color: label, name: item.icon, size: metric('iconSize') })),
    props.showLabel ? React.createElement(ctx.Registry.Text, {
      breakMode: 'tail',
      color: label,
      key: 'label',
      style: { textAlign: 'center' },
      type: active ? 'bottom_navigation_bar_label_active' : 'bottom_navigation_bar_label'
    }, item.text) : null);

  }


  /********************************************************************
  BottomNavigationBar component.

  @param {Object} props - See `api.bottom-navigation-bar.js`

  @return {Object} - React element
  *********************************************************************/
  function BottomNavigationBarComponent (props) {

    // Init the items and whether a host text scale hides the labels
    const items = Utils.isArray(props.items) ? props.items : [];
    const scale = ctx.config.textScale;
    const showLabel = !(Utils.isNumber(scale) && scale > 1);

    // The bar of tabs
    return React.createElement(View, {
      role: 'tablist',
      testID: props.testID,
      style: {
        backgroundColor: ctx.color('bottom_navigation_bar_container'),
        borderTopColor: ctx.color('bottom_navigation_bar_border'),
        borderTopWidth: metric('ruleWidth'),
        flexDirection: 'row',
        height: metric('height'),
        width: '100%'
      }
    }, items.map(function (item, index) {
      // Return the tab of this entry
      return React.createElement(Tab, { item: item, key: index, showLabel: showLabel });
    }));

  }

  // Name the component for the inspector
  BottomNavigationBarComponent.displayName = 'BottomNavigationBar';

  // Return the component
  return BottomNavigationBarComponent;

}

BottomNavigationBar.spec = SPEC;
