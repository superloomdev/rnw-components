// Info: Upstream mount for the SideNavFooter probe (Plan 0162 U6): a
// `footer` holding the toggle button, its icon box (a 20 glyph drawn 16,
// `ui-shell/side-nav/_side-nav.scss:407-424`: the chevron collapsed, the
// close expanded) and its visually hidden text. The pinned stylesheet has no
// rule for `.cds--side-nav__footer` or `.cds--side-nav__toggle`.

import { BODY_WIDTH, sideNav } from './side-nav-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 200,
  stage: true,
  states: Object.freeze({
    'collapsed': { expanded: false },
    'expanded': { expanded: true }
  }),
  target: 'button.cds--side-nav__toggle',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    footer: Object.freeze({ selector: 'footer.cds--side-nav__footer' }),
    toggle: Object.freeze({ selector: 'button.cds--side-nav__toggle' }),
    box: Object.freeze({ selector: 'button.cds--side-nav__toggle .cds--side-nav__icon' }),
    glyph: Object.freeze({ selector: 'button.cds--side-nav__toggle .cds--side-nav__icon > svg' }),
    text: Object.freeze({ selector: 'button.cds--side-nav__toggle .cds--assistive-text' })
  }),
  mount: function (React, upstream, props) {
    return sideNav(React, upstream, {
      children: React.createElement(upstream.SideNavFooter, { expanded: props.expanded === true, onToggle: function () {} })
    });
  },
  cells: Object.freeze([
    { part: 'toggle', prop: 'backgroundColor', cell: 'color.side_nav_container', read: true },
    { part: 'toggle', prop: 'type', cell: 'type.body_compact_01' },
    { part: 'toggle', prop: 'borderTopWidth', cell: 'border.width_01', read: true },
    { part: 'glyph', prop: 'width', cell: 'control.side_nav_icon_size' },
    { part: 'glyph', prop: 'fill', cell: 'color.side_nav_icon' },
    { part: 'toggle', prop: 'outlineColor', cell: 'color.focus', interaction: 'focus', read: true }
  ])
});
