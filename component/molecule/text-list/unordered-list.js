// Info: UnorderedList molecule. An `accessibilityRole` `list`; each
// `items` entry (`string` or `{ label, items }`) renders through
// `ctx.Registry.ListItem` with `kind: 'unordered'`; a nested child list
// indents `control.text_list_nested_indent` and marks squares, while the
// root list alone indents `control.text_list_indent`.
import SPEC from './spec.unordered-list.js';
export default function UnorderedList (ctx) {

  // Bind the injected React, the utilities and the host elements
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;

  // Draw a list with bullets, and each list inside it
  function UnorderedListComponent (props) {

    // Read the indents and the items
    const metrics = { indent: ctx.metric('UnorderedList', 'indent'), nestedIndent: ctx.metric('UnorderedList', 'nestedIndent') };
    const items = Utils.isObject(props.items) ? props.items : [];
    const nested = props.nested === true;

    // Return the list
    return React.createElement(View, { accessibilityLabel: props.accessibilityLabel, accessibilityRole: 'list', dataSet: { part: nested ? 'nestedList' : 'list' }, style: { marginStart: nested ? metrics.nestedIndent : metrics.indent }, testID: props.testID },
      items.map(function (item, index) {
        // Read a bare text as an item with a label
        const entry = Utils.isObject(item) ? item : { label: String(item) };

        // Return the item, with its own list inside when it has one
        return React.createElement(ctx.Registry.ListItem, { expressive: props.isExpressive === true, index: index + 1, key: index, kind: 'unordered', label: entry.label, nested: nested },
          Utils.isObject(entry.items) ? React.createElement(UnorderedListComponent, { isExpressive: props.isExpressive, items: entry.items, nested: true }) : null);
      }));
  }

  // Name the component for the inspector
  UnorderedListComponent.displayName = 'UnorderedList';

  // Return the component
  return UnorderedListComponent;
}
UnorderedList.spec = SPEC;
