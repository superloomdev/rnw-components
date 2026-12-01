// Info: TableExpandRow member. Every sample state under every template: the
// expand cell first with its button (`aria-expanded` as `isExpanded`, a
// press calls `onExpand`), then its cells; expanded, its rule in
// `color.data_table_expand_border` and none under the expand cell; the
// first row's rule above in `color.data_table_expand_border` (the selected
// rule when selected).

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import SAMPLE from '../component/composite/data-table/sample.table-expand-row.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, paint, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('TableExpandRow: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the parent row comes from the theme', async function () {
        const { color, container } = await renderState(template, 'TableExpandRow', state);
        const row = container.querySelector('[data-part="rowGroup"] > [data-part="row"]');
        const expanded = state.props.isExpanded === true;
        const selected = state.props.isSelected === true;
        const expandCell = row.querySelector('[data-part="expandCell"]');
        assert.equal(paint(expandCell.style.borderBottomColor), expanded || selected ? 'transparent' : color('borderBottomColor', 'data_table_border'), 'no rule under the expand cell while expanded or as the last selected row');
        assert.equal(paint(expandCell.style.borderTopColor), color('borderTopColor', selected ? 'data_table_row_border_selected_first' : 'data_table_expand_border'));
        const button = row.querySelector('[data-part="expandButton"]');
        assert.equal(button.getAttribute('aria-expanded'), expanded ? 'true' : 'false');
        const cells = Array.from(row.querySelectorAll('[data-part="cell"]'));
        assert.equal(cells.length, 3);
        let rule = color('borderBottomColor', 'data_table_border');
        if (selected) {
          rule = 'transparent';
        } else if (expanded) {
          rule = color('borderBottomColor', 'data_table_expand_border');
        }
        assert.equal(paint(cells[0].style.borderBottomColor), rule, 'the last selected parent row draws a clear rule');
        assert.equal(paint(row.style.backgroundColor), selected ? color('backgroundColor', 'data_table_row_container_selected') : 'transparent');
      });
    }
  }

});

describe('TableExpandRow: a press on the button calls onExpand', function () {

  test('carbon / default', async function () {
    let calls = 0;
    const state = Object.assign({}, SAMPLE[0], { props: Object.assign({}, SAMPLE[0].props, { onExpand: function () {
      calls = calls + 1;
    } }) });
    const { container } = await renderState('carbon', 'TableExpandRow', state);
    await act(async function () {
      container.querySelector('[data-part="expandButton"]').click();
    });
    assert.equal(calls, 1);
  });

});
