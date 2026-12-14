// Info: Upstream mount for the BreadcrumbSkeleton probe (recipes/m5-b16.md).

export default Object.freeze({
  bodyWidth: 600,
  states: Object.freeze({
    'default': {},
    'two': { items: 2 },
    'noTrailingSlash': { noTrailingSlash: true },
    'small': { size: 'sm' }
  }),
  target: null,
  interactions: Object.freeze([]),
  parts: Object.freeze({
    items: Object.freeze({ selector: '.cds--breadcrumb-item', all: true }),
    bars: Object.freeze({ selector: '.cds--skeleton .cds--link', all: true }),
    separators: Object.freeze({ selector: '.cds--breadcrumb-item', pseudo: '::after', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.BreadcrumbSkeleton, { items: props.items, noTrailingSlash: props.noTrailingSlash === true, size: props.size });
  },
  cells: Object.freeze([
    { part: 'bars', index: 0, prop: 'width', cell: 'control.breadcrumb_skeleton_width' },
    { part: 'bars', index: 0, prop: 'height', cell: 'control.breadcrumb_skeleton_height' },
    { part: 'items', index: 0, prop: 'marginRight', cell: 'control.breadcrumb_gap' }
  ])
});
