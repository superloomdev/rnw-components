// Info: StructuredListCell member. Every sample state under every
// template: a body cell's label in `color.structured_list_cell_label`
// between `control.structured_list_cell_padding_top` and
// `control.structured_list_cell_padding_bottom`, its start
// `control.structured_list_padding_start` as the row's first cell, its end
// `control.structured_list_padding_inline` (selection
// `control.structured_list_selection_padding_inline`, condensed
// `control.structured_list_padding_condensed`, flush
// `control.structured_list_flush_padding_end` and no start); a head cell's
// label in `color.structured_list_head_label`; and a hidden copy of the
// text, out of the accessibility tree, that measures its column, a body
// cell's max-content share capped at `control.structured_list_cell_max_width`;
// a copy's width read from its fractional box where the host has one.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { act } from 'react';

import * as factories from 'rnw-components/all';
import SAMPLE from '../component/composite/structured-list/sample.structured-list-cell.js';
import { createTableContext } from '../component/composite/structured-list/structured-list-context.js';
import { Lib, buildNative, buildSystem } from './harness/system.js';
import { React, cleanup, cssValue, render } from './harness/render.js';
import { TEMPLATE_NAMES, registryFor, renderSample } from './header-shared.js';

afterEach(cleanup);

describe('StructuredListCell: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the cell comes from the theme', async function () {
        const t = buildNative(template).tokens;
        const list = state.wrappers[0].props;
        const head = state.props.head === true;
        const condensed = list.isCondensed === true;
        const flush = list.isFlush === true;
        const container = await renderSample(registryFor(template), 'StructuredListCell', state);
        const cell = container.querySelector(head ? '[data-part="headCell"]' : '[data-part="cell"]');
        assert.equal(cell.getAttribute('role'), head ? 'columnheader' : 'cell');
        const top = condensed ? t['control.structured_list_padding_condensed'] : t[head ? 'control.structured_list_head_padding_top' : 'control.structured_list_cell_padding_top'];
        const bottom = condensed ? t['control.structured_list_padding_condensed'] : t[head ? 'control.structured_list_head_padding_bottom' : 'control.structured_list_cell_padding_bottom'];
        const inline = condensed ? t['control.structured_list_padding_condensed'] : t[list.selection === true ? 'control.structured_list_selection_padding_inline' : 'control.structured_list_padding_inline'];
        assert.equal(cell.style.paddingTop, top + 'px');
        assert.equal(cell.style.paddingBottom, bottom + 'px');
        assert.equal(cell.style.paddingLeft, (flush ? 0 : t['control.structured_list_padding_start']) + 'px', 'the first cell\'s start');
        assert.equal(cell.style.paddingRight, (flush ? t['control.structured_list_flush_padding_end'] : inline) + 'px');
        const label = cell.querySelector('[data-part="label"]');
        assert.equal(label.textContent, state.props.children);
        assert.equal(label.style.color, cssValue('color', t[head ? 'color.structured_list_head_label' : 'color.structured_list_cell_label']));
        const sizer = cell.querySelector('[aria-hidden="true"]');
        assert.equal(sizer !== null, true, 'the measuring copy');
        assert.equal(sizer.style.opacity, '0');
        assert.equal(sizer.style.position, 'absolute');
        assert.equal(sizer.textContent.indexOf(state.props.children) === 0, true, 'the whole text first');
      });
    }
  }

});

describe('StructuredListCell: the column measure', function () {

  test('a body cell\'s max-content share is capped at structured_list_cell_max_width; a head cell\'s is not', async function () {
    for (const template of ['default', 'carbon']) {
      const t = buildNative(template).tokens;
      for (const head of [false, true]) {
        // Record the hidden copy's layouts, then report a text wider than the
        // cap; `noWrap` makes its min-content its max, so one layout reports
        const layouts = [];
        const MeasuringText = React.forwardRef(function (p, ref) {
          if (typeof p.onLayout === 'function') {
            layouts.push(p.onLayout);
          }
          return React.createElement(Lib.ReactNative.Text, Object.assign({}, p, { ref: ref }));
        });
        const Registry = buildSystem(template, factories, {
          lib: Object.assign({}, Lib, { ReactNative: Object.assign({}, Lib.ReactNative, { Text: MeasuringText }) })
        });
        const maxes = [];
        const table = { condensed: false, flush: false, offset: 0, selection: false, report: function (key, entry) {
          if (entry !== null) {
            maxes.push(entry.max);
          }
        }, widthOf: function () {
          return null;
        } };
        const TableContext = createTableContext({ React: React });
        await render(React.createElement(TableContext.Provider, { value: table },
          React.createElement(Registry.StructuredListCell, { head: head, noWrap: true }, 'A text far wider than its cap')));
        await act(async function () {
          for (const onLayout of layouts) {
            onLayout({ nativeEvent: { layout: { height: 20, width: 2000, x: 0, y: 0 } } });
          }
        });
        const own = 2000 + t['control.structured_list_padding_start'] + t['control.structured_list_padding_inline'];
        assert.equal(maxes[maxes.length - 1], head ? own : t['control.structured_list_cell_max_width'], template + (head ? ' head' : ' body'));
        await cleanup();
      }
    }
  });

  test('a copy that has a fractional box reports it; the layout event\'s rounded width does not win', async function () {
    const t = buildNative('carbon').tokens;
    // A hidden copy whose node answers a fractional box, as a web node does
    const layouts = [];
    const BoxedText = React.forwardRef(function (p, ref) {
      if (typeof p.onLayout === 'function') {
        layouts.push(p.onLayout);
      }
      React.useImperativeHandle(ref, function () {
        return { getBoundingClientRect: function () {
          return { height: 20, left: 0, top: 0, width: 123.45 };
        } };
      });
      return React.createElement(Lib.ReactNative.Text, Object.assign({}, p, { ref: undefined }));
    });
    const Registry = buildSystem('carbon', factories, {
      lib: Object.assign({}, Lib, { ReactNative: Object.assign({}, Lib.ReactNative, { Text: BoxedText }) })
    });
    const maxes = [];
    const table = { condensed: false, flush: false, offset: 0, selection: false, report: function (key, entry) {
      if (entry !== null) {
        maxes.push(entry.max);
      }
    }, widthOf: function () {
      return null;
    } };
    const TableContext = createTableContext({ React: React });
    await render(React.createElement(TableContext.Provider, { value: table },
      React.createElement(Registry.StructuredListCell, { noWrap: true }, 'API gateway')));
    await act(async function () {
      for (const onLayout of layouts) {
        onLayout({ nativeEvent: { layout: { height: 20, width: 123, x: 0, y: 0 } } });
      }
    });
    assert.equal(maxes[maxes.length - 1], 123.45 + t['control.structured_list_padding_start'] + t['control.structured_list_padding_inline']);
  });

});
