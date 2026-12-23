// Info: TopNavigationBar composite. The bar at the top of a screen
// (`TopNavigationBar/index.tsx`), in `color.top_navigation_bar_container`
// over a `border.width_01` rule in `color.top_navigation_bar_border`: a
// row at least `control.top_navigation_bar_height` tall of a start seat,
// the title (`type.top_navigation_bar_title`, centred, cut with an
// ellipsis) over an optional second line (`type.top_navigation_bar_subtitle`
// in `color.top_navigation_bar_subtitle`), and an end seat. A seat holds
// glyph actions (an active one on `color.top_navigation_bar_item_active`)
// or a text action; both seats are as wide as the wider one needs: none
// with no actions, `control.top_navigation_bar_seat_width_single` with one
// a side, `control.top_navigation_bar_seat_width` with more, and with text
// actions the wider action, at least that width (`:168-176`). `headerMode`
// draws the title under the row as the page's heading
// (`type.top_navigation_bar_page_title`); `children` draw under the bar.

import SPEC from './spec.top-navigation-bar.js';
import { createGlyphButton, createTextAction } from './mobile-parts.js';


/********************************************************************
TopNavigationBar factory.

@param {Object} ctx - Component context

@return {Function} - The TopNavigationBar component
*********************************************************************/
export default function TopNavigationBar (ctx) {

  // Bind the injected React, the utilities, the host elements and the toolbar parts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const GlyphButton = createGlyphButton(ctx);
  const TextAction = createTextAction(ctx);
  const OWNER = 'TopNavigationBar';
  const metric = function (name) {

    // Return the metric of this component
    return ctx.metric(OWNER, name);
  };


  /********************************************************************
  The glyph actions of one seat (`:12-44`).

  @param {Array}  items - The seat's items
  @param {String} side  - 'start' | 'end'

  @return {Object} - React element
  *********************************************************************/
  function itemsOf (items, side) {

    // The seat's row of glyph actions
    return React.createElement(View, {
      dataSet: { part: 'items' },
      style: { flexDirection: 'row', justifyContent: side === 'start' ? 'flex-start' : 'flex-end' }
    }, items.map(function (item, index) {
      // Return the glyph button of this entry
      return React.createElement(View, { dataSet: { part: 'itemSeat' }, key: index }, React.createElement(GlyphButton, {
        color: 'top_navigation_bar_icon',
        colorDisabled: 'top_navigation_bar_icon_disabled',
        disabled: item.disabled,
        fill: item.active === true && item.disabled !== true ? 'top_navigation_bar_item_active' : undefined,
        icon: item.icon,
        label: item.text,
        onLongPress: item.onLongPress,
        onPress: item.onPress,
        owner: OWNER,
        testID: item.testID
      }));
    }));

  }


  /********************************************************************
  TopNavigationBar component.

  @param {Object} props - See `api.top-navigation-bar.js`

  @return {Object} - React element
  *********************************************************************/
  function TopNavigationBarComponent (props) {

    // Init the seats' contents and the measured text actions
    const leftItems = Utils.isArray(props.leftItems) ? props.leftItems : [];
    const rightItems = Utils.isArray(props.rightItems) ? props.rightItems : [];
    const leftLink = Utils.isObject(props.leftLink) ? props.leftLink : null;
    const rightLink = Utils.isObject(props.rightLink) ? props.rightLink : null;
    const [linkWidths, setLinkWidths] = React.useState({ end: 0, start: 0 });
    const measure = function (side) {

      // Return the layout handler of one side
      return function (event) {
        // Keep the width of the link
        const width = event.nativeEvent.layout.width;
        setLinkWidths(function (current) {
          // Return the same state when the width did not change
          return current[side] === width ? current : Object.assign({}, current, { [side]: width });
        });
      };
    };

    // The seats' width (`:168-176`)
    let seatWidth = metric('seatWidth');

    // Size both seats by what they hold
    if (leftLink === null && rightLink === null) {
      // Give no room to seats that are empty
      if (Utils.isEmptyArray(leftItems) && Utils.isEmptyArray(rightItems)) {
        seatWidth = 0;
      } else if (leftItems.length <= 1 && rightItems.length <= 1) {
        // Seats with at most one item each take the single width
        seatWidth = metric('seatWidthSingle');
      }
    } else {
      seatWidth = Math.max(seatWidth, linkWidths.start, linkWidths.end);
    }

    // A text action in a seat (`:129-140`)
    const link = function (spec, side) {

      // Read the block padding of a link
      const block = metric('linkPaddingBlock');

      // Return the text action of the seat
      return React.createElement(TextAction, {
        color: 'top_navigation_bar_link',
        disabled: spec.disabled,
        onLayout: measure(side),
        onLongPress: spec.onLongPress,
        onPress: spec.onPress,
        owner: OWNER,
        padding: {
          paddingBottom: block,
          paddingEnd: side === 'start' ? metric('linkPaddingInner') : metric('linkPaddingOuter'),
          paddingStart: side === 'start' ? metric('linkPaddingOuter') : undefined,
          paddingTop: block
        },
        style: side === 'end' ? { marginStart: 'auto' } : undefined,
        text: spec.text,
        type: 'top_navigation_bar_link'
      });
    };
    const seat = function (side) {

      // Read the link of the side
      const spec = side === 'start' ? leftLink : rightLink;

      // Return the seat with its link or its items
      return React.createElement(View, { dataSet: { part: side === 'start' ? 'startSeat' : 'endSeat' }, key: side, style: { minWidth: seatWidth } },
        spec !== null ? link(spec, side) : itemsOf(side === 'start' ? leftItems : rightItems, side));
    };

    // The title area: the title and its second line, unless the page draws them
    const subTitle = Utils.isString(props.subTitle) ? props.subTitle : null;
    const headerMode = props.headerMode === true;
    const titleArea = React.createElement(View, {
      dataSet: { part: 'titleArea' },
      key: 'title',
      style: { flexBasis: 0, flexDirection: 'column', flexGrow: 1, flexShrink: 1, justifyContent: 'center' }
    }, headerMode ? null : React.createElement(ctx.Registry.Text, { accessibilityRole: 'header', breakMode: 'tail', color: 'top_navigation_bar_title', key: 'title', style: { textAlign: 'center' }, type: 'top_navigation_bar_title' }, props.title),
    headerMode || subTitle === null ? null : React.createElement(ctx.Registry.Text, { breakMode: 'tail', color: 'top_navigation_bar_subtitle', key: 'subTitle', style: { textAlign: 'center' }, type: 'top_navigation_bar_subtitle' }, subTitle));

    // The page's heading under the row (`:113-123,189-196`)
    const page = headerMode ? React.createElement(View, {
      dataSet: { part: 'page' },
      key: 'page',
      style: { marginBottom: metric('pageGap'), paddingEnd: metric('pagePaddingInline'), paddingStart: metric('pagePaddingInline') }
    }, React.createElement(ctx.Registry.Text, { accessibilityRole: 'header', color: 'top_navigation_bar_title', key: 'title', type: 'top_navigation_bar_page_title' }, props.title),
    subTitle === null ? null : React.createElement(ctx.Registry.Text, { color: 'top_navigation_bar_subtitle', key: 'subTitle', type: 'top_navigation_bar_subtitle' }, subTitle)) : null;

    // The content under the bar (`:124-128`)
    const padding = metric('contentPadding');
    const content = Utils.isNullOrUndefined(props.children) ? null : React.createElement(View, {
      dataSet: { part: 'content' },
      key: 'content',
      style: { paddingBottom: padding, paddingEnd: padding, paddingStart: padding }
    }, Utils.isString(props.children) ? React.createElement(ctx.Registry.Text, null, props.children) : props.children);

    // The bar
    return React.createElement(View, {
      role: 'toolbar',
      testID: props.testID,
      style: {
        backgroundColor: ctx.color('top_navigation_bar_container'),
        borderBottomColor: ctx.color('top_navigation_bar_border'),
        borderBottomWidth: metric('ruleWidth'),
        flexDirection: 'column',
        width: '100%'
      }
    }, React.createElement(View, {
      dataSet: { part: 'headerRow' },
      key: 'row',
      style: { flexDirection: 'row', justifyContent: 'space-evenly', minHeight: metric('height') }
    }, seat('start'), titleArea, seat('end')), page, content);

  }

  // Name the component for the inspector
  TopNavigationBarComponent.displayName = 'TopNavigationBar';

  // Return the component
  return TopNavigationBarComponent;

}

TopNavigationBar.spec = SPEC;
