// Info: TableToolbarContent member. The toolbar's content
// (`TableToolbarContent.js`, `action/_data-table-action.scss:42-50`): its
// parts side by side at the end of the toolbar, at the toolbar's height.
// From data it draws a TableToolbarSearch (`search`, `persistent` or
// `expandable`, open from the start with `searchExpanded`) before its
// children, then a TableToolbarMenu of the `menu` labels and a primary
// Button labelled `button` at the toolbar's size after them. While the
// toolbar's batch bar shows it is hidden (`:322-330`, the upstream
// moves it out of the bar's clip). It must be composed inside DataTable.

import SPEC from './spec.table-toolbar-content.js';
import { createToolbarContext } from './data-table-context.js';
import { toolbarHeight } from './data-table-toolbar.js';


/********************************************************************
TableToolbarContent factory.

@param {Object} ctx - Component context

@return {Function} - The TableToolbarContent component
*********************************************************************/
export default function TableToolbarContent (ctx) {

  // Bind the injected React, the utilities, the host elements and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const ToolbarContext = createToolbarContext(ctx);


  /********************************************************************
  TableToolbarContent component.

  @param {Object} props - See `api.table-toolbar-content.js`

  @return {Object} - React element
  *********************************************************************/
  function TableToolbarContentComponent (props) {

    // The parts from data, around the children
    const toolbar = React.useContext(ToolbarContext);
    const R = ctx.Registry;
    const search = props.search === 'persistent' || props.search === 'expandable'
      ? React.createElement(R.TableToolbarSearch, { defaultExpanded: props.searchExpanded === true, key: 'search', persistent: props.search === 'persistent' })
      : null;
    const menu = Utils.isArray(props.menu) ? React.createElement(R.TableToolbarMenu, { actions: props.menu, key: 'menu', open: props.menuOpen === true }) : null;
    const button = Utils.isString(props.button) ? React.createElement(R.Button, { key: 'button', kind: 'primary', size: toolbar.size }, props.button) : null;

    // Return the content, hidden from assistive technology while the batch bar shows
    return React.createElement(View, {
      'aria-hidden': toolbar.batch ? true : undefined,
      dataSet: { part: 'toolbarContent' },
      testID: props.testID,
      style: {
        display: toolbar.batch ? 'none' : 'flex',
        flexDirection: 'row',
        flexGrow: 1,
        height: toolbarHeight(function (name) {
          // Return the metric of this component
          return ctx.metric('TableToolbarContent', name);
        }, toolbar.size),
        justifyContent: 'flex-end'
      }
    }, search, props.children, menu, button);

  }

  // Name the component for the inspector
  TableToolbarContentComponent.displayName = 'TableToolbarContent';

  // Return the component
  return TableToolbarContentComponent;

}

TableToolbarContent.spec = SPEC;
