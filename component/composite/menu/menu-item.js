// Info: MenuItem member. One `role="menuitem"` entry of a Menu: the mark
// seat (when any item is selectable), the icon seat, the label and the
// shortcut through the list cells (the danger cells where the item is
// dangerous). An entry with `items` draws the `caret_right` glyph in the
// shortcut seat, carries `aria-haspopup`/`aria-expanded`, and opens a
// submenu of them on hover after a 100 ms delay, closing it when the
// pointer or focus leaves both.

import SPEC from './spec.menu-item.js';


/********************************************************************
MenuItem factory.

@param {Object} ctx - Component context

@return {Function} - The MenuItem component
*********************************************************************/
export default function MenuItem (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, Text, View } = ctx.ReactNative;
  const { focusNode, useAnchoredPosition } = ctx.behaviors;


  /********************************************************************
  MenuItem component.

  @param {Object} props - See `api.menu-item.js`

  @return {Object} - React element
  *********************************************************************/
  function MenuItemComponent (props) {

    // Init the item's ref, states and registration
    const item = props.item !== undefined ? props.item : props;
    const hasSub = Utils.isArray(item.items);
    const disabled = hasSub ? false : item.disabled === true;
    const faceRef = React.useRef(null);
    const itemRef = React.useRef(null);
    const ref = React.useRef(null);
    const [hovered, setHovered] = React.useState(false);
    const [pressed, setPressed] = React.useState(false);
    const [focused, setFocused] = React.useState(false);
    React.useEffect(function () {
      // Register the item in the collection of the menu
      if (typeof props.registerItem === 'function') {
        return props.registerItem({ ref: ref, disabled: disabled });
      }

      // Register nothing outside a menu
      return undefined;
    }, [props.registerItem, disabled]);

    // The item's state cells: a danger item reads the menu's own cells. A
    // press draws the hover's fill; a focused item carries the ring alone
    const danger = hasSub ? false : item.danger === true;
    const active = hovered || pressed;
    const dangerActive = active || focused;
    const state = { disabled: disabled, hovered: active && !danger, highlighted: focused, selected: item.selected === true };
    const list = props.list !== undefined ? props.list : {
      item: function () {

        // Add no style outside a list
        return {};
      },
      label: function () {

        // Return the type of a list item
        return ctx.typeStyle('list_item');
      },
      labelLeaf: function () {

        // Return the label color of a list item
        return 'list_item_label';
      },
      option: function () {

        // Return the inline padding of an option
        return { paddingHorizontal: ctx.metric('MenuItem', 'optionPaddingInline') };
      },
      mark: 'shown'
    };
    const labelLeaf = disabled ? 'list_item_label_disabled'
      : danger ? (dangerActive ? 'menu_item_danger_label_hover' : 'menu_item_danger_label')
        : item.selected === true ? 'menu_item_label_selected'
          : list.labelLeaf(state);
    const itemFill = !disabled && danger && dangerActive ? 'menu_item_danger_container_hover' : null;
    const iconLeaf = disabled ? 'menu_item_icon_disabled' : dangerActive && danger ? 'menu_item_icon_hover' : active ? 'menu_item_icon_hover' : 'menu_item_icon';
    const itemStyle = Object.assign({}, list.item(state));

    // Fill a selected item
    if (item.selected === true) {
      itemStyle.backgroundColor = ctx.color('menu_item_container_selected');
    }

    // Fill a danger item while it reacts
    if (itemFill !== null) {
      itemStyle.backgroundColor = ctx.color(itemFill);
    }

    // Draw the inset ring of a focused danger item
    if (!disabled && danger && focused) {
      itemStyle.boxShadow = 'inset 0 0 0 ' + ctx.metric('MenuItem', 'dangerInsetWidth') + 'px ' + ctx.color('menu_item_danger_focus_inset');
    }

    // Read the seats that the menu shares
    const seats = props.seats || {};

    // A submenu item: the caret in the shortcut seat, hover opens after
    // the delay, the submenu is a Menu at the member offsets
    const [submenuOpen, setSubmenuOpen] = React.useState(false);
    const submenuTimer = React.useRef(null);
    const closeTimer = React.useRef(null);
    const anchored = useAnchoredPosition({ anchor: faceRef, offset: 0, placement: 'right', track: submenuOpen });
    const openSub = function () {

      // Cancel the timer that runs
      clearTimeout(submenuTimer.current);
      submenuTimer.current = setTimeout(function () {
        // Open the submenu after the delay
        setSubmenuOpen(true);
      }, ctx.metric('MenuItem', 'submenuDelay'));
    };
    const closeSub = function () {

      // Cancel the timer and close the submenu
      clearTimeout(submenuTimer.current);
      setSubmenuOpen(false);
    };
    React.useEffect(function () {
      // Return the cleanup of the timer
      return function () {
        // Cancel the timer
        clearTimeout(submenuTimer.current);
      };
    }, []);
    React.useEffect(function () {
      // Measure the anchor when the submenu opens
      if (submenuOpen) {
        anchored.measure();
      }
    }, [submenuOpen, anchored.measure]);
    const anchor = anchored.anchor;
    // Stable identities for the submenu's placement props: a fresh array
    // every render would re-arm the positioner each pass
    const subX = React.useMemo(function () {
      // Return the place at the end of the item and the one at its start
      return anchor === null ? null : [anchor.x + anchor.width + ctx.metric('MenuItem', 'submenuOffsetEnd'), anchor.x - ctx.metric('MenuItem', 'submenuOffsetStart')];
    }, [anchor]);
    const subY = anchor === null ? null : anchor.y + ctx.metric('MenuItem', 'submenuOffsetBlock');

    // Render the item: mark seat, icon seat, label, shortcut seat (caret
    // for a submenu), then the submenu itself
    const role = item.radio === true ? 'menuitemradio' : item.selected === undefined ? 'menuitem' : 'menuitemcheckbox';
    const [faceSize, onLayout] = ctx.useFaceSize();
    const pressLayer = React.createElement(Pressable, {
      ref: ref,
      role: role,
      'aria-checked': item.selected === undefined && item.radio !== true ? undefined : item.selected === true,
      'aria-expanded': hasSub ? submenuOpen : undefined,
      'aria-haspopup': hasSub ? true : undefined,
      disabled: disabled,
      tabIndex: -1,
      onKeyDown: function (event) {

        // Leave when the item has no submenu
        if (!hasSub || event.key === undefined) {
          return;
        }

        // Open the submenu with the arrow, Enter or the space key
        if (event.key === 'ArrowRight' || event.key === 'Enter' || event.key === ' ') {
          // Stop the default action of the browser
          if (typeof event.preventDefault === 'function') {
            event.preventDefault();
          }
          setSubmenuOpen(true);
        }
      },
      onPress: disabled ? undefined : function () {
        // A press on an item with a submenu opens it
        if (hasSub) {
          setSubmenuOpen(true);
          return;
        }

        // Tell the menu which item was chosen
        if (typeof props.onChoose === 'function') {
          props.onChoose(item);
        }
      },
      onPressIn: function () {

        // Keep that the press started
        setPressed(true);
      },
      onPressOut: function () {

        // Keep that the press ended
        setPressed(false);
      },
      onPointerEnter: function () {

        // Keep that the pointer is over the item
        setHovered(true);

        // Open the submenu of the item
        if (hasSub) {
          openSub();
        }
      },
      onPointerLeave: function () {

        // Keep that the pointer left the item
        setHovered(false);

        // Close the submenu after a short delay
        if (hasSub) {
          closeTimer.current = setTimeout(function () {
            // Close the submenu
            setSubmenuOpen(false);
          }, 100);
        }
      },
      onFocus: function () {

        // Keep that it has the focus
        setFocused(true);
      },
      onBlur: function () {

        // Keep that it lost the focus
        setFocused(false);
      },
      style: ctx.pressTarget(faceSize)
    });

    // Return the item with its seats and its submenu
    return React.createElement(View, {
      ref: itemRef,
      style: { position: 'relative' }
    },
    React.createElement(View, {
      dataSet: danger === true ? { part: 'danger' } : undefined,
      onLayout: onLayout,
      ref: faceRef,
      style: itemStyle
    },
    React.createElement(View, { style: [list.option(props.first !== true), { alignItems: 'center', flexDirection: 'row' }] },
      props.selectable === true ? React.createElement(View, { style: [seats.markPlace, {
        display: list.mark === 'shown' ? 'flex' : 'none'
      }] },
      React.createElement(ctx.Registry.Icon, {
        name: 'selected_indicator',
        size: seats.markSize,
        color: iconLeaf,
        style: { opacity: item.selected === true ? 1 : 0 }
      })) : null,
      props.icons === true ? React.createElement(View, { style: [seats.iconPlace, {
        display: props.iconsShared === true || item.icon !== undefined ? 'flex' : 'none'
      }] },
      item.icon === undefined ? null : React.createElement(ctx.Registry.Icon, { name: item.icon, size: seats.iconSize, color: iconLeaf })) : null,
      React.createElement(Text, {
        numberOfLines: 1,
        style: [list.label(state), { color: ctx.color(labelLeaf), flexGrow: 1 }]
      }, item.label),
      hasSub === true ? React.createElement(View, { style: { marginStart: ctx.metric('MenuItem', 'itemGap') } },
        React.createElement(ctx.Registry.Icon, { name: 'caret_right', size: seats.iconSize, color: iconLeaf }))
        : item.shortcut === undefined ? null : React.createElement(Text, {
          style: [ctx.typeStyle('menu_item_shortcut'), { color: ctx.color(disabled || danger ? labelLeaf : active ? 'menu_item_shortcut_hover' : 'menu_item_shortcut'), marginStart: ctx.metric('MenuItem', 'itemGap') }]
        }, item.shortcut)),
    hasSub === true && submenuOpen === true && anchor !== null ? React.createElement(View, {
      onKeyDown: function (event) {

        // Close only this level with the left arrow
        if (event.key === 'ArrowLeft') {
          // Stop the default action of the browser
          if (typeof event.preventDefault === 'function') {
            event.preventDefault();
          }

          // Keep the key from the parent menu
          if (typeof event.stopPropagation === 'function') {
            event.stopPropagation();
          }

          // Close the submenu and focus its item
          closeSub();
          focusNode(ref.current);
        } else if (event.key === 'Escape') {
          // The submenu's Escape never reaches the document, so it closes
          // only this level; the root's own Escape is unaffected
          if (typeof event.stopPropagation === 'function') {
            event.stopPropagation();
          }

          // Close the submenu and focus its item
          closeSub();
          focusNode(ref.current);
        }
      },
      onPointerEnter: function () {

        // Keep the submenu open while the pointer is over it
        clearTimeout(closeTimer.current);
      },
      onPointerLeave: function () {

        // Close the submenu after a short delay
        closeTimer.current = setTimeout(function () {
          // Close the submenu
          setSubmenuOpen(false);
        }, 100);
      }
    },
    React.createElement(ctx.Registry.Menu, {
      accessibilityLabel: item.label,
      items: item.items,
      menuAlignment: 'bottom-start',
      open: true,
      dismissRootRef: itemRef,
      x: subX,
      y: subY,
      onChange: function (chosen) {

        // A leaf choice inside the submenu closes the root
        if (typeof props.onChoose === 'function') {
          props.onChoose(chosen);
        }
      },
      onClose: function () {

        // Close the submenu and focus its item
        setSubmenuOpen(false);
        focusNode(ref.current);
      }
    })) : null),
    pressLayer
    );

  }

  // Name the component for the inspector
  MenuItemComponent.displayName = 'MenuItem';

  // Return the component
  return MenuItemComponent;

}

MenuItem.spec = SPEC;
