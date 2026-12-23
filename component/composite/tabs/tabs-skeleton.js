// Info: TabsSkeleton - the placeholder shape of a tab list while content
// loads: five items, each a `tab_skeleton` cell bar over a thin underline.

import API from './api.tabs-skeleton.js';
import SPEC from './spec.tabs-skeleton.js';


/********************************************************************
TabsSkeleton factory.

@param {Object} ctx - Component context

@return {Function} - The TabsSkeleton component
*********************************************************************/
export default function TabsSkeleton (ctx) {

  // Bind the injected React and the host elements
  const React = ctx.React;
  const { View } = ctx.ReactNative;


  // Draw five bars in a row
  function TabsSkeletonComponent (props) {

    // Read the size and the color of a bar
    const width = ctx.metric('TabsSkeleton', 'itemWidth');
    const barHeight = ctx.metric('TabsSkeleton', 'barHeight');
    const padding = ctx.metric('TabsSkeleton', 'paddingInline');
    const fill = ctx.color('skeleton_element');

    // Return the row, hidden from assistive technology
    return React.createElement(View, { 'aria-hidden': true, role: 'none', testID: props.testID, style: { flexDirection: 'row' } },
      [1, 2, 3, 4, 5].map(function (n) {
        // Return the tab with its bar
        return React.createElement(View, { key: n, style: { borderBottomColor: fill, borderBottomWidth: ctx.metric('TabsSkeleton', 'trackWidth'), height: ctx.metric('TabsSkeleton', 'itemHeight'), justifyContent: 'center', paddingHorizontal: padding, width: width } },
          React.createElement(ctx.Registry.SkeletonPlaceholder, { height: barHeight, width: width - 2 * padding }));
      }));

  }

  // Name the component for the inspector
  TabsSkeletonComponent.displayName = 'TabsSkeleton';

  // Return the component
  return TabsSkeletonComponent;

}

TabsSkeleton.api = API;

TabsSkeleton.spec = SPEC;
