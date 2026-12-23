// Info: TableBatchAction member. One action of the batch bar
// (`TableBatchAction.js`, `action/_data-table-action.scss:360-420`): its
// text child as the label and its `icon` glyph after it (default
// `add_filled`), drawn as the batch bar's buttons are
// (`data-table-toolbar.js`) at the toolbar's height; `onPress` is called
// on activation. It must be composed inside DataTable.

import SPEC from './spec.table-batch-action.js';
import { createToolbarContext } from './data-table-context.js';
import { createBatchButton } from './data-table-toolbar.js';


/********************************************************************
TableBatchAction factory.

@param {Object} ctx - Component context

@return {Function} - The TableBatchAction component
*********************************************************************/
export default function TableBatchAction (ctx) {

  // Bind the injected React, the utilities, the shared contexts and the shared parts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const ToolbarContext = createToolbarContext(ctx);
  const BatchButton = createBatchButton(ctx);


  /********************************************************************
  TableBatchAction component.

  @param {Object} props - See `api.table-batch-action.js`

  @return {Object} - React element
  *********************************************************************/
  function TableBatchActionComponent (props) {

    // Read the size of the toolbar
    const toolbar = React.useContext(ToolbarContext);

    // Return the batch button with its icon and its label
    return React.createElement(BatchButton, {
      icon: Utils.isString(props.icon) ? props.icon : 'add_filled',
      label: String(props.children),
      metric: function (name) {

        // Return the metric of this component
        return ctx.metric('TableBatchAction', name);
      },
      onPress: props.onPress,
      size: toolbar.size,
      testID: props.testID
    });

  }

  // Name the component for the inspector
  TableBatchActionComponent.displayName = 'TableBatchAction';

  // Return the component
  return TableBatchActionComponent;

}

TableBatchAction.spec = SPEC;
