// Info: Upstream mount for the TreeView probe (recipes/m6-s11.md), which
// also measures TreeNode. One tree: a leaf, an expanded parent with two
// leaves, a disabled leaf and a collapsed parent.

const STATIC = { $interactions: [] };

function nodes (React, upstream, props) {
  const icon = props.icons === true ? upstream.icon('document') : undefined;
  const node = function (id, label, extra, children) {
    return React.createElement(upstream.TreeNode, Object.assign({ id: id, key: id, label: label, renderIcon: icon, value: id }, extra), children);
  };
  return [
    node('one', 'Node one', {}),
    node('two', 'Node two', { isExpanded: true }, [node('two-one', 'Node two one', {}), node('two-two', 'Node two two', {})]),
    node('three', 'Node three', { disabled: true }),
    node('four', 'Node four', { isExpanded: false }, [node('four-one', 'Node four one', {})])
  ];
}

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': { $target: '.cds--tree-node__label', $interactions: ['hover', 'pressed'] },
    'focus': { $target: '.cds--tree-node', $interactions: ['focus'] },
    'selected': Object.assign({ selected: ['one'], active: 'one' }, STATIC),
    'icons': Object.assign({ icons: true }, STATIC),
    'xs': Object.assign({ size: 'xs' }, STATIC),
    'hideLabel': Object.assign({ hideLabel: true }, STATIC)
  }),
  target: '.cds--tree-node__label',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    tree: Object.freeze({ selector: '.cds--tree' }),
    label: Object.freeze({ selector: 'label.cds--label', optional: true }),
    nodes: Object.freeze({ selector: '.cds--tree-node', all: true }),
    labels: Object.freeze({ selector: '.cds--tree-node__label', all: true }),
    texts: Object.freeze({ selector: '.cds--tree-node__label__text', all: true }),
    toggles: Object.freeze({ selector: '.cds--tree-parent-node__toggle', all: true, optional: true }),
    toggleGlyphs: Object.freeze({ selector: '.cds--tree-parent-node__toggle-icon', all: true, optional: true }),
    icons: Object.freeze({ selector: '.cds--tree-node__icon', all: true, optional: true }),
    activeBar: Object.freeze({ selector: '.cds--tree-node--active > .cds--tree-node__label', pseudo: '::before', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.TreeView, {
      active: props.active,
      hideLabel: props.hideLabel === true,
      label: 'Tree view',
      selected: props.selected,
      size: props.size
    }, nodes(React, upstream, props));
  },
  cells: Object.freeze([
    { part: 'labels', index: 0, prop: 'height', cell: 'size.size_small', state: 'default' },
    { part: 'labels', index: 0, prop: 'height', cell: 'size.size_xsmall', state: 'xs' },
    { part: 'nodes', index: 0, prop: 'backgroundColor', cell: 'color.tree_node_container', state: 'default' },
    { part: 'nodes', index: 0, prop: 'color', cell: 'color.tree_node_label', state: 'default' },
    { part: 'nodes', index: 0, prop: 'paddingLeft', cell: 'control.tree_leaf_padding_start', state: 'default' },
    { part: 'nodes', index: 1, prop: 'paddingLeft', cell: 'control.tree_node_padding_start', state: 'default' },
    { part: 'texts', index: 0, prop: 'type', cell: 'type.tree_node_label', state: 'default' },
    { part: 'texts', index: 0, prop: 'paddingLeft', cell: 'control.tree_label_text_padding_start', state: 'default' },
    { part: 'labels', index: 0, prop: 'paddingRight', cell: 'control.tree_label_padding_end', state: 'default' },
    { part: 'labels', index: 0, prop: 'paddingTop', cell: 'control.tree_leaf_padding_block', state: 'default' },
    { part: 'toggles', index: 0, prop: 'width', cell: 'control.tree_toggle_size', state: 'default' },
    { part: 'toggleGlyphs', index: 0, prop: 'fill', cell: 'color.tree_node_icon', state: 'default' },
    { part: 'labels', index: 0, prop: 'backgroundColor', cell: 'color.tree_node_container_hover', state: 'default', interaction: 'hover' },
    { part: 'labels', index: 0, prop: 'color', cell: 'color.tree_node_label_hover', state: 'default', interaction: 'hover' },
    { part: 'labels', index: 0, prop: 'outlineColor', cell: 'color.tree_focus', state: 'focus', interaction: 'focus' },
    { part: 'labels', index: 0, prop: 'outlineWidth', cell: 'control.tree_focus_width', state: 'focus', interaction: 'focus' },
    { part: 'labels', index: 0, prop: 'backgroundColor', cell: 'color.tree_node_container_selected', state: 'selected' },
    { part: 'labels', index: 0, prop: 'color', cell: 'color.tree_node_label_selected', state: 'selected' },
    { part: 'activeBar', prop: 'backgroundColor', cell: 'color.tree_node_indicator', state: 'selected' },
    { part: 'nodes', index: 4, prop: 'backgroundColor', cell: 'color.tree_node_container_disabled', state: 'default' },
    { part: 'nodes', index: 4, prop: 'color', cell: 'color.tree_node_label_disabled', state: 'default' },
    { part: 'icons', index: 0, prop: 'width', cell: 'control.tree_icon_size', state: 'icons' },
    { part: 'icons', index: 0, prop: 'fill', cell: 'color.tree_node_icon', state: 'icons' },
    { part: 'nodes', index: 0, prop: 'paddingLeft', cell: 'control.tree_leaf_padding_start_icon', state: 'icons' },
    { part: 'label', prop: 'type', cell: 'type.field_label', state: 'default' }
  ])
});
