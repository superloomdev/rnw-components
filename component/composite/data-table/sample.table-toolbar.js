// Info: TableToolbar sample states for the showcase, the browser gates and
// the docs. `requires_parent`: it mounts in a DataTable (its container).
// Mirrors `recipes/probe/TableToolbar.mount.js`: the toolbar with its
// content at lg, sm and xs (xs without the search, whose field keeps
// `sm`), and with its batch bar shown. The shared toolbar data every
// toolbar member's states draw lives here, with the state builder that
// gives the reference the same data.

import { CONTAINER } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });

export const MENU = Object.freeze(['Export', 'Archive', 'Refresh']);
export const CONTENT = Object.freeze({ button: 'Add new', menu: MENU, search: 'persistent' });
export const BATCH_ACTIONS = Object.freeze([
  Object.freeze({ icon: 'trash', label: 'Delete' }),
  Object.freeze({ icon: 'save', label: 'Save' }),
  Object.freeze({ icon: 'download', label: 'Download' })
]);
// The open menu's panel reaches below the toolbar
export const OPEN_FRAME = Object.freeze({ height: 220 });


/********************************************************************
The batch bar's props for a count of selected rows.

@param {Number}  selected  - The selected rows
@param {Boolean} selectAll - The select-all button shows
@param {Array}   actions   - The data's actions

@return {Object} - TableBatchActions' props
*********************************************************************/
export function batchProps (selected, selectAll, actions) {

  // Return the properties of a batch bar that shows
  return Object.freeze(Object.assign({ actions: actions, shouldShowBatchActions: true, totalCount: 3, totalSelected: selected }, selectAll ? { onSelectAll: function () {} } : {}));

}


/********************************************************************
The reference's toolbar data for a state.

@param {String} size    - The toolbar's size, or undefined
@param {Object} content - TableToolbarContent's props, or null
@param {Object} batch   - The batch `{ selected, selectAll }`, or null

@return {Object} - The table data `{ toolbar }`
*********************************************************************/
export function toolbarTable (size, content, batch) {

  // Return the upstream table with its toolbar
  return Object.freeze({
    toolbar: Object.freeze({
      batch: batch === null ? null : Object.freeze({ actions: BATCH_ACTIONS, selectAll: batch.selectAll === true, totalCount: 3, totalSelected: batch.selected }),
      content: content,
      size: size
    })
  });

}


/********************************************************************
One frozen state of a toolbar member.

@param {String} label    - The state's label
@param {Object} props    - Its props
@param {Object} table    - The reference's table data
@param {Array}  wrappers - The wrappers inside its container
@param {Object} frame    - Its cell's stage, or undefined

@return {Object} - The state
*********************************************************************/
export function memberState (label, props, table, wrappers, frame) {

  // Return the state with its upstream table, its wrappers and its frame
  return Object.freeze(Object.assign({
    label: label,
    props: Object.freeze(props),
    referenceProps: Object.freeze({ table: table }),
    wrappers: Object.freeze([CONTAINER].concat(wrappers.map(function (wrapper) {
      // Return the wrapper with its properties
      return Object.freeze({ component: wrapper[0], props: Object.freeze(wrapper[1]), reference: false });
    })))
  }, frame === undefined ? {} : { frame: frame }));

}

const XS_CONTENT = Object.freeze({ button: 'Add new', menu: MENU });

export default Object.freeze([
  memberState('default', { content: CONTENT }, toolbarTable(undefined, CONTENT, null), []),
  memberState('sm', { content: CONTENT, size: 'sm' }, toolbarTable('sm', CONTENT, null), []),
  memberState('xs', { content: XS_CONTENT, size: 'xs' }, toolbarTable('xs', XS_CONTENT, null), []),
  memberState('batch', { batch: batchProps(2, false, BATCH_ACTIONS), content: CONTENT }, toolbarTable(undefined, CONTENT, { selected: 2 }), [])
]);
