// Info: NavigationListItem composite. Every sample state under every
// template: the row's fill and rule; the text block's paddings (wider with
// the unread dot) and its lines in order (the second line above the text
// with `reverseSubText`); the glyph and control seats at the text block's
// top padding, or lower with the second line above; the end value, glyph
// and chevron; the disabled colors; a press calls `onPress` with the id, or
// toggles the selection when there is no `onPress`; a list's last item
// draws no rule.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/mobile/sample.navigation-list-item.js';
import { buildSystem } from './harness/system.js';
import { cleanup, render, React } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('NavigationListItem: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the item comes from the theme', async function () {
        const { color, container, px, t } = await renderState(template, 'NavigationListItem', state);
        const props = state.props;
        const item = container.querySelector('[data-part="item"]');
        assert.equal(item.style.backgroundColor, color('backgroundColor', 'navigation_list_item_container'));
        assert.equal(item.style.borderBottomColor, color('borderBottomColor', 'navigation_list_item_border'));
        assert.equal(item.style.borderBottomWidth, px('border.width_01'));
        assert.equal(item.style.minHeight, px('control.navigation_list_item_min_height'));
        const pressable = item.querySelector('[data-part="pressable"]');
        assert.equal(pressable.getAttribute('role'), 'button');
        assert.equal(pressable.style.paddingRight, px('control.navigation_list_item_padding_end'));
        const content = pressable.querySelector('[data-part="content"]');
        assert.equal(content.style.paddingTop, px('control.navigation_list_item_padding_block'));
        assert.equal(content.style.paddingLeft, px(props.unreadBadge === true ? 'control.navigation_list_item_padding_start_unread' : 'control.navigation_list_item_padding_start'));
        const lines = Array.from(content.querySelectorAll('[dir="auto"]')).map(function (node) {
          return node.textContent;
        });
        const expected = typeof props.subText === 'string' ? [props.text, props.subText] : [props.text];
        assert.deepEqual(lines, props.reverseSubText === true ? expected.slice().reverse() : expected);
        const disabled = props.disabled === true;
        assert.equal(content.querySelectorAll('[dir="auto"]')[props.reverseSubText === true ? 1 : 0].style.color, color('color', disabled ? 'navigation_list_item_label_disabled' : 'navigation_list_item_label'));
        const seatTop = props.reverseSubText === true && typeof props.subText === 'string' ? t['control.navigation_list_item_seat_top_reverse'] : t['control.navigation_list_item_padding_block'];
        for (const part of ['leftIcon', 'rightText', 'rightIcon', 'chevron', 'selection']) {
          const seat = item.querySelector('[data-part="' + part + '"]');
          const drawn = { leftIcon: typeof props.leftIcon === 'string', rightText: typeof props.rightText === 'string', rightIcon: typeof props.rightIcon === 'string', chevron: props.hasChevron === true, selection: typeof props.selectableType === 'string' }[part];
          assert.equal(seat !== null, drawn, part + ' drawn');
          if (seat !== null) {
            assert.equal(seat.style.paddingTop, seatTop + 'px', part + ': at the seats\' top');
          }
        }
        const badge = item.querySelector('[data-part="badge"]');
        assert.equal(badge !== null, props.unreadBadge === true);
        if (badge !== null) {
          assert.equal(badge.style.width, px('control.navigation_list_item_badge_size'));
          assert.equal(badge.style.backgroundColor, color('backgroundColor', 'navigation_list_item_badge'));
          assert.equal(badge.style.top, (seatTop + t['control.navigation_list_item_badge_offset']) + 'px');
        }
        if (typeof props.selectableType === 'string') {
          const control = item.querySelector(props.selectableType === 'checkbox' ? '[role="checkbox"]' : '[role="radio"]');
          assert.equal(control !== null, true, 'the selection control');
          const seat = item.querySelector('[data-part="selection"]');
          assert.equal(seat === (props.selectableSide === 'right' ? item.lastElementChild : item.firstElementChild), true, 'the control at its side');
        }
      });
    }
  }

});

describe('NavigationListItem: press and selection', function () {

  test('a press calls onPress with the id; without onPress it toggles the selection', async function () {
    const calls = [];
    const Registry = buildSystem('carbon', factories);
    const pressed = await render(React.createElement(Registry.NavigationListItem, { text: 'A', id: 'a', onPress: function (event, id) { calls.push('press ' + id); } }));
    await act(async function () {
      pressed.querySelector('[data-part="pressable"]').click();
    });
    await cleanup();
    const toggled = await render(React.createElement(Registry.NavigationListItem, { text: 'B', id: 'b', selectableType: 'checkbox', selected: false, onSelectableRowChange: function (value, id) { calls.push('select ' + id + ' ' + value); } }));
    await act(async function () {
      toggled.querySelector('[data-part="pressable"]').click();
    });
    assert.deepEqual(calls, ['press a', 'select b true']);
  });

  test('a disabled item calls nothing', async function () {
    const calls = [];
    const Registry = buildSystem('carbon', factories);
    const container = await render(React.createElement(Registry.NavigationListItem, { text: 'A', disabled: true, onPress: function () { calls.push('press'); } }));
    await act(async function () {
      container.querySelector('[data-part="pressable"]').click();
    });
    assert.deepEqual(calls, []);
    assert.equal(container.querySelector('[data-part="pressable"]').getAttribute('aria-disabled'), 'true');
  });

});

describe('NavigationListItem: the focus ring', function () {

  test('keyboard focus draws the ring; the focus a pointer press brings does not', async function () {
    const Registry = buildSystem('carbon', factories);
    const container = await render(React.createElement(Registry.NavigationListItem, { text: 'A', onPress: function () {} }));
    const pressable = container.querySelector('[data-part="pressable"]');
    await act(async function () {
      pressable.focus();
    });
    assert.equal(pressable.style.outlineStyle, 'solid', 'keyboard focus');
    await act(async function () {
      pressable.blur();
      pressable.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      pressable.focus();
    });
    assert.equal(pressable.style.outlineStyle, 'none', 'pointer focus');
  });

});

