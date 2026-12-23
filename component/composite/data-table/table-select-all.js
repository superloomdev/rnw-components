// Info: TableSelectAll member. The selection column's head cell
// (`TableSelectAll.js`, `data-table/_data-table.scss:450-483`): a
// checkbox with its label hidden on the head's fill
// (`color.data_table_head_container`), checked when every row is
// (`checked`), mixed when some are (`indeterminate`); a press calls
// `onSelect` with the next checked value. Its `accessibilityLabel` names
// the checkbox (default `Select all rows in the table`). The cell's
// geometry is the selection column's (`data-table-selection.js`). It
// must be composed inside DataTable.

import SPEC from './spec.table-select-all.js';
import { createSelectionCell } from './data-table-selection.js';


/********************************************************************
TableSelectAll factory.

@param {Object} ctx - Component context

@return {Function} - The TableSelectAll component
*********************************************************************/
export default function TableSelectAll (ctx) {

  // Bind the injected React, the utilities and the shared parts
  const React = ctx.React;
  const Utils = ctx.Utils;
  const SelectionCell = createSelectionCell(ctx);


  /********************************************************************
  TableSelectAll component.

  @param {Object} props - See `api.table-select-all.js`

  @return {Object} - React element
  *********************************************************************/
  function TableSelectAllComponent (props) {

    // Return the selection cell of the head
    return React.createElement(SelectionCell, {
      checked: props.checked === true,
      disabled: props.disabled === true,
      head: true,
      indeterminate: props.indeterminate === true,
      label: Utils.isString(props.accessibilityLabel) ? props.accessibilityLabel : 'Select all rows in the table',
      onSelect: props.onSelect,
      owner: 'TableSelectAll',
      testID: props.testID
    });

  }

  // Name the component for the inspector
  TableSelectAllComponent.displayName = 'TableSelectAll';

  // Return the component
  return TableSelectAllComponent;

}

TableSelectAll.spec = SPEC;
