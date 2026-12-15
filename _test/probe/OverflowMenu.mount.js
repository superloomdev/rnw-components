// Info: Upstream mount for the OverflowMenu probe (recipes/m5-b15.md), which
// also measures OverflowMenuItem. upstream.OverflowMenu { size, open,
// flipped, direction, iconDescription } inside a `data-floating-menu-container`
// wrapper so its FloatingMenu mounts the panel inside the cell. The opened
// states re-press the trigger in `prepare` when the panel is gone (an
// outside press or Escape closes it).

const OPEN_STATE = { opened: true, $interactions: [] };

export default Object.freeze({
  bodyWidth: 320,
  bodyHeight: 240,
  states: Object.freeze({
    'default': {},
    'xs': { size: 'xs' },
    'sm': { size: 'sm' },
    'lg': { size: 'lg' },
    'open': OPEN_STATE,
    'openLg': Object.assign({ size: 'lg' }, OPEN_STATE),
    'openFlipped': Object.assign({ flipped: true }, OPEN_STATE),
    'openTop': Object.assign({ direction: 'top' }, OPEN_STATE),
    'openOption': { opened: true, $interactions: ['hover', 'focus'], $target: '.cds--overflow-menu-options__option:nth-child(1) .cds--overflow-menu-options__btn' },
    'openDanger': { opened: true, $interactions: ['hover', 'focus'], $target: '.cds--overflow-menu-options__option:nth-child(4) .cds--overflow-menu-options__btn' }
  }),
  target: '.cds--overflow-menu',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    trigger: Object.freeze({ selector: '.cds--overflow-menu' }),
    icon: Object.freeze({ selector: '.cds--overflow-menu__icon' }),
    tooltip: Object.freeze({ selector: '.cds--popover-content', optional: true }),
    panel: Object.freeze({ selector: '.cds--overflow-menu-options', optional: true }),
    connector: Object.freeze({ selector: '.cds--overflow-menu-options', pseudo: '::after', optional: true }),
    option: Object.freeze({ selector: '.cds--overflow-menu-options__option', all: true, optional: true }),
    optionButton: Object.freeze({ selector: '.cds--overflow-menu-options__btn', all: true, optional: true }),
    optionText: Object.freeze({ selector: '.cds--overflow-menu-options__option-content', all: true, optional: true })
  }),
  prepare: function (body, props) {
    if (props.opened === true && body.querySelector('.cds--overflow-menu-options') === null) {
      const trigger = body.querySelector('.cds--overflow-menu');
      if (trigger !== null) {
        trigger.click();
      }
    }
  },
  mount: function (React, upstream, props) {
    return React.createElement('div', { 'data-floating-menu-container': true, style: { height: '100%', position: 'relative', width: '100%' } },
      React.createElement(upstream.OverflowMenu, {
        direction: props.direction,
        flipped: props.flipped === true,
        iconDescription: 'Options',
        size: props.size
      },
      React.createElement(upstream.OverflowMenuItem, { itemText: 'Edit' }),
      React.createElement(upstream.OverflowMenuItem, { itemText: 'Duplicate' }),
      React.createElement(upstream.OverflowMenuItem, { itemText: 'Archive', disabled: true }),
      React.createElement(upstream.OverflowMenuItem, { itemText: 'Delete', isDelete: true, hasDivider: true })));
  },
  cells: Object.freeze([
    { part: 'trigger', prop: 'width', cell: 'size.size_medium' },
    { part: 'trigger', prop: 'width', cell: 'size.size_xsmall', state: 'xs' },
    { part: 'trigger', prop: 'width', cell: 'size.size_small', state: 'sm' },
    { part: 'trigger', prop: 'width', cell: 'size.size_large', state: 'lg' },
    { part: 'icon', prop: 'width', cell: 'size.icon_01' },
    { part: 'icon', prop: 'fill', cell: 'color.overflow_menu_icon' },
    { part: 'trigger', prop: 'backgroundColor', cell: 'color.overflow_menu_trigger_hover', interaction: 'hover' },
    { part: 'trigger', prop: 'backgroundColor', cell: 'color.overflow_menu_trigger_open', state: 'open' },
    { part: 'trigger', prop: 'boxShadow', cell: 'shadow.list', state: 'open', read: true },
    { part: 'panel', prop: 'width', cell: 'control.overflow_menu_width', state: 'open' },
    { part: 'panel', prop: 'backgroundColor', cell: 'color.list_container', state: 'open' },
    { part: 'panel', prop: 'boxShadow', cell: 'shadow.list', state: 'open', read: true },
    { part: 'connector', prop: 'cssHeight', cell: 'control.overflow_menu_connector_size', state: 'open' },
    { part: 'connector', prop: 'backgroundColor', cell: 'color.overflow_menu_trigger_open', state: 'open' },
    { part: 'option', index: 0, prop: 'height', cell: 'control.option_height', state: 'open' },
    { part: 'option', index: 0, prop: 'height', cell: 'size.size_large', state: 'openLg' },
    { part: 'optionButton', index: 0, prop: 'paddingLeft', cell: 'control.list_item_padding_inline', state: 'open' },
    { part: 'optionButton', index: 0, prop: 'maxWidth', cell: 'control.overflow_menu_option_max_width', state: 'open' },
    { part: 'optionButton', index: 1, prop: 'color', cell: 'color.list_item_label', state: 'open' },
    { part: 'optionButton', index: 0, prop: 'type', cell: 'type.list_item', state: 'open' },
    { part: 'option', index: 0, prop: 'backgroundColor', cell: 'color.list_item_container_hover', state: 'openOption', interaction: 'hover' },
    { part: 'optionButton', index: 0, prop: 'color', cell: 'color.list_item_label_hover', state: 'openOption', interaction: 'hover' },
    { part: 'option', index: 3, prop: 'borderTopWidth', cell: 'control.menu_divider_width', state: 'open' },
    { part: 'option', index: 3, prop: 'borderTopColor', cell: 'color.menu_divider', state: 'open' },
    { part: 'optionButton', index: 2, prop: 'color', cell: 'color.list_item_label_disabled', state: 'open' },
    { part: 'option', index: 3, prop: 'backgroundColor', cell: 'color.menu_item_danger_container_hover', state: 'openDanger', interaction: 'hover' },
    { part: 'optionButton', index: 3, prop: 'color', cell: 'color.menu_item_danger_label_hover', state: 'openDanger', interaction: 'hover' },
    { part: 'optionButton', index: 3, prop: 'boxShadow', cell: 'control.menu_item_danger_focus_inset_width', state: 'openDanger', interaction: 'focus', read: true },
    { part: 'optionButton', index: 3, prop: 'boxShadow', cell: 'color.menu_item_danger_focus_inset', state: 'openDanger', interaction: 'focus', read: true }
  ])
});
