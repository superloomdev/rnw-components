// Info: TableToolbarMenu sample states for the showcase, the browser gates
// and the docs. `requires_parent`: it mounts in a TableToolbarContent after
// the search. Mirrors `recipes/probe/TableToolbarMenu.mount.js`: the
// trigger at lg (hover and focus are the reference's targets) and sm, and
// its panel open (a taller stage).

import { MENU, OPEN_FRAME, memberState, toolbarTable } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });

const AROUND = Object.freeze({ button: 'Add new', search: 'persistent' });


/********************************************************************
One state of the member.

@param {String} label  - The state's label
@param {Object} props  - Its props
@param {String} size   - The toolbar's size, or undefined
@param {Object} frame  - Its cell's stage, or undefined

@return {Object} - The state
*********************************************************************/
function menu (label, props, size, frame) {

  // Build the content of the toolbar with this menu
  const content = Object.freeze({ button: 'Add new', menu: MENU, menuOpen: props.open === true, search: 'persistent' });

  // Return the state of the menu in its toolbar
  return memberState(label, Object.assign({ actions: MENU }, props), toolbarTable(size, content, null), [['TableToolbar', size === undefined ? {} : { size: size }], ['TableToolbarContent', AROUND]], frame);

}

export default Object.freeze([
  menu('default', {}),
  menu('sm', {}, 'sm'),
  menu('open', { open: true }, undefined, OPEN_FRAME)
]);
