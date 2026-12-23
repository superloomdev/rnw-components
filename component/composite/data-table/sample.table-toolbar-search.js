// Info: TableToolbarSearch sample states for the showcase, the browser
// gates and the docs. `requires_parent`: it mounts first in a
// TableToolbarContent. Mirrors `recipes/probe/TableToolbarSearch.mount.js`:
// persistent at lg and sm, expandable closed (hover is the reference's
// target) and open from the start.

import { MENU, memberState, toolbarTable } from './sample.table-toolbar.js';

export const FRAME = Object.freeze({ width: 800 });

const REST = Object.freeze({ button: 'Add new', menu: MENU });


/********************************************************************
One state of the member.

@param {String} label  - The state's label
@param {Object} props  - Its props
@param {String} size   - The toolbar's size, or undefined

@return {Object} - The state
*********************************************************************/
function search (label, props, size) {

  // Build the content of the toolbar with this search
  const content = Object.freeze(Object.assign({ search: props.persistent === true ? 'persistent' : 'expandable', searchExpanded: props.defaultExpanded === true }, REST));

  // Return the state of the search in its toolbar
  return memberState(label, props, toolbarTable(size, content, null), [['TableToolbar', size === undefined ? {} : { size: size }], ['TableToolbarContent', REST]]);

}

export default Object.freeze([
  search('default', { persistent: true }),
  search('sm', { persistent: true }, 'sm'),
  search('expandable', {}),
  search('expanded', { defaultExpanded: true })
]);
