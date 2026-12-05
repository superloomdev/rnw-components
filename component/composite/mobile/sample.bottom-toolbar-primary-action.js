// Info: BottomToolbarPrimaryAction sample states for the showcase, the
// browser gates and the docs. Mirrors
// `recipes/probe/BottomToolbarPrimaryAction.mount.js`: the action at the
// centre, the start and the end, text actions beside it (each filling its
// share), and disabled. Each state draws 32 below
// the top of its cell, so the action raised above the bar stays inside it
// (the reference mount draws the same offset).

export const FRAME = Object.freeze({ width: 375, height: 120 });

const noop = function () {};
const START = Object.freeze([Object.freeze({ text: 'Edit', icon: 'edit', onPress: noop }), Object.freeze({ text: 'Share', icon: 'share', onPress: noop })]);
const BELOW = Object.freeze([Object.freeze({ component: 'View', props: Object.freeze({ style: Object.freeze({ paddingTop: 32 }) }), reference: false })]);
const END = Object.freeze([Object.freeze({ text: 'Favorite', icon: 'favorite', onPress: noop }), Object.freeze({ text: 'Download', icon: 'download', onPress: noop })]);

export default Object.freeze([
  Object.freeze({ label: 'default', wrappers: BELOW, props: Object.freeze({ text: 'Add', icon: 'add', leftItems: START, rightItems: END, onPress: noop }) }),
  Object.freeze({ label: 'left', wrappers: BELOW, props: Object.freeze({ text: 'Add', icon: 'add', position: 'left', rightItems: END, onPress: noop }) }),
  Object.freeze({ label: 'right', wrappers: BELOW, props: Object.freeze({ text: 'Add', icon: 'add', position: 'right', leftItems: START, onPress: noop }) }),
  Object.freeze({ label: 'text', wrappers: BELOW, props: Object.freeze({ text: 'Add', icon: 'add', leftItems: Object.freeze([Object.freeze({ text: 'Cancel', onPress: noop })]), rightItems: Object.freeze([Object.freeze({ text: 'Save', onPress: noop })]), onPress: noop }) }),
  Object.freeze({ label: 'disabled', wrappers: BELOW, props: Object.freeze({ text: 'Add', icon: 'add', disabled: true, leftItems: START, rightItems: END, onPress: noop }) })
]);
