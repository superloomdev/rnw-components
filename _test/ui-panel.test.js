// Info: UiPanel composite. Every sample state under every template: the
// closing band's height, the scrim under it in its color, the panel's fill,
// rule and end inset, one item per shown entry; the band and the scrim call
// `onClose` and ring on keyboard focus only; a closed panel draws nothing;
// the layer fades in over the theme's panel fade.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';
import { AccessibilityInfo } from 'react-native-web';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/mobile/sample.ui-panel.js';
import { buildNative, buildSystem } from './harness/system.js';
import { cleanup, render, React } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('UiPanel: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the panel comes from the theme', async function () {
        const { color, container, px, t } = await renderState(template, 'UiPanel', state);
        const band = container.querySelector('[data-part="band"]');
        assert.equal(band.style.height, px('control.ui_panel_top_inset'));
        assert.equal(band.getAttribute('aria-label'), 'Close');
        const scrim = container.querySelector('[data-part="scrim"]');
        assert.equal(scrim.style.backgroundColor, color('backgroundColor', 'ui_panel_scrim'));
        assert.equal(scrim.style.top, (t['control.ui_panel_top_inset'] + t['border.width_01']) + 'px');
        const panel = container.querySelector('[data-part="panel"]');
        assert.equal(panel.getAttribute('role'), 'menu');
        assert.equal(panel.style.backgroundColor, color('backgroundColor', 'ui_panel_container'));
        assert.equal(panel.style.borderTopColor, color('borderTopColor', 'ui_panel_border'));
        assert.equal(panel.style.marginRight, px('control.ui_panel_end_inset'));
        const shown = state.props.items.filter(function (item) {
          return item.hidden !== true;
        });
        assert.deepEqual(Array.from(panel.querySelectorAll('[data-part="row"] > [dir="auto"]')).map(function (node) {
          return node.textContent;
        }), shown.map(function (item) {
          return item.text;
        }));
      });
    }
  }

});

describe('UiPanel: closing', function () {

  test('the band and the scrim call onClose; closed, nothing draws', async function () {
    const calls = [];
    const Registry = buildSystem('carbon', factories);
    const opened = await render(React.createElement(Registry.UiPanel, { open: true, items: [{ text: 'Home' }], onClose: function () { calls.push('close'); } }));
    await act(async function () {
      opened.querySelector('[data-part="band"]').click();
      opened.querySelector('[data-part="scrim"]').click();
    });
    assert.deepEqual(calls, ['close', 'close']);
    await cleanup();
    const closed = await render(React.createElement(Registry.UiPanel, { open: false, items: [{ text: 'Home' }], onClose: function () {} }));
    assert.equal(closed.querySelector('[data-part="layer"]') === null, true);
  });

});

describe('UiPanel: the closers\' focus ring', function () {

  for (const part of ['band', 'scrim']) {
    test('the ' + part + ': keyboard focus draws the ring; the focus a pointer press brings does not', async function () {
      const t = buildNative('carbon').tokens;
      const Registry = buildSystem('carbon', factories);
      const container = await render(React.createElement(Registry.UiPanel, { open: true, items: [{ text: 'Home' }], onClose: function () {} }));
      const closer = container.querySelector('[data-part="' + part + '"]');
      assert.equal(closer.getAttribute('role'), 'button');
      await act(async function () {
        closer.focus();
      });
      assert.equal(closer.style.outlineStyle, 'solid', 'keyboard focus');
      assert.equal(closer.style.outlineWidth, t['border.width_02'] + 'px');
      await act(async function () {
        closer.blur();
        closer.dispatchEvent(new Event('pointerdown', { bubbles: true }));
        closer.focus();
      });
      assert.equal(closer.style.outlineStyle, 'none', 'pointer focus');
    });
  }

});

describe('UiPanel: the fade', function () {

  // The reduced-motion hook reads `AccessibilityInfo`, a singleton whose
  // jsdom answer is always "reduced": stub the level under test
  const REAL_IS_REDUCED = AccessibilityInfo.isReduceMotionEnabled;
  function stubReducedMotion (value) {
    AccessibilityInfo.isReduceMotionEnabled = function () {
      return Promise.resolve(value);
    };
  }
  afterEach(function () {
    AccessibilityInfo.isReduceMotionEnabled = REAL_IS_REDUCED;
  });

  test('the layer fades its opacity in over motion.ui_panel_fade and rests shown', async function () {
    stubReducedMotion(false);
    const t = buildNative('carbon').tokens;
    const Registry = buildSystem('carbon', factories);
    const container = await render(React.createElement(Registry.UiPanel, { open: true, items: [{ text: 'Home' }], onClose: function () {} }));
    const layer = container.querySelector('[data-part="layer"]');
    assert.equal(t['motion.ui_panel_fade'], 100);
    assert.equal(layer.style.transitionDuration, t['motion.ui_panel_fade'] + 'ms');
    assert.equal(layer.style.transitionProperty, 'opacity');
    assert.equal(layer.style.transitionTimingFunction, 'ease-in-out');
    assert.equal(layer.style.opacity, '1');
  });

  test('under reduced motion the layer rests shown with no transition', async function () {
    stubReducedMotion(true);
    const Registry = buildSystem('carbon', factories);
    const container = await render(React.createElement(Registry.UiPanel, { open: true, items: [{ text: 'Home' }], onClose: function () {} }));
    const layer = container.querySelector('[data-part="layer"]');
    assert.equal(layer.style.transitionDuration, '');
    assert.equal(layer.style.opacity, '1');
  });

});
