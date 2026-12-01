// Info: TableHeader member. Every sample state under every template: a
// plain head cell's label in `color.data_table_head_label` with the head
// label paddings of its size; sortable, one sort button in
// `color.data_table_head_container` (`color.data_table_sort_container_active`
// while it sorts), `control.data_table_cell_padding_inline` from its
// start, `aria-sort` on the cell, the up arrow while it sorts (turned for
// descending) and the hidden two-way arrow while it does not.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-header.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, tableOf } from './data-table-shared.js';

afterEach(cleanup);

const LABEL_PADDING = Object.freeze({ lg: null, sm: 'control.data_table_head_padding_block_sm', xl: 'control.data_table_head_padding_block_xl', xs: 'control.data_table_head_padding_block_xs' });

describe('TableHeader: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the head cell comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableHeader', state);
        const table = tableOf(state);
        const cell = container.querySelector('[data-part="headCell"]');
        assert.equal(cell.getAttribute('role'), 'columnheader');
        const label = cell.querySelector('[data-part="label"]');
        assert.equal(label.textContent, 'Name');
        assert.equal(label.style.color, color('color', 'data_table_head_label'));
        const token = LABEL_PADDING[table.size === undefined ? 'lg' : table.size];
        assert.equal(cell.querySelector('[data-part="headerLabel"]').style.paddingTop, token === null ? '0px' : px(token));
        const sort = cell.querySelector('[data-part="sort"]');
        assert.equal(sort !== null, table.isSortable === true, 'a sort button only when sortable');
        if (sort === null) {
          assert.equal(cell.style.paddingLeft, px('control.data_table_cell_padding_inline'));
          return;
        }
        const sorted = state.props.isSortHeader === true;
        assert.equal(cell.getAttribute('aria-sort'), sorted ? (state.props.sortDirection === 'DESC' ? 'descending' : 'ascending') : 'none');
        assert.equal(sort.style.backgroundColor, color('backgroundColor', sorted ? 'data_table_sort_container_active' : 'data_table_head_container'));
        assert.equal(sort.style.paddingLeft, px('control.data_table_cell_padding_inline'));
        assert.equal(label.style.letterSpacing, '0px', 'a sort button\'s label is not tracked');
        const arrow = cell.querySelector(sorted ? '[data-part="sortIcon"]' : '[data-part="sortIconUnsorted"]');
        assert.equal(arrow !== null, true, 'the arrow of its state');
        assert.equal(arrow.style.opacity, sorted ? '1' : '0');
        assert.equal(arrow.style.transform.indexOf('180deg') !== -1, state.props.sortDirection === 'DESC', 'turned only for descending');
        assert.equal(arrow.style.marginLeft, px('control.data_table_sort_icon_gap'));
      });
    }
  }

});
