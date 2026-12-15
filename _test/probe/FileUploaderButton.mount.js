// Info: Upstream mount for the FileUploaderButton probe (Plan 0162 U3).
// upstream.FileUploaderButton { labelText, buttonKind, size, disabled }
// (`FileUploaderButton.js`): a Button-classed `<button>` beside a hidden
// label and file input.

const BASE = { labelText: 'Add file', buttonKind: 'primary', size: 'md' };

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': Object.assign({}, BASE),
    'sm': Object.assign({}, BASE, { size: 'sm' }),
    'lg': Object.assign({}, BASE, { size: 'lg' }),
    'secondary': Object.assign({}, BASE, { buttonKind: 'secondary' }),
    'tertiary': Object.assign({}, BASE, { buttonKind: 'tertiary' }),
    'ghost': Object.assign({}, BASE, { buttonKind: 'ghost' }),
    'disabled': Object.assign({}, BASE, { disabled: true, $interactions: [] })
  }),
  target: '.cds--btn',
  interactions: Object.freeze(['hover', 'focus']),
  parts: Object.freeze({
    button: Object.freeze({ selector: '.cds--btn' })
  }),
  mount: function (React, upstream, props) {
    const own = Object.assign({}, props);
    delete own.$interactions;
    return React.createElement(upstream.FileUploaderButton, own);
  },
  cells: Object.freeze([
    { part: 'button', prop: 'height', cell: 'control.field_height' },
    { part: 'button', prop: 'height', cell: 'size.size_small', state: 'sm' },
    { part: 'button', prop: 'height', cell: 'size.size_large', state: 'lg' }
  ])
});
