// Info: Upstream mount for the SkipToContent probe (recipes/m5-b15.md).
// upstream.SkipToContent { href } with its default children. The link is
// absolutely placed at the top start of its containing block: the staged
// body is that block. Rest is the 1 x 1 clipped box; focus reveals it.

export default Object.freeze({
  bodyWidth: 320,
  bodyHeight: 64,
  stage: true,
  states: Object.freeze({
    'default': {}
  }),
  target: '.cds--skip-to-content',
  interactions: Object.freeze(['focus']),
  parts: Object.freeze({
    link: Object.freeze({ selector: '.cds--skip-to-content' })
  }),
  mount: function (React, upstream) {
    return React.createElement(upstream.SkipToContent, { href: '#main-content' });
  },
  cells: Object.freeze([
    { part: 'link', prop: 'height', cell: 'control.skip_link_height', interaction: 'focus' },
    { part: 'link', prop: 'paddingLeft', cell: 'control.skip_link_padding_inline', interaction: 'focus' },
    { part: 'link', prop: 'borderTopWidth', cell: 'control.skip_link_border_width', interaction: 'focus' },
    { part: 'link', prop: 'borderTopColor', cell: 'color.skip_link_border', interaction: 'focus' },
    { part: 'link', prop: 'backgroundColor', cell: 'color.skip_link_container', interaction: 'focus' },
    { part: 'link', prop: 'color', cell: 'color.skip_link_label', interaction: 'focus' },
    { part: 'link', prop: 'zIndex', cell: 'stacking.skip_link', interaction: 'focus' },
    { part: 'link', prop: 'type', cell: 'type.skip_link', interaction: 'focus' }
  ])
});
