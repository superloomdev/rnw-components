// Info: Upstream mount for the Filename probe (Plan 0162 U3).
// upstream.Filename { name, status, invalid, disabled, iconDescription }
// (`Filename.js`): a close button (`edit`, with the warning glyph before
// it when invalid), a checkmark (`complete`) or a small inline loader
// (`uploading`). Every upstream rule for these parts is scoped under
// `.cds--file__state-container` (`_file-uploader.scss`), the span both
// upstream parents wrap Filename in, so the mount wraps it the same way:
// unwrapped, the browser's default button is what draws.

const BASE = { name: 'report.pdf', status: 'edit', iconDescription: 'Delete file' };
const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': Object.assign({}, BASE),
    'invalid': Object.assign({}, BASE, { invalid: true }),
    'disabled': Object.assign({}, BASE, STATIC, { disabled: true }),
    'complete': Object.assign({}, BASE, STATIC, { status: 'complete' }),
    'uploading': Object.assign({}, BASE, STATIC, { status: 'uploading' })
  }),
  target: '.cds--file-close',
  interactions: Object.freeze(['hover', 'focus']),
  parts: Object.freeze({
    state: Object.freeze({ selector: '.cds--file__state-container' }),
    close: Object.freeze({ selector: '.cds--file-close', optional: true }),
    closeIcon: Object.freeze({ selector: '.cds--file-close svg', optional: true }),
    complete: Object.freeze({ selector: '.cds--file-complete', optional: true }),
    loading: Object.freeze({ selector: '.cds--file-loading', optional: true }),
    invalidIcon: Object.freeze({ selector: '.cds--file-invalid', optional: true })
  }),
  mount: function (React, upstream, props) {
    const own = Object.assign({}, props);
    delete own.$interactions;
    return React.createElement('span', { className: 'cds--file__state-container' },
      React.createElement(upstream.Filename, own));
  },
  cells: Object.freeze([
    { part: 'close', prop: 'width', cell: 'control.file_uploader_close_size' },
    { part: 'close', prop: 'height', cell: 'control.file_uploader_close_size' },
    { part: 'closeIcon', prop: 'fill', cell: 'color.file_uploader_close_icon' },
    { part: 'closeIcon', prop: 'fill', cell: 'color.file_uploader_close_icon_disabled', state: 'disabled' },
    { part: 'closeIcon', prop: 'width', cell: 'control.field_icon_size' },
    { part: 'invalidIcon', prop: 'fill', cell: 'color.file_uploader_invalid_icon', state: 'invalid' },
    { part: 'invalidIcon', prop: 'width', cell: 'control.field_icon_size', state: 'invalid' },
    { part: 'complete', prop: 'fill', cell: 'color.file_uploader_complete_icon', state: 'complete' },
    { part: 'loading', prop: 'width', cell: 'control.loading_size_small', state: 'uploading', read: true },
    { part: 'close', prop: 'outlineColor', cell: 'color.focus', interaction: 'focus', read: true }
  ])
});
