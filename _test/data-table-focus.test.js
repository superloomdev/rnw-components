// Info: The data table family's focus indicators, read the way a host's
// brand check reads them: every sort button, batch action, collapsed
// toolbar search and expand button draws no browser outline, and focus
// paints an element that was already drawn at rest (its ring) in the
// focus color its member names.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import DATA_TABLE from '../component/composite/data-table/sample.data-table.js';
import BATCH_ACTION from '../component/composite/data-table/sample.table-batch-action.js';
import TOOLBAR_SEARCH from '../component/composite/data-table/sample.table-toolbar-search.js';
import EXPAND_ROW from '../component/composite/data-table/sample.table-expand-row.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);

// Member -> its samples, the focusable part and the leaf its ring paints
const MEMBERS = Object.freeze([
  { name: 'DataTable', sample: DATA_TABLE, part: 'sort', leaf: 'focus' },
  { name: 'TableBatchAction', sample: BATCH_ACTION, part: 'action', leaf: 'data_table_batch_focus' },
  { name: 'TableToolbarSearch', sample: TOOLBAR_SEARCH, part: 'toolbarSearchTrigger', leaf: 'focus' },
  { name: 'TableExpandRow', sample: EXPAND_ROW, part: 'expandButton', leaf: 'focus' }
]);


/********************************************************************
The top border color of every element under a container, by element.

@param {Object} container - Rendered container

@return {Map} - Element -> its serialized `borderTopColor`
*********************************************************************/
function borderColors (container) {

  return new Map(Array.from(container.querySelectorAll('*')).map(function (node) {
    return [node, node.style.borderTopColor];
  }));

}

describe('DataTable: focus paints a ring drawn at rest, never the browser outline', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const member of MEMBERS) {
      test(template + ' / ' + member.name + ': every focusable part', async function () {
        let count = 0;
        for (const state of member.sample) {
          const { color, container } = await renderState(template, member.name, state);
          const targets = Array.from(container.querySelectorAll('[data-part="' + member.part + '"]'));

          // Each target: no browser outline, and focus changes a drawn element's border to the ring color
          for (const target of targets) {
            assert.equal(target.style.outlineStyle, 'none', state.label + ': no browser outline');
            const before = borderColors(container);
            await act(async function () {
              target.focus();
            });
            const painted = Array.from(before.keys()).filter(function (node) {
              return node.isConnected && node.style.borderTopColor !== before.get(node);
            }).map(function (node) {
              return node.style.borderTopColor;
            });
            assert.deepEqual(painted, [color('borderTopColor', member.leaf)], state.label + ': focus paints the ring drawn at rest');
            await act(async function () {
              target.blur();
            });
            count = count + 1;
          }
          await cleanup();
        }

        // The member's samples draw the part
        assert.equal(count > 0, true, member.name + ': a sample draws ' + member.part);
      });
    }
  }

});
