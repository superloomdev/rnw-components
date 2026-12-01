// Info: TableActionList member. The batch bar's row of actions
// (`TableActionList.js`, `action/_data-table-action.scss:360-363,488-492`):
// its actions side by side in the middle of the toolbar's height, its
// TableBatchAction children first, then one per entry of `actions`
// (`{ label, icon, onPress }`), then the bar's cancel (TableBatchActions
// hands it in), whose rule hides while the action before it is under the
// pointer or focused (`:421-434`). It must be composed inside DataTable.

import SPEC from './spec.table-action-list.js';
import { createToolbarContext } from './data-table-context.js';
import { toolbarHeight } from './data-table-toolbar.js';


/********************************************************************
TableActionList factory.

@param {Object} ctx - Component context

@return {Function} - The TableActionList component
*********************************************************************/
export default function TableActionList (ctx) {

  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const ToolbarContext = createToolbarContext(ctx);


  /********************************************************************
  TableActionList component.

  @param {Object} props - See `api.table-action-list.js`

  @return {Object} - React element
  *********************************************************************/
  function TableActionListComponent (props) {

    // Init the last action's pointer and focus
    const toolbar = React.useContext(ToolbarContext);
    const [hovered, setHovered] = React.useState(false);
    const [focused, setFocused] = React.useState(false);

    // The actions: the children, then the data's
    const data = Utils.isArray(props.actions) ? props.actions.filter(Utils.isObject).map(function (action, index) {
      return React.createElement(ctx.Registry.TableBatchAction, { icon: action.icon, key: 'action-' + index, onPress: action.onPress }, action.label);
    }) : [];
    const actions = React.Children.toArray(props.children).concat(data).filter(function (element) {
      return React.isValidElement(element);
    });
    const last = actions.length - 1;
    const drawn = actions.map(function (element, index) {
      if (index !== last) {
        return element;
      }
      return React.createElement(View, {
        key: element.key === null ? 'last' : element.key,
        onBlur: function () {
          setFocused(false);
        },
        onFocus: function () {
          setFocused(true);
        },
        onPointerEnter: function () {
          setHovered(true);
        },
        onPointerLeave: function () {
          setHovered(false);
        }
      }, element);
    });
    const trailing = React.isValidElement(props.trailing) ? React.cloneElement(props.trailing, { key: 'trailing', ruleHidden: hovered || focused }) : null;
    return React.createElement(View, {
      dataSet: { part: 'actionList' },
      testID: props.testID,
      style: {
        alignItems: 'center',
        flexDirection: 'row',
        minHeight: toolbarHeight(function (name) {
          return ctx.metric('TableActionList', name);
        }, toolbar.size)
      }
    }, drawn, trailing);

  }

  TableActionListComponent.displayName = 'TableActionList';
  return TableActionListComponent;

}

TableActionList.spec = SPEC;
