// Info: Upstream mount for the InlineNotification probe (recipes/m5-b16.md).
// One cell per kind, high and low contrast, plus no close and the two extra
// kinds. The body is 800 wide so the 736 rule applies at the 1280 viewport.

const TEXT = { title: 'Save failed', subtitle: 'The save failed; retry in a moment.' };

export default Object.freeze({
  bodyWidth: 800,
  states: Object.freeze({
    'error': { kind: 'error' },
    'success': { kind: 'success' },
    'info': { kind: 'info' },
    'warning': { kind: 'warning' },
    'errorLow': { kind: 'error', lowContrast: true },
    'successLow': { kind: 'success', lowContrast: true },
    'infoLow': { kind: 'info', lowContrast: true },
    'warningLow': { kind: 'warning', lowContrast: true },
    'noClose': { kind: 'info', hideCloseButton: true, $interactions: [] },
    'infoSquare': { kind: 'info-square' },
    'warningAlt': { kind: 'warning-alt' }
  }),
  target: '.cds--inline-notification__close-button',
  interactions: Object.freeze(['hover', 'focus']),
  parts: Object.freeze({
    container: Object.freeze({ selector: '.cds--inline-notification' }),
    outline: Object.freeze({ selector: '.cds--inline-notification', pseudo: '::before', optional: true }),
    details: Object.freeze({ selector: '.cds--inline-notification__details' }),
    icon: Object.freeze({ selector: '.cds--inline-notification__icon' }),
    iconInner: Object.freeze({ selector: '.cds--inline-notification__icon [data-icon-path="inner-path"]', optional: true }),
    textWrapper: Object.freeze({ selector: '.cds--inline-notification__text-wrapper' }),
    title: Object.freeze({ selector: '.cds--inline-notification__title' }),
    subtitle: Object.freeze({ selector: '.cds--inline-notification__subtitle' }),
    close: Object.freeze({ selector: '.cds--inline-notification__close-button', optional: true }),
    closeIcon: Object.freeze({ selector: '.cds--inline-notification__close-icon', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.InlineNotification, {
      hideCloseButton: props.hideCloseButton === true,
      kind: props.kind,
      lowContrast: props.lowContrast === true,
      onClose: function () {
        return false;
      },
      subtitle: TEXT.subtitle,
      title: TEXT.title
    });
  },
  cells: Object.freeze([
    { part: 'container', prop: 'width', cell: 'control.notification_inline_width', state: 'error' },
    { part: 'container', prop: 'minHeight', cell: 'control.notification_min_height', state: 'error' },
    { part: 'container', prop: 'borderLeftWidth', cell: 'control.notification_marker_width', state: 'error' },
    { part: 'container', prop: 'borderLeftColor', cell: 'color.notification_marker_error', state: 'error' },
    { part: 'container', prop: 'borderLeftColor', cell: 'color.notification_marker_success', state: 'success' },
    { part: 'container', prop: 'borderLeftColor', cell: 'color.notification_marker_info', state: 'info' },
    { part: 'container', prop: 'borderLeftColor', cell: 'color.notification_marker_warning', state: 'warning' },
    { part: 'container', prop: 'backgroundColor', cell: 'color.notification_container', state: 'error' },
    { part: 'container', prop: 'backgroundColor', cell: 'color.notification_background_error', state: 'errorLow' },
    { part: 'container', prop: 'backgroundColor', cell: 'color.notification_background_success', state: 'successLow' },
    { part: 'container', prop: 'backgroundColor', cell: 'color.notification_background_info', state: 'infoLow' },
    { part: 'container', prop: 'backgroundColor', cell: 'color.notification_background_warning', state: 'warningLow' },
    { part: 'outline', prop: 'borderTopColor', cell: 'color.notification_outline_error', state: 'errorLow', read: true },
    { part: 'details', prop: 'marginLeft', cell: 'control.notification_details_inset', state: 'error' },
    { part: 'details', prop: 'marginRight', cell: 'control.notification_details_inset_end', state: 'error' },
    { part: 'icon', prop: 'marginTop', cell: 'control.notification_icon_top', state: 'error' },
    { part: 'icon', prop: 'marginRight', cell: 'control.notification_icon_gap', state: 'error' },
    { part: 'icon', prop: 'width', cell: 'control.notification_icon_size', state: 'error' },
    { part: 'iconInner', prop: 'fill', cell: 'color.notification_warning_icon_inner', state: 'warning' },
    { part: 'textWrapper', prop: 'paddingTop', cell: 'control.notification_text_padding_block', state: 'error' },
    { part: 'title', prop: 'type', cell: 'type.notification_title', state: 'error' },
    { part: 'title', prop: 'marginRight', cell: 'control.notification_title_gap', state: 'error' },
    { part: 'title', prop: 'color', cell: 'color.notification_text', state: 'error' },
    { part: 'subtitle', prop: 'type', cell: 'type.notification_body', state: 'error' },
    { part: 'close', prop: 'width', cell: 'control.icon_button_size', state: 'error' },
    { part: 'closeIcon', prop: 'fill', cell: 'color.notification_close_icon', state: 'error' }
  ])
});
