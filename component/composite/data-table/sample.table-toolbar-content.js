// Info: TableToolbarContent sample states for the showcase, the browser
// gates and the docs. `requires_parent`: it mounts in a TableToolbar.
// Mirrors `recipes/probe/TableToolbarContent.mount.js`: the persistent
// search, the menu and the button at lg and sm, with the expandable
// search closed, and hidden under the toolbar's batch bar.

import { BATCH_ACTIONS, CONTENT, MENU, batchProps, memberState, toolbarTable } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });

const EXPANDABLE = Object.freeze({ button: 'Add new', menu: MENU, search: 'expandable' });

export default Object.freeze([
  memberState('default', CONTENT, toolbarTable(undefined, CONTENT, null), [['TableToolbar', {}]]),
  memberState('sm', CONTENT, toolbarTable('sm', CONTENT, null), [['TableToolbar', { size: 'sm' }]]),
  memberState('expandable', EXPANDABLE, toolbarTable(undefined, EXPANDABLE, null), [['TableToolbar', {}]]),
  memberState('batch', CONTENT, toolbarTable(undefined, CONTENT, { selected: 2 }), [['TableToolbar', { batch: batchProps(2, false, BATCH_ACTIONS) }]])
]);
