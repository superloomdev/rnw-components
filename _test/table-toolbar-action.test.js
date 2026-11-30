// Info: TableToolbarAction member. Every sample state under every
// template: the toolbar menu's open panel lists it first, before the
// menu's own actions.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-toolbar-action.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('TableToolbarAction: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the option comes first in the panel', async function () {
        await renderState(template, 'TableToolbarAction', state);
        const items = Array.from(document.querySelectorAll('[role="menu"] [role="menuitem"]')).map(function (item) {
          return item.textContent;
        });
        assert.equal(items.join(','), 'Export,Archive,Refresh');
      });
    }
  }

});
