// Info: Upstream mount for the PaginationSkeleton probe (recipes/m6-s10.md).

export default Object.freeze({
  bodyWidth: 800,
  states: Object.freeze({
    'default': { $interactions: [] }
  }),
  target: '.cds--pagination',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--pagination.cds--skeleton' }),
    left: Object.freeze({ selector: '.cds--pagination__left' }),
    right: Object.freeze({ selector: '.cds--pagination__right' }),
    texts: Object.freeze({ selector: '.cds--skeleton__text', all: true })
  }),
  mount: function (React, upstream) {
    return React.createElement(upstream.PaginationSkeleton, null);
  },
  cells: Object.freeze([
    { part: 'root', prop: 'backgroundColor', cell: 'color.pagination_container' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.pagination_divider' },
    { part: 'texts', index: 0, prop: 'width', cell: 'control.pagination_skeleton_width_medium' },
    { part: 'texts', index: 1, prop: 'width', cell: 'control.pagination_skeleton_width_short' },
    { part: 'texts', index: 2, prop: 'width', cell: 'control.pagination_skeleton_width_long' },
    { part: 'texts', index: 3, prop: 'width', cell: 'control.pagination_skeleton_width_medium' },
    { part: 'texts', index: 0, prop: 'marginRight', cell: 'control.pagination_text_gap' }
  ])
});
