// Info: StructuredListHead member. The list's head row group
// (`structured-list/_structured-list.scss:152-155`): it draws one head row
// from `columns` (StructuredListRow `head`, a head StructuredListCell per
// label), then its children. It must be composed inside
// StructuredListWrapper.

import SPEC from './spec.structured-list-head.js';


/********************************************************************
StructuredListHead factory.

@param {Object} ctx - Component context

@return {Function} - The StructuredListHead component
*********************************************************************/
export default function StructuredListHead (ctx) {

  // Bind the injected React, the utilities and the host elements
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;


  /********************************************************************
  StructuredListHead component.

  @param {Object} props - See `api.structured-list-head.js`

  @return {Object} - React element
  *********************************************************************/
  function StructuredListHeadComponent (props) {

    // Build the head row of the data
    const row = Utils.isArray(props.columns) ? React.createElement(ctx.Registry.StructuredListRow, { head: true, key: 'row' },
      props.columns.map(function (label, index) {
        // Return the header cell of this column
        return React.createElement(ctx.Registry.StructuredListCell, { head: true, key: index }, label);
      })) : null;

    // Return the head with its row and its children
    return React.createElement(View, { dataSet: { part: 'head' }, role: 'rowgroup', testID: props.testID }, row, props.children);

  }

  // Name the component for the inspector
  StructuredListHeadComponent.displayName = 'StructuredListHead';

  // Return the component
  return StructuredListHeadComponent;

}

StructuredListHead.spec = SPEC;
