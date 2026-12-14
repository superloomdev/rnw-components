// Info: Upstream mount for the Header probe (Plan 0162 U5): the bar alone,
// the shell (name, navigation, global actions), a menu button that is not
// collapsible (drawn below lg only, `_header.scss:149-153`) and a
// collapsible one (drawn at every width; the name after it starts 8 in,
// `:197-200`). The navigation is drawn from lg (`:205-213`), the name's end
// padding is 16 below md (`:173-175`): `--viewport 375` draws that side.

import { ACTIONS, BODY_WIDTH, LINKS, NAME, shell } from './header-shell.js';

const STATIC = { $interactions: [] };
const SHELL = { name: NAME, navigation: { label: 'Acme Platform', items: LINKS }, actions: ACTIONS };

export default Object.freeze({
  bodyWidth: BODY_WIDTH,
  bodyHeight: 120,
  stage: true,
  states: Object.freeze({
    'default': Object.assign({}, STATIC),
    'shell': Object.assign({}, STATIC, SHELL),
    'menuButton': Object.assign({}, STATIC, SHELL, { menuButton: { label: 'Open menu' } }),
    'collapsible': Object.assign({}, STATIC, SHELL, { menuButton: { label: 'Open menu', isCollapsible: true } })
  }),
  target: '.cds--header',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    header: Object.freeze({ selector: '.cds--header' }),
    toggle: Object.freeze({ selector: '.cds--header__menu-toggle', optional: true }),
    toggleIcon: Object.freeze({ selector: '.cds--header__menu-toggle svg', optional: true }),
    name: Object.freeze({ selector: 'a.cds--header__name', optional: true }),
    namePrefix: Object.freeze({ selector: '.cds--header__name--prefix', optional: true }),
    nameLabel: Object.freeze({ selector: 'a.cds--header__name > span:last-child', optional: true }),
    nav: Object.freeze({ selector: '.cds--header__nav', optional: true }),
    navDivider: Object.freeze({ selector: '.cds--header__nav', pseudo: '::before', optional: true }),
    items: Object.freeze({ selector: 'a.cds--header__menu-item', all: true, optional: true }),
    current: Object.freeze({ selector: '.cds--header__menu-item--current', pseudo: '::after', optional: true }),
    global: Object.freeze({ selector: '.cds--header__global', optional: true }),
    actions: Object.freeze({ selector: '.cds--header__global .cds--header__action', all: true, optional: true }),
    actionIcons: Object.freeze({ selector: '.cds--header__global .cds--header__action svg', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    return shell(React, upstream, props);
  },
  cells: Object.freeze([
    { part: 'header', prop: 'backgroundColor', cell: 'color.header_container' },
    { part: 'header', prop: 'borderBottomColor', cell: 'color.header_border' },
    { part: 'header', prop: 'borderBottomWidth', cell: 'border.width_01' },
    { part: 'header', prop: 'height', cell: 'control.header_height' },
    { part: 'name', prop: 'type', cell: 'type.header_name', state: 'shell' },
    { part: 'namePrefix', prop: 'type', cell: 'type.header_name_prefix', state: 'shell' },
    { part: 'name', prop: 'color', cell: 'color.header_name_label', state: 'shell' },
    { part: 'name', prop: 'paddingLeft', cell: 'control.header_name_padding_start', state: 'shell' },
    { part: 'name', prop: 'paddingRight', cell: 'control.header_name_padding_end', state: 'shell' },
    { part: 'name', prop: 'paddingRight', cell: 'control.header_name_padding_end_sm', state: 'shell' },
    { part: 'name', prop: 'paddingLeft', cell: 'control.header_name_padding_start_toggle', state: 'collapsible' },
    { part: 'name', prop: 'borderTopWidth', cell: 'control.header_name_focus_width', state: 'shell' },
    { part: 'nav', prop: 'paddingLeft', cell: 'control.header_nav_padding_start', state: 'shell' },
    { part: 'navDivider', prop: 'backgroundColor', cell: 'color.header_border', state: 'shell' },
    { part: 'navDivider', prop: 'cssHeight', cell: 'control.header_nav_divider_height', state: 'shell' },
    { part: 'navDivider', prop: 'cssWidth', cell: 'border.width_01', state: 'shell' },
    { part: 'items', index: 0, prop: 'paddingLeft', cell: 'control.header_menu_item_padding_inline', state: 'shell' },
    { part: 'items', index: 0, prop: 'borderTopWidth', cell: 'control.header_menu_item_focus_width', state: 'shell' },
    { part: 'items', index: 0, prop: 'type', cell: 'type.header_menu_item', state: 'shell' },
    { part: 'items', index: 0, prop: 'color', cell: 'color.header_menu_item_label', state: 'shell' },
    { part: 'items', index: 0, prop: 'backgroundColor', cell: 'color.header_menu_item_container', state: 'shell' },
    { part: 'items', index: 1, prop: 'color', cell: 'color.header_menu_item_label_selected', state: 'shell' },
    { part: 'current', prop: 'backgroundColor', cell: 'color.header_menu_item_indicator', state: 'shell' },
    { part: 'current', prop: 'cssHeight', cell: 'control.header_menu_item_indicator_width', state: 'shell' },
    { part: 'actions', index: 0, prop: 'width', cell: 'control.header_action_size', state: 'shell' },
    { part: 'actions', index: 0, prop: 'borderTopWidth', cell: 'border.width_01', state: 'shell' },
    { part: 'actionIcons', index: 0, prop: 'fill', cell: 'color.header_action_icon', state: 'shell' },
    { part: 'actionIcons', index: 0, prop: 'width', cell: 'control.header_action_icon_size', state: 'shell' },
    { part: 'toggle', prop: 'width', cell: 'control.header_action_size', state: 'collapsible' },
    { part: 'toggleIcon', prop: 'fill', cell: 'color.header_menu_button_icon', state: 'collapsible' },
    { part: 'toggleIcon', prop: 'width', cell: 'control.header_action_icon_size', state: 'collapsible' }
  ])
});
