// Info: ActionSheet composite. Every sample state under every template: the
// scrim's color; the sheet's fill, its width cap and its inset (none full
// bleed); the text area's paddings and rule, the title's gap (or the line's);
// the options in order without the cancel, a danger option's fill, a divider
// option's rule (never on the last), a glyph at an option's end; the cancel
// option last on its fill; the cancel's press and the scrim's call the cancel.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/mobile/sample.action-sheet.js';
import { buildSystem } from './harness/system.js';
import { cleanup, render, React } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('ActionSheet: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the sheet comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'ActionSheet', state);
        const props = state.props;
        assert.equal(container.querySelector('[data-part="scrim"]').style.backgroundColor, color('backgroundColor', 'action_sheet_scrim'));
        const frame = container.querySelector('[data-part="sheetFrame"]');
        assert.equal(frame.style.maxWidth, px('control.action_sheet_max_width'));
        assert.equal(frame.style.marginLeft, props.fullBleed === true ? '0px' : px('control.action_sheet_inset'));
        const sheet = container.querySelector('[data-part="sheet"]');
        assert.equal(sheet.getAttribute('role'), 'dialog');
        assert.equal(sheet.style.backgroundColor, color('backgroundColor', 'action_sheet_container'));
        const area = sheet.querySelector('[data-part="textArea"]');
        assert.equal(area.style.paddingTop, px('control.action_sheet_padding_top'));
        assert.equal(area.style.paddingLeft, px('control.action_sheet_padding_inline'));
        assert.equal(area.style.borderBottomColor, color('borderBottomColor', 'action_sheet_border'));
        const texts = Array.from(area.querySelectorAll(':scope > [dir="auto"]'));
        assert.deepEqual(texts.map(function (node) {
          return node.textContent;
        }), typeof props.body === 'string' ? [props.title, props.body] : [props.title]);
        assert.equal(texts[texts.length - 1].style.marginBottom, px('control.action_sheet_text_gap'));
        const shown = props.items.filter(function (item) {
          return item.hidden !== true;
        });
        const cancel = shown.splice(props.cancelButtonIndex, 1)[0];
        const options = Array.from(sheet.querySelectorAll('[data-part="option"]'));
        assert.deepEqual(options.map(function (node) {
          return node.querySelector('[dir="auto"]').textContent;
        }), shown.map(function (item) {
          return item.text;
        }));
        shown.forEach(function (item, index) {
          const node = options[index];
          assert.equal(node.style.paddingTop, px('control.action_sheet_option_padding_block'));
          assert.equal(node.style.backgroundColor, item.danger === true ? color('backgroundColor', 'action_sheet_option_danger') : '', item.text + ': fill');
          const divider = item.divider === true && index !== shown.length - 1;
          assert.equal(node.style.borderBottomColor, divider ? color('borderBottomColor', 'action_sheet_divider') : '', item.text + ': divider');
          assert.equal(node.querySelector('[data-part="optionGlyph"]') !== null, typeof item.icon === 'string', item.text + ': glyph');
        });
        const last = sheet.querySelector('[data-part="cancel"]');
        assert.equal(last === sheet.lastElementChild, true, 'the cancel last');
        assert.equal(last.querySelector('[dir="auto"]').textContent, cancel.text);
        assert.equal(last.style.backgroundColor, color('backgroundColor', 'action_sheet_cancel_container'));
        assert.equal(last.querySelector('[dir="auto"]').style.color, color('color', 'action_sheet_cancel_label'));
      });
    }
  }

});

describe('ActionSheet: the cancel', function () {

  test('the cancel option and the scrim call the cancel', async function () {
    const calls = [];
    const Registry = buildSystem('carbon', factories);
    const items = [{ text: 'Share', onPress: function () { calls.push('share'); } }, { text: 'Cancel', onPress: function () { calls.push('cancel'); } }];
    const container = await render(React.createElement(Registry.ActionSheet, { open: true, title: 'T', items: items, cancelButtonIndex: 1 }));
    await act(async function () {
      container.querySelector('[data-part="option"]').click();
      container.querySelector('[data-part="cancel"]').click();
      container.querySelector('[data-part="scrim"]').click();
    });
    assert.deepEqual(calls, ['share', 'cancel', 'cancel']);
  });

});
