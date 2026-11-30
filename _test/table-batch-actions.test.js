// Info: TableBatchActions member. Every sample state under every template:
// the bar over the toolbar at its height in `color.data_table_batch_container`,
// the count (`1 item selected`, `n items selected`), select all only with
// `onSelectAll`, the actions and the cancel with its rule.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import SAMPLE from '../component/composite/data-table/sample.table-batch-actions.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('TableBatchActions: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the batch bar comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableBatchActions', state);
        const bar = container.querySelector('[data-part="batch"]');
        assert.equal(bar.style.position, 'absolute');
        assert.equal(bar.style.minHeight, px(sizeToken(state.wrappers[1].props.size)), 'the toolbar\'s height');
        assert.equal(bar.style.backgroundColor, color('backgroundColor', 'data_table_batch_container'));
        const summary = bar.querySelector('[data-part="batchSummary"]');
        assert.equal(summary.style.paddingLeft, px('control.data_table_batch_padding_inline'));
        const selected = state.props.totalSelected;
        assert.equal(bar.querySelector('[data-part="batchLabel"]').textContent, selected + (selected === 1 ? ' item selected' : ' items selected'));
        assert.equal(bar.querySelector('[data-part="batchLabel"]').style.color, color('color', 'data_table_batch_label'));
        const all = typeof state.props.onSelectAll === 'function';
        assert.equal(bar.querySelectorAll('[data-part="batchSelectAll"]').length, all ? 1 : 0, 'select all only with onSelectAll');
        assert.equal(bar.querySelectorAll('[data-part="actionList"] [data-part="action"]').length, 3);
        assert.equal(bar.querySelectorAll('[data-part="cancel"] [data-part="cancelRule"]').length, 1);
        assert.equal(bar.querySelector('[data-part="cancel"]').textContent, 'Cancel');
      });
    }
  }

});

describe('TableBatchActions: hidden while not shown, the cancel calls onCancel', function () {

  test('carbon / default', async function () {
    let cancels = 0;
    const base = SAMPLE[0];
    const state = Object.assign({}, base, { props: Object.assign({}, base.props, { onCancel: function () {
      cancels = cancels + 1;
    } }) });
    const { container } = await renderState('carbon', 'TableBatchActions', state);
    await act(async function () {
      container.querySelector('[data-part="cancel"]').click();
    });
    assert.equal(cancels, 1);
    cleanup();
    const hidden = Object.assign({}, base, { props: Object.assign({}, base.props, { shouldShowBatchActions: false }) });
    const rendered = await renderState('carbon', 'TableBatchActions', hidden);
    assert.equal(rendered.container.querySelectorAll('[data-part="batch"]').length, 0);
    assert.equal(rendered.container.querySelector('[data-part="toolbarContent"]').style.display, 'flex', 'the content shows again');
  });

});
