// Info: Upstream mount for the StructuredListSkeleton probe (Plan 0162 U7):
// the Skeleton story at its 800 width (`StructuredList.stories.js` Skeleton
// decorator), five rows and one; head cells 8 %, 30 %, 15 % of the table
// (`_structured-list.scss:233-245`) holding a 75 % bar of 16
// (`:247-254`), body rows of empty cells.

const STATIC = Object.freeze({ $interactions: [] });

export default Object.freeze({
  bodyWidth: 800,
  states: Object.freeze({
    'default': Object.assign({}, STATIC),
    'one': Object.assign({ rowCount: 1 }, STATIC)
  }),
  target: '.cds--structured-list',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--structured-list' }),
    headRow: Object.freeze({ selector: '.cds--structured-list-row--header-row' }),
    headCells: Object.freeze({ selector: '.cds--structured-list-th', all: true }),
    bars: Object.freeze({ selector: '.cds--structured-list-th span', all: true }),
    rows: Object.freeze({ selector: '.cds--structured-list-tbody > .cds--structured-list-row', all: true }),
    cells: Object.freeze({ selector: '.cds--structured-list-td', all: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.StructuredListSkeleton, { rowCount: props.rowCount });
  },
  cells: Object.freeze([
    { part: 'bars', index: 0, prop: 'backgroundColor', cell: 'color.skeleton_container' },
    { part: 'bars', index: 0, prop: 'height', cell: 'control.structured_list_skeleton_bar_height' },
    { part: 'rows', index: 0, prop: 'borderTopColor', cell: 'color.structured_list_border' },
    { part: 'headCells', index: 0, prop: 'paddingTop', cell: 'control.structured_list_head_padding_top' }
  ])
});
