// Info: TableBatchActions sample states for the showcase, the browser
// gates and the docs. `requires_parent`: it mounts in a TableToolbar over
// its content. Mirrors `recipes/probe/TableBatchActions.mount.js`: two
// rows selected, one, with the select-all button, and in a small
// toolbar.

import { BATCH_ACTIONS, CONTENT, batchProps, memberState, toolbarTable } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One state of the member.

@param {String}  label     - The state's label
@param {Number}  selected  - The selected rows
@param {Boolean} selectAll - The select-all button shows
@param {String}  size      - The toolbar's size, or undefined

@return {Object} - The state
*********************************************************************/
function bar (label, selected, selectAll, size) {

  // Return the state of a batch bar in its toolbar
  return memberState(label, batchProps(selected, selectAll, BATCH_ACTIONS), toolbarTable(size, CONTENT, { selectAll: selectAll, selected: selected }),
    [['TableToolbar', size === undefined ? { content: CONTENT } : { content: CONTENT, size: size }]]);

}

export default Object.freeze([
  bar('default', 2, false),
  bar('one', 1, false),
  bar('selectAll', 2, true),
  bar('sm', 2, false, 'sm')
]);
