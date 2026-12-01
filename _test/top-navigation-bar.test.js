// Info: TopNavigationBar composite. Every sample state under every
// template: the bar's fill and rule, the row's height; both seats as wide
// as the seat rule says (none with no actions, the single width with one a
// side, the seat width with more or with text actions); the title and its
// second line in the middle, or the page's heading under the row in
// `headerMode`; an active glyph action on its fill; the text actions'
// paddings and cells; the content under the bar.

import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';

import SAMPLE from '../component/composite/mobile/sample.top-navigation-bar.js';
import { cleanup } from './harness/render.js';
import { TEMPLATE_NAMES, renderState } from './data-table-shared.js';

afterEach(cleanup);


/********************************************************************
The seat width a state's actions call for.

@param {Object} props - The state's props
@param {Object} t     - The built tokens

@return {Number} - The width
*********************************************************************/
function seatWidthOf (props, t) {

  const left = Array.isArray(props.leftItems) ? props.leftItems.length : 0;
  const right = Array.isArray(props.rightItems) ? props.rightItems.length : 0;
  if (props.leftLink !== undefined || props.rightLink !== undefined) {
    return t['control.top_navigation_bar_seat_width'];
  }
  if (left === 0 && right === 0) {
    return 0;
  }
  return left <= 1 && right <= 1 ? t['control.top_navigation_bar_seat_width_single'] : t['control.top_navigation_bar_seat_width'];

}

describe('TopNavigationBar: every sample state under every template', function () {

  for (const template of TEMPLATE_NAMES) {
    for (const state of SAMPLE) {
      test(template + ' / ' + state.label + ': the bar comes from the theme', async function () {
        const { color, container, px, t } = await renderState(template, 'TopNavigationBar', state);
        const props = state.props;
        const bar = container.querySelector('[role="toolbar"]');
        assert.equal(bar.style.backgroundColor, color('backgroundColor', 'top_navigation_bar_container'));
        assert.equal(bar.style.borderBottomColor, color('borderBottomColor', 'top_navigation_bar_border'));
        assert.equal(bar.style.borderBottomWidth, px('border.width_01'));
        assert.equal(bar.querySelector('[data-part="headerRow"]').style.minHeight, px('control.top_navigation_bar_height'));
        const width = seatWidthOf(props, t) + 'px';
        assert.equal(bar.querySelector('[data-part="startSeat"]').style.minWidth, width, 'start seat');
        assert.equal(bar.querySelector('[data-part="endSeat"]').style.minWidth, width, 'end seat');
        const titles = Array.from(bar.querySelectorAll('[data-part="titleArea"] [dir="auto"]')).map(function (node) {
          return node.textContent;
        });
        const lines = typeof props.subTitle === 'string' ? [props.title, props.subTitle] : [props.title];
        assert.deepEqual(titles, props.headerMode === true ? [] : lines, 'the middle');
        const page = bar.querySelector('[data-part="page"]');
        assert.equal(page !== null, props.headerMode === true);
        if (page !== null) {
          assert.deepEqual(Array.from(page.querySelectorAll('[dir="auto"]')).map(function (node) {
            return node.textContent;
          }), lines);
          assert.equal(page.style.paddingLeft, px('control.top_navigation_bar_page_padding_inline'));
          assert.equal(page.style.marginBottom, px('control.top_navigation_bar_page_gap'));
        }
        const items = [].concat(props.leftItems || [], props.rightItems || []);
        const seats = Array.from(bar.querySelectorAll('[data-part="itemSeat"] [data-part="glyphButton"]'));
        assert.equal(seats.length, items.length);
        items.forEach(function (item, index) {
          assert.equal(seats[index].getAttribute('aria-label'), item.text);
          assert.equal(seats[index].style.backgroundColor, item.active === true ? color('backgroundColor', 'top_navigation_bar_item_active') : '', item.text + ': fill');
        });
        const actions = Array.from(bar.querySelectorAll('[data-part="textAction"]'));
        assert.equal(actions.length, (props.leftLink ? 1 : 0) + (props.rightLink ? 1 : 0));
        if (props.leftLink) {
          assert.equal(actions[0].style.paddingTop, px('control.top_navigation_bar_link_padding_block'));
          assert.equal(actions[0].style.paddingLeft, px('control.top_navigation_bar_link_padding_outer'));
          assert.equal(actions[0].style.paddingRight, px('control.top_navigation_bar_link_padding_inner'));
          assert.equal(actions[1].style.paddingRight, px('control.top_navigation_bar_link_padding_outer'));
          assert.equal(actions[0].querySelector('[dir="auto"]').style.color, color('color', 'top_navigation_bar_link'));
        }
        const content = bar.querySelector('[data-part="content"]');
        assert.equal(content !== null, typeof props.children === 'string');
        if (content !== null) {
          assert.equal(content.textContent, props.children);
          assert.equal(content.style.paddingBottom, px('control.top_navigation_bar_content_padding'));
        }
      });
    }
  }

});
