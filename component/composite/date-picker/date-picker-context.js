// Info: the context a DatePicker provides its DatePickerInputs: the picker
// type, the shared flags and the open state the calendar handoff adds to.
// Module-level so every factory shares the one React context instance.
let datePickerContext = null;

export default function createDatePickerContext (ctx) {

  // Create the context one time, with a single picker
  if (datePickerContext === null) {
    datePickerContext = ctx.React.createContext({ flags: Object.freeze({}), isReadOnly: false, type: 'single' });
  }

  // Return the shared context
  return datePickerContext;
}
