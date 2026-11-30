// Info: TableToolbarContent member. Every sample state under every
// template: the search, the menu and the button at the toolbar's end and
// height, hidden while the toolbar's batch bar shows.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-toolbar-content.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('TableToolbarContent: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the content comes from the theme', async function () {
        const { container, px } = await renderState(template, 'TableToolbarContent', state);
        const toolbar = state.wrappers[1].props;
        const batch = toolbar.batch !== undefined;
        const content = container.querySelector('[data-part="toolbarContent"]');
        assert.equal(content.style.display, batch ? 'none' : 'flex', 'hidden under the batch bar');
        assert.equal(content.getAttribute('aria-hidden') === 'true', batch);
        assert.equal(content.style.justifyContent, 'flex-end');
        assert.equal(content.style.height, px(sizeToken(toolbar.size)));
        assert.equal(content.querySelectorAll('[data-part="toolbarSearch"]').length, 1);
        assert.equal(content.querySelectorAll('[data-part="toolbarSearchTrigger"]').length, state.props.search === 'expandable' ? 1 : 0, 'the expandable search starts closed');
        assert.equal(content.querySelectorAll('[aria-haspopup="true"]').length, 1, 'the menu');
        assert.equal(content.textContent.includes('Add new'), true, 'the button');
      });
    }
  }

});
