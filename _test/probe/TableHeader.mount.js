// Info: Upstream mount for the TableHeader probe (Plan 0162 U9): a plain head cell (`_data-table.scss:239-253`) at every size, and the sortable form (`sort/_data-table-sort.scss`) at rest, hovered, focused, sorted up and down, small and extra large.
// The table is drawn whole (`data-table-shell.js`).

import { BODY_WIDTH, FIRST_ROW, TABLE_PARTS, TABLE_STATES, table } from './data-table-shell.js';

const NAMES = Object.freeze(['default', 'xs', 'sm', 'xl', 'sortable', 'sortHover', 'sortFocus', 'sortAscending', 'sortDescending', 'sortableSm', 'sortableXl']);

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
    { part: 'headers', index: 0, prop: 'backgroundColor', cell: 'color.data_table_head_container' },
    { part: 'headers', index: 0, prop: 'color', cell: 'color.data_table_head_label' },
    { part: 'headers', index: 0, prop: 'type', cell: 'type.data_table_head' },
    { part: 'headers', index: 0, prop: 'paddingLeft', cell: 'control.data_table_cell_padding_inline' },
    { part: 'headers', index: 1, prop: 'paddingRight', cell: 'control.data_table_cell_padding_inline' },
    { part: 'headers', index: 0, prop: 'paddingLeft', cell: 'control.data_table_sort_padding', state: 'sortable', read: true },
    { part: 'sorts', index: 0, prop: 'backgroundColor', cell: 'color.data_table_head_container', state: 'sortable' },
    { part: 'sorts', index: 0, prop: 'paddingLeft', cell: 'control.data_table_cell_padding_inline', state: 'sortable' },
    { part: 'sorts', index: 0, prop: 'color', cell: 'color.data_table_head_label', state: 'sortable' },
    { part: 'sorts', index: 0, prop: 'height', cell: 'size.size_large', state: 'sortable' },
    { part: 'sortIconsUnsorted', index: 0, prop: 'opacity', cell: 'color.data_table_sort_icon', state: 'sortable', read: true },
    { part: 'sortIconsUnsorted', index: 0, prop: 'fill', cell: 'color.data_table_sort_icon', state: 'sortHover' },
    { part: 'sortIconsUnsorted', index: 0, prop: 'width', cell: 'control.data_table_sort_icon_size', state: 'sortHover' },
    { part: 'sortIconsUnsorted', index: 0, prop: 'marginLeft', cell: 'control.data_table_sort_icon_gap', state: 'sortHover' },
    { part: 'sortIconsUnsorted', index: 0, prop: 'marginRight', cell: 'control.data_table_sort_icon_gap', state: 'sortHover' },
    { part: 'sorts', index: 0, prop: 'backgroundColor', cell: 'color.data_table_sort_container_hover', state: 'sortHover', interaction: 'hover' },
    { part: 'sorts', index: 0, prop: 'outlineColor', cell: 'color.focus', state: 'sortFocus', interaction: 'focus' },
    { part: 'sorts', index: 0, prop: 'outlineWidth', cell: 'border.width_02', state: 'sortFocus', interaction: 'focus' },
    { part: 'sorts', index: 0, prop: 'outlineOffset', cell: 'border.width_02', state: 'sortFocus', interaction: 'focus', read: true },
    { part: 'sorts', index: 0, prop: 'backgroundColor', cell: 'color.data_table_sort_container_active', state: 'sortAscending' },
    { part: 'sortIcons', index: 0, prop: 'fill', cell: 'color.data_table_sort_icon', state: 'sortAscending' },
    { part: 'sortIcons', index: 0, prop: 'transform', cell: 'color.data_table_sort_icon', state: 'sortDescending', read: true },
    { part: 'sorts', index: 0, prop: 'height', cell: 'size.size_small', state: 'sortableSm' },
    { part: 'sorts', index: 0, prop: 'height', cell: 'size.size_xlarge', state: 'sortableXl' },
    { part: 'sortIcons', index: 0, prop: 'marginTop', cell: 'control.data_table_sort_icon_top_xl', state: 'sortableXl' },
    { part: 'headerLabels', index: 0, prop: 'paddingTop', cell: 'control.data_table_head_padding_block_xs', state: 'xs' },
    { part: 'headerLabels', index: 0, prop: 'paddingTop', cell: 'control.data_table_head_padding_block_sm', state: 'sm' },
    { part: 'headerLabels', index: 0, prop: 'paddingTop', cell: 'control.data_table_head_padding_block_xl', state: 'xl' }
  ])
});
