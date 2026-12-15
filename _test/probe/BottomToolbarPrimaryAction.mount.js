// Info: Upstream mount for the BottomToolbarPrimaryAction probe (Plan 0162 U12): the mobile upstream's toolbar with
// its raised action (`components/BottomToolbarPrimaryAction/index.tsx`) through react-native-web. The action at the
// centre, the start and the end, and disabled.

const START = [{ text: 'Edit', icon: 'edit' }, { text: 'Share', icon: 'share' }];
const END = [{ text: 'Favorite', icon: 'favorite' }, { text: 'Download', icon: 'download' }];
const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 375,
  bodyHeight: 120,
  states: Object.freeze({
    'default': { text: 'Add', icon: 'add', leftItems: START, rightItems: END },
    'left': Object.assign({ text: 'Add', icon: 'add', position: 'left', rightItems: END }, STATIC),
    'right': Object.assign({ text: 'Add', icon: 'add', position: 'right', leftItems: START }, STATIC),
    'disabled': Object.assign({ text: 'Add', icon: 'add', disabled: true, leftItems: START, rightItems: END }, STATIC)
  }),
  target: '[role="toolbar"] > [role="button"]',
  interactions: Object.freeze(['pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '[role="toolbar"]' }),
    action: Object.freeze({ selector: '[role="toolbar"] > [role="button"]' }),
    actionGlyph: Object.freeze({ selector: '[role="toolbar"] > [role="button"] svg' }),
    groups: Object.freeze({ selector: '[role="toolbar"] > div:not([role])', all: true, optional: true }),
    items: Object.freeze({ selector: '[role="toolbar"] > div:not([role]) > div', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    const items = function (list) {
      return list === undefined ? undefined : list.map(function (item) {
        return Object.assign({}, item, { icon: upstream.native.icon(item.icon), onPress: function () {} });
      });
    };
    return React.createElement(upstream.native.BottomToolbarPrimaryAction, {
      text: props.text,
      icon: upstream.native.icon(props.icon),
      position: props.position,
      disabled: props.disabled,
      leftItems: items(props.leftItems),
      rightItems: items(props.rightItems),
      onPress: function () {}
    });
  },
  cells: Object.freeze([
    { part: 'root', prop: 'height', cell: 'control.bottom_toolbar_primary_action_bar_height' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.bottom_toolbar_container' },
    { part: 'root', prop: 'borderTopWidth', cell: 'border.width_01' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.bottom_toolbar_border' },
    { part: 'action', prop: 'width', cell: 'control.bottom_toolbar_primary_action_size' },
    { part: 'action', prop: 'height', cell: 'control.bottom_toolbar_primary_action_size' },
    { part: 'action', prop: 'borderRadius', cell: 'control.bottom_toolbar_primary_action_size', read: true },
    { part: 'action', prop: 'marginTop', cell: 'control.bottom_toolbar_primary_action_raise', read: true },
    { part: 'action', prop: 'marginLeft', cell: 'control.bottom_toolbar_primary_action_margin' },
    { part: 'action', prop: 'paddingTop', cell: 'control.bottom_toolbar_primary_action_padding' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.bottom_toolbar_primary_action_container' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.bottom_toolbar_primary_action_container_active', interaction: 'pressed' },
    { part: 'action', prop: 'backgroundColor', cell: 'color.bottom_toolbar_primary_action_container_disabled', state: 'disabled' },
    { part: 'actionGlyph', prop: 'width', cell: 'control.bottom_toolbar_primary_action_icon_size' },
    { part: 'actionGlyph', prop: 'color', cell: 'color.bottom_toolbar_primary_action_icon' },
    { part: 'actionGlyph', prop: 'color', cell: 'color.bottom_toolbar_primary_action_icon_disabled', state: 'disabled' },
    { part: 'items', index: 0, prop: 'width', cell: 'control.bottom_toolbar_item_size' }
  ])
});
