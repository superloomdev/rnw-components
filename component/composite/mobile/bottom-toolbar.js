// Info: BottomToolbar composite. A row of actions at the bottom of a screen
// (`BottomToolbar/index.tsx`): `control.bottom_toolbar_height` tall (at least, under a text scale) in
// `color.bottom_toolbar_container` under a `border.width_01` rule in
// `color.bottom_toolbar_border`, its items spaced evenly. An item with a
// glyph is a `control.bottom_toolbar_item_size` square drawing it in
// `color.bottom_toolbar_icon` (`_icon_disabled` disabled); one without is a
// text action in `type.bottom_toolbar_link` and `color.bottom_toolbar_link`,
// `control.bottom_toolbar_link_padding` around it. Each item keeps to the
// start, the end or the middle of its space (`alignItem`).

import SPEC from './spec.bottom-toolbar.js';
import { alignmentOf, barHeightOf, createGlyphButton, createTextAction } from './mobile-parts.js';


/********************************************************************
BottomToolbar factory.

@param {Object} ctx - Component context

@return {Function} - The BottomToolbar component
*********************************************************************/
export default function BottomToolbar (ctx) {

  // Bind the injected React, the utilities, the host elements and the toolbar parts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const GlyphButton = createGlyphButton(ctx);
  const TextAction = createTextAction(ctx);
  const metric = function (name) {

    // Return the metric of this component
    return ctx.metric('BottomToolbar', name);
  };


  /********************************************************************
  BottomToolbar component.

  @param {Object} props - See `api.bottom-toolbar.js`

  @return {Object} - React element
  *********************************************************************/
  function BottomToolbarComponent (props) {

    // Init the items and the link's padding
    const items = Utils.isArray(props.items) ? props.items : [];
    const padding = metric('linkPadding');

    // The toolbar: each item in its seat, aligned in its space
    return React.createElement(View, {
      role: 'toolbar',
      testID: props.testID,
      style: Object.assign({
        backgroundColor: ctx.color('bottom_toolbar_container'),
        borderTopColor: ctx.color('bottom_toolbar_border'),
        borderTopWidth: metric('ruleWidth'),
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%'
      }, barHeightOf(ctx, metric('height')))
    }, items.map(function (item, index) {
      // Read if the item is a glyph or a text
      const glyph = Utils.isString(item.icon);

      // Return the item in its seat
      return React.createElement(View, {
        dataSet: { part: 'item' },
        key: index,
        style: Object.assign({ width: glyph ? metric('itemSize') : undefined }, alignmentOf(item.alignItem))
      }, glyph ? React.createElement(GlyphButton, {
        color: 'bottom_toolbar_icon',
        colorDisabled: 'bottom_toolbar_icon_disabled',
        disabled: item.disabled,
        icon: item.icon,
        label: item.text,
        onLongPress: item.onLongPress,
        onPress: item.onPress,
        owner: 'BottomToolbar',
        testID: item.testID
      }) : React.createElement(TextAction, {
        align: item.alignItem === 'left' || item.alignItem === 'right' ? item.alignItem : 'center',
        color: 'bottom_toolbar_link',
        disabled: item.disabled,
        onLongPress: item.onLongPress,
        onPress: item.onPress,
        owner: 'BottomToolbar',
        padding: { paddingBottom: padding, paddingEnd: padding, paddingStart: padding, paddingTop: padding },
        testID: item.testID,
        text: item.text,
        type: 'bottom_toolbar_link'
      }));
    }));

  }

  // Name the component for the inspector
  BottomToolbarComponent.displayName = 'BottomToolbar';

  // Return the component
  return BottomToolbarComponent;

}

BottomToolbar.spec = SPEC;
