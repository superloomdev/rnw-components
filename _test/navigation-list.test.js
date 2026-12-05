// Info: NavigationList composite. Every sample state under every template:
// one item per entry in order, each with its rule but the last.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/mobile/sample.navigation-list.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('NavigationList: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the items in order, the last without its rule', async function () {
        const { container, px } = await renderState(template, 'NavigationList', state);
        const items = Array.from(container.querySelectorAll('[data-part="list"] > [data-part="item"]'));
        assert.deepEqual(items.map(function (item) {
          return item.querySelector('[dir="auto"]').textContent;
        }), state.props.items.map(function (item) {
          return item.text;
        }));
        items.forEach(function (item, index) {
          assert.equal(item.style.borderBottomWidth, index === items.length - 1 ? '0px' : px('border.width_01'), 'item ' + index);
        });
      });
    }
  }

});
