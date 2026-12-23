// Info: TableBatchAction sample states for the showcase, the browser gates
// and the docs. `requires_parent`: it mounts first in a TableBatchActions.
// Mirrors `recipes/probe/TableBatchAction.mount.js`: the first action at
// lg (its hover and focus, the cancel's hover and the third action's
// hover are the reference's targets) and sm.

import { BATCH_ACTIONS, CONTENT, batchProps, memberState, toolbarTable } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One state of the member.

@param {String} label - The state's label
@param {String} size  - The toolbar's size, or undefined

@return {Object} - The state
*********************************************************************/
function action (label, size) {

  // Return the state of the first action in its batch bar
  return memberState(label, { children: BATCH_ACTIONS[0].label, icon: BATCH_ACTIONS[0].icon }, toolbarTable(size, CONTENT, { selected: 2 }),
    [['TableToolbar', size === undefined ? { content: CONTENT } : { content: CONTENT, size: size }], ['TableBatchActions', batchProps(2, false, BATCH_ACTIONS.slice(1))]]);

}

export default Object.freeze([
  action('default'),
  action('sm', 'sm')
]);
