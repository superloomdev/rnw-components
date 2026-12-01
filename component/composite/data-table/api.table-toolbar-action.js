// Info: TableToolbarAction public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableToolbarAction',
  props: Object.freeze({
    children: { type: 'string', required: false, description: 'The option\'s label.' },
    onPress: { type: 'function', required: false, description: 'Called on activation.' },
    disabled: { type: 'boolean', required: false, description: 'Draws the option disabled and skips it.' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the option.' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([]),
  colors: Object.freeze([])
});
