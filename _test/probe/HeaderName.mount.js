// Info: Upstream mount for the HeaderName probe (Plan 0162 U5): the name
// with a prefix and without one, inside a Header (`_header.scss:158-200`);
// its end padding is 16 below md (`--viewport 375`).

import { BODY_WIDTH, shell } from './header-shell.js';

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 120,
  stage: true,
  states: Object.freeze({
    'default': { name: { prefix: 'Acme', label: 'Platform', href: '#' } },
    'noPrefix': { name: { label: 'Platform', href: '#' } }
  }),
  target: 'a.cds--header__name',
  interactions: Object.freeze(['hover', 'focus']),
  parts: Object.freeze({
    name: Object.freeze({ selector: 'a.cds--header__name' }),
    prefix: Object.freeze({ selector: '.cds--header__name--prefix', optional: true }),
    label: Object.freeze({ selector: 'a.cds--header__name > span:last-child' })
  }),
  mount: function (React, upstream, props) {
    return shell(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'name', prop: 'type', cell: 'type.header_name' },
    { part: 'prefix', prop: 'type', cell: 'type.header_name_prefix' },
    { part: 'name', prop: 'color', cell: 'color.header_name_label' },
    { part: 'name', prop: 'color', cell: 'color.header_name_label', interaction: 'hover' },
    { part: 'name', prop: 'borderTopColor', cell: 'color.focus', interaction: 'focus' },
    { part: 'name', prop: 'borderTopWidth', cell: 'control.header_name_focus_width', interaction: 'focus' },
    { part: 'name', prop: 'paddingLeft', cell: 'control.header_name_padding_start' },
    { part: 'name', prop: 'paddingRight', cell: 'control.header_name_padding_end' },
    { part: 'name', prop: 'paddingRight', cell: 'control.header_name_padding_end_sm' }
  ])
});
