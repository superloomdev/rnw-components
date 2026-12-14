// Info: Upstream mount for the ContainedList probe (recipes/m5-b17.md),
// which also measures ContainedListItem. Items follow our `items` shape:
// `{ label, onPress, disabled, icon, action }`; `action` 'tag' mounts a Tag,
// 'button' an icon button; the list's `action: 'search'` mounts a Search.

const PLAIN = [{ label: 'List item one' }, { label: 'List item two' }, { label: 'List item three' }];
const CLICKABLE = [{ label: 'List item one', onPress: true }, { label: 'List item two', onPress: true, disabled: true }, { label: 'List item three', onPress: true }];
const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 400,
  states: Object.freeze({
    'default': Object.assign({ items: PLAIN }, STATIC),
    'disclosed': Object.assign({ items: PLAIN, kind: 'disclosed' }, STATIC),
    'sm': Object.assign({ items: PLAIN, size: 'sm' }, STATIC),
    'md': Object.assign({ items: PLAIN, size: 'md' }, STATIC),
    'xl': Object.assign({ items: PLAIN, size: 'xl' }, STATIC),
    'inset': Object.assign({ items: PLAIN, isInset: true }, STATIC),
    'clickable': { items: CLICKABLE },
    'icons': Object.assign({ items: [{ label: 'List item one', icon: 'add' }, { label: 'List item two', icon: 'add' }] }, STATIC),
    'actions': Object.assign({ items: [{ label: 'List item one', action: 'tag' }, { label: 'List item two', action: 'button' }] }, STATIC),
    'search': Object.assign({ items: PLAIN, action: 'search' }, STATIC)
  }),
  target: '.cds--contained-list-item--clickable .cds--contained-list-item__content',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--contained-list' }),
    header: Object.freeze({ selector: '.cds--contained-list__header' }),
    label: Object.freeze({ selector: '.cds--contained-list__label' }),
    items: Object.freeze({ selector: '.cds--contained-list-item', all: true }),
    contents: Object.freeze({ selector: '.cds--contained-list-item__content', all: true }),
    rulers: Object.freeze({ selector: '.cds--contained-list-item', pseudo: '::before', all: true, optional: true }),
    icons: Object.freeze({ selector: '.cds--contained-list-item__icon', all: true, optional: true }),
    actions: Object.freeze({ selector: '.cds--contained-list-item__action', all: true, optional: true }),
    tags: Object.freeze({ selector: '.cds--tag', all: true, optional: true }),
    search: Object.freeze({ selector: '.cds--search', optional: true }),
    searchInput: Object.freeze({ selector: '.cds--search-input', optional: true })
  }),
  mount: function (React, upstream, props) {
    const action = props.action === 'search'
      ? React.createElement(upstream.Search, { labelText: 'Search', placeholder: 'Filter', size: props.size || 'lg' })
      : undefined;
    return React.createElement(upstream.ContainedList, {
      action: action,
      isInset: props.isInset === true,
      kind: props.kind,
      label: 'List title',
      size: props.size
    }, props.items.map(function (item, index) {
      const itemAction = item.action === 'tag'
        ? React.createElement(upstream.Tag, { type: 'gray' }, 'Tag')
        : item.action === 'button'
          ? React.createElement(upstream.IconButton, { kind: 'ghost', label: 'Dismiss' }, React.createElement(upstream.icon('close')))
          : undefined;
      return React.createElement(upstream.ContainedListItem, {
        action: itemAction,
        disabled: item.disabled === true,
        key: index,
        onClick: item.onPress === true ? function () {} : undefined,
        renderIcon: item.icon ? upstream.icon(item.icon) : undefined
      }, item.label);
    }));
  },
  cells: Object.freeze([
    { part: 'header', prop: 'height', cell: 'size.size_large' },
    { part: 'header', prop: 'backgroundColor', cell: 'color.contained_list_header_container' },
    { part: 'header', prop: 'borderBottomColor', cell: 'color.contained_list_divider' },
    { part: 'header', prop: 'paddingLeft', cell: 'control.contained_list_padding_inline' },
    { part: 'header', prop: 'type', cell: 'type.contained_list_header' },
    { part: 'label', prop: 'color', cell: 'color.contained_list_header_label' },
    { part: 'header', prop: 'height', cell: 'control.contained_list_header_height_disclosed', state: 'disclosed' },
    { part: 'header', prop: 'backgroundColor', cell: 'color.contained_list_header_container_disclosed', state: 'disclosed' },
    { part: 'header', prop: 'type', cell: 'type.contained_list_header_disclosed', state: 'disclosed' },
    { part: 'label', prop: 'color', cell: 'color.contained_list_header_label_disclosed', state: 'disclosed' },
    { part: 'contents', index: 0, prop: 'height', cell: 'size.size_large' },
    { part: 'contents', index: 0, prop: 'height', cell: 'size.size_small', state: 'sm' },
    { part: 'contents', index: 0, prop: 'height', cell: 'size.size_medium', state: 'md' },
    { part: 'contents', index: 0, prop: 'height', cell: 'size.size_xlarge', state: 'xl' },
    { part: 'contents', index: 0, prop: 'paddingLeft', cell: 'control.contained_list_padding_inline' },
    { part: 'contents', index: 0, prop: 'type', cell: 'type.contained_list_item' },
    { part: 'contents', index: 0, prop: 'color', cell: 'color.contained_list_item_label' },
    { part: 'rulers', index: 0, prop: 'backgroundColor', cell: 'color.contained_list_divider' },
    { part: 'rulers', index: 0, prop: 'cssLeft', cell: 'control.contained_list_padding_inline', state: 'inset' },
    { part: 'contents', index: 0, prop: 'backgroundColor', cell: 'color.contained_list_item_container_hover', state: 'clickable', interaction: 'hover' },
    { part: 'contents', index: 0, prop: 'backgroundColor', cell: 'color.contained_list_item_container_active', state: 'clickable', interaction: 'pressed' },
    { part: 'contents', index: 1, prop: 'color', cell: 'color.contained_list_item_label_disabled', state: 'clickable' },
    { part: 'contents', index: 0, prop: 'paddingRight', cell: 'control.contained_list_action_space', state: 'actions' },
    { part: 'icons', index: 0, prop: 'paddingTop', cell: 'control.contained_list_icon_top', state: 'icons' },
    { part: 'icons', index: 0, prop: 'width', cell: 'control.contained_list_icon_size', state: 'icons' },
    { part: 'tags', index: 0, prop: 'height', cell: 'control.tag_height', state: 'actions' },
    { part: 'searchInput', prop: 'backgroundColor', cell: 'color.contained_list_search_container', state: 'search' },
    { part: 'searchInput', prop: 'borderBottomColor', cell: 'color.contained_list_search_border', state: 'search' }
  ])
});
