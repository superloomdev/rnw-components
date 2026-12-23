// Info: ActionSheet composite dispatcher. The web platform answer always
// draws the sheet (`action-sheet.web.js`): no browser can draw the
// operating system's sheet. The native answer renders
// `action-sheet.native.js`, which hands the sheet to the host's system
// action sheet adapter when the theme's `anatomy.action_sheet_widget` enum
// says `system` and draws the sheet otherwise. This dispatcher is the only
// ActionSheet file that reads the platform answer.

import SPEC from './spec.action-sheet.js';
import ActionSheetNative from './action-sheet.native.js';
import ActionSheetWeb from './action-sheet.web.js';


/********************************************************************
ActionSheet factory.

@param {Object} ctx - Component context

@return {Function} - The ActionSheet component
*********************************************************************/
export default function ActionSheet (ctx) {

  // Bind the injected React and the component of each platform
  const React = ctx.React;
  const NativeComponent = ActionSheetNative(ctx);
  const WebComponent = ActionSheetWeb(ctx);


  /********************************************************************
  ActionSheet component: dispatch to the platform's half.

  @param {Object} props - See `api.action-sheet.js`

  @return {Object} - React element
  *********************************************************************/
  function ActionSheetComponent (props) {

    // The platform's half
    return ctx.platform.split({
      web: React.createElement(WebComponent, props),
      native: React.createElement(NativeComponent, props)
    });

  }

  // Name the component for the inspector
  ActionSheetComponent.displayName = 'ActionSheet';

  // Return the component
  return ActionSheetComponent;

}

ActionSheet.spec = SPEC;
