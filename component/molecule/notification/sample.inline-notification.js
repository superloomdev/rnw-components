// Info: InlineNotification sample states for the showcase, the
// browser gates and the docs. Each entry is one rendered instance.

export default Object.freeze([
  Object.freeze({ label: 'error', props: Object.freeze({ kind: 'error', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'success', props: Object.freeze({ kind: 'success', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'info', props: Object.freeze({ kind: 'info', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'warning', props: Object.freeze({ kind: 'warning', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'errorLow', props: Object.freeze({ kind: 'error', lowContrast: true, subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'successLow', props: Object.freeze({ kind: 'success', lowContrast: true, subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'infoLow', props: Object.freeze({ kind: 'info', lowContrast: true, subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'warningLow', props: Object.freeze({ kind: 'warning', lowContrast: true, subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'noClose', props: Object.freeze({ hideCloseButton: true, kind: 'info', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'infoSquare', props: Object.freeze({ kind: 'info-square', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  Object.freeze({ label: 'warningAlt', props: Object.freeze({ kind: 'warning-alt', subtitle: 'The notification body.', title: 'Notification title.' }) }),
  // A body longer than the band's cap: from md it wraps inside the band at
  // its cap, where the other states draw their content's width; each line
  // ends more than 4 clear of its room at 288 and at both caps
  Object.freeze({ label: 'long', props: Object.freeze({ kind: 'info', subtitle: 'Scheduled maintenance pauses every sync for about two hours tonight, so finish your work in progress and close each open document before it starts.', title: 'Notification title.' }) })
]);
