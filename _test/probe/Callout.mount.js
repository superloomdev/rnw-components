// Info: Upstream mount for the Callout probe (recipes/m5-b16.md): the
// actionable layout, always inline, no close. `errorMapped` passes the
// deprecated `error` kind, which upstream draws as `warning`.

const P = 'cds--actionable-notification';

export default Object.freeze({
  bodyWidth: 800,
  states: Object.freeze({
    'info': { kind: 'info', action: true },
    'warning': { kind: 'warning', action: true },
    'infoLow': { kind: 'info', lowContrast: true, action: true },
    'warningLow': { kind: 'warning', lowContrast: true, action: true },
    'noAction': { kind: 'info', $interactions: [] },
    'errorMapped': { kind: 'error', action: true }
  }),
  target: '.' + P + '__action-button',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    container: Object.freeze({ selector: '.' + P }),
    outline: Object.freeze({ selector: '.' + P, pseudo: '::before', optional: true }),
    details: Object.freeze({ selector: '.' + P + '__details' }),
    icon: Object.freeze({ selector: '.cds--inline-notification__icon, .cds--toast-notification__icon' }),
    textWrapper: Object.freeze({ selector: '.' + P + '__text-wrapper' }),
    title: Object.freeze({ selector: '.' + P + '__title' }),
    subtitle: Object.freeze({ selector: '.' + P + '__subtitle' }),
    action: Object.freeze({ selector: '.' + P + '__action-button', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.Callout, {
      actionButtonLabel: props.action === true ? 'Learn more' : undefined,
      kind: props.kind,
      lowContrast: props.lowContrast === true,
      subtitle: 'Scheduled maintenance starts at 22:00.',
      title: 'Maintenance'
    });
  },
  cells: Object.freeze([
    { part: 'container', prop: 'borderLeftColor', cell: 'color.notification_marker_info', state: 'info' },
    { part: 'container', prop: 'borderLeftColor', cell: 'color.notification_marker_warning', state: 'errorMapped' },
    { part: 'container', prop: 'backgroundColor', cell: 'color.notification_background_info', state: 'infoLow' },
    { part: 'action', prop: 'height', cell: 'control.notification_action_height', state: 'info' },
    { part: 'action', prop: 'marginLeft', cell: 'control.notification_action_inset', state: 'info' },
    { part: 'action', prop: 'color', cell: 'color.notification_action', state: 'info' },
    { part: 'details', prop: 'marginRight', cell: 'control.notification_details_inset_end', state: 'info' }
  ])
});
