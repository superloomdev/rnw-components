// Info: TableSelectRow member. A body row's selection cell
// (`TableSelectRow.js`, `data-table/_data-table.scss:450-532`): a
// checkbox with its label hidden, or with `radio` a radio button with its
// label hidden in the wider radio column; `checked` draws it checked and a
// press calls `onSelect` with the next checked value (a checked radio
// does not call it again). Its `accessibilityLabel` names the control
// (default `Select row`). The cell draws its row's rules as a TableCell
// does, and its row is selected while it is checked when the row says so
// (`isSelected`). It must be composed inside DataTable.

import SPEC from './spec.table-select-row.js';
import { createSelectionCell } from './data-table-selection.js';


/********************************************************************
TableSelectRow factory.

@param {Object} ctx - Component context

@return {Function} - The TableSelectRow component
*********************************************************************/
export default function TableSelectRow (ctx) {

  // Bind the injected React, the utilities and the shared parts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const SelectionCell = createSelectionCell(ctx);


  /********************************************************************
  TableSelectRow component.

  @param {Object} props - See `api.table-select-row.js`

  @return {Object} - React element
  *********************************************************************/
  function TableSelectRowComponent (props) {

    // Return the selection cell of the row
    return React.createElement(SelectionCell, {
      checked: props.checked === true,
      disabled: props.disabled === true,
      head: false,
      label: Utils.isString(props.accessibilityLabel) ? props.accessibilityLabel : 'Select row',
      onSelect: props.onSelect,
      owner: 'TableSelectRow',
      radio: props.radio === true,
      testID: props.testID
    });

  }

  // Name the component for the inspector
  TableSelectRowComponent.displayName = 'TableSelectRow';

  // Return the component
  return TableSelectRowComponent;

}

TableSelectRow.spec = SPEC;
