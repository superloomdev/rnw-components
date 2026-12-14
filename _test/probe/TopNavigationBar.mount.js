// Info: Upstream mount for the TopNavigationBar probe (Plan 0162 U12): the mobile upstream's bar
// (`components/TopNavigationBar/index.tsx`) through react-native-web. A title alone (seats 0), with a subtitle, one
// item a side (seats 50), more (seats 100, one active), links (the wider link's width), the page title of
// `headerMode`, and additional content under the row.

const ITEM_BACK = { text: 'Back', icon: 'arrow_left' };
const ITEM_SEARCH = { text: 'Search', icon: 'search' };
const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 375,
  states: Object.freeze({
    'title': Object.assign({ title: 'Inbox' }, STATIC),
    'subtitle': Object.assign({ title: 'Inbox', subTitle: '12 unread' }, STATIC),
    'items': Object.assign({ title: 'Inbox', leftItems: [ITEM_BACK], rightItems: [ITEM_SEARCH] }, STATIC),
    'manyItems': Object.assign({ title: 'Inbox', leftItems: [ITEM_BACK, { text: 'Menu', icon: 'menu', active: true }], rightItems: [ITEM_SEARCH, { text: 'Alerts', icon: 'notification' }] }, STATIC),
    'links': Object.assign({ title: 'Inbox', leftLink: { text: 'Cancel' }, rightLink: { text: 'Done' } }, STATIC),
    'headerMode': Object.assign({ title: 'Inbox', subTitle: '12 unread', headerMode: true, leftItems: [ITEM_BACK] }, STATIC),
    'content': Object.assign({ title: 'Inbox', headerMode: true, additionalContent: 'Filtered by sender' }, STATIC)
  }),
  target: null,
  interactions: Object.freeze([]),
  parts: Object.freeze({
    root: Object.freeze({ selector: '[role="toolbar"]' }),
    headerRow: Object.freeze({ selector: '[role="toolbar"] > div:first-child' }),
    startSeat: Object.freeze({ selector: '[role="toolbar"] > div:first-child > div:nth-child(1)' }),
    endSeat: Object.freeze({ selector: '[role="toolbar"] > div:first-child > div:nth-child(3)' }),
    titles: Object.freeze({ selector: '[role="toolbar"] > div:first-child > div:nth-child(2) > [dir="auto"]', all: true, optional: true }),
    buttons: Object.freeze({ selector: '[role="button"]', all: true, optional: true }),
    itemSeats: Object.freeze({ selector: '[role="toolbar"] > div:first-child > div:nth-child(1) > div > div', all: true, optional: true }),
    links: Object.freeze({ selector: '[role="link"]', all: true, optional: true }),
    linkLabels: Object.freeze({ selector: '[role="link"] [dir="auto"]', all: true, optional: true }),
    page: Object.freeze({ selector: '[role="toolbar"] > div:nth-child(2)', optional: true }),
    pageTitles: Object.freeze({ selector: '[role="toolbar"] > div:nth-child(2) > [dir="auto"]', all: true, optional: true }),
    content: Object.freeze({ selector: '[role="toolbar"] > div:last-child', optional: true })
  }),
  mount: function (React, upstream, props) {
    const items = function (list) {
      return list === undefined ? undefined : list.map(function (item) {
        return Object.assign({}, item, { icon: upstream.native.icon(item.icon), onPress: function () {} });
      });
    };
    const link = function (spec) {
      return spec === undefined ? undefined : Object.assign({}, spec, { onPress: function () {} });
    };
    return React.createElement(upstream.native.TopNavigationBar, {
      title: props.title,
      subTitle: props.subTitle,
      headerMode: props.headerMode,
      leftItems: items(props.leftItems),
      rightItems: items(props.rightItems),
      leftLink: link(props.leftLink),
      rightLink: link(props.rightLink),
      additionalHeaderContent: props.additionalContent === undefined ? undefined : React.createElement(upstream.native.Text, { text: props.additionalContent })
    });
  },
  cells: Object.freeze([
    { part: 'root', prop: 'backgroundColor', cell: 'color.top_navigation_bar_container' },
    { part: 'root', prop: 'borderBottomWidth', cell: 'border.width_01' },
    { part: 'root', prop: 'borderBottomColor', cell: 'color.top_navigation_bar_border' },
    { part: 'headerRow', prop: 'height', cell: 'control.top_navigation_bar_height' },
    { part: 'startSeat', prop: 'width', cell: 'control.top_navigation_bar_seat_width_single', state: 'items' },
    { part: 'startSeat', prop: 'width', cell: 'control.top_navigation_bar_seat_width', state: 'manyItems' },
    { part: 'titles', index: 0, prop: 'type', cell: 'type.top_navigation_bar_title' },
    { part: 'titles', index: 0, prop: 'color', cell: 'color.top_navigation_bar_title' },
    { part: 'titles', index: 1, prop: 'type', cell: 'type.top_navigation_bar_subtitle', state: 'subtitle' },
    { part: 'titles', index: 1, prop: 'color', cell: 'color.top_navigation_bar_subtitle', state: 'subtitle' },
    { part: 'buttons', index: 0, prop: 'width', cell: 'control.icon_button_size', state: 'items' },
    { part: 'buttons', index: 0, prop: 'color', cell: 'color.top_navigation_bar_icon', state: 'items', read: true },
    { part: 'itemSeats', index: 1, prop: 'backgroundColor', cell: 'color.top_navigation_bar_item_active', state: 'manyItems' },
    { part: 'links', index: 0, prop: 'paddingTop', cell: 'control.top_navigation_bar_link_padding_block', state: 'links' },
    { part: 'links', index: 0, prop: 'paddingLeft', cell: 'control.top_navigation_bar_link_padding_outer', state: 'links' },
    { part: 'links', index: 0, prop: 'paddingRight', cell: 'control.top_navigation_bar_link_padding_inner', state: 'links' },
    { part: 'links', index: 1, prop: 'paddingRight', cell: 'control.top_navigation_bar_link_padding_outer', state: 'links' },
    { part: 'linkLabels', index: 0, prop: 'type', cell: 'type.top_navigation_bar_link', state: 'links' },
    { part: 'linkLabels', index: 0, prop: 'color', cell: 'color.top_navigation_bar_link', state: 'links' },
    { part: 'startSeat', prop: 'width', cell: 'control.top_navigation_bar_seat_width', state: 'links', read: true },
    { part: 'page', prop: 'paddingLeft', cell: 'control.top_navigation_bar_page_padding_inline', state: 'headerMode' },
    { part: 'page', prop: 'marginBottom', cell: 'control.top_navigation_bar_page_gap', state: 'headerMode' },
    { part: 'pageTitles', index: 0, prop: 'type', cell: 'type.top_navigation_bar_page_title', state: 'headerMode' },
    { part: 'pageTitles', index: 0, prop: 'color', cell: 'color.top_navigation_bar_title', state: 'headerMode' },
    { part: 'pageTitles', index: 1, prop: 'type', cell: 'type.top_navigation_bar_subtitle', state: 'headerMode' },
    { part: 'content', prop: 'paddingLeft', cell: 'control.top_navigation_bar_content_padding', state: 'content' },
    { part: 'content', prop: 'paddingBottom', cell: 'control.top_navigation_bar_content_padding', state: 'content' }
  ])
});
