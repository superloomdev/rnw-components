// Info: OrderedList molecule. An `accessibilityRole` `list`; each item's
// marker is `n.` (or `a.` nested; `native` still draws `n.` at the
// ordinal offset - upstream's native `::marker` has no RNW equivalent).
// The ordered root insets its items by `spacing_06` (`_list.scss:37-39`,
// ordered and native alike); a nested list keeps its margin.
import SPEC from './spec.ordered-list.js';
export default function OrderedList (ctx) {

  // Bind the injected React, the utilities and the host elements
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;

  // Draw a list with numbers, and each list inside it
  function OrderedListComponent (props) {

    // Read the indents and the items
    const metrics = { nestedIndent: ctx.metric('OrderedList', 'nestedIndent'), orderedIndent: ctx.metric('OrderedList', 'orderedIndent') };
    const items = Utils.isObject(props.items) ? props.items : [];
    const nested = props.nested === true;

    // Return the list
    return React.createElement(View, { accessibilityLabel: props.accessibilityLabel, accessibilityRole: 'list', dataSet: { part: nested ? 'nestedList' : 'list' }, style: nested ? { marginStart: metrics.nestedIndent } : { paddingStart: metrics.orderedIndent }, testID: props.testID },
      items.map(function (item, index) {
        // Read a bare text as an item with a label
        const entry = Utils.isObject(item) ? item : { label: String(item) };

        // Return the item, with its own list inside when it has one
        return React.createElement(ctx.Registry.ListItem, { expressive: props.isExpressive === true, index: index + 1, key: index, kind: props.native === true ? 'native' : 'ordered', label: entry.label, nested: nested },
          Utils.isObject(entry.items) ? React.createElement(OrderedListComponent, { isExpressive: props.isExpressive, items: entry.items, native: props.native, nested: true }) : null);
      }));
  }

  // Name the component for the inspector
  OrderedListComponent.displayName = 'OrderedList';

  // Return the component
  return OrderedListComponent;
}
OrderedList.spec = SPEC;
