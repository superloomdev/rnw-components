// Info: TableRow member. Every sample state under every template: a row of
// its cells at least the row height of the table's size, its rule below in
// `border.width_01`; selected, `color.data_table_row_container_selected`
// with its cells' labels in `color.data_table_cell_label_hover`.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-row.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, paint, renderState, sizeToken, tableOf } from './data-table-shared.js';

afterEach(cleanup);

describe('TableRow: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the row comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableRow', state);
        const row = container.querySelector('[data-part="rowGroup"] > [data-part="row"]');
        assert.equal(row.getAttribute('role'), 'row');
        assert.equal(row.style.minHeight, px(sizeToken(tableOf(state).size)));
        const selected = state.props.isSelected === true;
        assert.equal(paint(row.style.backgroundColor), selected ? color('backgroundColor', 'data_table_row_container_selected') : 'transparent');
        const cells = Array.from(row.querySelectorAll('[data-part="cell"]'));
        assert.equal(cells.length, 3);
        assert.equal(cells[0].style.borderBottomWidth, px('border.width_01'));
        assert.equal(cells[0].querySelector('[data-part="label"]').style.color, color('color', selected ? 'data_table_cell_label_hover' : 'data_table_cell_label'));
      });
    }
  }

});
