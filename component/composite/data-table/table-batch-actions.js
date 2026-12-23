// Info: TableBatchActions member. The batch bar (`TableBatchActions.js`,
// `action/_data-table-action.scss:332-358,451-482`): while
// `shouldShowBatchActions` it lies over the whole toolbar at its height in
// `color.data_table_batch_container`, the summary at its start and the
// actions at its end. The summary, `control.data_table_batch_padding_inline`
// in from either side, says how many rows are selected (`totalSelected`:
// `1 item selected`, `n items selected`) in `type.data_table_batch_label`
// and `color.data_table_batch_label`; with `onSelectAll` a divider
// `control.data_table_batch_divider_gap` after it and the `Select all
// (totalCount)` button follow. The actions are a TableActionList of its
// children and the `actions` data (a TableActionList child is used as the
// list), ending in the `Cancel` button with its rule, which calls
// `onCancel`. The bar's buttons are drawn as `data-table-toolbar.js` says.
// It must be composed inside DataTable.

import SPEC from './spec.table-batch-actions.js';
import { createToolbarContext } from './data-table-context.js';
import { createBatchButton, toolbarHeight } from './data-table-toolbar.js';


/********************************************************************
TableBatchActions factory.

@param {Object} ctx - Component context

@return {Function} - The TableBatchActions component
*********************************************************************/
export default function TableBatchActions (ctx) {

  // Bind the injected React, the utilities, the host elements, the shared contexts and the shared parts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;
  const ToolbarContext = createToolbarContext(ctx);
  const BatchButton = createBatchButton(ctx);


  /********************************************************************
  TableBatchActions component.

  @param {Object} props - See `api.table-batch-actions.js`

  @return {Object} - React element
  *********************************************************************/
  function TableBatchActionsComponent (props) {

    // Drawn only while shown
    const toolbar = React.useContext(ToolbarContext);

    // Draw nothing while the bar does not show
    if (props.shouldShowBatchActions !== true) {
      return null;
    }

    // Read the height, the type and the color of the label
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('TableBatchActions', name);
    };
    const height = toolbarHeight(metric, toolbar.size);
    const type = ctx.textPresentation(ctx.typeStyle('data_table_batch_label'));
    const label = { color: ctx.color('data_table_batch_label') };

    // The summary: the count, then select all
    const selected = Utils.isNumber(props.totalSelected) ? props.totalSelected : 0;
    const count = Utils.isNumber(props.totalCount) ? props.totalCount : 0;
    const selectAll = typeof props.onSelectAll === 'function' ? [
      React.createElement(Text, { 'aria-hidden': true, dataSet: { part: 'batchDivider' }, key: 'divider', style: [type, label, { paddingStart: metric('dividerGap') }] }, '|'),
      React.createElement(BatchButton, { key: 'selectAll', label: 'Select all (' + count + ')', metric: metric, onPress: props.onSelectAll, part: 'batchSelectAll', size: toolbar.size })
    ] : [];
    const summary = React.createElement(View, {
      dataSet: { part: 'batchSummary' },
      key: 'summary',
      style: {
        alignItems: 'center',
        backgroundColor: ctx.color('data_table_batch_container'),
        flexDirection: 'row',
        minHeight: height,
        paddingEnd: metric('summaryPaddingInline'),
        paddingStart: metric('summaryPaddingInline')
      }
    }, React.createElement(Text, { dataSet: { part: 'batchLabel' }, dir: 'auto', key: 'label', style: [type, label] }, selected + (selected === 1 ? ' item selected' : ' items selected')), selectAll);

    // The actions, ending in the cancel
    const cancel = React.createElement(BatchButton, { label: 'Cancel', metric: metric, onPress: props.onCancel, part: 'cancel', rule: true, size: toolbar.size });
    const children = React.Children.toArray(props.children);
    const given = children.length === 1 && React.isValidElement(children[0]) && children[0].type === ctx.Registry.TableActionList ? children[0] : null;
    const list = given !== null
      ? React.cloneElement(given, { actions: given.props.actions !== undefined ? given.props.actions : props.actions, key: 'list', trailing: cancel })
      : React.createElement(ctx.Registry.TableActionList, { actions: props.actions, key: 'list', trailing: cancel }, children);

    // Return the bar with its summary and its actions
    return React.createElement(View, {
      dataSet: { part: 'batch' },
      testID: props.testID,
      style: {
        alignItems: 'center',
        backgroundColor: ctx.color('data_table_batch_container'),
        bottom: 0,
        end: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        minHeight: height,
        position: 'absolute',
        start: 0,
        zIndex: 1
      }
    }, summary, list);

  }

  // Name the component for the inspector
  TableBatchActionsComponent.displayName = 'TableBatchActions';

  // Return the component
  return TableBatchActionsComponent;

}

TableBatchActions.spec = SPEC;
