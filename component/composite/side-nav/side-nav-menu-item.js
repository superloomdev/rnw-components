// Info: SideNavMenuItem member. One link of a SideNavMenu
// (`SideNavMenuItem.tsx`): an item holding the link
// `side-nav-link-parts.js` draws, at the menu's start and height, in the
// menu link's type. It must be composed inside a SideNavMenu.

import SPEC from './spec.side-nav-menu-item.js';
import { createNavigationContext } from './side-nav-context.js';
import sideNavLinkElement from './side-nav-link-parts.js';


/********************************************************************
SideNavMenuItem factory.

@param {Object} ctx - Component context

@return {Function} - The SideNavMenuItem component
*********************************************************************/
export default function SideNavMenuItem (ctx) {

  // Bind the injected React, the host elements, the behaviors and the shared contexts
  const React = ctx.React;
  const { View } = ctx.ReactNative;
  const { useInteractionState } = ctx.behaviors;
  const NavigationContext = createNavigationContext(ctx);


  /********************************************************************
  SideNavMenuItem component.

  @param {Object} props - See `api.side-nav-menu-item.js`

  @return {Object} - React element
  *********************************************************************/
  function SideNavMenuItemComponent (props) {

    // Read the navigation and track the interaction
    const navigation = React.useContext(NavigationContext);
    const interaction = useInteractionState({ onPress: props.onPress });

    // Return the link in its list item
    return React.createElement(View, { role: 'listitem' },
      sideNavLinkElement(ctx, interaction, {
        children: props.children,
        current: props.isActive === true,
        href: props.href,
        name: 'SideNavMenuItem',
        navigation: navigation,
        testID: props.testID
      }));

  }

  // Name the component for the inspector
  SideNavMenuItemComponent.displayName = 'SideNavMenuItem';

  // Return the component
  return SideNavMenuItemComponent;

}

SideNavMenuItem.spec = SPEC;
