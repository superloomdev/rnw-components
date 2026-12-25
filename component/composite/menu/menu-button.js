// Info: MenuButton composite. A button that opens a Menu below or above
// it - the trailing chevron turning 180 while the menu is open over the
// theme's fast-02 transition. The menu takes the button's size and, for
// the plain `top`/`bottom` alignments, the trigger's measured width; the
// aligned placements take the menu's content width. Non-ghost triggers
// floor at the member's minimum width. Escape and a choice close and
// refocus the trigger.

import SPEC from './spec.menu-button.js';


/********************************************************************
MenuButton factory.

@param {Object} ctx - Component context

@return {Function} - The MenuButton component
*********************************************************************/
export default function MenuButton (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const { focusNode, queryNode, useA11yId, useAnchoredPosition } = ctx.behaviors;

  // Declare the sizes, the kinds and the menu alignments
  const SIZES = Object.freeze(['xs', 'sm', 'md', 'lg']);
  const KINDS = Object.freeze(['primary', 'tertiary', 'ghost']);
  const ALIGNMENTS = Object.freeze(['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end']);


  /********************************************************************
  MenuButton component.

  @param {Object} props - See `api.menu-button.js`

  @return {Object} - React element
  *********************************************************************/
  function MenuButtonComponent (props) {

    // Init the size, kind, alignment and open state: `open` seeds the
    // menu, never locks it - every close path dismisses it and a prop
    // change re-syncs, as OverflowMenu and upstream
    const size = Utils.inArray(SIZES, props.size) ? props.size : 'lg';
    const kind = Utils.inArray(KINDS, props.kind) ? props.kind : 'primary';
    const alignment = Utils.inArray(ALIGNMENTS, props.menuAlignment) ? props.menuAlignment : 'bottom';
    const [open, setOpen] = React.useState(props.open === true);
    const openPropRef = React.useRef(props.open);
    React.useEffect(function () {
      // Follow the open property only when it changed
      if (props.open !== openPropRef.current) {
        // Keep the new value of the property
        openPropRef.current = props.open;

        // Measure the anchor when the parent opens the menu
        if (props.open === true) {
          anchored.measure();
        }

        // Take the state of the parent
        setOpen(props.open === true);
      }
    }, [props.open]);
    const menuId = useA11yId('menu-button-menu');
    const containerRef = React.useRef(null);
    const triggerRef = React.useRef(null);
    // The menu opens at the trigger's edge: the measured anchor is the
    // pressable itself, not the stretched container
    React.useEffect(function () {
      // Find the button inside the container
      triggerRef.current = containerRef.current !== null && typeof containerRef.current.querySelector === 'function' ? queryNode(containerRef.current, 'button') : containerRef.current;
    }, []);

    // The trigger is the menu's anchor: measured into the layer's own
    // space each time the menu opens (and on scroll and resize while it is)
    const anchored = useAnchoredPosition({ anchor: triggerRef, offset: 0, placement: 'bottom', track: open });
    React.useEffect(function () {
      // Measure the anchor when the menu opens
      if (open) {
        anchored.measure();
      }
    }, [open, anchored.measure]);
    const anchor = anchored.anchor;

    // `onClose` fires once per open -> close cycle: Escape's keydown, the
    // blur it causes and an outside press all request the same close
    const openRef = React.useRef(open);
    openRef.current = open;
    const close = function () {

      // Leave when the menu is closed already
      if (!openRef.current) {
        return;
      }

      // Close the menu
      openRef.current = false;
      setOpen(false);

      // Tell the parent that it closed
      if (typeof props.onClose === 'function') {
        props.onClose();
      }
    };

    // Render the container (the menu's anchor), the trigger and - once the
    // container is measured - the menu it opens
    return React.createElement(View, {
      'aria-owns': open ? menuId : undefined,
      ref: containerRef,
      testID: props.testID,
      style: { alignSelf: 'flex-start', display: 'inline-flex' }
    },
    open && anchor !== null ? React.createElement(ctx.Registry.Menu, {
      accessibilityLabel: props.accessibilityLabel,
      backgroundToken: props.menuBackgroundToken,
      border: props.menuBorder === true,
      id: menuId,
      items: props.items,
      menuAlignment: alignment,
      size: size,
      width: alignment === 'top' || alignment === 'bottom' ? anchor.width : undefined,
      x: [anchor.x, anchor.x + anchor.width],
      y: [anchor.y, anchor.y + anchor.height],
      onChange: function (entry) {

        // Tell the parent about the change
        if (typeof props.onChange === 'function') {
          props.onChange(entry);
        }
      },
      onClose: function () {

        // Close the menu and focus the trigger
        close();
        focusNode(queryNode(containerRef.current, 'button'));
      },
      open: true
    }) : null,
    React.createElement(ctx.Registry.Button, {
      'aria-controls': open ? menuId : undefined,
      'aria-expanded': open,
      'aria-haspopup': true,
      children: props.label,
      disabled: props.disabled === true,
      icon: 'chevron_down',
      pressFloor: true,
      iconRotation: open ? 180 : 0,
      kind: kind,
      minWidth: kind === 'ghost' ? undefined : Utils.isNumber(props.minWidth) ? props.minWidth : ctx.metric('MenuButton', 'minWidth'),
      onMouseDown: function (event) {

        // Keep the focus in an open menu during a press
        if (event !== undefined && event !== null && typeof event.preventDefault === 'function') {
          event.preventDefault();
        }

        // Focus the trigger on a primary press that opens the menu
        if (event !== undefined && event !== null && !open && event.button === 0) {
          focusNode(event.currentTarget);
        }
      },
      onPress: function () {

        // A press on an open menu closes it
        if (open) {
          close();
          return;
        }

        // Measure the anchor and open the menu
        anchored.measure();
        setOpen(true);

        // Tell the parent that it opened
        if (typeof props.onOpen === 'function') {
          props.onOpen();
        }
      },
      size: size
    }));

  }

  // Name the component for the inspector
  MenuButtonComponent.displayName = 'MenuButton';

  // Return the component
  return MenuButtonComponent;

}

MenuButton.spec = SPEC;
