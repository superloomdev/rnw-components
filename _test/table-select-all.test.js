// Info: TableSelectAll member. Every sample state under every template: a
// head cell of the selection column on the head's fill, as wide as the
// column, its paddings by size and after the expand cell (and the next
// head cell's start 8), and its checkbox named, checked or mixed as the
// rows are; a press calls onSelect with the next value.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import SAMPLE from '../component/composite/data-table/sample.table-select-all.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, tableOf } from './data-table-shared.js';

afterEach(cleanup);

const TOP = Object.freeze({ lg: null, md: 'control.data_table_checkbox_padding_block', sm: 'control.data_table_checkbox_padding_block', xl: 'control.data_table_checkbox_padding_top_xl', xs: null });

describe('TableSelectAll: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the head checkbox comes from the theme', async function () {
        const { color, container, px, t } = await renderState(template, 'TableSelectAll', state);
        const table = tableOf(state);
        const size = table.size === undefined ? 'lg' : table.size;
        const expand = table.expandable === true;
        const cell = container.querySelector('[data-part="selectAll"]');
        assert.equal(cell.getAttribute('role'), 'columnheader');
        assert.equal(cell.style.width, px('control.data_table_checkbox_column'));
        assert.equal(cell.style.backgroundColor, color('backgroundColor', 'data_table_head_container'));
        assert.equal(cell.style.paddingLeft, px(expand ? 'control.data_table_checkbox_padding_inline_expand' : 'control.data_table_checkbox_padding_start'), 'the start, 6 after the expand cell');
        assert.equal(cell.style.paddingRight, px(expand ? 'control.data_table_checkbox_padding_inline_expand' : 'control.data_table_checkbox_padding_end'));
        assert.equal(cell.style.paddingTop, TOP[size] === null ? '0px' : px(TOP[size]), 'the size\'s block space');
        assert.equal(cell.style.justifyContent, size === 'xl' ? 'flex-start' : 'center');
        const label = cell.querySelector('[data-part="selectLabel"]');
        assert.equal(label.style.minHeight, size === 'xs' ? (t['size.size_xsmall'] - t['border.width_01']) + 'px' : px('control.data_table_checkbox_label_height'));
        const box = cell.querySelector('[role="checkbox"]');
        assert.equal(box.getAttribute('aria-label'), 'Select all rows in the table');
        let checked = 'false';
        if (state.props.indeterminate === true) {
          checked = 'mixed';
        } else if (state.props.checked === true) {
          checked = 'true';
        }
        assert.equal(box.getAttribute('aria-checked'), checked);
        const next = Array.from(container.querySelectorAll('[data-part="headCell"]'))[0];
        assert.equal(next.style.paddingLeft, px(expand ? 'control.data_table_expand_padding_start' : 'control.data_table_cell_padding_inline'), 'the next head cell starts 8 after the expand and selection cells');
      });
    }
  }

});

describe('TableSelectAll: a press calls onSelect with the next value', function () {

  test('carbon / default', async function () {
    const values = [];
    const state = Object.assign({}, SAMPLE[0], { props: Object.assign({}, SAMPLE[0].props, { onSelect: function (next) {
      values.push(next);
    } }) });
    const { container } = await renderState('carbon', 'TableSelectAll', state);
    await act(async function () {
      container.querySelector('[data-part="selectAll"] [role="checkbox"]').click();
    });
    assert.equal(values.join(','), 'true');
  });

});
