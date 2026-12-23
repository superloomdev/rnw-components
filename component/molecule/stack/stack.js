// Info: Stack molecule. A column or a row whose children sit a spacing
// step apart: `gap` is a step of the spacing scale, never a free literal,
// and a horizontal stack sizes itself to its content.
//
// Behavior: none - a layout row takes no input.
//
// Accessibility: a plain container; no role and no naming.

import SPEC from './spec.js';

// The deepest gap step the scale carries
const MAX_STEP = 13;


/********************************************************************
Stack factory.

@param {Object} ctx - Component context

@return {Function} - The Stack component
*********************************************************************/
export default function Stack (ctx) {

  // Bind the injected React, the utilities and the host elements
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;


  /********************************************************************
  Resolve a gap step to its spacing value; anything outside the steps
  draws no gap, as upstream draws none for a value off the scale.

  @param {*} gap - The `gap` prop

  @return {Number|undefined} - The gap, or none
  *********************************************************************/
  function gapOf (gap) {

    // Return no gap for a step the scale does not have
    if (!Utils.isNumber(gap) || !Number.isInteger(gap) || gap < 1 || gap > MAX_STEP) {
      return undefined;
    }

    // Return the space of this step
    return ctx.metric('Stack', 'gap' + (gap < 10 ? '0' + gap : String(gap)));

  }


  /********************************************************************
  Stack component.

  @param {Object} props - See `api.js`

  @return {Object} - React element
  *********************************************************************/
  function StackComponent (props) {

    // Read the direction of the stack
    const horizontal = props.orientation === 'horizontal';

    // Return the box with its gap and its children
    return React.createElement(View, {
      testID: props.testID,
      style: {
        // The horizontal stack wraps its content, as the inline grid does
        alignSelf: horizontal ? 'flex-start' : undefined,
        flexDirection: horizontal ? 'row' : 'column',
        gap: gapOf(props.gap)
      }
    },
    // Bare string or number children render through the registry Text:
    // raw text inside a View crashes a native render
    React.Children.toArray(props.children).map(function (child, index) {
      // Wrap a bare string or number, and pass each element on as it is
      return Utils.isString(child) || Utils.isNumber(child)
        ? React.createElement(ctx.Registry.Text, { key: index }, child)
        : child;
    }));

  }

  // Name the component for the inspector
  StackComponent.displayName = 'Stack';

  // Return the component
  return StackComponent;

}

Stack.spec = SPEC;
