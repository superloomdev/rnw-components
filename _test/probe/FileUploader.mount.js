// Info: Upstream mount for the FileUploader probe (Plan 0162 U3).
// upstream.FileUploader { labelTitle, labelDescription, buttonLabel,
// buttonKind, size, filenameStatus, disabled } (`FileUploader.js`, the
// legacy shape: `enable-enhanced-file-uploader` off). The file list is the
// component's own state, filled only by a pick, so the closed states draw
// the title, the description and the button; the list rows are measured
// through FileUploaderItem.

const BASE = { labelTitle: 'Upload files', labelDescription: 'Max file size is 500 MB. Only .jpg files are supported.', buttonLabel: 'Add file', buttonKind: 'primary', size: 'md', filenameStatus: 'edit' };

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': Object.assign({}, BASE),
    'sm': Object.assign({}, BASE, { size: 'sm' }),
    'lg': Object.assign({}, BASE, { size: 'lg' }),
    'tertiary': Object.assign({}, BASE, { buttonKind: 'tertiary' }),
    'disabled': Object.assign({}, BASE, { disabled: true, $interactions: [] })
  }),
  target: '.cds--btn',
  interactions: Object.freeze(['hover', 'focus']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--form-item' }),
    title: Object.freeze({ selector: '.cds--file--label' }),
    description: Object.freeze({ selector: '.cds--label-description' }),
    button: Object.freeze({ selector: '.cds--btn' }),
    container: Object.freeze({ selector: '.cds--file-container', optional: true })
  }),
  mount: function (React, upstream, props) {
    const own = Object.assign({}, props);
    delete own.$interactions;
    return React.createElement(upstream.FileUploader, own);
  },
  cells: Object.freeze([
    { part: 'title', prop: 'type', cell: 'type.file_uploader_title' },
    { part: 'title', prop: 'color', cell: 'color.file_uploader_title' },
    { part: 'title', prop: 'marginBottom', cell: 'control.file_uploader_title_gap' },
    { part: 'title', prop: 'color', cell: 'color.file_uploader_label_disabled', state: 'disabled' },
    { part: 'description', prop: 'type', cell: 'type.file_uploader_description' },
    { part: 'description', prop: 'color', cell: 'color.file_uploader_description' },
    { part: 'description', prop: 'color', cell: 'color.file_uploader_label_disabled', state: 'disabled' },
    { part: 'description', prop: 'marginBottom', cell: 'control.file_uploader_list_gap', read: true },
    { part: 'button', prop: 'height', cell: 'control.field_height' }
  ])
});
