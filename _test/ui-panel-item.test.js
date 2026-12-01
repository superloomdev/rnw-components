// Info: UiPanelItem composite. Every sample state under every template: the
// row's height and text cells, its glyph seats, the chevron with nested
// items; open, the fill, the indicator and the nested items at their start
// padding; disabled colors; a press opens and closes the nested items, and
// an item without them calls the panel's callback.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/mobile/sample.ui-panel-item.js';
import { buildSystem } from './harness/system.js';
import { cleanup, render, React } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('UiPanelItem: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the item comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'UiPanelItem', state);
        const props = state.props;
        const row = container.querySelector('[data-part="row"]');
        assert.equal(row.style.minHeight, px('control.ui_panel_item_min_height'));
        const label = row.querySelector(':scope > [dir="auto"]');
        assert.equal(label.textContent, props.text);
        assert.equal(label.style.paddingLeft, px('control.ui_panel_item_padding_inline'));
        assert.equal(label.style.paddingTop, px('control.ui_panel_item_padding_block'));
        assert.equal(label.style.color, color('color', props.disabled === true ? 'ui_panel_item_label_disabled' : 'ui_panel_item_label'));
        assert.equal(row.querySelector('[data-part="leftIcon"]') !== null, typeof props.leftIcon === 'string');
        assert.equal(row.querySelector('[data-part="rightIcon"]') !== null, typeof props.rightIcon === 'string');
        const nested = Array.isArray(props.items);
        assert.equal(row.querySelector('[data-part="chevron"]') !== null, nested, 'the chevron');
        const open = nested && props.openOnLoad === true;
        assert.equal(row.getAttribute('aria-expanded'), nested ? String(open) : null);
        assert.equal(row.style.backgroundColor, open ? color('backgroundColor', 'ui_panel_item_container_open') : '');
        const indicator = row.querySelector('[data-part="indicator"]');
        assert.equal(indicator !== null, open);
        if (indicator !== null) {
          assert.equal(indicator.style.width, px('control.ui_panel_item_indicator_width'));
          assert.equal(indicator.style.backgroundColor, color('backgroundColor', 'ui_panel_item_indicator'));
        }
        const rows = Array.from(container.querySelectorAll('[data-part="nested"]'));
        assert.equal(rows.length, open ? props.items.length : 0);
        rows.forEach(function (node, index) {
          assert.equal(node.style.paddingLeft, px(typeof props.items[index].leftIcon === 'string' ? 'control.ui_panel_item_nested_padding_icon' : 'control.ui_panel_item_nested_padding'), 'nested ' + index);
        });
      });
    }
  }

});

describe('UiPanelItem: press', function () {

  test('a press opens and closes the nested items; an item without them calls the callback', async function () {
    const calls = [];
    const Registry = buildSystem('carbon', factories);
    const nested = await render(React.createElement(Registry.UiPanelItem, { text: 'Settings', items: [{ text: 'Account' }] }));
    const row = nested.querySelector('[data-part="row"]');
    await act(async function () {
      row.click();
    });
    assert.equal(nested.querySelectorAll('[data-part="nested"]').length, 1, 'opened');
    await act(async function () {
      row.click();
    });
    assert.equal(nested.querySelectorAll('[data-part="nested"]').length, 0, 'closed');
    await cleanup();
    const plain = await render(React.createElement(Registry.UiPanelItem, { text: 'Home', noChildrenPressCallback: function () { calls.push('close'); } }));
    await act(async function () {
      plain.querySelector('[data-part="row"]').click();
    });
    assert.deepEqual(calls, ['close']);
  });

});
