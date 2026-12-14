// Info: Upstream mount for the SideNavIcon probe (Plan 0162 U6): the icon
// box alone in an item (`ui-shell/side-nav/_side-nav.scss:407-424`): a
// flex box 16 wide with 24 after it holding a 16 glyph in the secondary
// icon color. Its `flex` acts only inside a flex row; in a plain `li` the
// box is as wide as the item and centers its glyph.

import { BODY_WIDTH, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { icon: 'home', $interactions: [] }
  }),
  target: '.cds--side-nav__icon',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    box: Object.freeze({ selector: '.cds--side-nav__icon' }),
    glyph: Object.freeze({ selector: '.cds--side-nav__icon > svg' })
  }),
  mount: function (React, upstream, props) {
    const Glyph = upstream.icon(props.icon);
    return sideNav(React, upstream, {
      children: React.createElement(upstream.SideNavItems, null,
        React.createElement(upstream.SideNavItem, null,
          React.createElement(upstream.SideNavIcon, null, React.createElement(Glyph))))
    });
  },
  cells: Object.freeze([
    { part: 'glyph', prop: 'width', cell: 'control.side_nav_icon_size' },
    { part: 'glyph', prop: 'fill', cell: 'color.side_nav_icon' },
    { part: 'box', prop: 'marginRight', cell: 'control.side_nav_icon_gap' },
    { part: 'box', prop: 'width', cell: 'control.side_nav_width', read: true }
  ])
});
