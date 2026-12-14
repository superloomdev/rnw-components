// Info: Upstream mount for the ActionableNotification probe
// (recipes/m5-b16.md), which also measures NotificationActionButton. Inline
// (ghost action) and toast (tertiary action, shadow, 288) at high and low
// contrast, with and without the close button.

const P = 'cds--actionable-notification';

export default Object.freeze({
  bodyWidth: 800,
  states: Object.freeze({
    'inline': { inline: true, kind: 'error' },
    'inlineLow': { inline: true, kind: 'error', lowContrast: true },
    'toast': { kind: 'error', caption: '16:42:03' },
    'toastLow': { kind: 'error', lowContrast: true, caption: '16:42:03' },
    'noClose': { inline: true, kind: 'info', hideCloseButton: true },
    'toastNoClose': { kind: 'info', hideCloseButton: true }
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
    caption: Object.freeze({ selector: '.' + P + '__caption', optional: true }),
    action: Object.freeze({ selector: '.' + P + '__action-button' }),
    close: Object.freeze({ selector: '.' + P + '__close-button', optional: true }),
    closeIcon: Object.freeze({ selector: '.' + P + '__close-icon', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.ActionableNotification, {
      actionButtonLabel: 'Retry',
      caption: props.caption,
      closeOnEscape: false,
      hideCloseButton: props.hideCloseButton === true,
      inline: props.inline === true,
      kind: props.kind,
      lowContrast: props.lowContrast === true,
      onClose: function () {
        return false;
      },
      subtitle: 'The save failed; retry in a moment.',
      title: 'Save failed'
    });
  },
  cells: Object.freeze([
    { part: 'container', prop: 'width', cell: 'control.notification_inline_width', state: 'inline' },
    { part: 'container', prop: 'backgroundColor', cell: 'color.notification_container', state: 'inline' },
    { part: 'action', prop: 'height', cell: 'control.notification_action_height', state: 'inline' },
    { part: 'action', prop: 'marginLeft', cell: 'control.notification_action_inset', state: 'inline' },
    { part: 'action', prop: 'color', cell: 'color.notification_action', state: 'inline' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.notification_action_container_hover', state: 'inline', interaction: 'hover' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.notification_action_hover', state: 'inlineLow', interaction: 'hover' },
    { part: 'action', prop: 'marginLeft', cell: 'control.notification_toast_action_inset', state: 'toast' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.notification_action_tertiary_inverse', state: 'toast' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.notification_action_tertiary_inverse_hover', state: 'toast', interaction: 'hover' },
    { part: 'action', prop: 'color', cell: 'color.notification_action_tertiary_inverse_text', state: 'toast' },
    { part: 'container', prop: 'width', cell: 'control.notification_width', state: 'toast' },
    { part: 'container', prop: 'boxShadow', cell: 'shadow.notification', state: 'toast', read: true },
    { part: 'textWrapper', prop: 'paddingBottom', cell: 'control.notification_toast_text_padding_bottom', state: 'toast' },
    { part: 'icon', prop: 'marginTop', cell: 'control.notification_toast_icon_top', state: 'toast' },
    { part: 'icon', prop: 'marginTop', cell: 'control.notification_icon_top', state: 'inline' },
    { part: 'action', prop: 'marginRight', cell: 'control.notification_action_end_space', state: 'toastNoClose' }
  ])
});
