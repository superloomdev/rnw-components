// Info: VStack molecule. A Stack fixed to a column: same gap steps, the
// orientation decided.
//
// Behavior: none - a layout column takes no input.
//
// Accessibility: a plain container; no role and no naming.

import SPEC from './spec.vstack.js';


/********************************************************************
VStack factory.

@param {Object} ctx - Component context

@return {Function} - The VStack component
*********************************************************************/
export default function VStack (ctx) {

  // Bind the injected React
  const React = ctx.React;


  /********************************************************************
  VStack component.

  @param {Object} props - See `api.vstack.js`

  @return {Object} - React element
  *********************************************************************/
  function VStackComponent (props) {

    // Return the stack in a column
    return React.createElement(ctx.Registry.Stack, Object.assign({}, props, { orientation: 'vertical' }));

  }

  // Name the component for the inspector
  VStackComponent.displayName = 'VStack';

  // Return the component
  return VStackComponent;

}

VStack.spec = SPEC;
