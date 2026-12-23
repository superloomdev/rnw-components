// Info: MenuItemDivider member. A `role="separator"` rule that separates
// groups of items in a Menu, drawn on the menu-divider cells.

import SPEC from './spec.menu-item-divider.js';


/********************************************************************
MenuItemDivider factory.

@param {Object} ctx - Component context

@return {Function} - The MenuItemDivider component
*********************************************************************/
export default function MenuItemDivider (ctx) {

  // Bind the injected React and the host elements
  const React = ctx.React;
  const { View } = ctx.ReactNative;


  /********************************************************************
  MenuItemDivider component.

  @param {Object} props - See `api.menu-item-divider.js` (takes none)

  @return {Object} - React element
  *********************************************************************/
  function MenuItemDividerComponent () {

    // Return the divider line
    return React.createElement(View, {
      role: 'separator',
      style: {
        backgroundColor: ctx.color('menu_divider'),
        height: ctx.metric('MenuItemDivider', 'dividerWidth'),
        marginVertical: ctx.metric('MenuItemDivider', 'dividerMargin')
      }
    });

  }

  // Name the component for the inspector
  MenuItemDividerComponent.displayName = 'MenuItemDivider';

  // Return the component
  return MenuItemDividerComponent;

}

MenuItemDivider.spec = SPEC;
