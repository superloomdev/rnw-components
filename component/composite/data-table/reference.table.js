// Info: Table measurement reference, shared by the data table's members.
// Upstream draws a CSS table (`data-table/_data-table.scss:126-130`) in its
// container: the mount composes the pieces the DataTable render prop
// composes in its stories, from our data (`referenceProps.table` for a
// member: `columns`, `rows` `{ id, cells, isSelected, isExpanded,
// expansion }`, `expandable` with `expandToggle`, `size`,
// `useZebraStyles`, `isSortable` with `sort` `{ index, direction }`,
// `title`, `description`). Its collapsed borders give each row's box half
// of the rule on either side; ours draws each rule inside its row, so a
// row and a cell agree within half a pixel and the closing rule is the
// perceptual gate's. A member's reference mounts the same table its states
// draw. A row's and a cell's height are left out (`except`): upstream's
// row box leaves out the first row's rule above (sm: its row 32 holds
// 1 + 7 + 18 + 6, ours 33 holds the rule below too); the rows' `y` and
// the table's height are compared.

export const PARTS = Object.freeze({
  container: Object.freeze({ upstream: '.cds--data-table-container', ours: '[data-part="container"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingTop'] }),
  header: Object.freeze({ upstream: '.cds--data-table-header', optional: true, ours: '[data-part="header"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight'] }),
  title: Object.freeze({ upstream: '.cds--data-table-header__title', optional: true, ours: '[data-part="title"] [dir="auto"]', measure: 'text' }),
  description: Object.freeze({ upstream: '.cds--data-table-header__description', optional: true, ours: '[data-part="description"]', measure: 'text' }),
  table: Object.freeze({ upstream: 'table.cds--data-table', ours: '[data-part="table"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  headRow: Object.freeze({ upstream: '.cds--data-table thead > tr', ours: '[data-part="headRow"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  headers: Object.freeze({ upstream: '.cds--data-table thead th:not(.cds--table-expand)', all: true, ours: '[data-part="headCell"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  headerLabels: Object.freeze({ upstream: '.cds--data-table thead .cds--table-header-label', all: true, ours: '[data-part="headerLabel"] [dir="auto"]', measure: 'text' }),
  sorts: Object.freeze({ upstream: '.cds--data-table thead .cds--table-sort', all: true, optional: true, ours: '[data-part="sort"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'paddingLeft'] }),
  sortIcons: Object.freeze({ upstream: '.cds--data-table thead .cds--table-sort--active .cds--table-sort__icon', all: true, optional: true, ours: '[data-part="sortIcon"] svg', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  rows: Object.freeze({ upstream: '.cds--data-table tbody > tr:not([data-child-row])', all: true, ours: '[data-part="rowGroup"] > [data-part="row"]', measure: 'box', compare: ['x', 'y', 'width', 'backgroundColor'], except: ['height'] }),
  cells: Object.freeze({ upstream: '.cds--data-table tbody > tr:not([data-child-row]) > td:not(.cds--table-expand)', all: true, ours: '[data-part="cell"]', measure: 'box', compare: ['x', 'y', 'width', 'paddingLeft', 'paddingRight', 'borderBottomColor'], except: ['height'] }),
  labels: Object.freeze({ upstream: '.cds--data-table tbody > tr:not([data-child-row]) > td:not(.cds--table-expand)', all: true, ours: '[data-part="cell"] [data-part="label"]', measure: 'text' }),
  expandHeaders: Object.freeze({ upstream: '.cds--data-table thead th.cds--table-expand', all: true, optional: true, ours: '[data-part="expandHeader"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingLeft'] }),
  expandCells: Object.freeze({ upstream: '.cds--data-table tbody td.cds--table-expand', all: true, optional: true, ours: '[data-part="expandCell"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingLeft'] }),
  expandIcons: Object.freeze({ upstream: '.cds--data-table .cds--table-expand__svg', all: true, optional: true, ours: '[data-part="expandIcon"] svg', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  childCells: Object.freeze({ upstream: '.cds--data-table tbody > tr[data-child-row] > td', all: true, optional: true, ours: '[data-part="childCell"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingLeft', 'backgroundColor', 'borderBottomColor'] }),
  childLabels: Object.freeze({ upstream: '.cds--data-table .cds--child-row-inner-container', all: true, optional: true, ours: '[data-part="childCell"] [data-part="label"]', measure: 'text' })
});


/********************************************************************
The parts a member's states draw.

@param {Array} names - Part names

@return {Object} - The parts
*********************************************************************/
export function partsOf (names) {

  const picked = {};
  for (const name of names) {
    picked[name] = PARTS[name];
  }
  return Object.freeze(picked);

}

export const TARGETS = Object.freeze({
  firstRow: Object.freeze({ interactions: Object.freeze(['hover']), name: 'firstRow', ours: '[data-part="rowGroup"] > [data-part="row"]:first-child', upstream: '.cds--data-table tbody > tr:first-child' }),
  firstSort: Object.freeze({ interactions: Object.freeze(['hover', 'focus']), name: 'firstSort', ours: '[data-part="sort"]', upstream: '.cds--data-table thead th:first-child .cds--table-sort' }),
  firstExpand: Object.freeze({ interactions: Object.freeze(['focus']), name: 'firstExpand', ours: '[data-part="rowGroup"] [data-part="expandButton"]', upstream: '.cds--data-table tbody .cds--table-expand__button' }),
  childRow: Object.freeze({ interactions: Object.freeze(['hover']), name: 'childRow', ours: '[data-part="childRow"]', upstream: '.cds--data-table tbody > tr[data-child-row]' })
});


/********************************************************************
A target for some states.

@param {String} name   - A TARGETS name
@param {Array}  states - The states it acts in

@return {Object} - The target
*********************************************************************/
export function target (name, states) {

  return Object.freeze(Object.assign({}, TARGETS[name], { states: Object.freeze(states) }));

}


/********************************************************************
The upstream table for our table data.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} table    - The table data (see the Info block)

@return {Object} - React element
*********************************************************************/
export function mountTable (React, upstream, table) {

  const noop = function () {};
  const columns = Array.isArray(table.columns) ? table.columns : [];
  const rows = Array.isArray(table.rows) ? table.rows : [];
  const sortable = table.isSortable === true;
  const sort = table.sort || null;

  // The head row: the expand column, then the headers
  const headCells = [];
  if (table.expandable === true) {
    headCells.push(React.createElement(upstream.TableExpandHeader, table.expandToggle === true
      ? { key: 'expand', 'aria-label': 'Expand all rows', enableToggle: true, isExpanded: table.expandedAll === true, onExpand: noop }
      : { key: 'expand' }));
  }
  columns.forEach(function (label, index) {
    const isSortHeader = sort !== null && sort.index === index;
    headCells.push(React.createElement(upstream.TableHeader, sortable
      ? { key: index, isSortable: true, isSortHeader: isSortHeader, sortDirection: isSortHeader ? sort.direction : 'NONE', onClick: noop }
      : { key: index }, label));
  });

  // The body rows; an expanded row's child row after it
  const bodyRows = [];
  rows.forEach(function (row) {
    const cells = row.cells.map(function (text, index) {
      return React.createElement(upstream.TableCell, { key: index }, text);
    });
    if (typeof row.isExpanded !== 'boolean') {
      bodyRows.push(React.createElement(upstream.TableRow, { key: row.id, isSelected: row.isSelected === true }, cells));
      return;
    }
    bodyRows.push(React.createElement(upstream.TableExpandRow, { key: row.id, 'aria-label': 'Expand row', isExpanded: row.isExpanded, isSelected: row.isSelected === true, onExpand: noop }, cells));
    if (row.isExpanded && typeof row.expansion === 'string') {
      bodyRows.push(React.createElement(upstream.TableExpandedRow, { key: row.id + '-expanded', colSpan: columns.length + 1 }, row.expansion));
    }
  });
  const element = columns.length < 1 && rows.length < 1 ? null : React.createElement(upstream.Table, {
    key: 'table',
    'aria-label': table.title ? undefined : 'Load balancers',
    isSortable: sortable,
    size: table.size,
    useZebraStyles: table.useZebraStyles === true
  },
  headCells.length < 1 ? null : React.createElement(upstream.TableHead, { key: 'head' }, React.createElement(upstream.TableRow, null, headCells)),
  React.createElement(upstream.TableBody, { key: 'body' }, bodyRows));
  return React.createElement(upstream.TableContainer, { title: table.title, description: table.description }, element);

}

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([target('firstRow', ['default', 'zebra'])]),
  // Taller than the measurement grid's 160 pitch: the body declares its
  // height so the cell spans its rows
  body: Object.freeze({ width: 800, height: 270, stage: true }),
  mount: function (React, upstream, props) {
    return mountTable(React, upstream, props);
  },
  parts: partsOf(['container', 'table', 'headRow', 'headers', 'headerLabels', 'sorts', 'rows', 'cells', 'labels'])
});
