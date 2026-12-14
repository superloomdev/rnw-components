// Info: Upstream mount for the FileUploaderItem probe (Plan 0162 U3).
// upstream.FileUploaderItem { name, status, size, invalid, errorSubject,
// errorBody, disabled, iconDescription } (`FileUploaderItem.js`): a grid
// row of the file name and the state container holding Filename (a close
// button, a checkmark or an inline loader). A name short enough not to
// truncate keeps the Tooltip branch out (`isEllipsisApplied` false).

const BASE = { name: 'report.pdf', status: 'edit', iconDescription: 'Delete file' };
const STATIC = { $interactions: [] };

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': Object.assign({}, BASE),
    'md': Object.assign({}, BASE, { size: 'md' }),
    'sm': Object.assign({}, BASE, { size: 'sm' }),
    'complete': Object.assign({}, BASE, STATIC, { status: 'complete' }),
    'uploading': Object.assign({}, BASE, STATIC, { status: 'uploading' }),
    'invalid': Object.assign({}, BASE, { invalid: true, errorSubject: 'File size exceeds limit', errorBody: '500 MB max file size. Select a new file and try again.' }),
    'disabled': Object.assign({}, BASE, STATIC, { disabled: true })
  }),
  target: '.cds--file-close',
  interactions: Object.freeze(['hover', 'focus']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--file__selected-file' }),
    name: Object.freeze({ selector: '.cds--file-filename' }),
    state: Object.freeze({ selector: '.cds--file__state-container' }),
    close: Object.freeze({ selector: '.cds--file-close', optional: true }),
    closeIcon: Object.freeze({ selector: '.cds--file-close svg', optional: true }),
    complete: Object.freeze({ selector: '.cds--file-complete', optional: true }),
    loading: Object.freeze({ selector: '.cds--file-loading', optional: true }),
    invalidIcon: Object.freeze({ selector: '.cds--file-invalid', optional: true }),
    message: Object.freeze({ selector: '.cds--form-requirement', optional: true }),
    errorTitle: Object.freeze({ selector: '.cds--form-requirement__title', optional: true }),
    errorBody: Object.freeze({ selector: '.cds--form-requirement__supplement', optional: true })
  }),
  mount: function (React, upstream, props) {
    const own = Object.assign({}, props);
    delete own.$interactions;
    return React.createElement(upstream.FileUploaderItem, own);
  },
  cells: Object.freeze([
    { part: 'root', prop: 'backgroundColor', cell: 'color.file_uploader_item_container' },
    { part: 'root', prop: 'height', cell: 'size.size_large' },
    { part: 'root', prop: 'height', cell: 'control.field_height', state: 'md' },
    { part: 'root', prop: 'height', cell: 'size.size_small', state: 'sm' },
    { part: 'root', prop: 'maxWidth', cell: 'control.file_uploader_item_max_width' },
    { part: 'name', prop: 'type', cell: 'type.file_uploader_item' },
    { part: 'name', prop: 'color', cell: 'color.file_uploader_item_label' },
    { part: 'name', prop: 'marginLeft', cell: 'control.file_uploader_item_padding_start' },
    { part: 'name', prop: 'color', cell: 'color.text_disabled', state: 'disabled' },
    { part: 'close', prop: 'width', cell: 'control.file_uploader_close_size' },
    { part: 'closeIcon', prop: 'fill', cell: 'color.file_uploader_close_icon' },
    { part: 'closeIcon', prop: 'fill', cell: 'color.file_uploader_close_icon_disabled', state: 'disabled' },
    { part: 'complete', prop: 'fill', cell: 'color.file_uploader_complete_icon', state: 'complete' },
    { part: 'invalidIcon', prop: 'fill', cell: 'color.file_uploader_invalid_icon', state: 'invalid' },
    { part: 'invalidIcon', prop: 'marginRight', cell: 'control.file_uploader_invalid_icon_gap', state: 'invalid', read: true },
    { part: 'root', prop: 'outlineColor', cell: 'color.file_uploader_item_outline_invalid', state: 'invalid' },
    { part: 'root', prop: 'outlineWidth', cell: 'control.file_uploader_item_outline_width', state: 'invalid' },
    { part: 'errorTitle', prop: 'type', cell: 'type.file_uploader_error_title', state: 'invalid' },
    { part: 'errorTitle', prop: 'color', cell: 'color.file_uploader_error_title', state: 'invalid' },
    { part: 'errorBody', prop: 'type', cell: 'type.file_uploader_error_body', state: 'invalid' },
    { part: 'errorBody', prop: 'color', cell: 'color.file_uploader_error_body', state: 'invalid' },
    { part: 'message', prop: 'borderTopColor', cell: 'color.border_subtle_01', state: 'invalid', read: true },
    { part: 'state', prop: 'paddingRight', cell: 'control.file_uploader_item_row_gap', read: true }
  ])
});
