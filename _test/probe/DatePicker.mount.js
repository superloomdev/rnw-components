// Info: Upstream mount for the DatePicker probe (recipes/m6-s14.md), which
// also measures DatePickerInput (a `requires_parent` row measured through
// DatePicker). upstream.DatePicker { datePickerType, value, short, readOnly,
// appendTo } holding one (simple / single) or two (range) DatePickerInputs.
// Upstream facts that shape the mount:
// - flatpickr appends its calendar to `document.body` unless `appendTo` is
//   given (`DatePicker.js:259-276` + `plugins/appendToPlugin.js`: the plugin
//   positions the calendar 2 below the input inside the `appendTo` element,
//   which must not be `position: static`): the stage passes its own
//   positioned node, so the calendar stays in the cell;
// - the calendar opens on the input's click / focus and closes on any outside
//   press: the opened states re-open it in `prepare` (as OverflowMenu's
//   mount), so only the cell being read is open;
// - the shown month is fixed (March 2024) so the day grid is deterministic and
//   holds no "today" (today's look is read from the source, not probed).

// The stage's full-box style values, built from their number so no unit
// literal appears
const PCT = '%';
const SINGLE = '03/15/2024';
const RANGE = ['03/12/2024', '03/18/2024'];
const OPEN = { opened: true, $interactions: [] };


/********************************************************************
The positioned stage the calendar is appended to.

@param {Object} props - { React, upstream, picker }

@return {Object} - React element
*********************************************************************/
function Stage (props) {

  const React = props.React;
  const [node, setNode] = React.useState(null);
  return React.createElement('div', { ref: setNode, style: { height: 100 + PCT, position: 'relative', width: 100 + PCT } },
    node === null ? null : props.picker(node));

}


/********************************************************************
The picker for one state.

@param {Object} React    - React
@param {Object} upstream - The probe's upstream
@param {Object} props    - The state's props
@param {Object} node     - The stage node (`appendTo`)

@return {Object} - React element
*********************************************************************/
function buildPicker (React, upstream, props, node) {

  const type = props.type || 'single';
  const input = function (id, labelText) {
    return React.createElement(upstream.DatePickerInput, {
      disabled: props.disabled === true,
      id: id,
      invalid: props.invalid === true,
      invalidText: 'Enter a valid date.',
      key: id,
      labelText: labelText,
      placeholder: 'mm/dd/yyyy',
      size: props.size,
      warn: props.warn === true,
      warnText: 'The date is in the past.'
    });
  };
  const children = type === 'range'
    ? [input('probe-start', 'Start date'), input('probe-end', 'End date')]
    : [input('probe-date', 'Date')];
  return React.createElement(upstream.DatePicker, {
    appendTo: node,
    datePickerType: type,
    readOnly: props.readOnly === true,
    short: props.short === true,
    value: props.value === true ? (type === 'range' ? RANGE : SINGLE) : undefined
  }, children);

}


export default Object.freeze({
  bodyWidth: 320,
  bodyHeight: 420,
  states: Object.freeze({
    'simple': { type: 'simple' },
    'default': {},
    'value': { value: true },
    'sm': { size: 'sm' },
    'lg': { size: 'lg' },
    'short': { short: true },
    'invalid': { invalid: true },
    'warn': { warn: true },
    'disabled': { disabled: true, $interactions: [] },
    'readOnly': { readOnly: true, value: true, $interactions: [] },
    'range': { type: 'range' },
    'open': Object.assign({ value: true }, OPEN),
    'openRange': Object.assign({ type: 'range', value: true }, OPEN),
    'openDay': { value: true, opened: true, $interactions: ['hover', 'focus'], $target: '.flatpickr-day[aria-label="March 20, 2024"]' },
    'openNav': { value: true, opened: true, $interactions: ['hover'], $target: '.flatpickr-next-month' }
  }),
  target: '.cds--date-picker__input',
  interactions: Object.freeze(['hover', 'focus']),
  prepare: function (body, props) {
    if (props.opened !== true) {
      return;
    }
    const calendar = body.querySelector('.flatpickr-calendar');
    if (calendar === null || !calendar.classList.contains('open')) {
      const input = body.querySelector('.cds--date-picker__input');
      if (input !== null && input._flatpickr !== undefined) {
        input._flatpickr.open();
      } else if (input !== null) {
        input.click();
      }
    }
  },
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--date-picker' }),
    label: Object.freeze({ selector: '.cds--label', all: true, optional: true }),
    input: Object.freeze({ selector: '.cds--date-picker__input', all: true }),
    icon: Object.freeze({ selector: '.cds--date-picker__icon', all: true, optional: true }),
    message: Object.freeze({ selector: '.cds--form-requirement', optional: true }),
    calendar: Object.freeze({ selector: '.flatpickr-calendar', optional: true }),
    month: Object.freeze({ selector: '.flatpickr-month', optional: true }),
    monthLabel: Object.freeze({ selector: '.flatpickr-current-month .cur-month', optional: true }),
    year: Object.freeze({ selector: '.flatpickr-current-month .numInputWrapper', optional: true }),
    yearInput: Object.freeze({ selector: '.flatpickr-current-month .cur-year', optional: true }),
    prevNav: Object.freeze({ selector: '.flatpickr-prev-month', optional: true }),
    nextNav: Object.freeze({ selector: '.flatpickr-next-month', optional: true }),
    navIcon: Object.freeze({ selector: '.flatpickr-next-month svg', optional: true }),
    weekday: Object.freeze({ selector: '.flatpickr-weekday', all: true, optional: true }),
    days: Object.freeze({ selector: '.flatpickr-days', optional: true }),
    dayContainer: Object.freeze({ selector: '.dayContainer', optional: true }),
    day: Object.freeze({ selector: '.flatpickr-day:not(.prevMonthDay):not(.nextMonthDay):not(.selected):not(.inRange):not(.startRange):not(.endRange)', all: true, optional: true }),
    outside: Object.freeze({ selector: '.flatpickr-day.prevMonthDay, .flatpickr-day.nextMonthDay', all: true, optional: true }),
    selected: Object.freeze({ selector: '.flatpickr-day.selected', all: true, optional: true }),
    selectedRing: Object.freeze({ selector: '.flatpickr-day.selected', pseudo: '::after', optional: true }),
    inRange: Object.freeze({ selector: '.flatpickr-day.inRange', all: true, optional: true }),
    hoverDay: Object.freeze({ selector: '.flatpickr-day[aria-label="March 20, 2024"]', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(Stage, {
      React: React,
      upstream: upstream,
      picker: function (node) {
        return buildPicker(React, upstream, props, node);
      }
    });
  },
  cells: Object.freeze([
    { part: 'input', prop: 'height', cell: 'control.field_height' },
    { part: 'input', prop: 'type', cell: 'type.date_picker_value', state: 'value' },
    { part: 'input', prop: 'width', cell: 'control.date_picker_range_input_width', state: 'range' },
    { part: 'input', prop: 'width', cell: 'control.date_picker_range_input_width', state: 'short', read: true },
    { part: 'icon', prop: 'width', cell: 'control.field_icon_size' },
    { part: 'calendar', prop: 'width', cell: 'control.date_picker_calendar_width', state: 'open' },
    { part: 'calendar', prop: 'paddingLeft', cell: 'control.date_picker_calendar_padding_inline', state: 'open' },
    { part: 'calendar', prop: 'paddingTop', cell: 'control.date_picker_calendar_padding_top', state: 'open' },
    { part: 'calendar', prop: 'paddingBottom', cell: 'control.date_picker_calendar_padding_bottom', state: 'open' },
    { part: 'calendar', prop: 'backgroundColor', cell: 'color.date_picker_calendar_container', state: 'open' },
    { part: 'calendar', prop: 'boxShadow', cell: 'shadow.date_picker_calendar', state: 'open', read: true },
    { part: 'month', prop: 'height', cell: 'control.date_picker_header_height', state: 'open' },
    { part: 'monthLabel', prop: 'type', cell: 'type.date_picker_month', state: 'open' },
    { part: 'monthLabel', prop: 'color', cell: 'color.date_picker_label', state: 'open' },
    { part: 'nextNav', prop: 'width', cell: 'control.date_picker_nav_size', state: 'open' },
    { part: 'navIcon', prop: 'fill', cell: 'color.date_picker_nav_icon', state: 'open' },
    { part: 'nextNav', prop: 'backgroundColor', cell: 'color.date_picker_container_hover', state: 'openNav', interaction: 'hover' },
    { part: 'year', prop: 'width', cell: 'control.date_picker_year_width', state: 'open' },
    { part: 'weekday', index: 0, prop: 'height', cell: 'control.date_picker_weekday_height', state: 'open' },
    { part: 'weekday', index: 0, prop: 'type', cell: 'type.date_picker_day', state: 'open' },
    { part: 'day', index: 0, prop: 'width', cell: 'control.date_picker_day_size', state: 'open' },
    { part: 'day', index: 0, prop: 'height', cell: 'control.date_picker_day_size', state: 'open' },
    { part: 'day', index: 0, prop: 'type', cell: 'type.date_picker_day', state: 'open' },
    { part: 'day', index: 0, prop: 'color', cell: 'color.date_picker_label', state: 'open' },
    { part: 'outside', index: 0, prop: 'color', cell: 'color.date_picker_day_label_outside', state: 'open' },
    { part: 'selected', index: 0, prop: 'backgroundColor', cell: 'color.date_picker_day_container_selected', state: 'open' },
    { part: 'selected', index: 0, prop: 'color', cell: 'color.date_picker_day_label_selected', state: 'open' },
    { part: 'selectedRing', prop: 'borderColor', cell: 'color.date_picker_day_focus_selected', state: 'open', read: true },
    { part: 'inRange', index: 0, prop: 'backgroundColor', cell: 'color.date_picker_day_container_range', state: 'openRange' },
    { part: 'inRange', index: 0, prop: 'color', cell: 'color.date_picker_label', state: 'openRange' },
    { part: 'hoverDay', prop: 'backgroundColor', cell: 'color.date_picker_container_hover', state: 'openDay', interaction: 'hover' },
    { part: 'hoverDay', prop: 'outlineColor', cell: 'color.date_picker_day_focus', state: 'openDay', interaction: 'focus', read: true },
    { part: 'dayContainer', prop: 'borderTopColor', cell: 'color.date_picker_calendar_container', state: 'open', read: true }
  ])
});
