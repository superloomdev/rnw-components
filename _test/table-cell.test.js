// Info: TableCell member. Every sample state under every template: its
// text in `color.data_table_cell_label`, `control.data_table_cell_padding_inline`
// in from each side, the block paddings of the table's size (none at lg)
// with its text in the middle, at the top at xl.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-cell.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, tableOf } from './data-table-shared.js';

afterEach(cleanup);

const BLOCK = Object.freeze({
  lg: [null, null],
  md: ['control.data_table_cell_padding_top_sm', 'control.data_table_cell_padding_bottom_sm'],
  sm: ['control.data_table_cell_padding_top_sm', 'control.data_table_cell_padding_bottom_sm'],
  xl: ['control.data_table_cell_padding_block_xl', 'control.data_table_cell_padding_block_xl'],
  xs: ['control.data_table_cell_padding_block_xs', 'control.data_table_cell_padding_block_xs']
});

describe('TableCell: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the cell comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableCell', state);
        const size = tableOf(state).size === undefined ? 'lg' : tableOf(state).size;
        const cell = container.querySelector('[data-part="cell"]');
        assert.equal(cell.getAttribute('role'), 'cell');
        assert.equal(cell.style.paddingLeft, px('control.data_table_cell_padding_inline'));
        assert.equal(cell.style.paddingRight, px('control.data_table_cell_padding_inline'));
        assert.equal(cell.style.paddingTop, BLOCK[size][0] === null ? '0px' : px(BLOCK[size][0]));
        assert.equal(cell.style.paddingBottom, BLOCK[size][1] === null ? '0px' : px(BLOCK[size][1]));
        assert.equal(cell.style.justifyContent, size === 'xl' ? 'flex-start' : 'center');
        const label = cell.querySelector('[data-part="label"]');
        assert.equal(label.textContent, 'Gateway');
        assert.equal(label.style.color, color('color', 'data_table_cell_label'));
      });
    }
  }

});
