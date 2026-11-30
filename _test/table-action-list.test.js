// Info: TableActionList member. Every sample state under every template:
// the batch bar's list at the toolbar's height, its actions from data and
// the bar's cancel last, whose rule shows at rest.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-action-list.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('TableActionList: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the list comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableActionList', state);
        const lists = container.querySelectorAll('[data-part="actionList"]');
        assert.equal(lists.length, 1, 'the bar uses the child list');
        const list = lists[0];
        assert.equal(list.style.minHeight, px(sizeToken(state.wrappers[1].props.size)));
        assert.equal(list.querySelectorAll('[data-part="action"]').length, 3);
        const rule = list.querySelector('[data-part="cancel"] [data-part="cancelRule"]');
        assert.equal(rule.style.height, px('control.data_table_batch_cancel_rule_height'));
        assert.equal(rule.style.opacity, '1', 'the rule shows at rest');
        assert.equal(rule.style.backgroundColor, color('backgroundColor', 'data_table_batch_label'));
      });
    }
  }

});
