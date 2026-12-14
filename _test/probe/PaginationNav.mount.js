// Info: Upstream mount for the PaginationNav probe (recipes/m6-s10.md). Ten
// pages, five shown; `middle` opens an overflow on both sides.

const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 800,
  states: Object.freeze({
    'default': { page: 0, totalItems: 10, itemsShown: 5 },
    'md': Object.assign({ page: 0, totalItems: 10, itemsShown: 5, size: 'md' }, STATIC),
    'sm': Object.assign({ page: 0, totalItems: 10, itemsShown: 5, size: 'sm' }, STATIC),
    'middle': Object.assign({ page: 4, totalItems: 10, itemsShown: 5 }, STATIC)
  }),
  target: '.cds--pagination-nav__page:not(.cds--pagination-nav__page--active):not(.cds--pagination-nav__page--select)',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    nav: Object.freeze({ selector: '.cds--pagination-nav' }),
    items: Object.freeze({ selector: '.cds--pagination-nav__list-item', all: true }),
    pages: Object.freeze({ selector: 'button.cds--pagination-nav__page', all: true }),
    active: Object.freeze({ selector: '.cds--pagination-nav__page--active' }),
    activeBar: Object.freeze({ selector: '.cds--pagination-nav__page--active', pseudo: '::after' }),
    overflows: Object.freeze({ selector: '.cds--pagination-nav__select', all: true, optional: true }),
    overflowGlyphs: Object.freeze({ selector: '.cds--pagination-nav__select-icon', all: true, optional: true }),
    directions: Object.freeze({ selector: '.cds--pagination-nav__list-item > .cds--btn, .cds--pagination-nav__list-item .cds--popover-container > .cds--btn', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.PaginationNav, {
      itemsShown: props.itemsShown,
      page: props.page,
      size: props.size,
      totalItems: props.totalItems
    });
  },
  cells: Object.freeze([
    { part: 'active', prop: 'height', cell: 'size.size_large', state: 'default' },
    { part: 'active', prop: 'minWidth', cell: 'size.size_large', state: 'default' },
    { part: 'active', prop: 'height', cell: 'size.size_medium', state: 'md' },
    { part: 'active', prop: 'height', cell: 'size.size_small', state: 'sm' },
    { part: 'pages', index: 1, prop: 'paddingLeft', cell: 'control.pagination_nav_page_padding_inline', state: 'default' },
    { part: 'pages', index: 1, prop: 'type', cell: 'type.pagination_nav_page', state: 'default' },
    { part: 'active', prop: 'type', cell: 'type.pagination_nav_page_active', state: 'default' },
    { part: 'pages', index: 1, prop: 'color', cell: 'color.pagination_nav_page_label', state: 'default' },
    { part: 'pages', index: 1, prop: 'backgroundColor', cell: 'color.pagination_nav_page_container_hover', state: 'default', interaction: 'hover' },
    { part: 'pages', index: 1, prop: 'outlineColor', cell: 'color.pagination_nav_focus', state: 'default', interaction: 'focus' },
    { part: 'pages', index: 1, prop: 'outlineWidth', cell: 'control.pagination_nav_focus_width', state: 'default', interaction: 'focus' },
    { part: 'activeBar', prop: 'backgroundColor', cell: 'color.pagination_nav_indicator', state: 'default' },
    { part: 'activeBar', prop: 'cssHeight', cell: 'control.pagination_nav_indicator_height', state: 'default' }
  ])
});
