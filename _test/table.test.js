// Info: Table member. Every sample state under every template: one table
// in a horizontal scroller, its head row and body rows at least the row
// height of its size (`size.*`), every second body row in
// `color.data_table_zebra_container` with `useZebraStyles`, every head
// cell a sort button with `isSortable`.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, paint, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('Table: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the table comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'Table', state);
        assert.equal(container.querySelectorAll('[role="table"]').length, 1);
        assert.equal(container.querySelector('[data-part="content"]') !== null, true, 'the scroller');
        const height = px(sizeToken(state.props.size));
        assert.equal(container.querySelector('[data-part="headRow"]').style.minHeight, height);
        const rows = Array.from(container.querySelectorAll('[data-part="rowGroup"] > [data-part="row"]'));
        assert.equal(rows.length, 3);
        assert.equal(rows[0].style.minHeight, height);
        assert.equal(paint(rows[1].style.backgroundColor), state.props.useZebraStyles === true ? color('backgroundColor', 'data_table_zebra_container') : 'transparent');
        assert.equal(paint(rows[0].style.backgroundColor), 'transparent');
        assert.equal(container.querySelectorAll('[data-part="sort"]').length, state.props.isSortable === true ? 3 : 0);
      });
    }
  }

});
