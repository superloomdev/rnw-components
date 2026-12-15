// Info: Upstream mount for the SideNavHeader probe (Plan 0162 U6): a
// `header` holding the icon box and its text, at the navigation's top. The
// pinned stylesheet has no rule for `.cds--side-nav__header`: only the icon
// box is styled (`ui-shell/side-nav/_side-nav.scss:407-424`), and its
// `flex` acts only in a flex row, so the box spans the header.

import { BODY_WIDTH, LINKS, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { icon: 'user', text: 'Ada Lovelace', $interactions: [] }
  }),
  target: 'header.cds--side-nav__header',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    header: Object.freeze({ selector: 'header.cds--side-nav__header' }),
    box: Object.freeze({ selector: 'header.cds--side-nav__header .cds--side-nav__icon' }),
    glyph: Object.freeze({ selector: 'header.cds--side-nav__header .cds--side-nav__icon > svg' })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, {
      children: React.createElement(upstream.SideNavHeader, { renderIcon: upstream.icon(props.icon) }, props.text),
      items: [LINKS[0]]
    });
  },
  cells: Object.freeze([
    { part: 'header', prop: 'type', cell: 'type.body_compact_01' },
    { part: 'header', prop: 'color', cell: 'color.side_nav_link_label' },
    { part: 'header', prop: 'height', cell: 'control.side_nav_link_height', read: true },
    { part: 'glyph', prop: 'width', cell: 'control.side_nav_icon_size' },
    { part: 'glyph', prop: 'fill', cell: 'color.side_nav_icon' },
    { part: 'box', prop: 'marginRight', cell: 'control.side_nav_icon_gap' }
  ])
});
