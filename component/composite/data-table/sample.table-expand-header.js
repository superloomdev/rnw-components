// Info: TableExpandHeader sample states for the showcase, the browser gates and the
// docs. `requires_parent`: it mounts first in the head
// row of an expandable Table. Mirrors `recipes/probe/TableExpandHeader.mount.js`:
// blank, with the expand-all toggle collapsed and expanded, at xs, md and xl.

import { COLUMNS, CONTAINER, rowsWith } from './sample.table.js';

export const FRAME = Object.freeze({ width: 800 });


/********************************************************************
One frozen state: the expand column's head cell of a table with these props.

@param {String} label     - The state's label
@param {Object} props     - Its props
@param {Object} table     - The table it draws in (the reference's data)
@param {Array}  wrappers  - The wrappers inside its container

@return {Object} - The state
*********************************************************************/
function state (label, props, table, wrappers) {

  // Return the state with its upstream table and its wrappers
  return Object.freeze({
    label: label,
    props: Object.freeze(props),
    referenceProps: Object.freeze({ table: Object.freeze(table) }),
    wrappers: Object.freeze([CONTAINER].concat(wrappers.map(function (wrapper) {
      // Return the wrapper with its properties
      return Object.freeze({ component: wrapper[0], props: Object.freeze(wrapper[1]), reference: false });
    })))
  });

}

const COLLAPSED = rowsWith({ 'row-0': { isExpanded: false }, 'row-1': { isExpanded: false }, 'row-2': { isExpanded: false } });


/********************************************************************
One state of the member.

@param {String} label - The state's label

@return {Object} - The state
*********************************************************************/
function expandHeader (label, props, table) {

  // Return the state of an expand header in its head row
  return state(label, props, Object.assign({ columns: COLUMNS, expandable: true, expandToggle: props.enableToggle === true, expandedAll: props.isExpanded === true, rows: COLLAPSED }, table),
    [['Table', Object.assign({ rows: COLLAPSED }, table)], ['TableHead', {}], ['TableRow', { cells: COLUMNS }]]);

}

const TOGGLE = Object.freeze({ accessibilityLabel: 'Expand all rows', enableToggle: true });

export default Object.freeze([
  expandHeader('default', {}, {}),
  expandHeader('toggle', TOGGLE, {}),
  expandHeader('toggleExpanded', Object.assign({ isExpanded: true }, TOGGLE), {}),
  expandHeader('xs', TOGGLE, { size: 'xs' }),
  expandHeader('md', TOGGLE, { size: 'md' }),
  expandHeader('xl', TOGGLE, { size: 'xl' })
]);
