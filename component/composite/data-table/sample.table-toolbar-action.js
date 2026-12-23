// Info: TableToolbarAction sample states for the showcase, the browser
// gates and the docs. `requires_parent`: it mounts first in an open
// TableToolbarMenu. Mirrors `recipes/probe/TableToolbarAction.mount.js`:
// the first option of the open panel at lg and sm (a taller stage).

import { MENU, OPEN_FRAME, memberState, toolbarTable } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });

const AROUND = Object.freeze({ button: 'Add new', search: 'persistent' });
const CONTENT = Object.freeze({ button: 'Add new', menu: MENU, menuOpen: true, search: 'persistent' });


/********************************************************************
One state of the member.

@param {String} label - The state's label
@param {String} size  - The toolbar's size, or undefined

@return {Object} - The state
*********************************************************************/
function action (label, size) {

  // Return the state of the first action in an open menu
  return memberState(label, { children: MENU[0] }, toolbarTable(size, CONTENT, null),
    [['TableToolbar', size === undefined ? {} : { size: size }], ['TableToolbarContent', AROUND], ['TableToolbarMenu', { actions: MENU.slice(1), open: true }]], OPEN_FRAME);

}

export default Object.freeze([
  action('default'),
  action('sm', 'sm')
]);
