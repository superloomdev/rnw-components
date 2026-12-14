// Info: Upstream mount for the EmptyState probe (recipes/m6-s12.md):
// ibm-products' `EmptyState` (as `upstream.ibm`). The illustration is a
// host image: an 80 x 80 single-color svg as a data URI, the same source
// both pages draw.

const STATIC = { $interactions: [] };
const IMAGE = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80"><rect width="80" height="80" fill="#8d8d8d"/></svg>');
const BASE = { title: 'Start by adding data assets', subtitle: 'Click Upload assets to upload your data' };

export default Object.freeze({
  bodyWidth: 400,
  states: Object.freeze({
    'default': Object.assign({}, BASE, STATIC),
    'small': Object.assign({ size: 'sm' }, BASE, STATIC),
    'actions': Object.assign({ action: true, link: true }, BASE, STATIC),
    'illustration': Object.assign({ illustration: true }, BASE, STATIC),
    'illustrationSmall': Object.assign({ illustration: true, size: 'sm' }, BASE, STATIC),
    'illustrationLeft': Object.assign({ illustration: true, position: 'left' }, BASE, STATIC)
  }),
  target: '.c4p--empty-state',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.c4p--empty-state' }),
    illustration: Object.freeze({ selector: '.c4p--empty-state__illustration', optional: true }),
    content: Object.freeze({ selector: '.c4p--empty-state__content' }),
    header: Object.freeze({ selector: '.c4p--empty-state__header' }),
    subtitle: Object.freeze({ selector: '.c4p--empty-state__subtitle', optional: true }),
    action: Object.freeze({ selector: '.c4p--empty-state__action-button', optional: true }),
    link: Object.freeze({ selector: '.c4p--empty-state__link', optional: true })
  }),
  mount: function (React, upstream, props) {
    const noop = function () {};
    return React.createElement(upstream.ibm.EmptyState, {
      action: props.action === true ? { kind: 'tertiary', onClick: noop, text: 'Create new' } : undefined,
      illustration: props.illustration === true ? IMAGE : undefined,
      illustrationDescription: 'Illustration',
      illustrationPosition: props.position || 'top',
      link: props.link === true ? { href: '#', text: 'View documentation' } : undefined,
      size: props.size || 'lg',
      subtitle: props.subtitle,
      title: props.title
    });
  },
  cells: Object.freeze([
    { part: 'header', prop: 'type', cell: 'type.empty_state_title', state: 'default' },
    { part: 'header', prop: 'type', cell: 'type.empty_state_title_small', state: 'small' },
    { part: 'header', prop: 'color', cell: 'color.empty_state_title', state: 'default' },
    { part: 'header', prop: 'paddingBottom', cell: 'control.empty_state_title_gap', state: 'default' },
    { part: 'subtitle', prop: 'type', cell: 'type.empty_state_subtitle', state: 'default' },
    { part: 'subtitle', prop: 'type', cell: 'type.empty_state_subtitle_small', state: 'small' },
    { part: 'subtitle', prop: 'color', cell: 'color.empty_state_subtitle', state: 'default' },
    { part: 'subtitle', prop: 'paddingBottom', cell: 'control.empty_state_subtitle_gap', state: 'default' },
    { part: 'illustration', prop: 'width', cell: 'control.empty_state_illustration_size', state: 'illustration' },
    { part: 'illustration', prop: 'width', cell: 'control.empty_state_illustration_size_small', state: 'illustrationSmall' },
    { part: 'illustration', prop: 'marginBottom', cell: 'control.empty_state_illustration_gap', state: 'illustration' },
    { part: 'action', prop: 'marginBottom', cell: 'control.empty_state_action_gap', state: 'actions' }
  ])
});
