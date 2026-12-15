// Info: Upstream mount for the SideNavDetails probe (Plan 0162 U6): a block
// holding an `h2` title and its children. The pinned stylesheet has no rule
// for `.cds--side-nav__details` or `.cds--side-nav__title`: the reset's
// heading and the navigation's inherited text draw it.

import { BODY_WIDTH, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'default': { title: 'Workspace', text: 'Acme production', $interactions: [] }
  }),
  target: '.cds--side-nav__details',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    details: Object.freeze({ selector: '.cds--side-nav__details' }),
    title: Object.freeze({ selector: 'h2.cds--side-nav__title' })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, { children: React.createElement(upstream.SideNavDetails, { title: props.title }, props.text) });
  },
  cells: Object.freeze([
    { part: 'title', prop: 'type', cell: 'type.body_compact_01' },
    { part: 'details', prop: 'type', cell: 'type.body_compact_01' },
    { part: 'details', prop: 'color', cell: 'color.side_nav_link_label' }
  ])
});
