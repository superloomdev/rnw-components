// Info: TableHead member. Every sample state under every template: the head
// row group on `color.data_table_head_container`, one head row of a head
// cell per column at least the row height of the table's size.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-head.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken, tableOf } from './data-table-shared.js';

afterEach(cleanup);

describe('TableHead: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the head comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableHead', state);
        const head = container.querySelector('[data-part="head"]');
        assert.equal(head.getAttribute('role'), 'rowgroup');
        assert.equal(head.style.backgroundColor, color('backgroundColor', 'data_table_head_container'));
        assert.equal(head.querySelectorAll('[data-part="headCell"]').length, 3);
        assert.equal(head.querySelector('[data-part="headRow"]').style.minHeight, px(sizeToken(tableOf(state).size)));
      });
    }
  }

});
