// Info: Upstream mount for the Content probe (Plan 0162 U5): the main
// region alone, its 2rem padding and primary text (`content/_content.scss:16-20`).
// Its offsets after a fixed header or a side navigation (`:22-33`) belong
// to layouts that are out of flow upstream and in flow in ours.

export default Object.freeze({
  bodyWidth: 400,
  states: Object.freeze({
    'default': { text: 'Main content', $interactions: [] }
  }),
  target: '.cds--content',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    content: Object.freeze({ selector: '.cds--content' })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.Content, null, props.text);
  },
  cells: Object.freeze([
    { part: 'content', prop: 'paddingTop', cell: 'control.content_padding' },
    { part: 'content', prop: 'paddingLeft', cell: 'control.content_padding' },
    { part: 'content', prop: 'color', cell: 'color.content_label' },
    { part: 'content', prop: 'type', cell: 'type.body01', read: true }
  ])
});
