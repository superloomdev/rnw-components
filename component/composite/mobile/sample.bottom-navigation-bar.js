// Info: BottomNavigationBar sample states for the showcase, the browser
// gates and the docs. Mirrors `recipes/probe/BottomNavigationBar.mount.js`:
// five tabs with one active and one disabled, three tabs, and a label too
// long for its tab (cut with an ellipsis).

export const FRAME = Object.freeze({ width: 320 });

const noop = function () {};

export default Object.freeze([
  Object.freeze({ label: 'default', props: Object.freeze({ items: Object.freeze([
    Object.freeze({ text: 'Home', icon: 'home', active: true, onPress: noop }),
    Object.freeze({ text: 'Search', icon: 'search', onPress: noop }),
    Object.freeze({ text: 'Alerts', icon: 'notification', onPress: noop }),
    Object.freeze({ text: 'Profile', icon: 'user', onPress: noop }),
    Object.freeze({ text: 'Settings', icon: 'settings', disabled: true, onPress: noop })
  ]) }) }),
  Object.freeze({ label: 'three', props: Object.freeze({ items: Object.freeze([
    Object.freeze({ text: 'Home', icon: 'home', active: true, onPress: noop }),
    Object.freeze({ text: 'Search', icon: 'search', onPress: noop }),
    Object.freeze({ text: 'Profile', icon: 'user', onPress: noop })
  ]) }) }),
  Object.freeze({ label: 'longLabel', props: Object.freeze({ items: Object.freeze([
    Object.freeze({ text: 'Home', icon: 'home', active: true, onPress: noop }),
    Object.freeze({ text: 'Notifications and messages', icon: 'notification', onPress: noop }),
    Object.freeze({ text: 'Profile', icon: 'user', onPress: noop })
  ]) }) })
]);
