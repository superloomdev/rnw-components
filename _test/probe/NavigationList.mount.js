// Info: Upstream mount for the NavigationList probe (Plan 0162 U12): the mobile upstream's list
// (`components/NavigationList/index.tsx`) through react-native-web. Three items: the last has no rule.

export default Object.freeze({
  bodyWidth: 375,
  states: Object.freeze({
    'default': { items: [{ text: 'Notifications', hasChevron: true }, { text: 'Privacy', hasChevron: true }, { text: 'About', hasChevron: true }] }
  }),
  target: null,
  interactions: Object.freeze([]),
  parts: Object.freeze({
    list: Object.freeze({ selector: ':scope > div' }),
    items: Object.freeze({ selector: ':scope > div > div', all: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.native.NavigationList, {
      items: props.items.map(function (item) {
        return Object.assign({}, item, { onPress: function () {} });
      })
    });
  },
  cells: Object.freeze([
    { part: 'items', index: 0, prop: 'borderBottomWidth', cell: 'border.width_01' },
    { part: 'items', index: 0, prop: 'borderBottomColor', cell: 'color.navigation_list_item_border' },
    { part: 'items', index: 2, prop: 'borderBottomWidth', cell: 'border.width_01', read: true }
  ])
});
