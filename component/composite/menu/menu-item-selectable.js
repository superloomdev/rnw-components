// Info: MenuItemSelectable member. A `role="menuitemcheckbox"` entry that
// toggles on and off and shows the selection mark while it is on; it must
// be composed inside Menu.

import SPEC from './spec.menu-item-selectable.js';
import MenuItem from './menu-item.js';


/********************************************************************
MenuItemSelectable factory.

@param {Object} ctx - Component context

@return {Function} - The MenuItemSelectable component
*********************************************************************/
export default function MenuItemSelectable (ctx) {

  // Bind the injected React and the menu item
  const React = ctx.React;
  const Impl = MenuItem(ctx);


  /********************************************************************
  MenuItemSelectable component.

  @param {Object} props - See `api.menu-item-selectable.js`

  @return {Object} - React element
  *********************************************************************/
  function MenuItemSelectableComponent (props) {

    // Return the menu item with its selected state
    return React.createElement(Impl, Object.assign({}, props, {
      item: props.item !== undefined ? props.item : Object.assign({}, props, { selected: props.selected === true })
    }));

  }

  // Name the component for the inspector
  MenuItemSelectableComponent.displayName = 'MenuItemSelectable';

  // Return the component
  return MenuItemSelectableComponent;

}

MenuItemSelectable.spec = SPEC;
