// Info: ActionableNotification sample states for the showcase, the
// browser gates and the docs. Each entry is one rendered instance.

export default Object.freeze([
  Object.freeze({ label: 'inline', props: Object.freeze({ actionButtonLabel: 'Retry', inline: true, kind: 'error', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'inlineLow', props: Object.freeze({ actionButtonLabel: 'Retry', inline: true, kind: 'error', lowContrast: true, subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'toast', props: Object.freeze({ actionButtonLabel: 'Retry', caption: 'The caption text.', kind: 'error', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'toastLow', props: Object.freeze({ actionButtonLabel: 'Retry', caption: 'The caption text.', kind: 'error', lowContrast: true, subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'noClose', props: Object.freeze({ actionButtonLabel: 'Retry', hideCloseButton: true, inline: true, kind: 'error', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'toastNoClose', props: Object.freeze({ actionButtonLabel: 'Retry', caption: 'The caption text.', hideCloseButton: true, kind: 'error', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  // A text short enough to stand beside its action below md, where the
  // other inline states wrap the action under theirs
  Object.freeze({ label: 'inlineShort', props: Object.freeze({ actionButtonLabel: 'Undo', inline: true, kind: 'success', title: 'Saved.' }) }),
  // A body longer than the band's cap: from md it wraps beside the action
  // at the band's cap, where the other inline states draw their content's
  // width; each line ends more than 4 clear of its room at 288 and at both
  // caps
  Object.freeze({ label: 'inlineLong', props: Object.freeze({ actionButtonLabel: 'Retry', inline: true, kind: 'error', subtitle: 'Scheduled maintenance pauses every sync for about two hours tonight, so finish your work in progress and close each open document before it starts.', title: 'Notification title.' }) })
]);
