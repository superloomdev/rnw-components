// Info: TopNavigationBar sample states for the showcase, the browser gates
// and the docs. Mirrors `recipes/probe/TopNavigationBar.mount.js`: a title
// alone (no seats), with a second line, one glyph action a side, more (one
// active), text actions, the page's heading of `headerMode`, and content
// under the page's heading. A state with no action draws no target
// (`interactive: false`).

export const FRAME = Object.freeze({ width: 375 });

const noop = function () {};
const BACK = Object.freeze({ text: 'Back', icon: 'arrow_left', onPress: noop });
const SEARCH = Object.freeze({ text: 'Search', icon: 'search', onPress: noop });

export default Object.freeze([
  Object.freeze({ label: 'title', interactive: false, props: Object.freeze({ title: 'Inbox' }) }),
  Object.freeze({ label: 'subtitle', interactive: false, props: Object.freeze({ title: 'Inbox', subTitle: '12 unread' }) }),
  Object.freeze({ label: 'items', props: Object.freeze({ title: 'Inbox', leftItems: Object.freeze([BACK]), rightItems: Object.freeze([SEARCH]) }) }),
  Object.freeze({ label: 'manyItems', props: Object.freeze({ title: 'Inbox', leftItems: Object.freeze([BACK, Object.freeze({ text: 'Menu', icon: 'menu', active: true, onPress: noop })]), rightItems: Object.freeze([SEARCH, Object.freeze({ text: 'Alerts', icon: 'notification', onPress: noop })]) }) }),
  Object.freeze({ label: 'links', props: Object.freeze({ title: 'Inbox', leftLink: Object.freeze({ text: 'Cancel', onPress: noop }), rightLink: Object.freeze({ text: 'Done', onPress: noop }) }) }),
  Object.freeze({ label: 'headerMode', props: Object.freeze({ title: 'Inbox', subTitle: '12 unread', headerMode: true, leftItems: Object.freeze([BACK]) }) }),
  Object.freeze({ label: 'content', interactive: false, props: Object.freeze({ title: 'Inbox', headerMode: true, children: 'Filtered by sender' }) })
]);
