// Info: HeaderContainer composite. The side navigation's open state for a
// header: it starts from `isSideNavExpanded`, a press of the header's menu
// button toggles it and Escape anywhere collapses it. It draws `header` as
// a Header whose menu button shows the state (`isActive`), or renders
// `render` with `isSideNavExpanded` and `onClickSideNavExpand`. It draws
// nothing of its own.

import SPEC from './spec.header-container.js';


/********************************************************************
HeaderContainer factory.

@param {Object} ctx - Component context

@return {Function} - The HeaderContainer component
*********************************************************************/
export default function HeaderContainer (ctx) {

  // Bind the injected React, the utilities and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { useEscapeKey } = ctx.behaviors;


  /********************************************************************
  HeaderContainer component.

  @param {Object} props - See `api.header-container.js`

  @return {Object|null} - React element
  *********************************************************************/
  function HeaderContainerComponent (props) {

    // Hold if the side navigation is open
    const [expanded, setExpanded] = React.useState(props.isSideNavExpanded === true);
    const toggle = React.useCallback(function () {
      // Open or close the side navigation
      setExpanded(function (previous) {
        // Return the opposite of the previous state
        return !previous;
      });
    }, []);
    // Escape collapses the side navigation (`HeaderContainer.tsx` window keydown)
    useEscapeKey(function () {
      // Close the side navigation
      setExpanded(false);
    }, expanded);

    // Draw what the parent renders, with the state and the toggle
    if (Utils.isFunction(props.render)) {
      return React.createElement(props.render, { isSideNavExpanded: expanded, onClickSideNavExpand: toggle });
    }

    // Draw nothing without a header
    if (!Utils.isObject(props.header)) {
      return null;
    }

    // Give the menu button the state and the toggle
    const menuButton = Utils.isObject(props.header.menuButton)
      ? Object.assign({}, props.header.menuButton, { isActive: expanded, onPress: toggle })
      : undefined;

    // Return the header with its menu button
    return React.createElement(ctx.Registry.Header, Object.assign({}, props.header, { menuButton: menuButton }));

  }

  // Name the component for the inspector
  HeaderContainerComponent.displayName = 'HeaderContainer';

  // Return the component
  return HeaderContainerComponent;

}

HeaderContainer.spec = SPEC;
