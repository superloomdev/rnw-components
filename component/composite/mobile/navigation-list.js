// Info: NavigationList composite. A column of NavigationListItems
// (`NavigationList/index.tsx`), drawn from `items`; the last draws no rule
// under it.

import SPEC from './spec.navigation-list.js';


/********************************************************************
NavigationList factory.

@param {Object} ctx - Component context

@return {Function} - The NavigationList component
*********************************************************************/
export default function NavigationList (ctx) {

  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;


  /********************************************************************
  NavigationList component.

  @param {Object} props - See `api.navigation-list.js`

  @return {Object} - React element
  *********************************************************************/
  function NavigationListComponent (props) {

    // Init the items
    const items = Utils.isArray(props.items) ? props.items : [];

    // The column, the last item without its rule
    return React.createElement(View, { dataSet: { part: 'list' }, testID: props.testID }, items.map(function (item, index) {
      return React.createElement(ctx.Registry.NavigationListItem, Object.assign({}, item, { key: index, lastItem: index === items.length - 1 }));
    }));

  }

  NavigationListComponent.displayName = 'NavigationList';
  return NavigationListComponent;

}

NavigationList.spec = SPEC;
