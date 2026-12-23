// Info: TableToolbarMenu member. The toolbar's settings menu
// (`TableToolbarMenu.js`, `action/_data-table-action.scss:160-290`): the
// library's OverflowMenu with its trigger as square as the toolbar is
// tall, the `settings` glyph in `color.data_table_toolbar_icon`
// (`iconDescription`, default `Settings`, names it), no fill at rest,
// `color.data_table_toolbar_action_hover` under the pointer and
// `color.data_table_toolbar_action_open` while its panel shows; the panel
// and its connector in `color.data_table_toolbar_menu_container`, end
// aligned to the trigger (upstream `flipped`). Its options are its
// TableToolbarAction children, then the `actions` labels (`open` shows
// the panel from the start), its rows at the size the menu or its toolbar
// is given (`md` when none is). It must be composed inside DataTable.

import SPEC from './spec.table-toolbar-menu.js';
import { createToolbarContext } from './data-table-context.js';
import { TOOLBAR_SIZES, toolbarHeight } from './data-table-toolbar.js';


/********************************************************************
TableToolbarMenu factory.

@param {Object} ctx - Component context

@return {Function} - The TableToolbarMenu component
*********************************************************************/
export default function TableToolbarMenu (ctx) {

  // Bind the injected React, the utilities and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const ToolbarContext = createToolbarContext(ctx);


  /********************************************************************
  TableToolbarMenu component.

  @param {Object} props - See `api.table-toolbar-menu.js`

  @return {Object} - React element
  *********************************************************************/
  function TableToolbarMenuComponent (props) {

    // The options: each TableToolbarAction child, then the data's labels
    const toolbar = React.useContext(ToolbarContext);
    // The panel takes the size given to the menu or its toolbar, `md` when
    // none is (`TableToolbarMenu.js` `sizeProp ?? toolbarContext.size`);
    // the trigger is the toolbar's square whatever it is
    // (`action/_data-table-action.scss:497-501`)
    let size = 'md';

    // Use the size of the menu when it has a known one
    if (TOOLBAR_SIZES.includes(props.size)) {
      size = props.size;
    } else if (toolbar.given !== null) {
      // Use the size that the toolbar was given
      size = toolbar.given;
    }

    // Read the square of the trigger and the actions of the menu
    const square = toolbarHeight(function (name) {
      // Return the metric of this component
      return ctx.metric('TableToolbarMenu', name);
    }, toolbar.size);
    const children = React.Children.toArray(props.children).filter(function (element) {
      // Keep only the toolbar actions
      return React.isValidElement(element) && element.type === ctx.Registry.TableToolbarAction;
    }).map(function (element) {
      // Return the menu entry of this action
      return { disabled: element.props.disabled === true, label: String(element.props.children), onPress: element.props.onPress };
    });
    const data = Utils.isArray(props.actions) ? props.actions.filter(Utils.isString).map(function (label) {
      // Return the menu entry of this label
      return { label: label };
    }) : [];

    // Return the overflow menu with the fills of the toolbar
    return React.createElement(ctx.Registry.OverflowMenu, {
      fillActiveLeaf: 'data_table_toolbar_action_hover',
      fillHoverLeaf: 'data_table_toolbar_action_hover',
      fillLeaf: null,
      fillOpenLeaf: 'data_table_toolbar_action_open',
      flipped: true,
      icon: 'settings',
      iconColor: 'data_table_toolbar_icon',
      iconDescription: Utils.isString(props.iconDescription) ? props.iconDescription : 'Settings',
      items: children.concat(data),
      open: props.open === true ? true : undefined,
      panelLeaf: 'data_table_toolbar_menu_container',
      size: size,
      testID: props.testID,
      triggerHeight: square,
      triggerWidth: square
    });

  }

  // Name the component for the inspector
  TableToolbarMenuComponent.displayName = 'TableToolbarMenu';

  // Return the component
  return TableToolbarMenuComponent;

}

TableToolbarMenu.spec = SPEC;
