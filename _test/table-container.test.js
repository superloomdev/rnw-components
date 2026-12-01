// Info: TableContainer member. Every sample state under every template:
// `control.data_table_container_padding_top` above it; with a title or a
// description its header on `color.data_table_header_container` with its
// paddings, the title a level-2 heading in `color.data_table_title`, the
// description in `color.data_table_description`, capped from md and lg by
// the window.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.table-container.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';
import { atWindow, sides } from './header-shared.js';

afterEach(cleanup);

describe('TableContainer: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the header comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'TableContainer', state);
        const root = container.querySelector('[data-part="container"]');
        assert.equal(root.style.paddingTop, px('control.data_table_container_padding_top'));
        const header = container.querySelector('[data-part="header"]');
        assert.equal(header.style.backgroundColor, color('backgroundColor', 'data_table_header_container'));
        assert.equal(header.style.paddingTop, px('control.data_table_header_padding_top'));
        assert.equal(header.style.paddingBottom, px('control.data_table_header_padding_bottom'));
        assert.equal(header.style.paddingLeft, px('control.data_table_header_padding_inline'));
        const title = container.querySelector('[data-part="title"] [role="heading"]');
        assert.equal(title !== null, typeof state.props.title === 'string', 'the title heading');
        if (title !== null) {
          assert.equal(title.getAttribute('aria-level'), '2');
          assert.equal(title.style.color, color('color', 'data_table_title'));
        }
        const description = container.querySelector('[data-part="description"]');
        assert.equal(description !== null, typeof state.props.description === 'string', 'the description');
        if (description !== null) {
          assert.equal(description.style.color, color('color', 'data_table_description'));
        }
      });
    }
  }

});

describe('TableContainer: the description cap is read from the window', function () {

  const state = SAMPLE.find(function (entry) {
    return entry.label === 'longDescription';
  });

  test('carbon: none below md, the md cap from md, the lg cap from lg', async function () {
    const md = sides('md');
    const lg = sides('lg');
    const cases = [[md.below, ''], [md.above, 'control.data_table_description_max_width_md'], [lg.above, 'control.data_table_description_max_width']];
    for (const [width, token] of cases) {
      await atWindow(width, async function () {
        const { container, px } = await renderState('carbon', 'TableContainer', state);
        assert.equal(container.querySelector('[data-part="description"]').style.maxWidth, token === '' ? '' : px(token), 'window ' + width);
        await cleanup();
      });
    }
  });

});
