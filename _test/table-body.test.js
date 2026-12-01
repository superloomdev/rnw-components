// Info: TableBody member. Every sample state under every template: the body
// row group on `color.data_table_container`, its rows from data; a
// selected row in `color.data_table_row_container_selected` with its rule
// in `color.data_table_row_border_selected` (the last row's in its fill,
// the first row's rule above in `color.data_table_row_border_selected_first`);
// zebra, every second row in `color.data_table_zebra_container`; an
// expanded row followed by its child row.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-body.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, paint, renderState, tableOf } from './data-table-shared.js';

afterEach(cleanup);

describe('TableBody: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the body comes from the theme', async function () {
        const { color, container } = await renderState(template, 'TableBody', state);
        const body = container.querySelector('[data-part="rowGroup"]');
        assert.equal(paint(body.style.backgroundColor), color('backgroundColor', 'data_table_container'));
        const rows = Array.from(body.querySelectorAll(':scope > [data-part="row"]'));
        assert.equal(rows.length, 3);
        const zebra = tableOf(state).useZebraStyles === true;
        state.props.rows.forEach(function (data, index) {
          const row = rows[index];
          const cell = row.querySelector('[data-part="cell"]');
          let fill = 'transparent';
          let rule = zebra ? (index % 2 === 1 ? 'data_table_zebra_container' : 'data_table_container') : 'data_table_border';
          if (data.isSelected === true) {
            fill = color('backgroundColor', 'data_table_row_container_selected');
            rule = index === rows.length - 1 ? 'data_table_row_container_selected' : 'data_table_row_border_selected';
          } else if (zebra && index % 2 === 1) {
            fill = color('backgroundColor', 'data_table_zebra_container');
          }
          if (data.isExpanded === true) {
            rule = 'data_table_expand_border';
          }
          assert.equal(paint(row.style.backgroundColor), fill, 'row ' + index + ' fill');
          assert.equal(paint(cell.style.borderBottomColor), color('borderBottomColor', rule), 'row ' + index + ' rule');
          if (index === 0) {
            const top = data.isSelected === true ? 'data_table_row_border_selected_first' : typeof data.isExpanded === 'boolean' ? 'data_table_expand_border' : 'data_table_container';
            assert.equal(paint(cell.style.borderTopColor), color('borderTopColor', top), 'the first row\'s rule above');
          }
        });
        const expanded = state.props.rows.filter(function (data) {
          return data.isExpanded === true;
        }).length;
        assert.equal(body.querySelectorAll('[data-part="childRow"]').length, expanded, 'a child row per expanded row');
      });
    }
  }

});
