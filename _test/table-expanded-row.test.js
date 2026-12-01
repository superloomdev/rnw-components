// Info: TableExpandedRow member. Every sample state under every template:
// one cell across the table under its expanded parent,
// `control.data_table_expanded_padding_start` from its start, its content
// `control.data_table_expanded_padding_top` over
// `control.data_table_expanded_padding_bottom`, its rule in
// `color.data_table_expand_border`; under a selected parent the hover fill
// and a rule above in `color.data_table_row_border_selected`; the block
// space of the table's size.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-expanded-row.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, paint, renderState, tableOf } from './data-table-shared.js';

afterEach(cleanup);

describe('TableExpandedRow: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the child row comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableExpandedRow', state);
        const rows = container.querySelectorAll('[data-part="childRow"]');
        assert.equal(rows.length, 1);
        const cell = rows[0].querySelector('[data-part="childCell"]');
        const selection = tableOf(state).selection !== undefined;
        assert.equal(cell.style.paddingLeft, px(selection ? 'control.data_table_expanded_padding_start_selection' : 'control.data_table_expanded_padding_start'), 'the start under a selection column');
        assert.equal(paint(cell.style.borderBottomColor), color('borderBottomColor', 'data_table_expand_border'));
        const content = cell.querySelector('[data-part="childContent"]');
        assert.equal(content.style.paddingTop, px('control.data_table_expanded_padding_top'));
        assert.equal(content.style.paddingBottom, px('control.data_table_expanded_padding_bottom'));
        const selected = state.wrappers[state.wrappers.length - 1].props.rows[0].isSelected === true;
        assert.equal(paint(cell.style.backgroundColor), selected ? color('backgroundColor', 'data_table_row_container_hover') : 'transparent');
        const size = tableOf(state).size === undefined ? 'lg' : tableOf(state).size;
        assert.equal(cell.style.paddingTop, size === 'xl' ? px('control.data_table_cell_padding_block_xl') : size === 'xs' ? px('control.data_table_cell_padding_block_xs') : '0px', 'the size\'s block space');
        assert.equal(cell.querySelector('[data-part="label"]').textContent, 'Routes traffic to three servers');
      });
    }
  }

});
