// Info: TableActionList sample states for the showcase, the browser gates
// and the docs. `requires_parent`: it mounts as the list of a
// TableBatchActions. Mirrors `recipes/probe/TableActionList.mount.js`: the
// three actions and the cancel at lg and sm.

import { BATCH_ACTIONS, CONTENT, batchProps, memberState, toolbarTable } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One state of the member.

@param {String} label - The state's label
@param {String} size  - The toolbar's size, or undefined

@return {Object} - The state
*********************************************************************/
function list (label, size) {

  // Return the state of an action list in its toolbar
  return memberState(label, { actions: BATCH_ACTIONS }, toolbarTable(size, CONTENT, { selected: 2 }),
    [['TableToolbar', size === undefined ? { content: CONTENT } : { content: CONTENT, size: size }], ['TableBatchActions', batchProps(2, false, undefined)]]);

}

export default Object.freeze([
  list('default'),
  list('sm', 'sm')
]);
