// Info: Upstream mount for the StructuredListWrapper probe (Plan 0162 U7),
// which also reads the cells every member draws. One state per outcome of
// the list's rules (`structured-list/_structured-list.scss`): the plain,
// condensed and flush paddings (`:40-69`); the table's two width
// distributions, content that fits the room and content that wraps, with
// and without a held `noWrap` column (`:183-185`); selection with its
// trailing checkmark, nothing / one row selected, condensed, and flush
// ignored under selection (`StructuredList.js` Wrapper `isFlush &&
// !selection`); the radio marker column (`:275-281`); hover and focus on a
// selection row (`:95-112`, `:26-28`).

import { BODY_WIDTH, INTERACTIONS, LIST_PARTS, LIST_STATES, TARGET, list } from './structured-list-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  states: LIST_STATES,
  target: TARGET,
  interactions: INTERACTIONS,
  parts: LIST_PARTS,
  mount: list,
  cells: Object.freeze([
    { part: 'rows', index: 0, prop: 'borderTopColor', cell: 'color.structured_list_border' },
    { part: 'rows', index: 1, prop: 'borderBottomColor', cell: 'color.structured_list_border' },
    { part: 'rows', index: 0, prop: 'borderTopWidth', cell: 'border.width_01' },
    { part: 'headRow', prop: 'borderTopWidth', cell: 'border.width_01', read: true },
    { part: 'headCells', index: 0, prop: 'type', cell: 'type.structured_list_head' },
    { part: 'headCells', index: 0, prop: 'color', cell: 'color.structured_list_head_label' },
    { part: 'headCells', index: 0, prop: 'paddingTop', cell: 'control.structured_list_head_padding_top' },
    { part: 'headCells', index: 0, prop: 'paddingBottom', cell: 'control.structured_list_head_padding_bottom' },
    { part: 'headCells', index: 0, prop: 'paddingLeft', cell: 'control.structured_list_padding_start' },
    { part: 'headCells', index: 1, prop: 'paddingLeft', cell: 'control.structured_list_padding_inline' },
    { part: 'headCells', index: 1, prop: 'paddingRight', cell: 'control.structured_list_padding_inline' },
    { part: 'headCells', index: 0, prop: 'minHeight', cell: 'control.structured_list_head_height', read: true },
    { part: 'cells', index: 0, prop: 'type', cell: 'type.structured_list_cell' },
    { part: 'cells', index: 0, prop: 'color', cell: 'color.structured_list_cell_label' },
    { part: 'cells', index: 0, prop: 'paddingTop', cell: 'control.structured_list_cell_padding_top' },
    { part: 'cells', index: 0, prop: 'paddingBottom', cell: 'control.structured_list_cell_padding_bottom' },
    { part: 'cells', index: 0, prop: 'paddingLeft', cell: 'control.structured_list_padding_start' },
    { part: 'cells', index: 1, prop: 'paddingLeft', cell: 'control.structured_list_padding_inline' },
    { part: 'cells', index: 1, prop: 'maxWidth', cell: 'control.structured_list_cell_max_width', read: true },
    { part: 'cells', index: 1, prop: 'paddingTop', cell: 'control.structured_list_padding_condensed', state: 'condensed' },
    { part: 'cells', index: 1, prop: 'paddingLeft', cell: 'control.structured_list_padding_condensed', state: 'condensed' },
    { part: 'cells', index: 0, prop: 'paddingLeft', cell: 'control.structured_list_padding_start', state: 'condensed' },
    { part: 'cells', index: 0, prop: 'paddingLeft', cell: 'control.structured_list_flush_padding_start', state: 'flush' },
    { part: 'cells', index: 1, prop: 'paddingRight', cell: 'control.structured_list_flush_padding_end', state: 'flush' },
    { part: 'cells', index: 1, prop: 'paddingLeft', cell: 'control.structured_list_selection_padding_inline', state: 'selection' },
    { part: 'cells', index: 1, prop: 'paddingRight', cell: 'control.structured_list_selection_padding_inline', state: 'selection' },
    { part: 'cells', index: 3, prop: 'paddingLeft', cell: 'control.structured_list_check_padding_start', state: 'selection' },
    { part: 'cells', index: 3, prop: 'paddingRight', cell: 'control.structured_list_selection_padding_inline', state: 'selection' },
    { part: 'cells', index: 0, prop: 'paddingLeft', cell: 'control.structured_list_padding_start', state: 'selectionFlush' },
    { part: 'checks', index: 0, prop: 'fill', cell: 'color.structured_list_check_unchecked', state: 'selection', read: true },
    { part: 'checks', index: 2, prop: 'fill', cell: 'color.structured_list_check', state: 'selected' },
    { part: 'checkPaths', index: 4, prop: 'fill', cell: 'color.structured_list_check', state: 'selected', read: true },
    { part: 'checks', index: 0, prop: 'marginTop', cell: 'control.structured_list_icon_top', state: 'selection' },
    { part: 'rows', index: 2, prop: 'backgroundColor', cell: 'color.structured_list_row_container_selected', state: 'selected' },
    { part: 'rows', index: 2, prop: 'borderTopColor', cell: 'color.structured_list_row_container_selected', state: 'selected' },
    { part: 'rows', index: 3, prop: 'borderTopColor', cell: 'color.structured_list_row_container_selected', state: 'selected' },
    { part: 'cells', index: 8, prop: 'color', cell: 'color.structured_list_cell_label_selected', state: 'selected' },
    { part: 'rows', index: 0, prop: 'backgroundColor', cell: 'color.structured_list_row_container_hover', state: 'selection', interaction: 'hover' },
    { part: 'rows', index: 1, prop: 'borderTopColor', cell: 'color.structured_list_row_container_hover', state: 'selection', interaction: 'hover' },
    { part: 'cells', index: 0, prop: 'color', cell: 'color.structured_list_cell_label_selected', state: 'selection', interaction: 'hover' },
    { part: 'rows', index: 0, prop: 'outlineStyle', cell: 'color.focus', state: 'selectionFocus', interaction: 'focus', read: true },
    { part: 'rows', index: 0, prop: 'outlineColor', cell: 'color.focus', state: 'radioFocus', interaction: 'focus' },
    { part: 'rows', index: 0, prop: 'outlineWidth', cell: 'border.width_02', state: 'radioFocus', interaction: 'focus' },
    { part: 'rows', index: 0, prop: 'outlineOffset', cell: 'border.width_02', state: 'radioFocus', interaction: 'focus', read: true },
    { part: 'rows', index: 2, prop: 'backgroundColor', cell: 'color.structured_list_row_container_selected', state: 'selectedHover', interaction: 'hover' },
    { part: 'rows', index: 3, prop: 'borderBottomColor', cell: 'color.structured_list_row_container_selected', state: 'selectedLast' },
    { part: 'cells', index: 1, prop: 'width', cell: 'control.structured_list_cell_max_width', state: 'twoColumns', read: true },
    { part: 'radios', index: 0, prop: 'fill', cell: 'color.structured_list_cell_label', state: 'radio', read: true },
    { part: 'radios', index: 0, prop: 'marginTop', cell: 'control.structured_list_icon_top', state: 'radio' },
    { part: 'cells', index: 0, prop: 'paddingRight', cell: 'control.structured_list_radio_padding_end', state: 'radio', read: true },
    { part: 'cells', index: 0, prop: 'paddingLeft', cell: 'control.structured_list_padding_start', state: 'radio' },
    { part: 'headCells', index: 0, prop: 'paddingRight', cell: 'control.structured_list_selection_padding_inline', state: 'radio' }
  ])
});
