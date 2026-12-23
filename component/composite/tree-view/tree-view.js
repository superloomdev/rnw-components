// Info: TreeView molecule. A hierarchical list of nodes that expand,
// collapse and select, walked by the keyboard: roving tab index over the
// visible enabled nodes, Up/Down/Home/End walk, Left/Right collapse,
// expand or move parent/child, Enter/Space select (Enter toggles a
// parent). Nodes read depth and selection from the family context.
//
// Behavior: `useControllableState` for `selected` and `active`; the tree
// keeps its visible-node order from its own data.
//
// Accessibility: `tree` role (with the visible label or
// `accessibilityLabel` when `hideLabel`), nodes are `treeitem`s with
// `aria-selected`/`aria-expanded`/`aria-disabled`/`aria-current`.
import SPEC from './spec.tree-view.js';
import createTreeContext from './tree-context.js';

export default function TreeView (ctx) {

  // Bind the injected React, the utilities, the host elements, the behaviors and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;
  const { focusNode, useControllableState, useRovingTabIndex } = ctx.behaviors;
  const TreeContext = createTreeContext(ctx);

  // Draw the tree from its nodes
  function TreeViewComponent (props) {

    // Read the nodes and hold the selected and the active one
    const nodes = Utils.isArray(props.nodes) ? props.nodes : [];
    const size = props.size === 'xs' ? 'xs' : 'sm';
    const selPair = useControllableState({ defaultValue: Utils.isArray(props.defaultSelected) ? props.defaultSelected : [], onChange: function (v) {

      // Tell the parent about the selection
      if (typeof props.onSelect === 'function') {
        props.onSelect(v);
      }
    }, value: props.selected });
    const selected = selPair[0];
    const setSelected = selPair[1];
    const actPair = useControllableState({ defaultValue: props.defaultActive, onChange: undefined, value: props.active });
    const active = actPair[0];
    const setActive = actPair[1];
    // Expanded ids: internal state seeded from each node's `expanded`
    const [expandedIds, setExpandedIds] = React.useState(function () {
      // Collect the nodes that start open
      const seeds = {};
      const walk = function (list) {

        // Read each node of the list
        list.forEach(function (n) {
          // Keep a node that starts open
          if (n.expanded === true) {
            seeds[n.id] = true;
          }

          // Read the nodes inside this one
          if (Utils.isArray(n.children)) {
            walk(n.children);
          }
        });
      };
      walk(nodes);

      // Return the open nodes
      return seeds;
    });
    // Flatten the visible nodes (parents expanded) keeping depth and meta
    const flat = [];
    const walkNodes = function (list, depth, parentId) {

      // Add each node of the list
      list.forEach(function (n) {
        // Add the node with its place in the tree
        const kids = Utils.isArray(n.children) ? n.children : null;
        const isParent = Utils.isArray(kids) && !Utils.isEmptyArray(kids);
        flat.push({ node: n, depth: depth, parentId: parentId, isParent: isParent, index: flat.length, disabled: n.disabled === true, expanded: expandedIds[n.id] === true });

        // Add the nodes inside an open node
        if (isParent && expandedIds[n.id] === true) {
          walkNodes(kids, depth + 1, n.id);
        }
      });
    };
    walkNodes(nodes, 0, null);
    const enabledIndexes = flat.map(function (f, i) {
      // Return the index of a node that is not disabled
      return f.disabled ? -1 : i;
    }).filter(function (i) {
      // Keep only the real indexes
      return i >= 0;
    });
    const [focusIndex, setFocusIndex] = React.useState(0);
    const focusEnabled = enabledIndexes.indexOf(focusIndex) >= 0 ? focusIndex : (enabledIndexes[0] === undefined ? -1 : enabledIndexes[0]);
    // One ref object per flat index so the roving move can focus the row
    const refs = React.useRef(new Map()).current;
    const refFor = function (i) {

      // Create the ref of the row one time
      if (!refs.has(i)) {
        refs.set(i, React.createRef());
      }

      // Return the ref of the row
      return refs.get(i);
    };
    const enabledPos = enabledIndexes.indexOf(focusEnabled);
    const roving = useRovingTabIndex({
      activeIndex: enabledPos < 0 ? 0 : enabledPos,
      count: enabledIndexes.length,
      onActiveIndexChange: function (next) {

        // Read the row of the roving index
        const idx = enabledIndexes[next];

        // Leave when the index has no row
        if (idx === undefined) {
          return;
        }

        // Make the row the tab stop
        setFocusIndex(idx);
        const ref = refs.get(idx);

        // Focus the row when it has a node
        if (ref && ref.current) {
          focusNode(ref.current);
        }
      },
      orientation: 'vertical'
    });
    const toggle = function (f) {

      // Leave a node with nothing inside
      if (!f.isParent) {
        return;
      }

      // Open or close the node
      const next = Object.assign({}, expandedIds);
      next[f.node.id] = !next[f.node.id];
      setExpandedIds(next);

      // Tell the parent about the new state
      if (typeof props.onToggle === 'function') {
        props.onToggle(f.node, next[f.node.id]);
      }
    };
    const select = function (f) {

      // Leave a disabled node as it is
      if (f.disabled) {
        return;
      }

      // A parent opens or closes, and another node is selected
      if (f.isParent) {
        toggle(f);
      } else {
        setSelected(props.multiselect === true ? (selected.includes(f.node.id) ? selected.filter(function (id) {
          // Keep each other selected node
          return id !== f.node.id;
        }) : selected.concat(f.node.id)) : [f.node.id]);
      }
    };
    // Roving keyboard
    const stepFocus = function (dir) {

      // Leave when each node is disabled
      if (Utils.isEmptyArray(enabledIndexes)) {
        return;
      }

      // Move to the next row, past the end to the first one
      const pos = enabledIndexes.indexOf(focusEnabled);
      const next = enabledIndexes[(pos + dir + enabledIndexes.length) % enabledIndexes.length];
      setFocusIndex(next);

    };
    const context = { active: active, focusEnabled: focusEnabled, registerFocusable: function (i, fn) {

      // Keep how the row takes the focus
      flat[i].focus = fn;
    }, selected: selected, setActive: setActive, setFocusIndex: setFocusIndex, size: size, toggle: toggle, select: select };
    const onKeyDown = function (e) {

      // Read the key and the focused row
      const key = e.nativeEvent && e.nativeEvent.key ? e.nativeEvent.key : (e.key || '');
      const f = flat[focusEnabled];

      // Leave when no row can have the focus
      if (!f) {
        return;
      }

      // Move, open, close or select by the key
      if (key === 'ArrowDown') {
        e.preventDefault && e.preventDefault(); stepFocus(1);
      } else if (key === 'ArrowUp') {
        // The up arrow moves to the row above
        e.preventDefault && e.preventDefault(); stepFocus(-1);
      } else if (key === 'Home') {
        // Home moves to the first row
        e.preventDefault && e.preventDefault(); setFocusIndex(enabledIndexes[0]);
      } else if (key === 'End') {
        // End moves to the last row
        e.preventDefault && e.preventDefault(); const li = enabledIndexes[enabledIndexes.length - 1]; setFocusIndex(li);
      } else if (key === 'ArrowRight') {
        // The right arrow opens a node or moves into it
        e.preventDefault && e.preventDefault();

        // Open a closed node, or go to its first child
        if (f.isParent && f.expanded !== true) {
          toggle(f);
        } else if (f.isParent && f.expanded === true) {
          // Find the first child of an open node
          const childIndex = flat.findIndex(function (x) {
            // Return true for a child of the node
            return x.parentId === f.node.id;
          });

          // Move to the child when it is not disabled
          if (childIndex >= 0 && !flat[childIndex].disabled) {
            setFocusIndex(childIndex);
          }
        }
      } else if (key === 'ArrowLeft') {
        // The left arrow closes a node or moves out of it
        e.preventDefault && e.preventDefault();

        // Close an open node, or go to its parent
        if (f.isParent && f.expanded === true) {
          toggle(f);
        } else if (f.parentId !== null) {
          // Find the parent of the node
          const parentIndex = flat.findIndex(function (x) {
            // Return true for the parent of the node
            return x.node.id === f.parentId;
          });

          // Move to the parent when there is one
          if (parentIndex >= 0) {
            setFocusIndex(parentIndex);
          }
        }
      } else if (key === 'Enter' || key === ' ') {
        // Enter and the space key select the row
        e.preventDefault && e.preventDefault(); select(f);
      }
    };
    const labelNode = props.hideLabel === true
      ? null
      // The `cds--label` gap under the label (`form/_form.scss` margin-block-end
      // `$spacing-03`; probe: label 16 tall, tree 24 below its top), and the
      // offset its inline-block box takes in the line box above it (label y 2)
      : React.createElement(Text, { style: [{ alignSelf: 'flex-start', color: ctx.color('field_label'), marginBottom: ctx.metric('TreeView', 'labelGap'), marginTop: ctx.metric('TreeView', 'labelOffset'), paddingEnd: ctx.metric('TreeView', 'labelPaddingEnd') }, ctx.typeStyle('field_label')] }, Utils.isString(props.label) ? props.label : null);
    const items = flat.map(function (f, i) {
      // Return the row of this node
      return React.createElement(ctx.Registry.TreeNode, {
        key: i, depth: f.depth, disabled: f.disabled, expanded: f.expanded, isParent: f.isParent,
        nodeId: f.node.id, label: f.node.label, icon: f.node.icon, href: f.node.href,
        index: i, onPress: function () {

          // Focus and select the row
          setFocusIndex(i); select(f);
        }, onFocus: function () {

          // Make the focused row the tab stop
          setFocusIndex(i);
        }, rootRef: refFor(i)
      });
    });

    // Return the tree with its state shared by its rows
    return React.createElement(TreeContext.Provider, { value: context },
      React.createElement(View, {
        role: 'tree',
        accessibilityLabel: props.hideLabel === true ? (Utils.isString(props.accessibilityLabel) ? props.accessibilityLabel : props.label) : undefined,
        ariaLabelledBy: props.hideLabel === true ? undefined : 'tree-label',
        onKeyDown: function (e) {

          // Pass the key to the roving behavior
          if (roving.containerProps && roving.containerProps.onKeyDown) {
            roving.containerProps.onKeyDown(e);
          }

          // Handle the keys of the tree
          onKeyDown(e);
        },
        style: { position: 'relative' },
        testID: props.testID
      },
      labelNode,
      // `.cds--tree` paints nothing; each node paints its own container
      // (probe: the tree transparent, the nodes the container cell)
      React.createElement(View, { dataSet: { part: 'tree' }, role: 'group' }, items)));
  }

  // Name the component for the inspector
  TreeViewComponent.displayName = 'TreeView';

  // Return the component
  return TreeViewComponent;
}
TreeView.spec = SPEC;
