// Info: Upstream mount for the Pagination probe (recipes/m6-s10.md). The
// body is wider than the 42rem container step, so every block shows.

const STATIC = { $interactions: [] };
const BASE = { pageSizes: [10, 20, 30, 40, 50], pageSize: 10, totalItems: 103, page: 1 };

export default Object.freeze({
  bodyWidth: 800,
  states: Object.freeze({
    'default': Object.assign({}, BASE),
    'sm': Object.assign({ size: 'sm' }, BASE, STATIC),
    'lg': Object.assign({ size: 'lg' }, BASE, STATIC),
    'lastPage': Object.assign({}, BASE, { page: 11 }, STATIC),
    'disabled': Object.assign({ disabled: true }, BASE, STATIC),
    'unknown': Object.assign({ pagesUnknown: true }, BASE, STATIC),
    'selectHover': Object.assign({}, BASE, { $target: '.cds--select__item-count .cds--select-input', $interactions: ['hover'] })
  }),
  target: '.cds--pagination__button--forward',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--pagination' }),
    left: Object.freeze({ selector: '.cds--pagination__left' }),
    right: Object.freeze({ selector: '.cds--pagination__right' }),
    texts: Object.freeze({ selector: 'span.cds--pagination__text, label.cds--pagination__text', all: true }),
    count: Object.freeze({ selector: '.cds--pagination__items-count' }),
    selects: Object.freeze({ selector: '.cds--select-input', all: true, optional: true }),
    arrows: Object.freeze({ selector: '.cds--select__arrow', all: true, optional: true }),
    buttons: Object.freeze({ selector: '.cds--pagination__button', all: true }),
    buttonGlyphs: Object.freeze({ selector: '.cds--pagination__button svg', all: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.Pagination, {
      backwardText: 'Previous page',
      disabled: props.disabled === true,
      forwardText: 'Next page',
      itemsPerPageText: 'Items per page:',
      page: props.page,
      pageSize: props.pageSize,
      pageSizes: props.pageSizes,
      pagesUnknown: props.pagesUnknown === true,
      size: props.size,
      totalItems: props.totalItems
    });
  },
  cells: Object.freeze([
    { part: 'root', prop: 'height', cell: 'size.size_medium', state: 'default' },
    { part: 'root', prop: 'height', cell: 'size.size_small', state: 'sm' },
    { part: 'root', prop: 'height', cell: 'size.size_large', state: 'lg' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.pagination_container', state: 'default' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.pagination_divider', state: 'default' },
    { part: 'root', prop: 'borderTopWidth', cell: 'control.pagination_divider_width', state: 'default' },
    { part: 'root', prop: 'type', cell: 'type.pagination', state: 'default' },
    { part: 'texts', index: 0, prop: 'color', cell: 'color.pagination_label', state: 'default' },
    { part: 'count', prop: 'color', cell: 'color.pagination_count_label', state: 'default' },
    { part: 'count', prop: 'marginLeft', cell: 'control.pagination_text_gap', state: 'default' },
    { part: 'left', prop: 'paddingLeft', cell: 'control.pagination_padding_inline', state: 'default' },
    { part: 'right', prop: 'borderLeftColor', cell: 'color.pagination_divider', state: 'default' },
    { part: 'selects', index: 0, prop: 'paddingLeft', cell: 'control.pagination_select_padding_start', state: 'default' },
    { part: 'selects', index: 0, prop: 'paddingRight', cell: 'control.pagination_select_padding_end', state: 'default' },
    { part: 'selects', index: 0, prop: 'backgroundColor', cell: 'color.pagination_select_container_hover', state: 'selectHover', interaction: 'hover' },
    { part: 'buttons', index: 0, prop: 'width', cell: 'size.size_medium', state: 'default' },
    { part: 'buttons', index: 0, prop: 'borderLeftColor', cell: 'color.pagination_divider', state: 'default' },
    { part: 'buttonGlyphs', index: 0, prop: 'fill', cell: 'color.pagination_button_icon_disabled', state: 'default' },
    { part: 'buttonGlyphs', index: 1, prop: 'fill', cell: 'color.pagination_button_icon', state: 'default' },
    { part: 'buttons', index: 1, prop: 'backgroundColor', cell: 'color.pagination_button_container_hover', state: 'default', interaction: 'hover' }
  ])
});
