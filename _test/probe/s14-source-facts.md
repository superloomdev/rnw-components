# Slice 14 source facts (installed @carbon/react + @carbon/styles)

## Fact 1 - keys, focus, `short` (DatePicker.js / DatePickerInput.js; flatpickr dist)

- Open: flatpickr opens on the input's click / focus; `DatePicker.js:296-297` passes
  `clickOpens: !readOnly, noCalendar: readOnly` -> `readOnly` never opens.
- `handleInputFieldKeyDown` (`DatePicker.js:313-331`): `Escape` removes `.open` from the
  container (:316); forward `Tab` adds `.open` and focuses `.selected`, else `.today`, else the first
  `.flatpickr-day[tabindex]`, else the container (:317-325); Shift+Tab on the start input closes
  (:326-330).
- `handleCalendarKeyDown` (`DatePicker.js:332-348`): `Tab` past the last day refocuses the last
  input and closes; Shift+Tab refocuses the last-focused input.
- `handleKeyPress` (`DatePicker.js:355-357`): `Enter` + `closeOnSelect` + `datePickerType=="single"`
  closes the calendar.
- flatpickr core (`node_modules/flatpickr/dist/flatpickr.js:1689-1699`): `Enter` on the input calls
  `setDate` + `close` + blur when `allowInput`, else `self.open()` (:1697); ArrowUp/ArrowDown on the
  input apply `delta` -1/+1 to the year (:1750); `Escape` -> `focusAndClose` (:1714).
- `short`: `DatePicker.js:177` adds `cds--date-picker--short`; probe reads the short input 143.5
  wide vs 288 full (`control.date_picker_range_input_width`).
- `DatePickerInput.js:35,57`: a plain text field - `type:"text"`, `pattern \d{1,2}/\d{1,2}/\d{4}`,
  `placeholder`; no key handling of its own.

## Fact 2 - today + dayContainer rules (_flatpickr.scss)

- `.flatpickr-day.today` (`_flatpickr.scss:488-505`): `color: $link-primary`, `font-weight: 600`,
  and `::after` a 4px x 4px `background-color: $link-primary` mark, absolutely positioned
  `inset-block-end: 7px` under the label.
- `.flatpickr-day.today.selected` (`:510-516`): `focus-outline('outline')` and `::after {
  display: none }` - selection hides the today mark.
- `.dayContainer` (`:169-176`): `display:flex; flex-wrap:wrap; padding:0; block-size:246px;
  outline:0` - NO border rules on it. The file's only `#e6e6e6` `border-block-start` (`:191`) is on
  `.flatpickr-calendar.showTimeInput.hasTime .flatpickr-time` (the time panel), not the day grid.
  Upstream reads dayContainer `borderTopColor` #161616 = currentColor at width 0 - no rule needed.
- `.flatpickr-weekdays` (`:405-408`): `block-size: 40px` - the row is 40 while each
  `.flatpickr-weekday` element measures 18 (the probe MISMATCH against
  `control.date_picker_weekday_height` = 40).
