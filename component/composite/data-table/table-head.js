// Info: TableHead member. The table's head row group
// (`data-table/_data-table.scss:132-136`): `color.data_table_head_container`
// behind its row of TableHeader cells: from data one head row of
// `columns` (an expand column first under `expandable`, then under
// `selection` the selection column's head: a TableSelectAll for
// `checkbox`, checked as `selectAll` says, a blank TableHeader for
// `radio`), then its children. It must be composed inside DataTable.

import SPEC from './spec.table-head.js';
import { createSectionContext } from './data-table-context.js';


/********************************************************************
TableHead factory.

@param {Object} ctx - Component context

@return {Function} - The TableHead component
*********************************************************************/
export default function TableHead (ctx) {

  // Bind the injected React, the host elements and the shared contexts
  const React = ctx.React;
  const { View } = ctx.ReactNative;
  const SectionContext = createSectionContext(ctx);


  /********************************************************************
  TableHead component.

  @param {Object} props - See `api.table-head.js`

  @return {Object} - React element
  *********************************************************************/
  function TableHeadComponent (props) {

    // The head's fill behind its rows: the data's row, then the children
    const R = ctx.Registry;
    const selectAll = ctx.Utils.isObject(props.selectAll) ? props.selectAll : {};
    let selection = [];

    // Choose the header of the selection column
    if (props.selection === 'checkbox') {
      selection = [React.createElement(R.TableSelectAll, { checked: selectAll.checked === true, indeterminate: selectAll.indeterminate === true, key: 'select' })];
    } else if (props.selection === 'radio') {
      // A radio column has an empty header
      selection = [React.createElement(R.TableHeader, { key: 'select' })];
    }

    // Build the head row of the data
    const row = ctx.Utils.isArray(props.columns) ? React.createElement(R.TableRow, { key: 'row' },
      [].concat(props.expandable === true ? [React.createElement(R.TableExpandHeader, { key: 'expand' })] : [], selection, props.columns.map(function (label, index) {
        // Return the header of this column
        return React.createElement(R.TableHeader, { key: 'header-' + index }, label);
      }))) : null;

    // Return the head with its section shared by its rows
    return React.createElement(SectionContext.Provider, { value: 'head' },
      React.createElement(View, {
        dataSet: { part: 'head' },
        role: 'rowgroup',
        testID: props.testID,
        style: { backgroundColor: ctx.color('data_table_head_container') }
      }, row, props.children));

  }

  // Name the component for the inspector
  TableHeadComponent.displayName = 'TableHead';

  // Return the component
  return TableHeadComponent;

}

TableHead.spec = SPEC;
