// Info: TableBatchAction member. Every sample state under every template:
// the first action of the bar, its label in `color.data_table_batch_label`
// and its glyph after it, `control.data_table_batch_action_padding_inline`
// either side, as tall as the toolbar; a press calls onPress.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import SAMPLE from '../component/composite/data-table/sample.table-batch-action.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('TableBatchAction: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the action comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableBatchAction', state);
        const actions = Array.from(container.querySelectorAll('[data-part="actionList"] [data-part="action"]'));
        assert.equal(actions.map(function (action) {
          return action.textContent;
        }).join(','), 'Delete,Save,Download', 'the child first, then the data');
        const action = actions[0];
        assert.equal(action.getAttribute('role'), 'button');
        assert.equal(action.style.minHeight, px(sizeToken(state.wrappers[1].props.size)));
        assert.equal(action.style.paddingLeft, px('control.data_table_batch_action_padding_inline'));
        assert.equal(action.style.paddingRight, px('control.data_table_batch_action_padding_inline'));
        assert.equal(action.style.backgroundColor, color('backgroundColor', 'data_table_batch_container'));
        assert.equal(action.querySelector('[data-part="actionLabel"]').style.color, color('color', 'data_table_batch_label'));
        assert.equal(action.querySelector('[data-part="actionIcon"]').style.marginLeft, px('control.data_table_batch_icon_gap'));
      });
    }
  }

});

describe('TableBatchAction: a press calls onPress', function () {

  test('carbon / default', async function () {
    let presses = 0;
    const state = Object.assign({}, SAMPLE[0], { props: Object.assign({}, SAMPLE[0].props, { onPress: function () {
      presses = presses + 1;
    } }) });
    const { container } = await renderState('carbon', 'TableBatchAction', state);
    await act(async function () {
      container.querySelector('[data-part="action"]').click();
    });
    assert.equal(presses, 1);
  });

});
