// Info: ActionSheet sample states for the showcase, the browser gates and
// the docs. Mirrors `recipes/probe/ActionSheet.mount.js`: open in a 320 x
// 560 stage its layer covers, a title with every option kind (a glyph, a
// divider, a danger option) and the cancel, a title and a line, a divider
// asked of the last option (it draws none), a 600
// stage (the width cap), and full bleed.

export const FRAME = Object.freeze({ width: 320, height: 560, stage: true });

const noop = function () {};
const OPTIONS = Object.freeze([
  Object.freeze({ text: 'Share', icon: 'share', onPress: noop }),
  Object.freeze({ text: 'Download', icon: 'download', divider: true, onPress: noop }),
  Object.freeze({ text: 'Rename', onPress: noop }),
  Object.freeze({ text: 'Delete', danger: true, onPress: noop }),
  Object.freeze({ text: 'Cancel', onPress: noop })
]);

export default Object.freeze([
  Object.freeze({ label: 'default', props: Object.freeze({ open: true, title: 'Choose an action', items: OPTIONS, cancelButtonIndex: 4 }) }),
  Object.freeze({ label: 'body', props: Object.freeze({ open: true, title: 'Choose an action', body: 'The file stays in the folder.', items: OPTIONS, cancelButtonIndex: 4 }) }),
  Object.freeze({ label: 'lastDivider', props: Object.freeze({ open: true, title: 'Choose an action', items: Object.freeze([OPTIONS[0], Object.freeze({ text: 'Rename', divider: true, onPress: noop }), OPTIONS[4]]), cancelButtonIndex: 2 }) }),
  Object.freeze({ label: 'wide', frame: Object.freeze({ width: 600 }), props: Object.freeze({ open: true, title: 'Choose an action', items: OPTIONS, cancelButtonIndex: 4 }) }),
  Object.freeze({ label: 'fullBleed', props: Object.freeze({ open: true, title: 'Choose an action', items: OPTIONS, cancelButtonIndex: 4, fullBleed: true }) })
]);
