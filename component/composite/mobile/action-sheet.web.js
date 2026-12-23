// Info: The drawn half of the ActionSheet composite. A sheet of options at
// the bottom of its layer (`ActionSheet/index.tsx`, its drawn sheet): over a scrim in
// `color.action_sheet_scrim`, at most `control.action_sheet_max_width` wide
// and `control.action_sheet_inset` from the layer's edges (none with
// `fullBleed`), in `color.action_sheet_container`. A text area
// (`control.action_sheet_padding_top` above, `control.action_sheet_padding_inline`
// either side, a `border.width_01` rule in `color.action_sheet_border` under
// it) holds the title (`type.action_sheet_title`) and an optional line
// (`type.action_sheet_body` in `color.action_sheet_body`),
// `control.action_sheet_text_gap` under the last. The options scroll, each
// its text (`type.action_sheet_option`) and an optional glyph at its end; a
// danger option on `color.action_sheet_option_danger`, a divider option a
// rule in `color.action_sheet_divider`, a pressed one on
// `color.action_sheet_option_active`. The cancel option is last, on
// `color.action_sheet_cancel_container`, and a press outside the sheet or
// Escape calls it. The layer renders through an overlay host where one is
// mounted. The native half draws this sheet unless the theme hands it to
// the system.


/********************************************************************
ActionSheetWeb factory.

@param {Object} ctx - Component context

@return {Function} - The drawn ActionSheet component
*********************************************************************/
export default function ActionSheetWeb (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, ScrollView, View } = ctx.ReactNative;
  const { useButton, useFocusTrap, useOverlay, useViewportLayer } = ctx.behaviors;
  const metric = function (name) {

    // Return the metric of this component
    return ctx.metric('ActionSheet', name);
  };


  /********************************************************************
  One option, or the cancel option.

  @param {Object} props - { item, cancel, last, testID }

  @return {Object} - React element
  *********************************************************************/
  function Option (props) {

    // Init the option's state and fill
    const item = props.item;
    const interaction = useButton({ accessibilityLabel: item.text, onPress: item.onPress });
    const state = interaction.state;
    const pressed = state.pressed === true;
    let fill;

    // Fill the option by its kind and its state
    if (props.cancel) {
      fill = pressed ? 'action_sheet_cancel_container_active' : 'action_sheet_cancel_container';
    } else if (pressed) {
      // A pressed option has the active fill
      fill = 'action_sheet_option_active';
    } else if (item.danger === true) {
      // A danger option has its own fill
      fill = 'action_sheet_option_danger';
    }

    // Read if the option has a divider and choose its label color
    const divider = !props.cancel && item.divider === true && !props.last;
    const focusWidth = metric('focusWidth');
    let label = 'action_sheet_option';

    // Choose the label color by the kind of the option
    if (props.cancel) {
      label = 'action_sheet_cancel_label';
    } else if (item.danger === true) {
      // A danger option has its own label color
      label = 'action_sheet_option_danger_label';
    }

    // The option: its text and its glyph (`:112-145,217-258`)
    return React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      dataSet: { part: props.cancel ? 'cancel' : 'option' },
      testID: props.testID,
      style: {
        backgroundColor: Utils.isString(fill) ? ctx.color(fill) : undefined,
        borderBottomColor: divider ? ctx.color('action_sheet_divider') : undefined,
        borderBottomWidth: divider ? metric('ruleWidth') : undefined,
        flexDirection: 'row',
        outlineColor: state.focusVisible === true ? ctx.color('focus') : undefined,
        outlineOffset: state.focusVisible === true ? -focusWidth : undefined,
        outlineStyle: state.focusVisible === true ? 'solid' : 'none',
        outlineWidth: state.focusVisible === true ? focusWidth : undefined,
        paddingBottom: metric('optionPaddingBlock'),
        paddingEnd: metric('optionPaddingBlock'),
        paddingStart: metric('paddingInline'),
        paddingTop: metric('optionPaddingBlock')
      }
    }), React.createElement(ctx.Registry.Text, { color: label, key: 'text', style: { flexBasis: 'auto', flexGrow: 1, flexShrink: 1 }, type: 'action_sheet_option' }, item.text),
    !props.cancel && Utils.isString(item.icon) ? React.createElement(View, {
      'aria-hidden': true,
      dataSet: { part: 'optionGlyph' },
      key: 'icon',
      style: { height: metric('iconSize'), paddingTop: metric('iconNudge'), width: metric('iconSize') }
    }, React.createElement(ctx.Registry.Icon, { color: 'action_sheet_icon', name: item.icon, size: metric('iconSize') })) : null);

  }


  /********************************************************************
  ActionSheet component.

  @param {Object} props - See `api.action-sheet.js`

  @return {Object} - React element
  *********************************************************************/
  function ActionSheetComponent (props) {

    // Init the shown options and the cancel option among them (`:189-195`)
    const open = props.open === true;
    const options = (Utils.isArray(props.items) ? props.items : []).filter(function (item) {
      // Keep only the visible items
      return item.hidden !== true;
    });
    const cancelIndex = Utils.isNumber(props.cancelButtonIndex) ? props.cancelButtonIndex : 0;
    const cancel = options.splice(cancelIndex, 1)[0] || { text: '', onPress: function () {} };
    const dismiss = function () {

      // Call the handler of the cancel option
      if (typeof cancel.onPress === 'function') {
        cancel.onPress();
      }
    };
    const trap = useFocusTrap({ isOpen: open, onClose: dismiss });
    const layerStyle = useViewportLayer();
    const body = Utils.isString(props.body) ? props.body : null;
    const inset = props.fullBleed === true ? 0 : metric('inset');

    // The text area: the title and its line (`:92-105,211-215`)
    const textArea = React.createElement(View, {
      dataSet: { part: 'textArea' },
      key: 'text',
      style: { borderBottomColor: ctx.color('action_sheet_border'), borderBottomWidth: metric('ruleWidth'), paddingEnd: metric('paddingInline'), paddingStart: metric('paddingInline'), paddingTop: metric('paddingTop') }
    }, React.createElement(ctx.Registry.Text, { accessibilityRole: 'header', color: 'action_sheet_title', key: 'title', style: body === null ? { marginBottom: metric('textGap') } : undefined, type: 'action_sheet_title' }, props.title),
    body === null ? null : React.createElement(ctx.Registry.Text, { color: 'action_sheet_body', key: 'body', style: { marginBottom: metric('textGap') }, type: 'action_sheet_body' }, body));

    // The sheet: the text area, the options, the cancel option
    const sheet = React.createElement(View, {
      'aria-modal': true,
      dataSet: { part: 'sheet' },
      ref: trap.containerRef,
      role: 'dialog',
      testID: props.testID,
      style: { alignSelf: 'flex-end', backgroundColor: ctx.color('action_sheet_container'), outlineStyle: 'none', width: '100%' }
    }, textArea, React.createElement(ScrollView, { dataSet: { part: 'options' }, key: 'options', style: { flexGrow: 0 } }, options.map(function (item, index) {
      // Return the option of this entry
      return React.createElement(Option, { item: item, key: index, last: index === options.length - 1 });
    })), React.createElement(Option, { cancel: true, item: cancel, key: 'cancel' }));

    // The layer: the scrim and the sheet at its bottom, centred (`:63-91,203-266`)
    const layer = React.createElement(View, {
      dataSet: { part: 'layer' },
      style: [layerStyle, { zIndex: metric('stacking') }]
    }, React.createElement(Pressable, {
      accessibilityLabel: cancel.text,
      dataSet: { part: 'scrim' },
      key: 'scrim',
      onPress: dismiss,
      style: { backgroundColor: ctx.color('action_sheet_scrim'), bottom: 0, end: 0, position: 'absolute', start: 0, top: 0 }
    }), React.createElement(View, {
      key: 'frame',
      pointerEvents: 'box-none',
      style: { flexDirection: 'row-reverse', flexGrow: 1, justifyContent: 'center' }
    }, React.createElement(View, {
      dataSet: { part: 'sheetFrame' },
      pointerEvents: 'box-none',
      style: { flexDirection: 'row-reverse', flexGrow: 1, marginBottom: inset, marginEnd: inset, marginStart: inset, marginTop: inset, maxWidth: metric('maxWidth') }
    }, sheet)));

    // The layer renders through an overlay host where one is mounted
    const overlay = useOverlay({
      isOpen: open,
      name: 'ActionSheet',
      onClose: dismiss,
      render: function () {

        // Return the sheet for the overlay host
        return layer;
      },
      trap: true
    });

    // Draw nothing while the sheet is closed
    if (!open) {
      return null;
    }

    // Return the sheet in place without an overlay host
    return overlay.hosted ? null : layer;

  }

  // Name the component for the inspector
  ActionSheetComponent.displayName = 'ActionSheetWeb';

  // Return the component
  return ActionSheetComponent;

}
