// Info: TableToolbarSearch member. The toolbar's search
// (`TableToolbarSearch.js`, `action/_data-table-action.scss:52-325`): the
// library's Search at the toolbar's size (`xs` draws `sm`, the field's
// smallest), named and hinted `Filter table`, drawn with no border.
// `persistent`, it takes the content's free width. Otherwise it is
// expandable: a square as tall as the toolbar holding the magnifier in
// `color.field_leading_icon`, `color.data_table_search_container_hover`
// under the pointer and a `border.width_02` ring in `color.focus` inside
// it while focused; a press opens the field across the free width and
// focuses it (`defaultExpanded` opens it from the start), and an empty
// field closes again on blur or Escape. `onExpand` is told each open
// state. It must be composed inside DataTable.

import SPEC from './spec.table-toolbar-search.js';
import { createToolbarContext } from './data-table-context.js';
import { toolbarHeight } from './data-table-toolbar.js';


/********************************************************************
TableToolbarSearch factory.

@param {Object} ctx - Component context

@return {Function} - The TableToolbarSearch component
*********************************************************************/
export default function TableToolbarSearch (ctx) {

  // Bind the injected React, the utilities, the host elements, the behaviors and the toolbar context
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Pressable, View } = ctx.ReactNative;
  const { focusNode, useInteractionState } = ctx.behaviors;
  const ToolbarContext = createToolbarContext(ctx);
  const FIELD_SIZES = Object.freeze({ lg: 'lg', sm: 'sm', xs: 'sm' });


  /********************************************************************
  TableToolbarSearch component.

  @param {Object} props - See `api.table-toolbar-search.js`

  @return {Object} - React element
  *********************************************************************/
  function TableToolbarSearchComponent (props) {

    // Init the open state: a persistent search is always open
    const toolbar = React.useContext(ToolbarContext);
    const persistent = props.persistent === true;
    const [expanded, setExpanded] = React.useState(props.defaultExpanded === true);
    const open = persistent || expanded;
    const inputRef = React.useRef(null);
    const focusRequest = React.useRef(false);
    const onExpand = props.onExpand;
    const change = function (next) {

      // Keep the new state of the search
      setExpanded(next);

      // Tell the parent about the new state
      if (typeof onExpand === 'function') {
        onExpand(next);
      }
    };
    const trigger = useInteractionState({
      onPress: function () {

        // Ask for the focus and open the search
        focusRequest.current = true;
        change(true);
      }
    });

    // The field mounts on open; focus it after a press
    React.useEffect(function () {
      // Focus the field after a press opened it
      if (open && focusRequest.current === true) {
        focusRequest.current = false;
        focusNode(inputRef.current);
      }
    }, [open]);
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('TableToolbarSearch', name);
    };
    const height = toolbarHeight(metric, toolbar.size);
    const label = Utils.isString(props.label) ? props.label : 'Filter table';

    // Draw the icon button while the search is closed
    if (!open) {
      const state = trigger.state;
      return React.createElement(View, { dataSet: { part: 'toolbarSearch' }, style: { flexShrink: 0, height: height, width: height } },
        React.createElement(Pressable, Object.assign({}, trigger.rootProps, {
          'aria-expanded': false,
          'aria-label': label,
          dataSet: { part: 'toolbarSearchTrigger' },
          role: 'button',
          testID: props.testID,
          style: {
            alignItems: 'center',
            backgroundColor: state.hovered === true ? ctx.color('data_table_search_container_hover') : 'transparent',
            height: height,
            justifyContent: 'center',
            outlineStyle: 'none',
            width: height
          }
        }), React.createElement(View, { 'aria-hidden': true, dataSet: { part: 'toolbarSearchIcon' }, key: 'icon' },
          React.createElement(ctx.Registry.Icon, { color: 'field_leading_icon', name: 'search', size: metric('iconSize') })),
        // The ring is mounted at rest, clear until focus paints it
        React.createElement(View, {
          'aria-hidden': true,
          key: 'ring',
          pointerEvents: 'none',
          style: { borderColor: state.focused === true ? ctx.color('focus') : 'transparent', borderWidth: metric('focusWidth'), bottom: 0, end: 0, position: 'absolute', start: 0, top: 0 }
        })));
    }

    // The open field across the free width
    const collapse = persistent ? {} : {
      expanded: true,
      onCollapseRequest: function () {

        // Close the search
        change(false);
      }
    };

    // Return the open search field
    return React.createElement(View, { dataSet: { part: 'toolbarSearch' }, style: { flexBasis: 0, flexGrow: 1, flexShrink: 1, minWidth: 0 } },
      React.createElement(ctx.Registry.Search, Object.assign({
        borderLeaf: null,
        defaultValue: props.defaultValue,
        inputRef: inputRef,
        label: label,
        onChangeText: props.onChangeText,
        onClear: props.onClear,
        placeholder: Utils.isString(props.placeholder) ? props.placeholder : 'Filter table',
        size: FIELD_SIZES[toolbar.size],
        testID: props.testID
      }, collapse)));

  }

  // Name the component for the inspector
  TableToolbarSearchComponent.displayName = 'TableToolbarSearch';

  // Return the component
  return TableToolbarSearchComponent;

}

TableToolbarSearch.spec = SPEC;
