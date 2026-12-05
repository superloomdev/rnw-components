// Info: NavigationList sample states for the showcase, the browser gates
// and the docs. Mirrors `recipes/probe/NavigationList.mount.js`: three
// items, the last without its rule.

export const FRAME = Object.freeze({ width: 375 });

const noop = function () {};

export default Object.freeze([
  Object.freeze({ label: 'default', props: Object.freeze({ items: Object.freeze([
    Object.freeze({ text: 'Notifications', hasChevron: true, onPress: noop }),
    Object.freeze({ text: 'Privacy', hasChevron: true, onPress: noop }),
    Object.freeze({ text: 'About', hasChevron: true, onPress: noop })
  ]) }) })
]);
