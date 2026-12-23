// Info: ListItem - one row of a text list. The label paints
// `color.text_list_label` in the list's type; the marker is an
// `aria-hidden` text run placed `-offset` before the item's
// padding-box start: en dash unordered, square nested unordered (with
// the text-presentation selector, `_list.scss:99`),
// `n.` ordered (lower-latin `a.` nested).
import SPEC from './spec.list-item.js';
export default function ListItem (ctx) {

  // Bind the injected React, the utilities and the host elements
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;

  // Draw one item with its marker
  function ListItemComponent (props) {

    // Read the kind of the marker and the places it can have
    const kind = Utils.isString(props.kind) ? props.kind : 'unordered';
    const metrics = {
      markerOffset: ctx.metric('ListItem', 'markerOffset'), nestedItemPadding: ctx.metric('ListItem', 'nestedItemPadding'),
      nestedMarkerOffset: ctx.metric('ListItem', 'nestedMarkerOffset'), ordinalOffset: ctx.metric('ListItem', 'ordinalOffset')
    };
    const glyph = kind === 'unordered' ? (props.nested === true ? '\u25AA\uFE0E' : '–') : kind === 'ordered' ? (props.nested === true ? String.fromCharCode(96 + (Utils.isNumber(props.index) ? props.index : 1)) + '.' : (Utils.isNumber(props.index) ? props.index : 1) + '.') : (Utils.isNumber(props.index) ? props.index : 1) + '.';
    const offset = kind === 'unordered' ? (props.nested === true ? metrics.nestedMarkerOffset : metrics.markerOffset) : metrics.ordinalOffset;
    const type = ctx.typeStyle(props.expressive === true ? 'text_list_expressive' : 'text_list');
    const labelColor = ctx.color('text_list_label');

    // Return the item with its marker outside the text
    return React.createElement(View, { role: 'listitem', dataSet: { part: 'item' }, style: { position: 'relative', paddingStart: props.nested === true ? metrics.nestedItemPadding : 0 }, testID: props.testID },
      // _list.scss:70,86,95 inset-inline-start: the marker follows the writing direction
      React.createElement(Text, { 'aria-hidden': true, dataSet: { part: 'marker' }, style: [type, { color: labelColor, start: -offset, position: 'absolute' }] }, glyph),
      React.createElement(Text, { style: [type, { color: labelColor }] }, props.label),
      props.children);
  }

  // Name the component for the inspector
  ListItemComponent.displayName = 'ListItem';

  // Return the component
  return ListItemComponent;
}
ListItem.spec = SPEC;
