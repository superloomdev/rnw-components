// Info: Upstream mount for the Tile probe (recipes/m6-s9.md), which measures
// Tile, ClickableTile, SelectableTile, ExpandableTile, RadioTile and
// TileGroup in one run. `kind` picks the upstream component; every state's
// text is the same so the boxes compare across kinds.

const STATIC = { $interactions: [] };
const TEXT = 'Tile content';

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'tile': Object.assign({ kind: 'tile' }, STATIC),
    'clickable': { kind: 'clickable', $target: '.cds--tile--clickable' },
    'clickableDisabled': Object.assign({ kind: 'clickable', disabled: true }, STATIC),
    'clickableIcon': Object.assign({ kind: 'clickable', icon: 'arrow_right' }, STATIC),
    'clickableIconDisabled': Object.assign({ kind: 'clickable', icon: 'arrow_right', disabled: true }, STATIC),
    'selectable': { kind: 'selectable', $target: '.cds--tile--selectable' },
    'selectableSelected': Object.assign({ kind: 'selectable', selected: true }, STATIC),
    'selectableDisabled': Object.assign({ kind: 'selectable', disabled: true }, STATIC),
    'selectableSelectedDisabled': Object.assign({ kind: 'selectable', selected: true, disabled: true }, STATIC),
    'expandable': { kind: 'expandable', $target: '.cds--tile--expandable' },
    'expanded': Object.assign({ kind: 'expandable', expanded: true }, STATIC),
    'expandableInteractive': { kind: 'expandable', interactive: true, $target: '.cds--tile__chevron--interactive' },
    'radio': Object.assign({ kind: 'radio', checked: true }, STATIC),
    'radioUnchecked': { kind: 'radio', checked: false, $target: '.cds--tile--radio', $interactions: ['hover'] },
    'group': { kind: 'group', $target: '.cds--tile-input', $interactions: ['focus'] }
  }),
  target: '.cds--tile',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--tile' }),
    tiles: Object.freeze({ selector: '.cds--tile', all: true }),
    marks: Object.freeze({ selector: '.cds--tile__checkmark', all: true, optional: true }),
    markGlyphs: Object.freeze({ selector: '.cds--tile__checkmark svg', all: true, optional: true }),
    icon: Object.freeze({ selector: '.cds--tile--icon, .cds--tile--disabled-icon', optional: true }),
    chevron: Object.freeze({ selector: '.cds--tile__chevron', optional: true }),
    chevronGlyph: Object.freeze({ selector: '.cds--tile__chevron svg', optional: true }),
    contents: Object.freeze({ selector: '.cds--tile-content', all: true, optional: true }),
    legend: Object.freeze({ selector: '.cds--tile-group legend', optional: true }),
    inputs: Object.freeze({ selector: '.cds--tile-input', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    if (props.kind === 'clickable') {
      return React.createElement(upstream.ClickableTile, {
        disabled: props.disabled === true,
        href: '#',
        renderIcon: props.icon ? upstream.icon(props.icon) : undefined
      }, TEXT);
    }
    if (props.kind === 'selectable') {
      return React.createElement(upstream.SelectableTile, { disabled: props.disabled === true, id: 'probe-selectable', selected: props.selected === true }, TEXT);
    }
    if (props.kind === 'expandable') {
      const below = props.interactive === true
        ? React.createElement(upstream.Link, { href: '#' }, 'Below the fold link')
        : 'Below the fold content';
      return React.createElement(upstream.ExpandableTile, {
        expanded: props.expanded === true,
        id: 'probe-expandable',
        tileCollapsedIconText: 'Expand',
        tileExpandedIconText: 'Collapse'
      },
      React.createElement(upstream.TileAboveTheFoldContent, null, 'Above the fold content'),
      React.createElement(upstream.TileBelowTheFoldContent, null, below));
    }
    if (props.kind === 'radio') {
      return React.createElement(upstream.RadioTile, { checked: props.checked === true, id: 'probe-radio', name: 'probe-radio', value: 'one' }, TEXT);
    }
    if (props.kind === 'group') {
      return React.createElement(upstream.TileGroup, { defaultSelected: 'one', legend: 'Tile group', name: 'probe-group' },
        ['one', 'two', 'three'].map(function (value) {
          return React.createElement(upstream.RadioTile, { disabled: value === 'three', id: 'probe-group-' + value, key: value, value: value }, 'Option ' + value);
        }));
    }
    return React.createElement(upstream.Tile, null, TEXT);
  },
  cells: Object.freeze([
    { part: 'root', prop: 'paddingLeft', cell: 'control.tile_padding', state: 'tile' },
    { part: 'root', prop: 'minHeight', cell: 'control.tile_min_height', state: 'tile' },
    { part: 'root', prop: 'minWidth', cell: 'control.tile_min_width', state: 'tile' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.tile_container', state: 'tile' },
    { part: 'root', prop: 'type', cell: 'type.tile', state: 'tile' },
    { part: 'root', prop: 'color', cell: 'color.tile_label', state: 'clickable' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.tile_container_hover', state: 'clickable', interaction: 'hover' },
    { part: 'root', prop: 'outlineColor', cell: 'color.tile_focus', state: 'clickable', interaction: 'focus' },
    { part: 'root', prop: 'outlineWidth', cell: 'control.tile_focus_width', state: 'clickable', interaction: 'focus' },
    { part: 'root', prop: 'color', cell: 'color.tile_label_disabled', state: 'clickableDisabled' },
    { part: 'icon', prop: 'width', cell: 'control.tile_icon_size', state: 'clickableIcon' },
    { part: 'icon', prop: 'fill', cell: 'color.tile_icon', state: 'clickableIcon' },
    { part: 'icon', prop: 'fill', cell: 'color.tile_icon_disabled', state: 'clickableIconDisabled' },
    { part: 'root', prop: 'borderTopWidth', cell: 'control.tile_border_width', state: 'selectable' },
    { part: 'root', prop: 'paddingRight', cell: 'control.tile_mark_space', state: 'selectable' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.tile_container_hover', state: 'selectable', interaction: 'hover' },
    { part: 'marks', index: 0, prop: 'height', cell: 'control.tile_mark_size', state: 'selectable' },
    { part: 'markGlyphs', index: 0, prop: 'fill', cell: 'color.tile_mark', state: 'selectable' },
    { part: 'markGlyphs', index: 0, prop: 'fill', cell: 'color.tile_mark_selected', state: 'selectableSelected' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.tile_border_selected', state: 'selectableSelected' },
    { part: 'root', prop: 'color', cell: 'color.tile_label_disabled', state: 'selectableDisabled' },
    { part: 'markGlyphs', index: 0, prop: 'fill', cell: 'color.tile_mark_disabled', state: 'selectableDisabled' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.tile_border_selected_disabled', state: 'selectableSelectedDisabled' },
    { part: 'root', prop: 'backgroundColor', cell: 'color.tile_container_hover', state: 'expandable', interaction: 'hover' },
    { part: 'chevron', prop: 'width', cell: 'control.tile_chevron_seat', state: 'expandable' },
    { part: 'chevron', prop: 'height', cell: 'control.tile_chevron_seat', state: 'expandable' },
    { part: 'chevronGlyph', prop: 'fill', cell: 'color.tile_chevron', state: 'expandable' },
    { part: 'root', prop: 'borderTopColor', cell: 'color.tile_border_selected', state: 'radio' },
    { part: 'markGlyphs', index: 0, prop: 'fill', cell: 'color.tile_mark_selected', state: 'radio' },
    { part: 'legend', prop: 'type', cell: 'type.field_label', state: 'group' },
    { part: 'legend', prop: 'color', cell: 'color.field_label', state: 'group' },
    { part: 'tiles', index: 0, prop: 'outlineColor', cell: 'color.tile_focus', state: 'group', interaction: 'focus' }
  ])
});
