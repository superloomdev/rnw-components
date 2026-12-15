// Info: Upstream mount for the DatePickerSkeleton probe (recipes/m6-s14.md):
// upstream.DatePickerSkeleton { range, hideLabel } (`DatePicker.Skeleton.js:20-50`).

const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': Object.assign({}, STATIC),
    'range': Object.assign({ range: true }, STATIC),
    'hideLabel': Object.assign({ hideLabel: true }, STATIC)
  }),
  target: '.cds--date-picker.cds--skeleton',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--date-picker.cds--skeleton' }),
    container: Object.freeze({ selector: '.cds--date-picker-container', all: true }),
    label: Object.freeze({ selector: '.cds--date-picker-container .cds--label', all: true, optional: true }),
    input: Object.freeze({ selector: '.cds--date-picker__input.cds--skeleton', all: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.DatePickerSkeleton, { hideLabel: props.hideLabel === true, range: props.range === true });
  },
  cells: Object.freeze([
    { part: 'label', index: 0, prop: 'width', cell: 'control.field_skeleton_label_width' },
    { part: 'label', index: 0, prop: 'height', cell: 'control.field_skeleton_label_height' },
    { part: 'input', index: 0, prop: 'height', cell: 'control.field_height' },
    { part: 'input', index: 0, prop: 'backgroundColor', cell: 'color.skeleton_background' },
    { part: 'input', index: 0, prop: 'width', cell: 'control.date_picker_range_input_width', state: 'range', read: true }
  ])
});
