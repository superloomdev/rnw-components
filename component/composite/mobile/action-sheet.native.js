// Info: The native half of the ActionSheet composite. When the theme's
// `anatomy.action_sheet_widget` enum says `system`, the sheet is the
// host-injected `adapters.ActionSheet` (the operating system's action
// sheet, `ActionSheet/index.tsx:150-179`): it receives the shown options,
// the cancel option's index among them, the index of the first danger
// option (or undefined), the title, the line and the open state, and calls
// the chosen option's `onPress`; nothing is drawn in the layer. Any other
// enum value, or an absent adapter, draws the web half's sheet. An absent
// adapter under `system` reports `adapter_missing` and never throws.
//
// This file never reads the platform: the `action-sheet.js` dispatcher
// picks this half for the native platform answer.

import ActionSheetWeb from './action-sheet.web.js';


/********************************************************************
ActionSheetNative factory.

@param {Object} ctx - Component context

@return {Function} - The ActionSheet component for the native platform answer
*********************************************************************/
export default function ActionSheetNative (ctx) {

  // Bind the injected React, the utilities, the adapter and the drawn sheet
  const React = ctx.React;
  const Utils = ctx.Utils;
  const Adapter = ctx.adapters.ActionSheet;
  const Drawn = ActionSheetWeb(ctx);


  /********************************************************************
  ActionSheetNative component.

  @param {Object} props - See `api.action-sheet.js`

  @return {Object} - React element
  *********************************************************************/
  function ActionSheetNativeComponent (props) {

    // A drawn answer, or a system answer the host cannot supply, draws the sheet
    const system = ctx.enum('anatomy.action_sheet_widget') === 'system';

    // Draw the sheet when the theme or the host has no system sheet
    if (!system || Adapter === undefined) {
      // Report a system sheet that has no adapter
      if (system) {
        ctx.diagnostic({ code: 'adapter_missing', adapter: 'ActionSheet', component: 'ActionSheet' });
      }
      return React.createElement(Drawn, props);
    }

    // The shown options, the first danger one among them (`:150-154`)
    const options = (Utils.isArray(props.items) ? props.items : []).filter(function (item) {
      // Keep only the visible options
      return item.hidden !== true;
    });
    const danger = options.findIndex(function (item) {
      // Return true for the danger option
      return item.danger === true;
    });

    // The system sheet takes the options as the upstream hands them over (`:156-171`)
    return React.createElement(Adapter, {
      body: Utils.isString(props.body) ? props.body : undefined,
      cancelButtonIndex: Utils.isNumber(props.cancelButtonIndex) ? props.cancelButtonIndex : 0,
      destructiveButtonIndex: danger > -1 ? danger : undefined,
      items: options,
      open: props.open === true,
      title: props.title
    });

  }

  // Name the component for the inspector
  ActionSheetNativeComponent.displayName = 'ActionSheetNative';

  // Return the component
  return ActionSheetNativeComponent;

}
