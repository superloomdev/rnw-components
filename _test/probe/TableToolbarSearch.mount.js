// Info: Upstream mount for the TableToolbarSearch probe (Plan 0162 U9): the toolbar's search (`action/_data-table-action.scss:70-197,290-327`) persistent, expandable closed and open, hovered, small.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['toolbar', 'toolbarExpandable', 'toolbarExpanded', 'toolbarSearchHover', 'toolbarSm']);

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: Object.freeze(NAMES.reduce(function (out, name) {
    out[name] = TABLE_STATES[name];
    return out;
  }, {})),
  target: FIRST_ROW,
  interactions: Object.freeze([]),
  parts: TABLE_PARTS,
  mount: table,
  cells: Object.freeze([
    { part: 'toolbarSearch', prop: 'height', cell: 'size.size_large', state: 'toolbar' },
    { part: 'toolbarSearchInput', prop: 'backgroundColor', cell: 'color.data_table_search_container', state: 'toolbar' },
    { part: 'toolbarSearchInput', prop: 'paddingLeft', cell: 'size.size_large', state: 'toolbar' },
    { part: 'toolbarSearch', prop: 'width', cell: 'size.size_large', state: 'toolbarExpandable' },
    { part: 'toolbarSearchInput', prop: 'opacity', cell: 'color.data_table_search_container', state: 'toolbarExpandable', read: true },
    { part: 'toolbarSearchInput', prop: 'paddingLeft', cell: 'size.size_large', state: 'toolbarExpanded' },
    { part: 'toolbarSearch', prop: 'backgroundColor', cell: 'color.data_table_search_container_hover', state: 'toolbarSearchHover', interaction: 'hover' },
    { part: 'toolbarSearch', prop: 'height', cell: 'size.size_small', state: 'toolbarSm' }
  ])
});
