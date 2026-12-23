// Info: TabPanel - the content one tab labels. Composition only: Tabs/TabPanels
// pass `id`, `labelledBy` and `hidden` (the panel stays mounted for the id
// wiring, as upstream keeps them in the DOM); `contained` draws the
// tab_panel_contained fill behind the content.

import API from './api.tab-panel.js';
import SPEC from './spec.tab-panel.js';


/********************************************************************
TabPanel factory.

@param {Object} ctx - Component context

@return {Function} - The TabPanel component
*********************************************************************/
export default function TabPanel (ctx) {

  // Bind the injected React and the host elements
  const React = ctx.React;
  const { View } = ctx.ReactNative;


  // Draw the panel of one tab
  function TabPanelComponent (props) {

    // Return the panel, hidden while its tab is not selected
    return React.createElement(View, {
      'aria-hidden': props.hidden === true,
      'aria-labelledby': props.labelledBy,
      id: props.id,
      role: 'tabpanel',
      testID: props.testID,
      style: {
        backgroundColor: props.contained === true ? ctx.color('tab_panel_contained_container') : 'transparent',
        display: props.hidden === true ? 'none' : 'flex',
        outlineColor: ctx.color('tab_focus_ring'),
        outlineStyle: 'none',
        outlineWidth: ctx.metric('TabPanel', 'focusWidth'),
        padding: ctx.metric('TabPanel', 'padding')
      }
    // A bare string child renders through the registry Text: a raw string
    // inside a View warns on the web and crashes a native render
    }, ctx.Utils.isString(props.children) ? React.createElement(ctx.Registry.Text, {}, props.children) : props.children);

  }

  // Name the component for the inspector
  TabPanelComponent.displayName = 'TabPanel';

  // Return the component
  return TabPanelComponent;

}

TabPanel.api = API;

TabPanel.spec = SPEC;
