// Info: UiPanel composite. Every sample state under every template: the
// closing band's height, the scrim under it in its color, the panel's fill,
// rule and end inset, one item per shown entry; the band and the scrim call
// `onClose`; a closed panel draws nothing.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/mobile/sample.ui-panel.js';
import { buildSystem } from './harness/system.js';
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
