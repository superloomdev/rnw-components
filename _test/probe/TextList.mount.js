// Info: Upstream mount for the text-list probe (recipes/m5-b17.md):
// UnorderedList, OrderedList and ListItem in one run. Items follow our
// `items` shape: a string is an item, `{ label, items }` an item holding a
// nested list of the same kind.

const FLAT = ['First item', 'Second item', 'Third item'];
const NESTED = ['First item', { label: 'Second item', items: ['Nested one', 'Nested two'] }, 'Third item'];

export default Object.freeze({
  bodyWidth: 400,
  states: Object.freeze({
    'default': { kind: 'unordered', items: FLAT },
    'expressive': { kind: 'unordered', items: FLAT, isExpressive: true },
    'nested': { kind: 'unordered', items: NESTED },
    'ordered': { kind: 'ordered', items: FLAT },
    'orderedExpressive': { kind: 'ordered', items: FLAT, isExpressive: true },
    'orderedNested': { kind: 'ordered', items: NESTED },
    'orderedNative': { kind: 'ordered', native: true, items: FLAT },
    'orderedNativeNested': { kind: 'ordered', native: true, items: NESTED }
  }),
  target: null,
  interactions: Object.freeze([]),
  parts: Object.freeze({
    list: Object.freeze({ selector: ':scope > ul, :scope > ol' }),
    items: Object.freeze({ selector: '.cds--list__item', all: true }),
    markers: Object.freeze({ selector: ':scope > ul > .cds--list__item, :scope > ol > .cds--list__item', pseudo: '::before', all: true }),
    nested: Object.freeze({ selector: '.cds--list__item ul, .cds--list__item ol', optional: true }),
    nestedMarkers: Object.freeze({ selector: '.cds--list__item .cds--list__item', pseudo: '::before', all: true, optional: true }),
    nativeMarkers: Object.freeze({ selector: '.cds--list__item', pseudo: '::marker', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    const List = props.kind === 'ordered' ? upstream.OrderedList : upstream.UnorderedList;
    const list = function (items, nested) {
      return React.createElement(List, { isExpressive: props.isExpressive === true, native: props.kind === 'ordered' ? props.native === true : undefined, nested: nested },
        items.map(function (item, index) {
          if (typeof item === 'string') {
            return React.createElement(upstream.ListItem, { key: index }, item);
          }
          return React.createElement(upstream.ListItem, { key: index }, item.label, list(item.items, true));
        }));
    };
    return list(props.items, false);
  },
  cells: Object.freeze([
    { part: 'list', prop: 'marginLeft', cell: 'control.text_list_indent' },
    { part: 'list', prop: 'type', cell: 'type.text_list' },
    { part: 'list', prop: 'type', cell: 'type.text_list_expressive', state: 'expressive' },
    { part: 'items', index: 0, prop: 'color', cell: 'color.text_list_label' },
    { part: 'markers', index: 0, prop: 'cssLeft', cell: 'control.text_list_marker_offset', read: true },
    { part: 'markers', index: 0, prop: 'color', cell: 'color.text_list_label' },
    { part: 'nested', prop: 'marginLeft', cell: 'control.text_list_nested_indent', state: 'nested' },
    { part: 'items', index: 2, prop: 'paddingLeft', cell: 'control.text_list_nested_item_padding', state: 'nested', read: true },
    { part: 'nestedMarkers', index: 0, prop: 'cssLeft', cell: 'control.text_list_nested_marker_offset', state: 'nested', read: true },
    { part: 'markers', index: 0, prop: 'cssLeft', cell: 'control.text_list_ordinal_offset', state: 'ordered', read: true }
  ])
});
