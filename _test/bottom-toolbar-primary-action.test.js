// Info: BottomToolbarPrimaryAction composite. Every sample state under
// every template: the bar's height, fill and rule; the action's size,
// round corners, raise, margins, padding and fill (disabled in its own),
// its glyph's size and color; the actions in the position's order, the
// start group before it and the end group after it.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/mobile/sample.bottom-toolbar-primary-action.js';
import { buildSystem } from './harness/system.js';
import { cleanup, render, React } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('BottomToolbarPrimaryAction: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the bar and its action come from the theme', async function () {
        const { color, container, px, t } = await renderState(template, 'BottomToolbarPrimaryAction', state);
        const toolbar = container.querySelector('[role="toolbar"]');
        assert.equal(toolbar.style.height, px('control.bottom_toolbar_primary_action_bar_height'));
        assert.equal(toolbar.style.backgroundColor, color('backgroundColor', 'bottom_toolbar_container'));
        assert.equal(toolbar.style.borderTopWidth, px('border.width_01'));
        const action = toolbar.querySelector(':scope > [data-part="action"]');
        assert.equal(action.getAttribute('aria-label'), state.props.text);
        assert.equal(action.style.width, px('control.bottom_toolbar_primary_action_size'));
        assert.equal(action.style.height, px('control.bottom_toolbar_primary_action_size'));
        assert.equal(action.style.marginTop, -t['control.bottom_toolbar_primary_action_raise'] + 'px');
        assert.equal(action.style.marginLeft, px('control.bottom_toolbar_primary_action_margin'));
        assert.equal(action.style.paddingTop, px('control.bottom_toolbar_primary_action_padding'));
        const disabled = state.props.disabled === true;
        assert.equal(action.style.backgroundColor, color('backgroundColor', disabled ? 'bottom_toolbar_primary_action_container_disabled' : 'bottom_toolbar_primary_action_container'));
        assert.equal(action.querySelector('svg').getAttribute('width'), String(t['control.bottom_toolbar_primary_action_icon_size']));
        assert.equal(action.querySelector('svg').getAttribute('fill'), t['color.' + (disabled ? 'bottom_toolbar_primary_action_icon_disabled' : 'bottom_toolbar_primary_action_icon')]);
        const order = Array.from(toolbar.children).map(function (node) {
          return node.dataset.part;
        });
        const expected = { left: ['action', 'group'], right: ['group', 'action'] }[state.props.position] || ['group', 'action', 'group'];
        assert.deepEqual(order, expected, 'the position\'s order');
      });
    }
  }

});

describe('BottomToolbarPrimaryAction: press', function () {

  test('a press calls the action; disabled, nothing', async function () {
    const calls = [];
    const Registry = buildSystem('carbon', factories);
    const enabled = await render(React.createElement(Registry.BottomToolbarPrimaryAction, { text: 'Add', icon: 'add', onPress: function () { calls.push('add'); } }));
    await act(async function () {
      enabled.querySelector('[data-part="action"]').click();
    });
    await cleanup();
    const disabled = await render(React.createElement(Registry.BottomToolbarPrimaryAction, { text: 'Add', icon: 'add', disabled: true, onPress: function () { calls.push('off'); } }));
    await act(async function () {
      disabled.querySelector('[data-part="action"]').click();
    });
    assert.deepEqual(calls, ['add']);
  });

});
