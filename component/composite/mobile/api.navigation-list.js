// Info: NavigationList public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'NavigationList',
  props: Object.freeze({
    items: { type: 'array', required: true, description: 'The items, each the props of one NavigationListItem.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the list.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([]),
  colors: Object.freeze([])
});
