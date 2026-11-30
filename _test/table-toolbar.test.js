// Info: TableToolbar member. Every sample state under every template: a
// named group in `color.data_table_toolbar_container` as tall as its size
// (xs, sm, lg), holding its content, or its batch bar with the content
// hidden.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-toolbar.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('TableToolbar: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the toolbar comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableToolbar', state);
        const toolbar = container.querySelector('[data-part="toolbar"]');
        assert.equal(toolbar.getAttribute('role'), 'group');
        assert.equal(toolbar.getAttribute('aria-label'), 'data table toolbar');
        assert.equal(toolbar.style.height, px(sizeToken(state.props.size)), 'the toolbar\'s size');
        assert.equal(toolbar.style.backgroundColor, color('backgroundColor', 'data_table_toolbar_container'));
        const batch = state.props.batch !== undefined;
        assert.equal(container.querySelectorAll('[data-part="batch"]').length, batch ? 1 : 0);
        const content = container.querySelector('[data-part="toolbarContent"]');
        assert.equal(content.style.display, batch ? 'none' : 'flex', 'the content hides under the batch bar');
      });
    }
  }

});
