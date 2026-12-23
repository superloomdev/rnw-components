// Info: TabList - the tab bar: a `role="tablist"` row of `Tab` (or `IconTab`
// for `iconOnly` items) with the selection indicator, keyboard movement
// (automatic or manual activation), optional close buttons and the overflow
// behavior `anatomy.tab_overflow` names (`buttons` draws the chevron scroll
// buttons when the row overflows; `scroll` just scrolls).

import API from './api.tab-list.js';
import SPEC from './spec.tab-list.js';


/********************************************************************
TabList factory.

@param {Object} ctx - Component context

@return {Function} - The TabList component
*********************************************************************/
export default function TabList (ctx) {

  // Bind the injected React, the host elements and the behaviors
  const React = ctx.React;
  const { Pressable, ScrollView, View } = ctx.ReactNative;
  const { useRovingTabIndex, useTabsState } = ctx.behaviors;

  // Read the tab components that the list composes
  const TabItem = ctx.Registry.Tab;
  const IconTabItem = ctx.Registry.IconTab;


  /********************************************************************
  TabList component.

  @param {Object} props - See `api.tab-list.js`

  @return {Object} - React element
  *********************************************************************/
  function TabListComponent (props) {

    // Init the items, the shared metrics and the state
    const items = ctx.Utils.isArray(props.items) ? props.items : [];
    const tabs = useTabsState({
      activation: props.activation,
      defaultSelectedIndex: props.defaultSelectedIndex,
      onChange: props.onChange,
      selectedIndex: props.selectedIndex
    });
    const activeIndex = tabs.state.activeIndex;
    const selectedIndex = tabs.state.selectedIndex;
    const contained = props.variant === 'contained';
    const tall = contained && items.some(function (i) {
      // Return true for a tab with a second line
      return i.secondaryLabel !== undefined;
    });
    const metrics = {
      containedHeight: ctx.metric('TabList', 'containedHeight'),
      containedPaddingBlock: ctx.metric('TabList', 'containedPaddingBlock'),
      content: ctx.enum('anatomy.tab_indicator') === 'content' && !contained,
      height: ctx.metric('TabList', 'height'),
      itemGap: ctx.metric('TabList', 'itemGap'),
      indicatorRadius: ctx.metric('TabList', 'indicatorRadius'),
      indicatorWidth: ctx.metric('TabList', 'indicatorWidth'),
      paddingInline: ctx.metric('TabList', 'paddingInline'),
      separatorWidth: ctx.metric('TabList', 'separatorWidth'),
      trackWidth: ctx.metric('TabList', 'trackWidth')
    };
    const dismissable = props.dismissable === true;

    // Overflow: the theme answers buttons or scroll. Buttons draw the
    // chevron seats only when the row measures wider than the container
    const overflowMode = ctx.enum('anatomy.tab_overflow');
    const scrollRef = React.useRef(null);
    const [boxWidth, setBoxWidth] = React.useState(0);
    const [naturalWidth, setNaturalWidth] = React.useState(0);
    const [scrollLeft, setScrollLeft] = React.useState(0);

    // A row wider than its box closes the gap after each item toward
    // `itemGapMin` before any item shrinks, the deficit shared evenly; the
    // row measured at the rest gap is the natural width
    const gapRest = contained ? 0 : metrics.itemGap;
    const gapMin = contained ? 0 : Math.min(gapRest, ctx.metric('TabList', 'itemGapMin'));
    const deficit = boxWidth > 0 ? naturalWidth - boxWidth : 0;
    const gap = deficit > 0 ? Math.max(gapMin, gapRest - deficit / items.length) : gapRest;
    const gapRef = React.useRef(gap);
    gapRef.current = gap;
    const contentWidth = naturalWidth - items.length * (gapRest - gap);
    const overflows = overflowMode === 'buttons' && contentWidth > boxWidth + 1;
    const onBoxLayout = function (event) {

      // Read the measured width of the box
      const w = event.nativeEvent.layout.width;

      // Keep the width only when it changed
      if (w > 0 && w !== boxWidth) {
        setBoxWidth(w);
      }
    };
    const onContentLayout = function (event) {

      // Read the measured width of the tabs at their resting gap
      const w = event.nativeEvent.layout.width + items.length * (gapRest - gapRef.current);

      // Keep the width only when it changed
      if (w > 0 && w !== naturalWidth) {
        setNaturalWidth(w);
      }
    };
    const itemMetrics = gap === gapRest ? metrics : Object.assign({}, metrics, { itemGap: gap });
    const scrollBy = function (dir) {

      // Read the node of the scroller
      const node = scrollRef.current;

      // Scroll the tabs by three button widths
      if (node && typeof node.scrollBy === 'function') {
        node.scrollBy({ left: dir * ctx.metric('TabList', 'overflowButtonWidth') * 3 });
      } else if (node && typeof node.scrollTo === 'function') {
        // A native scroller takes a position
        node.scrollTo({ x: dir * ctx.metric('TabList', 'overflowButtonWidth') * 3 });
      }
    };
    const overflowButton = function (dir, hidden) {

      // Choose the color of the button
      const leaf = contained ? 'tab_contained_overflow_button' : 'tab_overflow_button';

      // Return the button that scrolls to one side
      return React.createElement(Pressable, {
        'aria-hidden': true,
        'aria-label': dir < 0 ? 'Scroll left' : 'Scroll right',
        disabled: hidden,
        onPress: function () {

          // Scroll to the side of the button
          scrollBy(dir);
        },
        style: {
          alignItems: 'center',
          backgroundColor: ctx.color(leaf),
          display: hidden === true ? 'none' : 'flex',
          bottom: 0,
          flexShrink: 0,
          top: 0,
          justifyContent: 'center',
          width: ctx.metric('TabList', contained ? 'containedOverflowButtonWidth' : 'overflowButtonWidth')
        }
      }, React.createElement(ctx.Registry.Icon, { color: 'tab_overflow_icon', name: dir < 0 ? 'chevron_left' : 'chevron_right', size: ctx.metric('Tab', 'iconSize') }));
    };

    // Select a tab: the selection follows activation
    const select = function (index) {

      // Make the tab active and selected
      tabs.setActiveIndex(index);
      tabs.setSelectedIndex(index);
    };

    // The roving move skips disabled tabs in the move's direction; manual
    // activation only moves the active index, Enter or Space selects
    const move = function (next) {

      // Read the direction of the move
      const diff = next - activeIndex;
      const dir = Math.abs(diff) === 1 ? Math.sign(diff) : diff > 0 ? -1 : 1;
      let target = next;

      // Step past the disabled tabs
      for (let step = 0; step < items.length && items[target] && items[target].disabled === true; step = step + 1) {
        target = (target + dir + items.length) % items.length;
      }

      // Move only to a tab that is not disabled
      if (!(items[target] && items[target].disabled === true)) {
        // Move the focus alone, or select the tab too
        if (props.activation === 'manual') {
          tabs.moveActiveIndex(target);
        } else {
          select(target);
        }
      }
    };
    const roving = useRovingTabIndex({
      count: items.length,
      activeIndex: activeIndex,
      onActiveIndexChange: move,
      orientation: 'horizontal'
    });
    const close = function (index) {

      // Ask the parent to close the tab
      if (typeof props.onTabCloseRequest === 'function') {
        props.onTabCloseRequest(index);
      }
    };

    // Render the bar: a scroll row of tabs inside the container
    return React.createElement(View, {
      role: 'none',
      style: { flexDirection: 'row', position: 'relative' }
    },
    overflowButton(-1, !(overflows && scrollLeft > 0)),
    React.createElement(ScrollView, Object.assign({}, roving.containerProps, {
      horizontal: true,
      onLayout: onBoxLayout,
      role: 'tablist',
      accessibilityLabel: props.accessibilityLabel,
      showsHorizontalScrollIndicator: false,
      testID: props.testID,
      ref: scrollRef,
      onScroll: function (event) {

        // Keep the scroll position
        setScrollLeft(event.nativeEvent.contentOffset.x);
      },
      scrollEventThrottle: 16,
      style: {
        backgroundColor: ctx.color('tab_container'),
        borderBottomColor: ctx.color('tab_divider'),
        borderBottomWidth: ctx.metric('TabList', 'dividerWidth'),
        flexDirection: 'row',
        flexGrow: 0,
        flexShrink: 1,
        minWidth: 0
      },
      contentContainerStyle: { flexDirection: 'row' }
    }),
    React.createElement(View, { onLayout: onContentLayout, style: { flexDirection: 'row' } },
      items.map(function (item, index) {
        // Draw a tab with only an icon
        if (item.iconOnly === true) {
          return React.createElement(IconTabItem, {
            active: index === activeIndex,
            icon: item.icon,
            key: index,
            label: item.label,
            listHeight: tall === true ? ctx.metric('TabList', 'containedTallHeight') : contained ? metrics.containedHeight : metrics.height,
            onSelect: function () {

              // Select this tab
              select(index);
            },
            selected: index === selectedIndex
          });
        }

        // Return the tab of this item
        return React.createElement(TabItem, {
          active: index === activeIndex,
          afterSelected: index === selectedIndex + 1,
          disabled: item.disabled === true,
          dismissable: dismissable,
          first: index === 0,
          icon: item.icon,
          index: index,
          key: index,
          label: item.label,
          metrics: itemMetrics,
          onClose: close,
          onSelect: function () {

            // Select this tab
            select(index);
          },
          secondaryLabel: item.secondaryLabel,
          selected: index === selectedIndex,
          tall: tall,
          variant: props.variant
        });
      }))),
    overflowButton(1, !(overflows && scrollLeft + boxWidth + 1 < contentWidth)));

  }

  // Name the component for the inspector
  TabListComponent.displayName = 'TabList';

  // Return the component
  return TabListComponent;

}

TabList.api = API;
TabList.spec = SPEC;
