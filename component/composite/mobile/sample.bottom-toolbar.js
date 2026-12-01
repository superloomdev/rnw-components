// Info: BottomToolbar sample states for the showcase, the browser gates and
// the docs. Mirrors `recipes/probe/BottomToolbar.mount.js`: glyph items with
// one disabled, text items at the start and the end, and one item at each
// alignment.

export const FRAME = Object.freeze({ width: 375 });

const noop = function () {};

export default Object.freeze([
  Object.freeze({ label: 'icons', props: Object.freeze({ items: Object.freeze([
    Object.freeze({ text: 'Add', icon: 'add', onPress: noop }),
    Object.freeze({ text: 'Edit', icon: 'edit', onPress: noop }),
    Object.freeze({ text: 'Share', icon: 'share', onPress: noop }),
    Object.freeze({ text: 'Download', icon: 'download', disabled: true, onPress: noop })
  ]) }) }),
  Object.freeze({ label: 'text', props: Object.freeze({ items: Object.freeze([
    Object.freeze({ text: 'Cancel', alignItem: 'left', onPress: noop }),
    Object.freeze({ text: 'Save', alignItem: 'right', onPress: noop })
  ]) }) }),
  Object.freeze({ label: 'aligned', props: Object.freeze({ items: Object.freeze([
    Object.freeze({ text: 'Back', alignItem: 'left', onPress: noop }),
    Object.freeze({ text: 'Add', icon: 'add', alignItem: 'center', onPress: noop }),
    Object.freeze({ text: 'Next', alignItem: 'right', onPress: noop })
  ]) }) })
]);
