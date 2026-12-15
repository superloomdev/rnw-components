// Info: Upstream mount for the Menu probe (recipes/m5-b15.md): the anchor's
// two states plus the member rows' states. Entries follow our `items` data
// shape; one recursive rule turns each into the upstream member element.
// The surface opens at a fixed point inside a staged body (`target: null`
// keeps it in the cell), as the anchor's reference does.

const ITEMS = [
  { label: 'Cut', shortcut: 'Ctrl+X' },
  { label: 'Copy', icon: 'add' },
  { label: 'Paste', disabled: true },
  { divider: true },
  { label: 'Delete', danger: true }
];

export default Object.freeze({
  bodyWidth: 400,
  bodyHeight: 280,
  stage: true,
  states: Object.freeze({
    'default': { items: ITEMS },
    'selectable': { x: 240, items: [{ label: 'List view', selected: false }, { label: 'Grid view', selected: true }, { label: 'Board view', selected: false }] },
    'radio': { items: [{ radioGroup: 'Size', items: ['Small', 'Medium', 'Large'], selectedItem: 'Medium' }] },
    'group': { items: [{ group: 'Edit', items: [{ label: 'Cut' }, { label: 'Copy' }] }, { divider: true }, { group: 'View', items: [{ label: 'List view', selected: false }, { label: 'Grid view', selected: true }] }] },
    'submenu': { items: [{ label: 'Share', items: [{ label: 'Email' }, { label: 'Copy link' }] }, { label: 'Export' }, { label: 'Rename' }] },
    'danger': { items: [{ label: 'Delete', danger: true }, { label: 'Archive' }] },
    'xs': { size: 'xs', items: ITEMS },
    'md': { size: 'md', items: ITEMS },
    'lg': { size: 'lg', items: ITEMS },
    'border': { border: true, items: ITEMS },
    'background': { backgroundToken: 'background', items: ITEMS }
  }),
  target: '.cds--menu-item:not(.cds--menu-item--disabled)',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    surface: Object.freeze({ selector: '.cds--menu' }),
    outline: Object.freeze({ selector: '.cds--menu' }),
    submenu: Object.freeze({ selector: '.cds--menu .cds--menu', optional: true }),
    submenuItem: Object.freeze({ selector: '.cds--menu .cds--menu .cds--menu-item', optional: true }),
    item: Object.freeze({ selector: '.cds--menu-item' }),
    items: Object.freeze({ selector: '.cds--menu-item', all: true }),
    label: Object.freeze({ selector: '.cds--menu-item__label' }),
    labels: Object.freeze({ selector: '.cds--menu-item__label', all: true }),
    shortcut: Object.freeze({ selector: '.cds--menu-item__shortcut', optional: true }),
    caret: Object.freeze({ selector: '.cds--menu-item__shortcut svg', optional: true }),
    icon: Object.freeze({ selector: '.cds--menu-item__icon svg', optional: true }),
    mark: Object.freeze({ selector: '.cds--menu-item[aria-checked="true"] .cds--menu-item__selection-icon svg', optional: true }),
    markSeat: Object.freeze({ selector: '.cds--menu-item__selection-icon', optional: true }),
    selected: Object.freeze({ selector: '.cds--menu-item[aria-checked="true"]', optional: true }),
    danger: Object.freeze({ selector: '.cds--menu-item--danger', optional: true }),
    divider: Object.freeze({ selector: '.cds--menu-item-divider', optional: true }),
    group: Object.freeze({ selector: '.cds--menu-item-group > ul', optional: true }),
    radioGroup: Object.freeze({ selector: '.cds--menu-item-radio-group > ul', optional: true })
  }),
  mount: function (React, upstream, props) {
    function entry (item, index) {
      if (item.divider === true) {
        return React.createElement(upstream.MenuItemDivider, { key: index });
      }
      if (item.group !== undefined) {
        return React.createElement(upstream.MenuItemGroup, { key: index, label: item.group }, item.items.map(entry));
      }
      if (item.radioGroup !== undefined) {
        return React.createElement(upstream.MenuItemRadioGroup, { key: index, label: item.radioGroup, items: item.items, selectedItem: item.selectedItem });
      }
      if (item.selected !== undefined) {
        return React.createElement(upstream.MenuItemSelectable, { key: index, label: item.label, selected: item.selected === true });
      }
      if (Array.isArray(item.items)) {
        return React.createElement(upstream.MenuItem, { key: index, label: item.label }, item.items.map(entry));
      }
      return React.createElement(upstream.MenuItem, {
        disabled: item.disabled === true,
        key: index,
        kind: item.danger === true ? 'danger' : 'default',
        label: item.label,
        renderIcon: item.icon ? upstream.icon(item.icon) : undefined,
        shortcut: item.shortcut
      });
    }
    return React.createElement(upstream.Menu, {
      backgroundToken: props.backgroundToken,
      border: props.border === true,
      label: 'Actions',
      onClose: function () {
        return undefined;
      },
      open: true,
      size: props.size,
      target: null,
      x: props.x || 8,
      y: props.y || 8
    }, props.items.map(entry));
  },
  cells: Object.freeze([
    { part: 'surface', prop: 'paddingTop', cell: 'control.menu_padding_block' },
    { part: 'surface', prop: 'backgroundColor', cell: 'color.list_container' },
    { part: 'surface', prop: 'minWidth', cell: 'control.menu_min_width', state: 'radio' },
    { part: 'surface', prop: 'minWidth', cell: 'control.menu_icon_min_width' },
    { part: 'surface', prop: 'maxWidth', cell: 'control.menu_max_width' },
    { part: 'outline', prop: 'outlineColor', cell: 'color.menu_border', state: 'border' },
    { part: 'outline', prop: 'outlineWidth', cell: 'border.width_01', state: 'border' },
    { part: 'surface', prop: 'backgroundColor', cell: 'color.menu_container_background', state: 'background' },
    { part: 'item', prop: 'height', cell: 'control.menu_item_height' },
    { part: 'item', prop: 'height', cell: 'size.size_xsmall', state: 'xs' },
    { part: 'item', prop: 'height', cell: 'size.size_medium', state: 'md' },
    { part: 'item', prop: 'height', cell: 'size.size_large', state: 'lg' },
    { part: 'item', prop: 'paddingLeft', cell: 'control.list_item_padding_inline' },
    { part: 'labels', index: 1, prop: 'color', cell: 'color.list_item_label', state: 'selectable' },
    { part: 'label', prop: 'type', cell: 'type.list_item' },
    { part: 'item', prop: 'backgroundColor', cell: 'color.list_item_container_hover', interaction: 'hover' },
    { part: 'label', prop: 'color', cell: 'color.list_item_label_hover', interaction: 'hover' },
    { part: 'shortcut', prop: 'type', cell: 'type.menu_item_shortcut' },
    { part: 'divider', prop: 'height', cell: 'control.menu_divider_width' },
    { part: 'divider', prop: 'backgroundColor', cell: 'color.menu_divider' },
    { part: 'divider', prop: 'marginTop', cell: 'control.menu_divider_margin_block' },
    { part: 'mark', prop: 'width', cell: 'size.icon_01', state: 'radio' },
    { part: 'mark', prop: 'fill', cell: 'color.menu_item_icon', state: 'radio' },
    { part: 'selected', prop: 'backgroundColor', cell: 'color.menu_item_container_selected', state: 'radio' },
    { part: 'danger', prop: 'backgroundColor', cell: 'color.menu_item_danger_container_hover', state: 'danger' },
    { part: 'danger', prop: 'boxShadow', cell: 'control.menu_item_danger_focus_inset_width', state: 'danger', read: true },
    { part: 'danger', prop: 'boxShadow', cell: 'color.menu_item_danger_focus_inset', state: 'danger', read: true },
    { part: 'caret', prop: 'width', cell: 'size.icon_01', state: 'submenu' },
    { part: 'caret', prop: 'fill', cell: 'color.menu_item_icon', state: 'submenu' }
  ])
});
