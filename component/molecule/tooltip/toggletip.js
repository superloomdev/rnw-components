// Info: Toggletip molecule. A field label with an information button that
// toggles an inverse bubble of text and up to two actions: a Popover on the
// `tooltip` cells with the caret, no shadow and the `toggletip` offset.
// Escape closes and returns focus to the button; an outside press and a blur
// leaving the toggletip close it. `defaultOpen` opens it initially; the open
// state is otherwise its own.

import SPEC from './spec.toggletip.js';


/********************************************************************
Toggletip factory.

@param {Object} ctx - Component context

@return {Function} - The Toggletip component
*********************************************************************/
export default function Toggletip (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const { focusNode, nodeContains, queryNode, useEscapeKey, useA11yId } = ctx.behaviors;


  /********************************************************************
  Toggletip component.

  @param {Object} props - See `api.toggletip.js`

  @return {Object} - React element
  *********************************************************************/
  function ToggletipComponent (props) {

    // Keep the open state, name the bubble and hold the root
    const [open, setOpen] = React.useState(props.defaultOpen === true);
    const bubbleId = useA11yId('sl-toggletip');
    const rootRef = React.useRef(null);

    // The trigger holds DOM focus the way upstream's HTMLButtonElement
    // does: a press opens and focuses it, Escape refocuses it
    const focusButton = function () {

      // Focus the button inside the root
      focusNode(queryNode(rootRef.current, 'button'));
    };
    // Escape returns focus to the button; blur leaving the toggletip closes
    const close = function (refocus) {

      // Close the bubble
      setOpen(false);

      // Give the focus back only when the caller asks for it
      if (refocus === true) {
        focusButton();
      }
    };
    useEscapeKey(function () {
      // Close and give the focus back
      close(true);
    }, open === true);

    // The label and the button sit on one row; the button is the popover's
    // anchor and reports `aria-expanded` at the bubble it controls
    const trigger = React.createElement(ctx.Registry.ToggletipButton, {
      controls: bubbleId,
      expanded: open === true,
      label: Utils.isString(props.buttonLabel) ? props.buttonLabel : 'Show information',
      onPress: function () {

        // Open or close the bubble
        setOpen(open !== true);

        // Focus the button when the press opened the bubble
        if (open !== true) {
          focusButton();
        }
      }
    });

    // Build the content of the bubble, with two actions at most
    const actions = Array.isArray(props.actions) ? props.actions.slice(0, 2) : [];
    const content = React.createElement(ctx.Registry.ToggletipContent, { id: bubbleId },
      props.content,
      Utils.isEmptyArray(actions) ? null : React.createElement(ctx.Registry.ToggletipActions, { actions: actions }));

    // Return the label, the button and the bubble
    return React.createElement(View, {
      onBlur: function (event) {

        // A blur whose related target stays inside does not close it
        const next = event && event.relatedTarget;
        const root = rootRef.current;

        // Stay open while the focus is inside
        if (nodeContains(root, next)) {
          return;
        }

        // Close, and leave the focus where it went
        close(false);
      },
      ref: rootRef,
      style: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center' },
      testID: props.testID
    },
    Utils.isString(props.label) ? React.createElement(ctx.Registry.ToggletipLabel, null, props.label) : null,
    React.createElement(ctx.Registry.Popover, {
      align: Utils.isString(props.align) ? props.align : 'bottom',
      autoAlign: props.autoAlign === true,
      caret: true,
      content: content,
      dropShadow: false,
      highContrast: true,
      offset: ctx.metric('Toggletip', 'offset'),
      onRequestClose: function () {

        // Close, and leave the focus where it is
        close(false);
      },
      open: open === true
    },
    trigger));

  }

  // Name the component for the inspector
  ToggletipComponent.displayName = 'Toggletip';

  // Return the component
  return ToggletipComponent;

}

Toggletip.spec = SPEC;
