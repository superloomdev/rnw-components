// Info: DatePicker composite dispatcher. The web platform answer always
// draws the calendar (`date-picker.web.js`): no browser can draw the
// operating system's picker. The native answer renders
// `date-picker.native.js`, which seats the host's OS date picker adapter
// when the theme's `anatomy.date_picker_widget` enum says `system` and
// draws the calendar otherwise. This dispatcher is the only DatePicker
// file that reads the platform answer.

import SPEC from './spec.date-picker.js';
import DatePickerNative from './date-picker.native.js';
import DatePickerWeb from './date-picker.web.js';


/********************************************************************
DatePicker factory.

@param {Object} ctx - Component context

@return {Function} - The DatePicker component
*********************************************************************/
export default function DatePicker (ctx) {

  // Bind the injected React and the component of each platform
  const React = ctx.React;
  const NativeComponent = DatePickerNative(ctx);
  const WebComponent = DatePickerWeb(ctx);


  /********************************************************************
  DatePicker component: dispatch to the platform's half.

  @param {Object} props - See `api.date-picker.js`

  @return {Object} - React element
  *********************************************************************/
  function DatePickerComponent (props) {

    // Return the component of the running platform
    return ctx.platform.split({
      web: React.createElement(WebComponent, props),
      native: React.createElement(NativeComponent, props)
    });

  }

  // Name the component for the inspector
  DatePickerComponent.displayName = 'DatePicker';

  // Return the component
  return DatePickerComponent;

}

DatePicker.spec = SPEC;
