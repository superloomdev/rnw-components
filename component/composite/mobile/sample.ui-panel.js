// Info: UiPanel sample states for the showcase, the browser gates and the
// docs. Mirrors `recipes/probe/UiPanel.mount.js`: open in a 375 x 560
// stage its layer covers, three items shown and one hidden.

export const FRAME = Object.freeze({ width: 375, height: 560, stage: true });

const noop = function () {};

export default Object.freeze([
  Object.freeze({ label: 'default', props: Object.freeze({ open: true, onClose: noop, items: Object.freeze([
    Object.freeze({ text: 'Home', leftIcon: 'home', onPress: noop }),
    Object.freeze({ text: 'Settings', leftIcon: 'settings', items: Object.freeze([Object.freeze({ text: 'Account', onPress: noop }), Object.freeze({ text: 'Privacy', onPress: noop })]), onPress: noop }),
    Object.freeze({ text: 'Archive', hidden: true, onPress: noop }),
    Object.freeze({ text: 'Profile', leftIcon: 'user', onPress: noop })
  ]) }) })
]);
