// Info: Upstream mount for the Breadcrumb probe (recipes/m5-b16.md), which
// also measures BreadcrumbItem. Items follow our `items` data shape; an
// `{ overflow: [labels] }` entry becomes an item holding an OverflowMenu.
// The wrapper is the overflow's floating-menu container so its menu mounts
// inside the cell; `overflowOpen` opens it in `prepare`. In a window below
// md (`--viewport 375`) the body is the narrow set's 320 (U4c).

const TRAIL = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Product A', isCurrentPage: true }
];
const OVERFLOW = [
  { label: 'Home', href: '#home' },
  { overflow: ['Category', 'Sub-category'] },
  { label: 'Product A', isCurrentPage: true }
];

export default Object.freeze({
  bodyWidth: typeof window !== 'undefined' && window.innerWidth < 672 ? 320 : 600,
  bodyHeight: 200,
  states: Object.freeze({
    'default': { items: TRAIL },
    'noTrailingSlash': { items: TRAIL, noTrailingSlash: true },
    'small': { items: TRAIL, size: 'sm' },
    'overflow': { items: OVERFLOW },
    'overflowSmall': { items: OVERFLOW, size: 'sm' },
    'overflowOpen': { items: OVERFLOW, opened: true, $interactions: [] }
  }),
  target: '.cds--breadcrumb-item:first-child .cds--link',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    list: Object.freeze({ selector: '.cds--breadcrumb' }),
    items: Object.freeze({ selector: '.cds--breadcrumb-item', all: true }),
    separators: Object.freeze({ selector: '.cds--breadcrumb-item', pseudo: '::after', all: true }),
    links: Object.freeze({ selector: '.cds--breadcrumb-item .cds--link', all: true }),
    current: Object.freeze({ selector: '.cds--breadcrumb-item--current .cds--link, [aria-current="page"]', optional: true }),
    overflow: Object.freeze({ selector: '.cds--breadcrumb-item .cds--overflow-menu', optional: true }),
    overflowIcon: Object.freeze({ selector: '.cds--breadcrumb-item .cds--overflow-menu__icon', optional: true }),
    overflowUnderline: Object.freeze({ selector: '.cds--breadcrumb-item .cds--overflow-menu', pseudo: '::after', optional: true }),
    menu: Object.freeze({ selector: '.cds--breadcrumb-menu-options', optional: true }),
    caret: Object.freeze({ selector: '.cds--breadcrumb-menu-options', pseudo: '::after', optional: true })
  }),
  prepare: function (body, props) {
    if (props.opened === true && body.querySelector('.cds--breadcrumb-menu-options') === null) {
      const trigger = body.querySelector('.cds--breadcrumb-item .cds--overflow-menu');
      if (trigger !== null) {
        trigger.click();
      }
    }
  },
  mount: function (React, upstream, props) {
    const item = function (entry, index) {
      if (Array.isArray(entry.overflow)) {
        return React.createElement(upstream.BreadcrumbItem, { key: index },
          React.createElement(upstream.OverflowMenu, { 'aria-label': 'More pages' },
            entry.overflow.map(function (label, optionIndex) {
              return React.createElement(upstream.OverflowMenuItem, { key: optionIndex, itemText: label });
            })));
      }
      return React.createElement(upstream.BreadcrumbItem, { key: index, href: entry.href, isCurrentPage: entry.isCurrentPage === true }, entry.label);
    };
    return React.createElement('div', { 'data-floating-menu-container': true, style: { height: '100%', position: 'relative', width: '100%' } },
      React.createElement(upstream.Breadcrumb, { noTrailingSlash: props.noTrailingSlash === true, size: props.size }, props.items.map(item)));
  },
  cells: Object.freeze([
    { part: 'list', prop: 'type', cell: 'type.breadcrumb' },
    { part: 'list', prop: 'type', cell: 'type.breadcrumb_small', state: 'small' },
    { part: 'items', index: 0, prop: 'marginRight', cell: 'control.breadcrumb_gap' },
    { part: 'items', index: 0, prop: 'marginRight', cell: 'control.breadcrumb_gap_small', state: 'small' },
    { part: 'separators', index: 0, prop: 'color', cell: 'color.breadcrumb_separator' },
    { part: 'separators', index: 0, prop: 'marginLeft', cell: 'control.breadcrumb_gap' },
    { part: 'current', prop: 'color', cell: 'color.breadcrumb_current' },
    { part: 'links', index: 0, prop: 'color', cell: 'color.link_primary' },
    { part: 'links', index: 0, prop: 'minWidth', cell: 'control.breadcrumb_link_min_width_small', state: 'small' },
    { part: 'overflow', prop: 'width', cell: 'control.breadcrumb_overflow_width', state: 'overflow' },
    { part: 'overflow', prop: 'height', cell: 'control.breadcrumb_overflow_height', state: 'overflow' },
    { part: 'overflow', prop: 'height', cell: 'control.breadcrumb_overflow_height_small', state: 'overflowSmall' },
    { part: 'overflowIcon', prop: 'fill', cell: 'color.breadcrumb_overflow_icon', state: 'overflow' },
    { part: 'caret', prop: 'borderBottomWidth', cell: 'control.breadcrumb_overflow_caret_size', state: 'overflowOpen' },
    { part: 'caret', prop: 'borderBottomColor', cell: 'color.breadcrumb_overflow_caret', state: 'overflowOpen' }
  ])
});
