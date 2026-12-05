// Info: BottomToolbar composite. Every sample state under every template:
// the toolbar's height, fill and rule; a glyph item is the item-size square
// with its glyph in the toolbar's icon color (disabled in its own), a text
// item is a text action in the toolbar's link cells with its padding; each
// item keeps to the start, the end or the middle of its space; a press
// calls the item, a disabled item calls nothing; a pressed text action
// fades to the link opacity, a disabled one never does.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/mobile/sample.bottom-toolbar.js';
import { buildNative, buildSystem } from './harness/system.js';
import { cleanup, render, React } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

const MARGINS = Object.freeze({ left: ['', 'auto'], right: ['auto', ''], center: ['auto', 'auto'] });


/********************************************************************
Dispatch one DOM event on an element inside act.

@param {HTMLElement} element - Target
@param {Event}       event   - Event
*********************************************************************/
async function fire (element, event) {

  await act(async function () {
    element.dispatchEvent(event);
  });

}

describe('BottomToolbar: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the toolbar comes from the theme', async function () {
        const { color, container, px, t } = await renderState(template, 'BottomToolbar', state);
        const toolbar = container.querySelector('[role="toolbar"]');
        assert.equal(toolbar.style.height, px('control.bottom_toolbar_height'));
        assert.equal(toolbar.style.backgroundColor, color('backgroundColor', 'bottom_toolbar_container'));
        assert.equal(toolbar.style.borderTopColor, color('borderTopColor', 'bottom_toolbar_border'));
        assert.equal(toolbar.style.borderTopWidth, px('border.width_01'));
        const seats = Array.from(toolbar.querySelectorAll(':scope > [data-part="item"]'));
        assert.equal(seats.length, state.props.items.length);
        state.props.items.forEach(function (item, index) {
          const seat = seats[index];
          const margins = MARGINS[item.alignItem === 'left' || item.alignItem === 'right' ? item.alignItem : 'center'];
          assert.deepEqual([seat.style.marginLeft, seat.style.marginRight], margins, item.text + ': alignment');
          if (typeof item.icon === 'string') {
            const button = seat.querySelector('[data-part="glyphButton"]');
            assert.equal(button.getAttribute('aria-label'), item.text);
            assert.equal(button.style.width, px('control.bottom_toolbar_item_size'));
            assert.equal(button.style.height, px('control.bottom_toolbar_item_size'));
            assert.equal(seat.querySelector('svg').getAttribute('fill'), t['color.' + (item.disabled === true ? 'bottom_toolbar_icon_disabled' : 'bottom_toolbar_icon')], item.text + ': glyph color');
          } else {
            const action = seat.querySelector('[data-part="textAction"]');
            assert.equal(action.style.paddingTop, px('control.bottom_toolbar_link_padding'));
            assert.equal(action.style.paddingLeft, px('control.bottom_toolbar_link_padding'));
            const label = action.querySelector('[dir="auto"]');
            assert.equal(label.textContent, item.text);
            assert.equal(label.style.color, color('color', 'bottom_toolbar_link'));
          }
        });
      });
    }
  }

});

describe('BottomToolbar: press', function () {

  test('a press calls the item, a disabled item calls nothing', async function () {
    const calls = [];
    const Registry = buildSystem('carbon', factories);
    const items = [{ text: 'Add', icon: 'add', onPress: function () { calls.push('add'); } }, { text: 'Save', onPress: function () { calls.push('save'); } }, { text: 'Off', icon: 'edit', disabled: true, onPress: function () { calls.push('off'); } }];
    const container = await render(React.createElement(Registry.BottomToolbar, { items: items }));
    const pressables = container.querySelectorAll('[data-part="glyphButton"], [data-part="textAction"]');
    await act(async function () {
      pressables.forEach(function (node) {
        node.click();
      });
    });
    assert.deepEqual(calls, ['add', 'save']);
  });

  test('a pressed text action fades to the link opacity; released or disabled, it does not', async function () {
    const t = buildNative('carbon').tokens;
    const Registry = buildSystem('carbon', factories);
    const container = await render(React.createElement(Registry.BottomToolbar, { items: [{ text: 'Save', alignItem: 'left' }, { text: 'Off', alignItem: 'right', disabled: true }] }));
    const actions = container.querySelectorAll('[data-part="textAction"]');
    assert.equal(actions[0].style.opacity, '');
    await fire(actions[0], new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    assert.equal(actions[0].style.opacity, String(t['control.navigation_link_pressed_opacity']));
    assert.equal(t['control.navigation_link_pressed_opacity'], 0.8);
    await fire(actions[0], new MouseEvent('mouseup', { bubbles: true, button: 0 }));
    assert.equal(actions[0].style.opacity, '');
    await fire(actions[1], new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    assert.equal(actions[1].style.opacity, '');
  });

});

describe('BottomToolbar: text scale', function () {

  test('under a host text scale above 1 the height is a minimum', async function () {
    const t = buildNative('carbon').tokens;
    const Registry = buildSystem('carbon', factories, { config: { textScale: 1.5 } });
    const container = await render(React.createElement(Registry.BottomToolbar, { items: [{ text: 'Save' }] }));
    const toolbar = container.querySelector('[role="toolbar"]');
    assert.equal(toolbar.style.minHeight, t['control.bottom_toolbar_height'] + 'px');
    assert.equal(toolbar.style.height, '');
  });

});

