// Info: DataTable composite. Every sample state under every template: the
// container, a head cell per header and a body row per row, the rows in
// the sort's order; a press on a sortable head cell cycles its sort
// (ascending, descending, none) and tells `onSort`.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import SAMPLE from '../component/composite/data-table/sample.data-table.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);


/********************************************************************
The first column's labels, top to bottom.

@param {Object} container - Rendered container

@return {Array} - The texts
*********************************************************************/
function firstColumn (container) {

  return Array.from(container.querySelectorAll('[data-part="rowGroup"] > [data-part="row"]')).map(function (row) {
    return row.querySelector('[data-part="label"]').textContent;
  });

}

describe('DataTable: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the table comes from the data', async function () {
        const { container } = await renderState(template, 'DataTable', state);
        assert.equal(container.querySelectorAll('[role="table"]').length, 1);
        assert.equal(container.querySelectorAll('[data-part="headCell"]').length, 3);
        assert.equal(container.querySelectorAll('[data-part="rowGroup"] > [data-part="row"]').length, 3);
        assert.equal(container.querySelectorAll('[data-part="sort"]').length, state.props.isSortable === true ? 3 : 0, 'sort buttons only when sortable');
        assert.equal(container.querySelector('[data-part="header"]') !== null, typeof state.props.title === 'string', 'the container header with a title');
        let expected = ['Gateway', 'Balancer', 'Proxy'];
        if (state.props.sortDirection === 'ASC') {
          expected = ['Balancer', 'Gateway', 'Proxy'];
        }
        if (state.props.sortDirection === 'DESC') {
          expected = ['Proxy', 'Gateway', 'Balancer'];
        }
        assert.deepEqual(firstColumn(container), expected);
      });
    }
  }

});

describe('DataTable: a press cycles the sort', function () {

  test('carbon / sortable: ascending, descending, none', async function () {
    const calls = [];
    const state = Object.assign({}, SAMPLE.find(function (entry) {
      return entry.label === 'sortable';
    }));
    state.props = Object.assign({}, state.props, { onSort: function (sort) {
      calls.push(sort.key + ' ' + sort.direction);
    } });
    const { container } = await renderState('carbon', 'DataTable', state);
    const press = async function () {
      const button = container.querySelector('[data-part="sort"]');
      await act(async function () {
        button.click();
      });
    };
    const cell = function () {
      return container.querySelector('[role="columnheader"]').getAttribute('aria-sort');
    };
    assert.equal(cell(), 'none');
    await press();
    assert.equal(cell(), 'ascending');
    assert.deepEqual(firstColumn(container), ['Balancer', 'Gateway', 'Proxy']);
    await press();
    assert.equal(cell(), 'descending');
    assert.deepEqual(firstColumn(container), ['Proxy', 'Gateway', 'Balancer']);
    await press();
    assert.equal(cell(), 'none');
    assert.deepEqual(firstColumn(container), ['Gateway', 'Balancer', 'Proxy']);
    assert.deepEqual(calls, ['name ASC', 'name DESC', 'name NONE']);
  });

});
