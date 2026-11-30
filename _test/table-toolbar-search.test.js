// Info: TableToolbarSearch member. Every sample state under every
// template: persistent, the search field across the free width; expandable,
// the magnifier square as tall as the toolbar until a press opens the
// field, which an empty Escape closes again.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import SAMPLE from '../component/composite/data-table/sample.table-toolbar-search.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('TableToolbarSearch: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the search comes from the theme', async function () {
        const { container, px } = await renderState(template, 'TableToolbarSearch', state);
        const open = state.props.persistent === true || state.props.defaultExpanded === true;
        const search = container.querySelector('[data-part="toolbarSearch"]');
        const trigger = search.querySelector('[data-part="toolbarSearchTrigger"]');
        assert.equal(trigger === null, open, 'the magnifier square only while closed');
        assert.equal(search.querySelectorAll('[role="searchbox"]').length, open ? 1 : 0);
        if (open) {
          assert.equal(search.style.flexGrow, '1', 'the free width');
          assert.equal(search.querySelector('[role="searchbox"]').getAttribute('aria-label'), 'Filter table');
        } else {
          const size = state.wrappers[1].props.size;
          assert.equal(trigger.style.width, px(sizeToken(size)));
          assert.equal(trigger.style.height, px(sizeToken(size)));
          assert.equal(trigger.getAttribute('aria-label'), 'Filter table');
        }
      });
    }
  }

});

describe('TableToolbarSearch: a press opens the expandable search', function () {

  test('carbon / expandable', async function () {
    const opened = [];
    const base = SAMPLE.find(function (state) {
      return state.label === 'expandable';
    });
    const state = Object.assign({}, base, { props: Object.assign({}, base.props, { onExpand: function (next) {
      opened.push(next);
    } }) });
    const { container } = await renderState('carbon', 'TableToolbarSearch', state);
    await act(async function () {
      container.querySelector('[data-part="toolbarSearchTrigger"]').click();
    });
    assert.equal(opened.join(','), 'true');
    assert.equal(container.querySelectorAll('[role="searchbox"]').length, 1);
  });

});
