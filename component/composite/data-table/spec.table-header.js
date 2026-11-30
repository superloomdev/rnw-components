// Info: TableHeader spec sheet: metric name to token rule.

import { BLOCK_SPEC, SIZE_SPEC } from './data-table-layout.js';

export default Object.freeze(Object.assign({
  focusWidth: 'border.width_02',
  iconGap: 'control.data_table_sort_icon_gap',
  iconSize: 'control.data_table_sort_icon_size',
  iconTopXl: 'control.data_table_sort_icon_top_xl',
  expandPaddingStart: 'control.data_table_expand_padding_start',
  paddingInline: 'control.data_table_cell_padding_inline',
  ruleWidth: 'border.width_01'
}, BLOCK_SPEC, SIZE_SPEC));
