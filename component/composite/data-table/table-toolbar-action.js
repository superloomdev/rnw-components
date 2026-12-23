// Info: TableToolbarAction member. One option of the toolbar's menu
// (`TableToolbarAction.js`: an OverflowMenuItem): its label is its text
// child, `onPress` is called on activation and `disabled` skips it. Its
// TableToolbarMenu reads it as an option of its panel; drawn alone it is
// the library's OverflowMenuItem. It must be composed inside DataTable.

import SPEC from './spec.table-toolbar-action.js';


/********************************************************************
TableToolbarAction factory.

@param {Object} ctx - Component context

@return {Function} - The TableToolbarAction component
*********************************************************************/
export default function TableToolbarAction (ctx) {

  // Bind the injected React
  const React = ctx.React;


  /********************************************************************
  TableToolbarAction component.

  @param {Object} props - See `api.table-toolbar-action.js`

  @return {Object} - React element
  *********************************************************************/
  function TableToolbarActionComponent (props) {

    // Return the menu item of this action
    return React.createElement(ctx.Registry.OverflowMenuItem, {
      disabled: props.disabled === true,
      label: String(props.children),
      onPress: props.onPress,
      testID: props.testID
    });

  }

  // Name the component for the inspector
  TableToolbarActionComponent.displayName = 'TableToolbarAction';

  // Return the component
  return TableToolbarActionComponent;

}

TableToolbarAction.spec = SPEC;
