// Info: Upstream mount for the FileUploaderSkeleton probe (Plan 0162 U3).
// upstream.FileUploaderSkeleton {} (`FileUploader.Skeleton.js:24-36`): a
// heading SkeletonText 100 wide, a 225 SkeletonText with the description
// class, and a ButtonSkeleton.

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': { $interactions: [] }
  }),
  target: '.cds--form-item',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--form-item' }),
    title: Object.freeze({ selector: '.cds--skeleton__heading' }),
    description: Object.freeze({ selector: '.cds--label-description' }),
    button: Object.freeze({ selector: '.cds--btn.cds--skeleton' })
  }),
  mount: function (React, upstream) {
    return React.createElement(upstream.FileUploaderSkeleton, {});
  },
  cells: Object.freeze([
    { part: 'title', prop: 'width', cell: 'control.file_uploader_skeleton_title_width' },
    { part: 'title', prop: 'backgroundColor', cell: 'color.skeleton_background' },
    { part: 'description', prop: 'width', cell: 'control.file_uploader_skeleton_description_width' },
    { part: 'description', prop: 'backgroundColor', cell: 'color.skeleton_background' },
    { part: 'button', prop: 'height', cell: 'size.size_large', read: true }
  ])
});
