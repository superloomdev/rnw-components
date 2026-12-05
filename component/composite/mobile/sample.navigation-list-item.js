// Info: NavigationListItem sample states for the showcase, the browser
// gates and the docs. Mirrors `recipes/probe/NavigationListItem.mount.js`:
// a pressable item, a second line under and above the text, the unread
// dot, the end value, glyph and chevron, a start glyph, a checkbox at the
// start, a radio at the end, and disabled.

export const FRAME = Object.freeze({ width: 375 });

const noop = function () {};

export default Object.freeze([
  Object.freeze({ label: 'default', props: Object.freeze({ text: 'Notifications', onPress: noop }) }),
  Object.freeze({ label: 'subText', props: Object.freeze({ text: 'Notifications', subText: 'Sound and badges', onPress: noop }) }),
  Object.freeze({ label: 'reverseSubText', props: Object.freeze({ text: 'Notifications', subText: 'Settings', reverseSubText: true, rightIcon: 'favorite', hasChevron: true, onPress: noop }) }),
  Object.freeze({ label: 'unread', props: Object.freeze({ text: 'Notifications', unreadBadge: true, onPress: noop }) }),
  Object.freeze({ label: 'end', props: Object.freeze({ text: 'Notifications', rightText: 'On', rightIcon: 'favorite', hasChevron: true, onPress: noop }) }),
  Object.freeze({ label: 'leftIcon', props: Object.freeze({ text: 'Notifications', leftIcon: 'notification', onPress: noop }) }),
  Object.freeze({ label: 'checkbox', props: Object.freeze({ text: 'Notifications', selectableType: 'checkbox', id: 'one', onSelectableRowChange: noop }) }),
  Object.freeze({ label: 'radio', props: Object.freeze({ text: 'Notifications', selectableType: 'radio', selectableSide: 'right', id: 'two', onSelectableRowChange: noop }) }),
  Object.freeze({ label: 'disabled', props: Object.freeze({ text: 'Notifications', subText: 'Sound and badges', leftIcon: 'notification', disabled: true, onPress: noop }) })
]);
