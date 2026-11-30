// Info: TableToolbarMenu member. Every sample state under every template:
// the settings trigger as square as the toolbar is tall, named
// `Settings`; open, its panel in `color.data_table_toolbar_menu_container`
// with an option per action and the trigger in
// `color.data_table_toolbar_action_open`.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-toolbar-menu.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('TableToolbarMenu: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the menu comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableToolbarMenu', state);
        const open = state.props.open === true;
        const trigger = container.querySelector('[data-part="toolbarContent"] [role="button"][aria-haspopup="true"]');
        assert.equal(trigger.getAttribute('aria-label'), 'Settings');
        assert.equal(trigger.getAttribute('aria-expanded'), open ? 'true' : 'false');
        const face = container.querySelector('[data-part="toolbarContent"] [data-testid="icon-button-face"]');
        assert.equal(face.style.width, px(sizeToken(state.wrappers[1].props.size)), 'the toolbar\'s square');
        const panels = Array.from(document.querySelectorAll('[role="menu"]'));
        assert.equal(panels.length, open ? 1 : 0);
        if (open) {
          assert.equal(panels[0].style.backgroundColor, color('backgroundColor', 'data_table_toolbar_menu_container'));
          assert.equal(panels[0].querySelectorAll('[role="menuitem"]').length, 3);
          assert.equal(face.style.backgroundColor, color('backgroundColor', 'data_table_toolbar_action_open'), 'the open fill');
        }
      });
    }
  }

});
