// Info: BottomNavigationBar composite. Every sample state under every
// template: the bar's height, fill and top rule from the theme; one tab per
// item, each with its top rule (the indicator on the active tab, the bar's
// fill on the others), its padding, its glyph and its label in the color of
// its state; a press calls the item's `onPress`, a disabled tab calls
// nothing; under a host text scale above 1 the labels give way.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/mobile/sample.bottom-navigation-bar.js';
import { buildSystem } from './harness/system.js';
import { cleanup, render, React } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('BottomNavigationBar: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the bar comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'BottomNavigationBar', state);
        const bar = container.querySelector('[role="tablist"]');
        assert.equal(bar.style.height, px('control.bottom_navigation_bar_height'));
        assert.equal(bar.style.backgroundColor, color('backgroundColor', 'bottom_navigation_bar_container'));
        assert.equal(bar.style.borderTopColor, color('borderTopColor', 'bottom_navigation_bar_border'));
        assert.equal(bar.style.borderTopWidth, px('border.width_01'));
        const tabs = Array.from(bar.querySelectorAll('[role="tab"]'));
        assert.equal(tabs.length, state.props.items.length);
        state.props.items.forEach(function (item, index) {
          const tab = tabs[index];
          const active = item.active === true && item.disabled !== true;
          assert.equal(tab.getAttribute('aria-selected'), String(active), item.text + ': selected');
          assert.equal(tab.getAttribute('aria-disabled'), item.disabled === true ? 'true' : null, item.text + ': disabled');
          assert.equal(tab.style.borderTopWidth, px('control.bottom_navigation_bar_indicator_width'));
          assert.equal(tab.style.borderTopColor, color('borderTopColor', active ? 'bottom_navigation_bar_indicator' : 'bottom_navigation_bar_container'), item.text + ': top rule');
          assert.equal(tab.style.paddingTop, px('control.bottom_navigation_bar_padding_top'));
          assert.equal(tab.style.paddingLeft, px('control.bottom_navigation_bar_padding_inline'));
          let leaf = 'bottom_navigation_bar_label';
          if (item.disabled === true) {
            leaf = 'bottom_navigation_bar_label_disabled';
          } else if (active) {
            leaf = 'bottom_navigation_bar_label_active';
          }
          const label = tab.querySelector('[dir="auto"]');
          assert.equal(label.textContent, item.text);
          assert.equal(label.style.color, color('color', leaf), item.text + ': label color');
          assert.equal(tab.querySelector('svg').getAttribute('width'), String(px('control.bottom_navigation_bar_icon_size')).replace('px', ''));
        });
      });
    }
  }

});

describe('BottomNavigationBar: press and text scale', function () {

  test('a press calls the item, a disabled tab calls nothing', async function () {
    const calls = [];
    const items = [{ text: 'Home', icon: 'home', onPress: function () { calls.push('home'); } }, { text: 'Off', icon: 'settings', disabled: true, onPress: function () { calls.push('off'); } }];
    const Registry = buildSystem('carbon', factories);
    const container = await render(React.createElement(Registry.BottomNavigationBar, { items: items }));
    const tabs = container.querySelectorAll('[role="tab"]');
    await act(async function () {
      tabs[0].click();
      tabs[1].click();
    });
    assert.deepEqual(calls, ['home']);
  });

  test('under a host text scale above 1 the labels give way to the glyphs', async function () {
    const items = [{ text: 'Home', icon: 'home', active: true }, { text: 'Search', icon: 'search' }];
    const Registry = buildSystem('carbon', factories, { config: { textScale: 1.5 } });
    const container = await render(React.createElement(Registry.BottomNavigationBar, { items: items }));
    assert.equal(container.querySelectorAll('[role="tab"] [dir="auto"]').length, 0);
    assert.equal(container.querySelectorAll('[role="tab"] svg').length, 2);
  });

});
