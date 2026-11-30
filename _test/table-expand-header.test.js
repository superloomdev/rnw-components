// Info: TableExpandHeader member. Every sample state under every template:
// the expand column's head cell as wide as its button
// (`control.data_table_expand_padding_start`, the button's
// `control.data_table_expand_button_padding_inline` either side and the
// `size.icon_01` glyph); with `enableToggle` the expand-all button,
// `aria-expanded` as `isExpanded`, its chevron turned up while expanded.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-expand-header.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

describe('TableExpandHeader: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the expand head cell comes from the theme', async function () {
        const { container, px, t } = await renderState(template, 'TableExpandHeader', state);
        const cell = container.querySelector('[data-part="expandHeader"]');
        assert.equal(cell.getAttribute('role'), 'columnheader');
        assert.equal(cell.style.width, (t['control.data_table_expand_padding_start'] + t['control.data_table_expand_button_padding_inline'] * 2 + t['size.icon_01']) + 'px');
        assert.equal(cell.style.paddingLeft, px('control.data_table_expand_padding_start'));
        const button = cell.querySelector('[data-part="expandButton"]');
        assert.equal(button !== null, state.props.enableToggle === true, 'the expand-all button only with enableToggle');
        if (button === null) {
          return;
        }
        assert.equal(button.getAttribute('aria-expanded'), state.props.isExpanded === true ? 'true' : 'false');
        assert.equal(button.getAttribute('aria-label'), 'Expand all rows');
        const turn = cell.querySelector('[data-part="expandIcon"]').style.transform;
        assert.equal(turn.indexOf(state.props.isExpanded === true ? '270deg' : '90deg') !== -1, true, 'the chevron turned');
      });
    }
  }

});
