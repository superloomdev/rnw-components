// Info: Shared upstream mount for the DataTable probes (Plan 0162 U9). The
// table is a CSS table (`data-table/_data-table.scss:126-130`
// `border-collapse: collapse`, `inline-size: 100%`, auto layout) inside a
// horizontal scroller (`:38-41` `.cds--data-table-content` `overflow-x:
// auto`): every column's width comes from every row's content, so each
// member is probed inside a whole table. The mount composes the pieces the
// DataTable render prop composes in its stories (`DataTable.stories.js`
// Default, `dynamic-content`, `expansion`, `selection`, `batch-actions`,
// `toolbar`), driven by our data shape: `headers` (`{ key, header }`),
// `rows` (`{ id, <key>: value }`), `size`, `useZebraStyles`,
// `isSortable` with `sort` (`{ key, direction }`, the rows sorted as the
// DataTable sorts them), `title` / `description` (TableContainer), a
// `selected` row (`isSelected`), `expand` ('rows': an expand column with a
// blank head cell, 'toggle': the head's expand-all button) with the
// `expanded` row ids, `selection` ('checkbox' with TableSelectAll, or
// 'radio') with the `checked` ids, and a `toolbar` (`{ batch, search,
// menu, button, size }`).

export const BODY_WIDTH = 800;

export const HEADERS = Object.freeze([
  Object.freeze({ key: 'name', header: 'Name' }),
  Object.freeze({ key: 'protocol', header: 'Protocol' }),
  Object.freeze({ key: 'port', header: 'Port' })
]);
// One word per cell: no cell wraps at the walks' rooms (262, 344), where
// the columns' min-content sum still fits
export const ROWS = Object.freeze([
  Object.freeze({ id: 'row-0', name: 'Gateway', protocol: 'HTTPS', port: '443' }),
  Object.freeze({ id: 'row-1', name: 'Balancer', protocol: 'HTTP', port: '80' }),
  Object.freeze({ id: 'row-2', name: 'Proxy', protocol: 'TCP', port: '8080' })
]);
export const TITLE = 'Load balancers';
export const DESCRIPTION = 'Traffic routing for every region';
// Wider than 80ch: the description's window cap draws (`:109-121`)
export const DESCRIPTION_LONG = 'Every load balancer routes incoming traffic between the application servers of its region and moves sessions to a standby region whenever a health check fails.';
export const EXPANDED_TEXT = 'Routes traffic to three servers';

const STATIC = Object.freeze({ $interactions: [] });
const BASE = Object.freeze({ headers: HEADERS, rows: ROWS });

function state (props, interaction) {

  return Object.assign({}, BASE, interaction === undefined ? STATIC : interaction, props);

}

export const FIRST_ROW = '.cds--data-table tbody > tr:first-child';
export const FIRST_SORT = '.cds--data-table thead th:first-child .cds--table-sort';

// The states every table probe shares, our props per state
export const TABLE_STATES = Object.freeze({
  'default': state({}),
  'hover': state({}, { $target: FIRST_ROW, $interactions: ['hover'] }),
  'xs': state({ size: 'xs' }),
  'sm': state({ size: 'sm' }),
  'md': state({ size: 'md' }),
  'xl': state({ size: 'xl' }),
  'zebra': state({ useZebraStyles: true }),
  'zebraHover': state({ useZebraStyles: true }, { $target: '.cds--data-table tbody > tr:nth-child(2)', $interactions: ['hover'] }),
  'selected': state({ selected: 'row-1' }),
  'selectedHover': state({ selected: 'row-1' }, { $target: '.cds--data-table tbody > tr:nth-child(2)', $interactions: ['hover'] }),
  'selectedFirst': state({ selected: 'row-0' }),
  'selectedLast': state({ selected: 'row-2' }),
  'sortable': state({ isSortable: true }),
  'sortHover': state({ isSortable: true }, { $target: FIRST_SORT, $interactions: ['hover'] }),
  'sortFocus': state({ isSortable: true }, { $target: FIRST_SORT, $interactions: ['focus'] }),
  'sortAscending': state({ isSortable: true, sort: { key: 'name', direction: 'ASC' } }),
  'sortDescending': state({ isSortable: true, sort: { key: 'name', direction: 'DESC' } }),
  'sortableSm': state({ isSortable: true, size: 'sm' }),
  'sortableXl': state({ isSortable: true, size: 'xl', sort: { key: 'name', direction: 'ASC' } }),
  'titled': state({ title: TITLE, description: DESCRIPTION }),
  'titleOnly': state({ title: TITLE }),
  'longDescription': state({ title: TITLE, description: DESCRIPTION_LONG }),
  'expandable': state({ expand: 'rows', expanded: [] }),
  'expanded': state({ expand: 'rows', expanded: ['row-1'] }),
  'expandedHover': state({ expand: 'rows', expanded: ['row-1'] }, { $target: '.cds--data-table tbody > tr.cds--parent-row:nth-child(3)', $interactions: ['hover'] }),
  'expandedFirst': state({ expand: 'rows', expanded: ['row-0'] }),
  'expandToggle': state({ expand: 'toggle', expanded: [] }),
  'expandToggleAll': state({ expand: 'toggle', expanded: ['row-0', 'row-1', 'row-2'] }),
  'expandFocus': state({ expand: 'rows', expanded: [] }, { $target: '.cds--data-table tbody > tr:first-child .cds--table-expand__button', $interactions: ['focus'] }),
  'expandXs': state({ expand: 'rows', expanded: ['row-1'], size: 'xs' }),
  'expandSm': state({ expand: 'rows', expanded: ['row-1'], size: 'sm' }),
  'expandMd': state({ expand: 'rows', expanded: ['row-1'], size: 'md' }),
  'expandXl': state({ expand: 'rows', expanded: ['row-1'], size: 'xl' }),
  'expandSelected': state({ expand: 'rows', expanded: ['row-1'], selected: 'row-1' }),
  'selection': state({ selection: 'checkbox', checked: [] }),
  'selectionSome': state({ selection: 'checkbox', checked: ['row-1'] }),
  'selectionAll': state({ selection: 'checkbox', checked: ['row-0', 'row-1', 'row-2'] }),
  'selectionHover': state({ selection: 'checkbox', checked: [] }, { $target: FIRST_ROW, $interactions: ['hover'] }),
  'selectionSm': state({ selection: 'checkbox', checked: ['row-1'], size: 'sm' }),
  'selectionXs': state({ selection: 'checkbox', checked: ['row-1'], size: 'xs' }),
  'selectionMd': state({ selection: 'checkbox', checked: ['row-1'], size: 'md' }),
  'selectionXl': state({ selection: 'checkbox', checked: ['row-1'], size: 'xl' }),
  'selectionExpand': state({ selection: 'checkbox', checked: ['row-1'], expand: 'rows', expanded: ['row-1'] }),
  'radio': state({ selection: 'radio', checked: [] }),
  'radioChecked': state({ selection: 'radio', checked: ['row-1'] }),
  'radioXl': state({ selection: 'radio', checked: ['row-1'], size: 'xl' }),
  'toolbar': state({ toolbar: { search: 'persistent', menu: true, button: 'Add new' } }),
  'toolbarExpandable': state({ toolbar: { search: 'expandable', menu: true, button: 'Add new' } }),
  'toolbarExpanded': state({ toolbar: { search: 'expandable', expanded: true, menu: true, button: 'Add new' } }),
  'toolbarSm': state({ toolbar: { search: 'persistent', menu: true, button: 'Add new', size: 'sm' } }),
  'toolbarActionHover': state({ toolbar: { search: 'persistent', menu: true, button: 'Add new' } }, { $target: '.cds--table-toolbar .cds--toolbar-action.cds--overflow-menu', $interactions: ['hover'] }),
  'toolbarActionFocus': state({ toolbar: { search: 'persistent', menu: true, button: 'Add new' } }, { $target: '.cds--table-toolbar .cds--toolbar-action.cds--overflow-menu', $interactions: ['focus'] }),
  'toolbarMenuOpen': state({ toolbar: { search: 'persistent', menu: true, button: 'Add new' } }, { $target: '.cds--table-toolbar .cds--toolbar-action.cds--overflow-menu', $interactions: ['open'] }),
  'toolbarSearchHover': state({ toolbar: { search: 'expandable', menu: true, button: 'Add new' } }, { $target: '.cds--toolbar-search-container-expandable', $interactions: ['hover'] }),
  'batch': state({ selection: 'checkbox', checked: ['row-0', 'row-1'], toolbar: { batch: true, search: 'persistent', menu: true, button: 'Add new' } }),
  'batchOne': state({ selection: 'checkbox', checked: ['row-1'], toolbar: { batch: true, search: 'persistent', menu: true, button: 'Add new' } }),
  'batchSelectAll': state({ selection: 'checkbox', checked: ['row-0', 'row-1'], toolbar: { batch: true, selectAll: true, search: 'persistent', menu: true, button: 'Add new' } }),
  'batchSm': state({ selection: 'checkbox', checked: ['row-0', 'row-1'], toolbar: { batch: true, search: 'persistent', menu: true, button: 'Add new', size: 'sm' } }),
  'batchActionHover': state({ selection: 'checkbox', checked: ['row-0', 'row-1'], toolbar: { batch: true, search: 'persistent', menu: true, button: 'Add new' } }, { $target: '.cds--action-list .cds--btn:first-child', $interactions: ['hover'] }),
  'batchCancelHover': state({ selection: 'checkbox', checked: ['row-0', 'row-1'], toolbar: { batch: true, search: 'persistent', menu: true, button: 'Add new' } }, { $target: '.cds--batch-summary__cancel', $interactions: ['hover'] }),
  'batchActionFocus': state({ selection: 'checkbox', checked: ['row-0', 'row-1'], toolbar: { batch: true, search: 'persistent', menu: true, button: 'Add new' } }, { $target: '.cds--action-list .cds--btn:first-child', $interactions: ['focus'] })
});

export const TABLE_PARTS = Object.freeze({
  container: Object.freeze({ selector: '.cds--data-table-container' }),
  header: Object.freeze({ selector: '.cds--data-table-header', optional: true }),
  title: Object.freeze({ selector: '.cds--data-table-header__title', optional: true }),
  description: Object.freeze({ selector: '.cds--data-table-header__description', optional: true }),
  content: Object.freeze({ selector: '.cds--data-table-content' }),
  table: Object.freeze({ selector: 'table.cds--data-table' }),
  head: Object.freeze({ selector: '.cds--data-table thead' }),
  headRow: Object.freeze({ selector: '.cds--data-table thead > tr' }),
  headers: Object.freeze({ selector: '.cds--data-table thead th', all: true }),
  headerLabels: Object.freeze({ selector: '.cds--data-table thead .cds--table-header-label', all: true }),
  sorts: Object.freeze({ selector: '.cds--data-table thead .cds--table-sort', all: true, optional: true }),
  sortIcons: Object.freeze({ selector: '.cds--data-table thead .cds--table-sort__icon', all: true, optional: true }),
  sortIconsUnsorted: Object.freeze({ selector: '.cds--data-table thead .cds--table-sort__icon-unsorted', all: true, optional: true }),
  body: Object.freeze({ selector: '.cds--data-table tbody' }),
  rows: Object.freeze({ selector: '.cds--data-table tbody > tr', all: true }),
  cells: Object.freeze({ selector: '.cds--data-table tbody > tr > td', all: true }),
  expandHeaders: Object.freeze({ selector: '.cds--data-table thead th.cds--table-expand', all: true, optional: true }),
  expandCells: Object.freeze({ selector: '.cds--data-table tbody td.cds--table-expand', all: true, optional: true }),
  expandButtons: Object.freeze({ selector: '.cds--data-table .cds--table-expand__button', all: true, optional: true }),
  expandIcons: Object.freeze({ selector: '.cds--data-table .cds--table-expand__svg', all: true, optional: true }),
  childRows: Object.freeze({ selector: '.cds--data-table tbody > tr[data-child-row]', all: true, optional: true }),
  childCells: Object.freeze({ selector: '.cds--data-table tbody > tr[data-child-row] > td', all: true, optional: true }),
  childInners: Object.freeze({ selector: '.cds--data-table .cds--child-row-inner-container', all: true, optional: true }),
  checkboxCells: Object.freeze({ selector: '.cds--data-table .cds--table-column-checkbox', all: true, optional: true }),
  checkboxLabels: Object.freeze({ selector: '.cds--data-table .cds--table-column-checkbox .cds--checkbox-label', all: true, optional: true }),
  checkboxBoxes: Object.freeze({ selector: '.cds--data-table .cds--table-column-checkbox .cds--checkbox-label', pseudo: '::before', all: true, optional: true }),
  radioAppearances: Object.freeze({ selector: '.cds--data-table .cds--table-column-radio .cds--radio-button__appearance', all: true, optional: true }),
  toolbar: Object.freeze({ selector: '.cds--table-toolbar', optional: true }),
  toolbarContent: Object.freeze({ selector: '.cds--table-toolbar .cds--toolbar-content', optional: true }),
  toolbarSearch: Object.freeze({ selector: '.cds--table-toolbar .cds--search', optional: true }),
  toolbarSearchInput: Object.freeze({ selector: '.cds--table-toolbar .cds--search-input', optional: true }),
  toolbarSearchIcon: Object.freeze({ selector: '.cds--table-toolbar .cds--search-magnifier', optional: true }),
  toolbarActions: Object.freeze({ selector: '.cds--table-toolbar .cds--toolbar-action', all: true, optional: true }),
  toolbarActionIcons: Object.freeze({ selector: '.cds--table-toolbar .cds--toolbar-action svg', all: true, optional: true }),
  toolbarButton: Object.freeze({ selector: '.cds--table-toolbar .cds--toolbar-content > .cds--btn', optional: true }),
  toolbarMenu: Object.freeze({ selector: '.cds--toolbar-action__menu', optional: true }),
  toolbarMenuItems: Object.freeze({ selector: '.cds--toolbar-action__menu .cds--overflow-menu-options__btn', all: true, optional: true }),
  batch: Object.freeze({ selector: '.cds--batch-actions', optional: true }),
  batchSummary: Object.freeze({ selector: '.cds--batch-summary', optional: true }),
  batchLabel: Object.freeze({ selector: '.cds--batch-summary__para', optional: true }),
  batchDivider: Object.freeze({ selector: '.cds--batch-summary__divider', optional: true }),
  batchSelectAll: Object.freeze({ selector: '.cds--batch-summary > .cds--btn', optional: true }),
  actionList: Object.freeze({ selector: '.cds--action-list', optional: true }),
  actions: Object.freeze({ selector: '.cds--action-list > .cds--btn', all: true, optional: true }),
  actionIcons: Object.freeze({ selector: '.cds--action-list > .cds--btn .cds--btn__icon', all: true, optional: true }),
  cancel: Object.freeze({ selector: '.cds--batch-summary__cancel', optional: true }),
  cancelRule: Object.freeze({ selector: '.cds--batch-summary__cancel', pseudo: '::before', optional: true })
});


/********************************************************************
The rows in the order the DataTable draws them for a sort
(`state/sorting.js`: ascending compares the cells' strings, descending
reverses it).

@param {Array}  rows - The rows
@param {Object} sort - { key, direction } or undefined

@return {Array} - The rows in order
*********************************************************************/
function sorted (rows, sort) {

  if (!sort || sort.direction === 'NONE') {
    return rows;
  }
  const out = rows.slice().sort(function (a, b) {
    return String(a[sort.key]).localeCompare(String(b[sort.key]), 'en', { numeric: true });
  });
  return sort.direction === 'DESC' ? out.reverse() : out;

}


/********************************************************************
The upstream toolbar for our `toolbar` props.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} props    - Our props

@return {Object} - React element
*********************************************************************/
function toolbar (React, upstream, props) {

  const bar = props.toolbar;
  const noop = function () {};
  const count = Array.isArray(props.checked) ? props.checked.length : 0;
  const batch = bar.batch === true ? React.createElement(upstream.TableBatchActions, {
    key: 'batch',
    onCancel: noop,
    onSelectAll: bar.selectAll === true ? noop : undefined,
    shouldShowBatchActions: true,
    totalCount: props.rows.length,
    totalSelected: count
  },
  React.createElement(upstream.TableBatchAction, { key: 'delete', renderIcon: upstream.icon('trash'), iconDescription: 'Delete', onClick: noop }, 'Delete'),
  React.createElement(upstream.TableBatchAction, { key: 'save', renderIcon: upstream.icon('save'), iconDescription: 'Save', onClick: noop }, 'Save'),
  React.createElement(upstream.TableBatchAction, { key: 'download', renderIcon: upstream.icon('download'), iconDescription: 'Download', onClick: noop }, 'Download')) : null;
  const search = bar.search ? React.createElement(upstream.TableToolbarSearch, {
    key: 'search',
    persistent: bar.search === 'persistent',
    defaultExpanded: bar.expanded === true,
    tabIndex: bar.batch === true ? -1 : 0,
    onChange: noop
  }) : null;
  const menu = bar.menu === true ? React.createElement(upstream.TableToolbarMenu, { key: 'menu', tabIndex: bar.batch === true ? -1 : 0 },
    React.createElement(upstream.TableToolbarAction, { key: 'a', onClick: noop }, 'Export'),
    React.createElement(upstream.TableToolbarAction, { key: 'b', onClick: noop }, 'Archive'),
    React.createElement(upstream.TableToolbarAction, { key: 'c', onClick: noop }, 'Refresh')) : null;
  const button = typeof bar.button === 'string' ? React.createElement(upstream.Button, { key: 'button', kind: 'primary', tabIndex: bar.batch === true ? -1 : 0, onClick: noop }, bar.button) : null;
  return React.createElement(upstream.TableToolbar, { key: 'toolbar', 'aria-label': 'data table toolbar', size: bar.size },
    batch,
    React.createElement(upstream.TableToolbarContent, { key: 'content', 'aria-hidden': bar.batch === true }, search, menu, button));

}


/********************************************************************
The upstream table for our props.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} props    - Our props (see the Info block)

@return {Object} - React element
*********************************************************************/
export function table (React, upstream, props) {

  const noop = function () {};
  const headers = props.headers;
  const rows = sorted(props.rows, props.sort);
  const expand = props.expand === 'rows' || props.expand === 'toggle' ? props.expand : null;
  const expanded = Array.isArray(props.expanded) ? props.expanded : [];
  const selection = props.selection === 'checkbox' || props.selection === 'radio' ? props.selection : null;
  const checked = Array.isArray(props.checked) ? props.checked : [];
  const sortable = props.isSortable === true;
  const span = headers.length + (expand === null ? 0 : 1) + (selection === null ? 0 : 1);

  // The head row: the expand column, the selection column, the headers
  const headCells = [];
  if (expand !== null) {
    headCells.push(React.createElement(upstream.TableExpandHeader, expand === 'toggle' ? {
      key: 'expand',
      'aria-label': 'expand all rows',
      enableToggle: true,
      isExpanded: expanded.length === rows.length,
      onExpand: noop
    } : { key: 'expand', 'aria-label': 'expand rows' }));
  }
  if (selection === 'checkbox') {
    headCells.push(React.createElement(upstream.TableSelectAll, {
      key: 'select',
      id: 'select-all',
      name: 'select-all',
      checked: checked.length === rows.length,
      indeterminate: checked.length > 0 && checked.length < rows.length,
      onSelect: noop
    }));
  }
  if (selection === 'radio') {
    headCells.push(React.createElement(upstream.TableHeader, { key: 'select' }));
  }
  headers.forEach(function (header) {
    const isSortHeader = Boolean(props.sort) && props.sort.key === header.key;
    headCells.push(React.createElement(upstream.TableHeader, sortable ? {
      key: header.key,
      isSortable: true,
      isSortHeader: isSortHeader,
      sortDirection: isSortHeader ? props.sort.direction : 'NONE',
      onClick: noop
    } : { key: header.key }, header.header));
  });

  // The body rows: each with its expand and selection cells; an expanded
  // row's child row follows it
  const bodyRows = [];
  rows.forEach(function (row) {
    const cells = [];
    if (selection !== null) {
      cells.push(React.createElement(upstream.TableSelectRow, {
        key: 'select',
        id: 'select-' + row.id,
        name: selection === 'radio' ? 'select-radio' : 'select-' + row.id,
        'aria-label': 'Select ' + row.name,
        checked: checked.indexOf(row.id) !== -1,
        radio: selection === 'radio',
        onSelect: noop
      }));
    }
    headers.forEach(function (header) {
      cells.push(React.createElement(upstream.TableCell, { key: header.key }, row[header.key]));
    });
    const isSelected = props.selected === row.id || (selection !== null && checked.indexOf(row.id) !== -1);
    if (expand === null) {
      bodyRows.push(React.createElement(upstream.TableRow, { key: row.id, isSelected: isSelected }, cells));
      return;
    }
    const isExpanded = expanded.indexOf(row.id) !== -1;
    bodyRows.push(React.createElement(upstream.TableExpandRow, {
      key: row.id,
      'aria-label': 'expand row',
      isExpanded: isExpanded,
      isSelected: isSelected,
      onExpand: noop
    }, cells));
    if (isExpanded) {
      bodyRows.push(React.createElement(upstream.TableExpandedRow, { key: row.id + '-expanded', colSpan: span },
        React.createElement('p', null, EXPANDED_TEXT)));
    }
  });

  const tableElement = React.createElement(upstream.Table, {
    key: 'table',
    'aria-label': props.title ? undefined : 'Load balancers',
    size: props.size,
    useZebraStyles: props.useZebraStyles === true,
    isSortable: sortable
  },
  React.createElement(upstream.TableHead, null, React.createElement(upstream.TableRow, null, headCells)),
  React.createElement(upstream.TableBody, null, bodyRows));
  return React.createElement(upstream.TableContainer, { title: props.title, description: props.description },
    props.toolbar ? toolbar(React, upstream, props) : null,
    tableElement);

}
