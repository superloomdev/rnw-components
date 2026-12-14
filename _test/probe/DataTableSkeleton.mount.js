// Info: Upstream mount for the DataTableSkeleton probe (Plan 0162 U9): the
// skeleton (`DataTableSkeleton.tsx`, `skeleton/_data-table-skeleton.scss`)
// with its header and toolbar placeholders and five rows of five columns,
// with head labels, bare (no header, no toolbar), zebra, one row of three
// columns, small.

const STATIC = Object.freeze({ $interactions: [] });
const HEADERS = Object.freeze([{ header: 'Name' }, { header: 'Port' }, { header: 'Status' }]);

export default Object.freeze({
  bodyWidth: 800,
  states: Object.freeze({
    'default': Object.assign({}, STATIC),
    'headers': Object.assign({ columnCount: 3, headers: HEADERS }, STATIC),
    'bare': Object.assign({ showHeader: false, showToolbar: false }, STATIC),
    'zebra': Object.assign({ zebra: true, showHeader: false, showToolbar: false }, STATIC),
    'one': Object.assign({ rowCount: 1, columnCount: 3, showHeader: false, showToolbar: false }, STATIC),
    'sm': Object.assign({ size: 'sm', showHeader: false, showToolbar: false }, STATIC)
  }),
  target: '.cds--data-table',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    container: Object.freeze({ selector: '.cds--data-table-container' }),
    header: Object.freeze({ selector: '.cds--data-table-header', optional: true }),
    title: Object.freeze({ selector: '.cds--data-table-header__title', optional: true }),
    description: Object.freeze({ selector: '.cds--data-table-header__description', optional: true }),
    toolbar: Object.freeze({ selector: '.cds--table-toolbar', optional: true }),
    toolbarContent: Object.freeze({ selector: '.cds--toolbar-content', optional: true }),
    toolbarButton: Object.freeze({ selector: '.cds--toolbar-content .cds--skeleton', optional: true }),
    table: Object.freeze({ selector: 'table.cds--data-table' }),
    headRow: Object.freeze({ selector: '.cds--data-table thead > tr' }),
    headers: Object.freeze({ selector: '.cds--data-table thead th', all: true }),
    headBars: Object.freeze({ selector: '.cds--data-table thead th span', all: true, optional: true }),
    headerLabels: Object.freeze({ selector: '.cds--data-table thead .cds--table-header-label', all: true, optional: true }),
    rows: Object.freeze({ selector: '.cds--data-table tbody > tr', all: true }),
    cells: Object.freeze({ selector: '.cds--data-table tbody td', all: true }),
    bars: Object.freeze({ selector: '.cds--data-table tbody td span', all: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.DataTableSkeleton, {
      headers: props.headers,
      rowCount: props.rowCount,
      columnCount: props.columnCount,
      showHeader: props.showHeader,
      showToolbar: props.showToolbar,
      zebra: props.zebra,
      size: props.size
    });
  },
  cells: Object.freeze([
    { part: 'bars', index: 0, prop: 'backgroundColor', cell: 'color.skeleton_container' },
    { part: 'bars', index: 0, prop: 'width', cell: 'control.data_table_skeleton_bar_width' },
    { part: 'bars', index: 0, prop: 'height', cell: 'control.data_table_skeleton_bar_height' },
    { part: 'headBars', index: 0, prop: 'backgroundColor', cell: 'color.data_table_skeleton_head_bar' },
    { part: 'headers', index: 0, prop: 'paddingLeft', cell: 'control.data_table_cell_padding_inline' },
    { part: 'headers', index: 0, prop: 'backgroundColor', cell: 'color.data_table_head_container' },
    { part: 'cells', index: 0, prop: 'borderBottomColor', cell: 'color.data_table_border' },
    { part: 'rows', index: 0, prop: 'height', cell: 'size.size_large' },
    { part: 'title', prop: 'width', cell: 'control.data_table_skeleton_title_width' },
    { part: 'title', prop: 'height', cell: 'control.data_table_skeleton_title_height' },
    { part: 'title', prop: 'backgroundColor', cell: 'color.skeleton_container' },
    { part: 'description', prop: 'width', cell: 'control.data_table_skeleton_description_width' },
    { part: 'description', prop: 'height', cell: 'control.data_table_skeleton_bar_height' },
    { part: 'description', prop: 'marginTop', cell: 'control.data_table_skeleton_description_gap' },
    { part: 'toolbarButton', prop: 'width', cell: 'control.data_table_skeleton_button_width', read: true },
    { part: 'header', prop: 'paddingTop', cell: 'control.data_table_header_padding_top' },
    { part: 'rows', index: 1, prop: 'backgroundColor', cell: 'color.data_table_zebra_container', state: 'zebra' },
    { part: 'rows', index: 0, prop: 'height', cell: 'size.size_small', state: 'sm' }
  ])
});
