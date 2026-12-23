// Info: DataTableSkeleton measurement reference. Upstream draws its
// container with the header's and the toolbar's placeholders and a table
// of bars (`DataTableSkeleton.js`, `skeleton/_data-table-skeleton.scss`)
// from the same props. Collapsed borders give a row's box half of the rule
// on either side; ours draws the rule inside the row.

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  // Taller than the measurement grid's 160 pitch: the body declares its
  // height so the cell spans its rows
  body: Object.freeze({ width: 800, height: 440, stage: true }),
  mount: function (React, upstream, props) {

    // Return the upstream skeleton with the same counts and flags
    return React.createElement(upstream.DataTableSkeleton, {
      columnCount: props.columnCount,
      headers: props.headers,
      rowCount: props.rowCount,
      showHeader: props.showHeader,
      showToolbar: props.showToolbar,
      size: props.size,
      zebra: props.zebra
    });
  },
  parts: Object.freeze({
    container: Object.freeze({ upstream: '.cds--data-table-container', ours: '[data-part="container"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingTop'] }),
    header: Object.freeze({ upstream: '.cds--data-table-header', optional: true, ours: '[data-part="header"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    title: Object.freeze({ upstream: '.cds--data-table-header__title', optional: true, ours: '[data-part="header"] > *:first-child', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    description: Object.freeze({ upstream: '.cds--data-table-header__description', optional: true, ours: '[data-part="header"] > *:nth-child(2) > *', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    toolbar: Object.freeze({ upstream: '.cds--table-toolbar', optional: true, ours: '[data-part="toolbar"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    toolbarButton: Object.freeze({ upstream: '.cds--toolbar-content .cds--skeleton', optional: true, ours: '[data-part="toolbar"] > *', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    table: Object.freeze({ upstream: 'table.cds--data-table', ours: '[data-part="table"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
    headers: Object.freeze({ upstream: '.cds--data-table thead th', all: true, ours: '[data-part="headCell"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'paddingLeft'] }),
    headBars: Object.freeze({ upstream: '.cds--data-table thead th span', all: true, optional: true, ours: '[data-part="headBar"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    headerLabels: Object.freeze({ upstream: '.cds--data-table thead .cds--table-header-label', all: true, optional: true, ours: '[role="columnheader"] [data-part="label"]', measure: 'text' }),
    rows: Object.freeze({ upstream: '.cds--data-table tbody > tr', all: true, ours: '[data-part="rowGroup"] > [data-part="row"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
    bars: Object.freeze({ upstream: '.cds--data-table tbody td span', all: true, ours: '[data-part="cell"] > *', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] })
  })
});
