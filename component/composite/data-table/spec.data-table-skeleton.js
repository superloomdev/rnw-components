// Info: DataTableSkeleton spec sheet: metric name to token rule.

import { BLOCK_SPEC, SIZE_SPEC } from './data-table-layout.js';

export default Object.freeze(Object.assign({
  barHeight: 'control.data_table_skeleton_bar_height',
  barWidth: 'control.data_table_skeleton_bar_width',
  buttonWidth: 'control.button_skeleton_width',
  descriptionGap: 'control.data_table_skeleton_description_gap',
  descriptionWidth: 'control.data_table_skeleton_description_width',
  headerPaddingBottom: 'control.data_table_header_padding_bottom',
  headerPaddingInline: 'control.data_table_header_padding_inline',
  headerPaddingTop: 'control.data_table_header_padding_top',
  paddingInline: 'control.data_table_cell_padding_inline',
  paddingTop: 'control.data_table_container_padding_top',
  ruleWidth: 'border.width_01',
  titleHeight: 'control.data_table_skeleton_title_height',
  titleWidth: 'control.data_table_skeleton_title_width',
  toolbarHeight: 'size.size_large'
}, SIZE_SPEC, BLOCK_SPEC));
