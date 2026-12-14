// Info: Upstream mount for the FileUploaderDropContainer probe (Plan 0162
// U3). upstream.FileUploaderDropContainer { labelText, disabled }
// (`FileUploaderDropContainer.js`): a `.cds--file` wrapper around the
// dashed drop button, a hidden label and a hidden file input. The
// drag-over look (`--drag-over`) needs a real drag and is cited from
// `_file-uploader.scss`, not probed.

const BASE = { labelText: 'Drag and drop files here or click to upload' };

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': Object.assign({}, BASE),
    'disabled': Object.assign({}, BASE, { disabled: true, $interactions: [] })
  }),
  target: '.cds--file__drop-container',
  interactions: Object.freeze(['hover', 'focus']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--file' }),
    drop: Object.freeze({ selector: '.cds--file__drop-container' })
  }),
  mount: function (React, upstream, props) {
    const own = Object.assign({}, props);
    delete own.$interactions;
    return React.createElement(upstream.FileUploaderDropContainer, own);
  },
  cells: Object.freeze([
    { part: 'drop', prop: 'height', cell: 'control.file_uploader_drop_height' },
    { part: 'drop', prop: 'borderTopColor', cell: 'color.file_uploader_drop_outline' },
    { part: 'drop', prop: 'borderTopColor', cell: 'color.file_uploader_drop_outline_disabled', state: 'disabled' },
    { part: 'drop', prop: 'color', cell: 'color.file_uploader_drop_label' },
    { part: 'drop', prop: 'color', cell: 'color.text_disabled', state: 'disabled' },
    { part: 'drop', prop: 'type', cell: 'type.file_uploader_item' },
    { part: 'drop', prop: 'outlineColor', cell: 'color.file_uploader_drop_outline_active', interaction: 'hover', read: true },
    { part: 'drop', prop: 'outlineWidth', cell: 'control.file_uploader_drop_outline_width_active', interaction: 'focus' }
  ])
});
