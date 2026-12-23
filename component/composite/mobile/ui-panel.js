// Info: UiPanel composite. A panel over its layer (`UiPanel/index.tsx`): a
// `control.ui_panel_top_inset` band at the top and a scrim in
// `color.ui_panel_scrim` below it, both closing the panel; the panel
// `control.ui_panel_end_inset` short of the layer's end, in
// `color.ui_panel_container` under a `border.width_01` rule in
// `color.ui_panel_border`, scrolling its UiPanelItems with
// `control.ui_panel_padding_bottom` under the last. The layer renders
// through an overlay host where one is mounted and covers its space.
// The layer fades in over `motion.ui_panel_fade` each time it opens
// (`UiPanel/index.tsx:78-92,104-113`, `Animated.timing`'s default
// in-out ease; the upstream unmounts it closed, so no fade out is drawn);
// reduced motion draws it at rest. A native host without style
// transitions shows it on the render after the one that opens it. The
// band and the scrim draw the `border.width_02` ring in `color.focus`
// inside them on keyboard focus only, as every mobile pressable does.

import SPEC from './spec.ui-panel.js';


/********************************************************************
UiPanel factory.

@param {Object} ctx - Component context

@return {Function} - The UiPanel component
*********************************************************************/
export default function UiPanel (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, ScrollView, View } = ctx.ReactNative;
  const { useButton, useFocusTrap, useOverlay, useReducedMotion, useViewportLayer } = ctx.behaviors;
  const metric = function (name) {

    // Return the metric of this component
    return ctx.metric('UiPanel', name);
  };


  /********************************************************************
  UiPanel component.

  @param {Object} props - See `api.ui-panel.js`

  @return {Object} - React element
  *********************************************************************/
  function UiPanelComponent (props) {

    // Init the open state, the closing name and the shown items
    const open = props.open === true;
    const label = Utils.isString(props.onCloseText) ? props.onCloseText : 'Close';
    const close = function () {

      // Ask the parent to close the panel
      if (typeof props.onClose === 'function') {
        props.onClose();
      }
    };
    const items = (Utils.isArray(props.items) ? props.items : []).filter(function (item) {
      // Keep only the visible items
      return item.hidden !== true;
    });
    const trap = useFocusTrap({ isOpen: open, onClose: close });
    const layerStyle = useViewportLayer();

    // The two closers: buttons that ring on keyboard focus only
    const band = useButton({ accessibilityLabel: label, onPress: close });
    const scrim = useButton({ accessibilityLabel: label, onPress: close });
    const focusWidth = metric('focusWidth');
    const ringOf = function (state) {

      // Return the focus ring of the state
      return {
        outlineColor: state.focusVisible === true ? ctx.color('focus') : undefined,
        outlineOffset: state.focusVisible === true ? -focusWidth : undefined,
        outlineStyle: state.focusVisible === true ? 'solid' : 'none',
        outlineWidth: state.focusVisible === true ? focusWidth : undefined
      };
    };

    // The fade: transparent on the render that opens it, then shown over
    // the cell; closed, the next opening fades again
    const shown = React.useState(false);
    const reduced = useReducedMotion().state.reducedMotion;
    React.useEffect(function () {
      // Start the fade after the panel opened
      shown[1](open);
    }, [open]);
    const fading = !reduced && !shown[0];

    // The layer: the closing band, the scrim beside the panel, the panel (`:124-137`)
    const layer = React.createElement(View, {
      dataSet: { part: 'layer' },
      style: [layerStyle, {
        opacity: fading ? 0 : 1,
        transitionDuration: reduced ? undefined : String(ctx.token('motion.ui_panel_fade')) + 'ms',
        transitionProperty: reduced ? undefined : 'opacity',
        transitionTimingFunction: reduced ? undefined : 'ease-in-out',
        zIndex: metric('stacking')
      }]
    }, React.createElement(Pressable, Object.assign({}, band.rootProps, {
      dataSet: { part: 'band' },
      key: 'band',
      style: Object.assign({ height: metric('topInset') }, ringOf(band.state))
    })), React.createElement(Pressable, Object.assign({}, scrim.rootProps, {
      dataSet: { part: 'scrim' },
      key: 'scrim',
      style: Object.assign({ backgroundColor: ctx.color('ui_panel_scrim'), bottom: 0, end: 0, position: 'absolute', start: 0, top: metric('topInset') + metric('ruleWidth') }, ringOf(scrim.state))
    })), React.createElement(View, {
      dataSet: { part: 'panelFrame' },
      key: 'panel',
      ref: trap.containerRef,
      style: { flexBasis: 0, flexGrow: 1, flexShrink: 1 }
    }, React.createElement(ScrollView, {
      contentContainerStyle: { paddingBottom: metric('paddingBottom') },
      dataSet: { part: 'panel' },
      role: 'menu',
      testID: props.testID,
      style: {
        backgroundColor: ctx.color('ui_panel_container'),
        borderTopColor: ctx.color('ui_panel_border'),
        borderTopWidth: metric('ruleWidth'),
        flexBasis: 0,
        flexGrow: 1,
        flexShrink: 1,
        marginEnd: metric('endInset')
      }
    }, items.map(function (item, index) {
      // Return the item of this entry
      return React.createElement(ctx.Registry.UiPanelItem, Object.assign({}, item, {
        key: index,
        noChildrenPressCallback: props.closeOnNoChildrenPress === true ? close : undefined
      }));
    }))));

    // The layer renders through an overlay host where one is mounted
    const overlay = useOverlay({
      isOpen: open,
      name: 'UiPanel',
      onClose: close,
      render: function () {

        // Return the panel for the overlay host
        return layer;
      },
      trap: true
    });

    // Draw nothing while the panel is closed
    if (!open) {
      return null;
    }

    // Return the panel in place without an overlay host
    return overlay.hosted ? null : layer;

  }

  // Name the component for the inspector
  UiPanelComponent.displayName = 'UiPanel';

  // Return the component
  return UiPanelComponent;

}

UiPanel.spec = SPEC;
