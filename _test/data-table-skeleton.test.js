// Info: DataTableSkeleton composite. Every sample state under every
// template: the header's bars and the toolbar as `showHeader` and
// `showToolbar` say, `columnCount` head cells holding a label or a bar in
// `color.data_table_skeleton_head_bar`, and `rowCount` rows of a
// `control.data_table_skeleton_bar_width` by
// `control.data_table_skeleton_bar_height` bar per cell, at least the row
// height of `size`.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/data-table/sample.data-table-skeleton.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState, sizeToken } from './data-table-shared.js';

afterEach(cleanup);

describe('DataTableSkeleton: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the skeleton comes from the theme', async function () {
        const { color, container, px } = await renderState(template, 'DataTableSkeleton', state);
        const rows = state.props.rowCount === undefined ? 5 : state.props.rowCount;
        const columns = state.props.columnCount === undefined ? 5 : state.props.columnCount;
        assert.equal(container.querySelector('[data-part="header"]') !== null, state.props.showHeader !== false);
        assert.equal(container.querySelector('[data-part="toolbar"]') !== null, state.props.showToolbar !== false);
        assert.equal(container.querySelectorAll('[data-part="headCell"]').length, columns);
        assert.equal(container.querySelectorAll('[data-part="headBar"]').length, state.props.headers === undefined ? columns : 0);
        const bodyRows = container.querySelectorAll('[data-part="rowGroup"] > [data-part="row"]');
        assert.equal(bodyRows.length, rows);
        assert.equal(bodyRows[0].style.minHeight, px(sizeToken(state.props.size)));
        assert.equal(container.querySelectorAll('[data-part="cell"]').length, rows * columns);
        const bar = container.querySelector('[data-part="cell"] > *');
        assert.equal(bar.style.width, px('control.data_table_skeleton_bar_width'));
        assert.equal(bar.style.height, px('control.data_table_skeleton_bar_height'));
        const headBar = container.querySelector('[data-part="headBar"]');
        if (headBar !== null) {
          assert.equal(headBar.style.backgroundColor, color('backgroundColor', 'data_table_skeleton_head_bar'));
        }
      });
    }
  }

});
