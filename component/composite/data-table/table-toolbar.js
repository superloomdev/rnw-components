// Info: TableToolbar member. The bar above the table (`TableToolbar.js`,
// `action/_data-table-action.scss:16-40`): a named group (default `data
// table toolbar`) in `color.data_table_toolbar_container`, as tall as its
// `size` (`xs`, `sm`, `lg`; `data-table-toolbar.js`), holding the batch
// bar and the content. From data it draws `batch` (TableBatchActions'
// props) before its children and `content` (TableToolbarContent's props)
// after them. While a batch bar shows, the content hides under it
// (`:322-330`). It must be composed inside DataTable.

import SPEC from './spec.table-toolbar.js';
import { createToolbarContext } from './data-table-context.js';
import { toolbarHeight, toolbarSizeOf } from './data-table-toolbar.js';


/********************************************************************
TableToolbar factory.

@param {Object} ctx - Component context

@return {Function} - The TableToolbar component
*********************************************************************/
export default function TableToolbar (ctx) {

  // Bind the injected React, the utilities, the host elements and the shared contexts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const ToolbarContext = createToolbarContext(ctx);


  /********************************************************************
  TableToolbar component.

  @param {Object} props - See `api.table-toolbar.js`

  @return {Object} - React element
  *********************************************************************/
  function TableToolbarComponent (props) {

    // The batch bar and the content from data, around the children
    const R = ctx.Registry;
    const size = toolbarSizeOf(props.size);
    const batch = Utils.isObject(props.batch) ? React.createElement(R.TableBatchActions, Object.assign({ key: 'batch' }, props.batch)) : null;
    const content = Utils.isObject(props.content) ? React.createElement(R.TableToolbarContent, Object.assign({ key: 'content' }, props.content)) : null;
    const children = React.Children.toArray(props.children);

    // A batch bar that shows hides the content
    const shown = [batch].concat(children).some(function (element) {
      // Return true for a batch bar that shows
      return React.isValidElement(element) && element.type === R.TableBatchActions && element.props.shouldShowBatchActions === true;
    });

    // Return the toolbar with its size and its batch state shared
    return React.createElement(ToolbarContext.Provider, { value: { batch: shown, given: Utils.isString(props.size) && size === props.size ? size : null, size: size } },
      React.createElement(View, {
        'aria-label': Utils.isString(props.accessibilityLabel) ? props.accessibilityLabel : 'data table toolbar',
        dataSet: { part: 'toolbar' },
        role: 'group',
        testID: props.testID,
        style: {
          backgroundColor: ctx.color('data_table_toolbar_container'),
          flexDirection: 'row',
          height: toolbarHeight(function (name) {
            // Return the metric of this component
            return ctx.metric('TableToolbar', name);
          }, size),
          position: 'relative',
          zIndex: 1
        }
      }, batch, children, content));

  }

  // Name the component for the inspector
  TableToolbarComponent.displayName = 'TableToolbar';

  // Return the component
  return TableToolbarComponent;

}

TableToolbar.spec = SPEC;
