// Info: TableSelectRow member. Every sample state under every template: a
// body cell of the selection column, as wide as the checkbox or the radio
// column, its paddings by size and after the expand cell, the row's rules
// (none under it while its row is expanded), its control named and checked
// as the row is; the table's selection column moves the next cell's start
// to 8 after the expand cell.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import SAMPLE from '../component/composite/data-table/sample.table-select-row.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, paint, renderState, tableOf } from './data-table-shared.js';

afterEach(cleanup);

describe('TableSelectRow: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the selection cell comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableSelectRow', state);
        const table = tableOf(state);
        const size = table.size === undefined ? 'lg' : table.size;
        const radio = state.props.radio === true;
        const expand = table.expandable === true;
        const expanded = state.wrappers[state.wrappers.length - 1].props.isExpanded === true;
        const cell = container.querySelector('[data-part="selectCell"]');
        assert.equal(cell.getAttribute('role'), 'cell');
        assert.equal(cell.style.width, px(radio ? 'control.data_table_radio_column' : 'control.data_table_checkbox_column'), 'the checkbox or the radio column');
        assert.equal(cell.style.paddingLeft, px(expand ? 'control.data_table_checkbox_padding_inline_expand' : 'control.data_table_checkbox_padding_start'));
        let top = '0px';
        if (size === 'sm' || size === 'md') {
          top = px('control.data_table_checkbox_padding_block');
        } else if (size === 'xl') {
          top = px(radio ? 'control.data_table_radio_padding_top_xl' : 'control.data_table_checkbox_padding_top_xl');
        }
        assert.equal(cell.style.paddingTop, top);
        const checked = state.props.checked === true;
        let rule = color('borderBottomColor', 'data_table_border');
        if (expanded) {
          rule = 'transparent';
        } else if (checked) {
          rule = color('borderBottomColor', 'data_table_row_container_selected');
        }
        assert.equal(paint(cell.style.borderBottomColor), rule, 'the row\'s rule, none while expanded');
        const control = cell.querySelector(radio ? '[role="radio"]' : '[role="checkbox"]');
        assert.equal(control.getAttribute('aria-label'), 'Select row');
        assert.equal(control.getAttribute('aria-checked'), checked ? 'true' : 'false');
        assert.equal(cell.textContent, '', 'the label is hidden');
        const next = cell.parentNode.querySelector('[data-part="cell"]');
        assert.equal(next.style.paddingLeft, px(expand ? 'control.data_table_expand_padding_start' : 'control.data_table_cell_padding_inline'));
      });
    }
  }

});

describe('TableSelectRow: a press calls onSelect with the next value', function () {

  test('carbon / default', async function () {
    const values = [];
    const state = Object.assign({}, SAMPLE[0], { props: Object.assign({}, SAMPLE[0].props, { onSelect: function (next) {
      values.push(next);
    } }) });
    const { container } = await renderState('carbon', 'TableSelectRow', state);
    await act(async function () {
      container.querySelector('[data-part="selectCell"] [role="checkbox"]').click();
    });
    assert.equal(values.join(','), 'true');
  });

});
