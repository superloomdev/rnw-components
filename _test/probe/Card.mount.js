// Info: Upstream mount for the Card probe (recipes/m6-s11.md): ibm-products'
// `ProductiveCard` (the roster twin), reached as `upstream.ibm` (the probe and
// reference entries expose `@carbon/ibm-products` there; slice 11 U1).

const STATIC = { $interactions: [] };
const BASE = { title: 'Title', label: 'Label', description: 'Description', body: 'Body content' };

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': Object.assign({ actions: true, button: true }, BASE, STATIC),
    'top': Object.assign({ actions: true, placement: 'top' }, BASE, STATIC),
    'clickable': Object.assign({ clickable: true }, BASE, { $target: '.c4p--card__clickable' }),
    'titleLarge': Object.assign({ titleSize: 'large', actions: true }, BASE, STATIC),
    'overflow': Object.assign({ overflow: true, placement: 'top' }, BASE, STATIC),
    'plain': Object.assign({ title: 'Title', body: 'Body content' }, STATIC)
  }),
  target: '.c4p--card',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.c4p--card' }),
    header: Object.freeze({ selector: '.c4p--card__header', optional: true }),
    label: Object.freeze({ selector: '.c4p--card__label', optional: true }),
    title: Object.freeze({ selector: '.c4p--card__title', optional: true }),
    description: Object.freeze({ selector: '.c4p--card__description', optional: true }),
    body: Object.freeze({ selector: '.c4p--card__body', optional: true }),
    footer: Object.freeze({ selector: '.c4p--card__footer', optional: true }),
    actions: Object.freeze({ selector: '.c4p--card__actions', all: true, optional: true }),
    icons: Object.freeze({ selector: '.c4p--card__icon', all: true, optional: true }),
    buttons: Object.freeze({ selector: '.c4p--card .cds--btn', all: true, optional: true }),
    overflowTrigger: Object.freeze({ selector: '.c4p--card .cds--overflow-menu', optional: true })
  }),
  mount: function (React, upstream, props) {
    const noop = function () {};
    return React.createElement(upstream.ibm.ProductiveCard, {
      actionIcons: props.actions === true ? [
        { id: 'edit', icon: upstream.icon('edit'), iconDescription: 'Edit', onClick: noop },
        { id: 'delete', icon: upstream.icon('trash'), iconDescription: 'Delete', onClick: noop }
      ] : [],
      actionsPlacement: props.placement || 'bottom',
      clickZone: 'one',
      description: props.description,
      label: props.label,
      onClick: props.clickable === true ? noop : undefined,
      overflowActions: props.overflow === true ? [{ id: 'edit', itemText: 'Edit', onClick: noop }, { id: 'delete', itemText: 'Delete', onClick: noop }] : [],
      overflowAriaLabel: 'Options',
      primaryButtonText: props.button === true ? 'Ghost button' : undefined,
      title: props.title,
      titleSize: props.titleSize || 'default'
    }, props.body);
  },
  cells: Object.freeze([
    { part: 'root', prop: 'backgroundColor', cell: 'color.card_container', state: 'default' },
    { part: 'root', prop: 'color', cell: 'color.card_label', state: 'default' },
    { part: 'root', prop: 'borderTopWidth', cell: 'control.card_border_width', state: 'default' },
    { part: 'header', prop: 'paddingLeft', cell: 'control.card_padding', state: 'default' },
    { part: 'header', prop: 'paddingTop', cell: 'control.card_padding', state: 'default' },
    { part: 'label', prop: 'type', cell: 'type.card_label', state: 'default' },
    { part: 'label', prop: 'marginBottom', cell: 'control.card_text_gap', state: 'default' },
    { part: 'title', prop: 'type', cell: 'type.card_title', state: 'default' },
    { part: 'title', prop: 'type', cell: 'type.card_title_large', state: 'titleLarge' },
    { part: 'description', prop: 'type', cell: 'type.card_description', state: 'default' },
    { part: 'description', prop: 'marginTop', cell: 'control.card_text_gap', state: 'default' },
    { part: 'body', prop: 'type', cell: 'type.card_body', state: 'default' },
    { part: 'body', prop: 'paddingTop', cell: 'control.card_body_padding_top', state: 'default' },
    { part: 'body', prop: 'paddingLeft', cell: 'control.card_padding', state: 'default' },
    { part: 'footer', prop: 'borderTopColor', cell: 'color.card_divider', state: 'default' },
    { part: 'footer', prop: 'borderTopWidth', cell: 'control.card_divider_width', state: 'default' },
    { part: 'actions', index: 0, prop: 'minHeight', cell: 'control.card_actions_height', state: 'default' },
    { part: 'icons', index: 0, prop: 'paddingLeft', cell: 'control.card_icon_padding', state: 'default' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.card_outline_clickable', state: 'clickable' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.card_container_hover', state: 'clickable', interaction: 'hover' },
    { part: 'root', prop: 'outlineColor', cell: 'color.card_focus', state: 'clickable', interaction: 'focus' },
    { part: 'root', prop: 'outlineWidth', cell: 'control.card_focus_width', state: 'clickable', interaction: 'focus' }
  ])
});
