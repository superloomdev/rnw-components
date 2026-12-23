// Info: TabPanels - the panel region below a TabList: one mounted panel per
// tab, the selected one drawn and the rest hidden for the id wiring.

import API from './api.tab-panels.js';
import SPEC from './spec.tab-panels.js';


/********************************************************************
TabPanels factory.

@param {Object} ctx - Component context

@return {Function} - The TabPanels component
*********************************************************************/
export default function TabPanels (ctx) {

  // Bind the injected React and the host elements
  const React = ctx.React;
  const { View } = ctx.ReactNative;


  // Draw the panels from the data
  function TabPanelsComponent (props) {

    // Read the panels and the selected one
    const panels = ctx.Utils.isArray(props.panels) ? props.panels : [];
    const selectedIndex = props.selectedIndex || 0;
    const contained = props.contained === true;

    // Return each panel
    return React.createElement(View, null,
      panels.map(function (panel, index) {
        // Return the panel of this content
        return React.createElement(ctx.Registry.TabPanel, {
          children: panel,
          contained: contained,
          hidden: index !== selectedIndex,
          id: props.baseId + '-tabpanel-' + index,
          key: index,
          labelledBy: props.baseId + '-tab-' + index
        });
      }));

  }

  // Name the component for the inspector
  TabPanelsComponent.displayName = 'TabPanels';

  // Return the component
  return TabPanelsComponent;

}

TabPanels.api = API;

TabPanels.spec = SPEC;
