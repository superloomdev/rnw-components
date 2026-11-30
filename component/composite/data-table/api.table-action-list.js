// Info: TableActionList public API, as data. The docs generator and the
// accessibility tests read this; the component implements exactly this and
// nothing more.

export default Object.freeze({
  name: 'TableActionList',
  props: Object.freeze({
    actions: { type: 'array', required: false, description: 'Data: `{ label, icon, onPress }` per action after the children.' },
    children: { type: 'node', required: false, description: 'The actions (TableBatchAction).' },
    testID: { type: 'string', required: false, description: 'Test identifier forwarded to the list.' }
  }),
  composition: Object.freeze({
    trailing: { type: 'node', required: false, description: 'Composition prop: the bar\'s cancel button after the actions (TableBatchActions passes it).' }
  }),
  kinds: Object.freeze([]),
  variants: Object.freeze([]),
  tokens: Object.freeze([
    'size.size_xsmall',
    'size.size_small',
    'size.size_large'
  ]),
  colors: Object.freeze([])
});
