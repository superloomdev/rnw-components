// Info: A sample state's own stage. A state may carry `frame: { height }`,
// the stage of its cell only: `stateFrame` lays it over the row's frame on
// both measurement pages, and the reference's `mount` draws the upstream
// layer on it (TagSet's `allTagsLow`, the dialog's 90 % outcome).

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { stateFrame } from './harness/sample.js';
import { React } from './harness/render.js';
import SAMPLE from '../component/molecule/tag/sample.tag-set.js';
import REFERENCE from '../component/molecule/tag/reference.tag-set.js';

const ROW_FRAME = Object.freeze({ width: 320, height: 560, stage: true });

describe('sample state frame: the stage of one cell', function () {

  test('a state with no frame keeps the row\'s frame', function () {
    assert.equal(stateFrame(ROW_FRAME, { label: 'fits', props: {} }), ROW_FRAME);
    assert.equal(stateFrame(undefined, { label: 'fits', frame: { height: 400 }, props: {} }), undefined);
  });

  test('a state\'s height stages its own cell and keeps the row\'s width and stage', function () {
    const frame = stateFrame(ROW_FRAME, { label: 'low', frame: { height: 400 }, props: {} });
    assert.deepEqual(Object.assign({}, frame), { width: 320, height: 400, stage: true });
    assert.equal(ROW_FRAME.height, 560);
  });

  test('the reference mount draws the upstream layer on the state\'s stage', function () {
    const state = SAMPLE.find(function (entry) {
      return entry.label === 'allTagsLow';
    });
    assert.equal(state.frame.height, 400);
    const upstream = { TagSet: 'tag-set', TagSetModal: 'tag-set-modal' };
    const element = REFERENCE.mount(React, upstream, state.props, stateFrame(REFERENCE.body, state));
    assert.equal(element.props.style.height, 400);
    assert.equal(element.props.style.width, 320);
  });

});
