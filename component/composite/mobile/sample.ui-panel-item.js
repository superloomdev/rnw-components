// Info: UiPanelItem sample states for the showcase, the browser gates and
// the docs. Mirrors `recipes/probe/UiPanelItem.mount.js`: a plain item, an
// item with nested items closed and open (one nested item with a start
// glyph, one without), start and end glyphs, and disabled.

export const FRAME = Object.freeze({ width: 327 });

const noop = function () {};
const NESTED = Object.freeze([Object.freeze({ text: 'Account', leftIcon: 'user', onPress: noop }), Object.freeze({ text: 'Privacy', onPress: noop })]);

export default Object.freeze([
  Object.freeze({ label: 'default', props: Object.freeze({ text: 'Home', onPress: noop }) }),
  Object.freeze({ label: 'children', props: Object.freeze({ text: 'Settings', items: NESTED, onPress: noop }) }),
  Object.freeze({ label: 'open', props: Object.freeze({ text: 'Settings', items: NESTED, openOnLoad: true, onPress: noop }) }),
  Object.freeze({ label: 'icons', props: Object.freeze({ text: 'Home', leftIcon: 'home', rightIcon: 'favorite', onPress: noop }) }),
  Object.freeze({ label: 'disabled', props: Object.freeze({ text: 'Home', leftIcon: 'home', disabled: true, onPress: noop }) })
]);
