// Info: Table measurement reference, shared by the data table's members.
// Upstream draws a CSS table (`data-table/_data-table.scss:126-130`) in its
// container: the mount composes the pieces the DataTable render prop
// composes in its stories, from our data (`referenceProps.table` for a
// member: `columns`, `rows` `{ id, cells, isSelected, isExpanded,
// expansion }`, `expandable` with `expandToggle`, `size`,
// `useZebraStyles`, `isSortable` with `sort` `{ index, direction }`,
// `title`, `description`, `selection` `checkbox` or `radio` with the
// selected rows checked, `toolbar` as TableToolbar's props). Its collapsed borders give each row's box half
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
  headers: Object.freeze({ upstream: '.cds--data-table thead th:not(.cds--table-expand):not(.cds--table-column-checkbox)', all: true, ours: '[data-part="headCell"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  headerLabels: Object.freeze({ upstream: '.cds--data-table thead .cds--table-header-label', all: true, ours: '[data-part="headerLabel"] [dir="auto"]', measure: 'text' }),
  sorts: Object.freeze({ upstream: '.cds--data-table thead .cds--table-sort', all: true, optional: true, ours: '[data-part="sort"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'paddingLeft'] }),
  sortIcons: Object.freeze({ upstream: '.cds--data-table thead .cds--table-sort--active .cds--table-sort__icon', all: true, optional: true, ours: '[data-part="sortIcon"] svg', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  rows: Object.freeze({ upstream: '.cds--data-table tbody > tr:not([data-child-row])', all: true, ours: '[data-part="rowGroup"] > [data-part="row"]', measure: 'box', compare: ['x', 'y', 'width', 'backgroundColor'], except: ['height'] }),
  cells: Object.freeze({ upstream: '.cds--data-table tbody > tr:not([data-child-row]) > td:not(.cds--table-expand):not(.cds--table-column-checkbox)', all: true, ours: '[data-part="cell"]', measure: 'box', compare: ['x', 'y', 'width', 'paddingLeft', 'paddingRight', 'borderBottomColor'], except: ['height'] }),
  labels: Object.freeze({ upstream: '.cds--data-table tbody > tr:not([data-child-row]) > td:not(.cds--table-expand):not(.cds--table-column-checkbox)', all: true, ours: '[data-part="cell"] [data-part="label"]', measure: 'text' }),
  expandHeaders: Object.freeze({ upstream: '.cds--data-table thead th.cds--table-expand', all: true, optional: true, ours: '[data-part="expandHeader"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingLeft'] }),
  expandCells: Object.freeze({ upstream: '.cds--data-table tbody td.cds--table-expand', all: true, optional: true, ours: '[data-part="expandCell"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingLeft'] }),
  expandIcons: Object.freeze({ upstream: '.cds--data-table .cds--table-expand__svg', all: true, optional: true, ours: '[data-part="expandIcon"] svg', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  childCells: Object.freeze({ upstream: '.cds--data-table tbody > tr[data-child-row] > td', all: true, optional: true, ours: '[data-part="childCell"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingLeft', 'backgroundColor', 'borderBottomColor'] }),
  selectAll: Object.freeze({ upstream: '.cds--data-table thead th.cds--table-column-checkbox', all: true, optional: true, ours: '[data-part="selectAll"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'paddingLeft', 'paddingRight'] }),
  selectCells: Object.freeze({ upstream: '.cds--data-table tbody td.cds--table-column-checkbox', all: true, optional: true, ours: '[data-part="selectCell"]', measure: 'box', compare: ['x', 'y', 'width', 'paddingLeft', 'paddingRight', 'borderBottomColor'], except: ['height'] }),
  checkboxes: Object.freeze({ upstream: '.cds--data-table .cds--table-column-checkbox:not(.cds--table-column-radio) .cds--checkbox-label', pseudo: '::before', all: true, optional: true, ours: '[data-part="checkboxBox"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  radios: Object.freeze({ upstream: '.cds--data-table .cds--table-column-radio .cds--radio-button__appearance', all: true, optional: true, ours: '[data-part="radioRing"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  toolbar: Object.freeze({ upstream: '.cds--table-toolbar', optional: true, ours: '[data-part="toolbar"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  toolbarContent: Object.freeze({ upstream: '.cds--table-toolbar:not(:has(.cds--batch-actions--active)) .cds--toolbar-content', optional: true, ours: '[data-part="toolbarContent"]:not([aria-hidden="true"])', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  toolbarSearch: Object.freeze({ upstream: '.cds--table-toolbar:not(:has(.cds--batch-actions--active)) .cds--search', optional: true, ours: '[data-part="toolbarSearch"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  toolbarMenu: Object.freeze({ upstream: '.cds--table-toolbar:not(:has(.cds--batch-actions--active)) button.cds--toolbar-action', optional: true, ours: '[data-part="toolbarContent"] [data-testid="icon-button-face"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  toolbarMenuIcon: Object.freeze({ upstream: '.cds--table-toolbar:not(:has(.cds--batch-actions--active)) button.cds--toolbar-action svg', optional: true, ours: '[data-part="toolbarContent"] [data-testid="icon-button-face"] svg', measure: 'box', compare: ['x', 'y', 'width', 'height', 'fill'] }),
  toolbarMenuPanel: Object.freeze({ upstream: '.cds--toolbar-action__menu', optional: true, ours: '[role="menu"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  toolbarMenuItems: Object.freeze({ upstream: '.cds--toolbar-action__menu .cds--overflow-menu-options__btn', all: true, optional: true, ours: '[role="menu"] [role="menuitem"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  toolbarButton: Object.freeze({ upstream: '.cds--table-toolbar:not(:has(.cds--batch-actions--active)) .cds--toolbar-content > .cds--btn', optional: true, ours: '[data-part="toolbarContent"] > :last-child', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  batch: Object.freeze({ upstream: '.cds--batch-actions--active', optional: true, ours: '[data-part="batch"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  batchSummary: Object.freeze({ upstream: '.cds--batch-actions--active .cds--batch-summary', optional: true, ours: '[data-part="batchSummary"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingLeft', 'backgroundColor'] }),
  batchLabel: Object.freeze({ upstream: '.cds--batch-actions--active .cds--batch-summary__para > span', optional: true, ours: '[data-part="batchLabel"]', measure: 'text' }),
  batchSelectAll: Object.freeze({ upstream: '.cds--batch-actions--active .cds--batch-summary > .cds--btn', optional: true, ours: '[data-part="batchSelectAll"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  actionList: Object.freeze({ upstream: '.cds--batch-actions--active .cds--action-list', optional: true, ours: '[data-part="actionList"]', measure: 'box', compare: ['x', 'y', 'width', 'height'] }),
  actions: Object.freeze({ upstream: '.cds--batch-actions--active .cds--action-list > .cds--btn:not(.cds--batch-summary__cancel)', all: true, optional: true, ours: '[data-part="actionList"] [data-part="action"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor', 'paddingLeft', 'paddingRight'] }),
  actionIcons: Object.freeze({ upstream: '.cds--batch-actions--active .cds--action-list > .cds--btn .cds--btn__icon', all: true, optional: true, ours: '[data-part="actionIcon"] svg', measure: 'box', compare: ['x', 'y', 'width', 'height', 'fill'] }),
  cancel: Object.freeze({ upstream: '.cds--batch-actions--active .cds--batch-summary__cancel', optional: true, ours: '[data-part="cancel"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  cancelRule: Object.freeze({ upstream: '.cds--batch-actions--active .cds--batch-summary__cancel', pseudo: '::before', optional: true, ours: '[data-part="cancelRule"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'backgroundColor'] }),
  childLabels: Object.freeze({ upstream: '.cds--data-table .cds--child-row-inner-container', all: true, optional: true, ours: '[data-part="childCell"] [data-part="label"]', measure: 'text' })
});


// The open toolbar menu's states re-press the trigger when an interaction
// or a later cell's open panel closed theirs (the menu closes on focus
// leaving it), as OverflowMenu's reference does
export const MENU_TRIGGER = Object.freeze({ upstream: '.cds--table-toolbar button.cds--toolbar-action', ours: '[data-part="toolbarContent"] [role="button"][aria-haspopup="true"]' });


/********************************************************************
The reopen rule of the states that hold the toolbar menu open.

@param {Array} states - The states

@return {Object} - The reopen rule
*********************************************************************/
export function menuReopen (states) {

  // Return the rule that opens the menu again for these states
  return Object.freeze({
    states: Object.freeze(states),
    when: Object.freeze({ upstream: '.cds--toolbar-action__menu', ours: '[role="menu"]' }),
    upstream: MENU_TRIGGER.upstream,
    ours: MENU_TRIGGER.ours
  });

}


/********************************************************************
The parts a member's states draw.

@param {Array} names - Part names

@return {Object} - The parts
*********************************************************************/
export function partsOf (names) {

  // Collect the named parts
  const picked = {};

  // Copy each part from the shared list
  for (const name of names) {
    picked[name] = PARTS[name];
  }

  // Return the frozen parts
  return Object.freeze(picked);

}

export const TARGETS = Object.freeze({
  firstRow: Object.freeze({ interactions: Object.freeze(['hover']), name: 'firstRow', ours: '[data-part="rowGroup"] > [data-part="row"]:first-child', upstream: '.cds--data-table tbody > tr:first-child' }),
  firstSort: Object.freeze({ interactions: Object.freeze(['hover', 'focus']), name: 'firstSort', ours: '[data-part="sort"]', upstream: '.cds--data-table thead th:first-child .cds--table-sort' }),
  firstExpand: Object.freeze({ interactions: Object.freeze(['focus']), name: 'firstExpand', ours: '[data-part="rowGroup"] [data-part="expandButton"]', upstream: '.cds--data-table tbody .cds--table-expand__button' }),
  firstSelect: Object.freeze({ interactions: Object.freeze(['hover', 'focus']), name: 'firstSelect', ours: '[data-part="rowGroup"] > [data-part="row"]:first-child [data-part="selectCell"] [role="checkbox"]', upstream: '.cds--data-table tbody > tr:first-child .cds--table-column-checkbox .cds--checkbox-label' }),
  firstAction: Object.freeze({ interactions: Object.freeze(['hover', 'focus']), name: 'firstAction', ours: '[data-part="actionList"] [data-part="action"]', upstream: '.cds--action-list > .cds--btn:first-child' }),
  lastAction: Object.freeze({ interactions: Object.freeze(['hover']), name: 'lastAction', ours: '[data-part="actionList"] > :nth-child(3) [data-part="action"]', upstream: '.cds--action-list > .cds--btn:nth-child(3)' }),
  cancel: Object.freeze({ interactions: Object.freeze(['hover']), name: 'cancel', ours: '[data-part="cancel"]', upstream: '.cds--batch-summary__cancel' }),
  toolbarMenu: Object.freeze({ interactions: Object.freeze(['hover', 'focus']), name: 'toolbarMenu', ours: '[data-part="toolbarContent"] [role="button"][aria-haspopup="true"]', upstream: '.cds--table-toolbar button.cds--toolbar-action' }),
  searchTrigger: Object.freeze({ interactions: Object.freeze(['hover']), name: 'searchTrigger', ours: '[data-part="toolbarSearchTrigger"]', upstream: '.cds--toolbar-search-container-expandable' }),
  childRow: Object.freeze({ interactions: Object.freeze(['hover']), name: 'childRow', ours: '[data-part="childRow"]', upstream: '.cds--data-table tbody > tr[data-child-row]' })
});


/********************************************************************
A target for some states.

@param {String} name   - A TARGETS name
@param {Array}  states - The states it acts in

@return {Object} - The target
*********************************************************************/
export function target (name, states) {

  // Return the target with its states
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

  // Read the columns, the rows and the sort
  const noop = function () {};
  const columns = Array.isArray(table.columns) ? table.columns : [];
  const rows = Array.isArray(table.rows) ? table.rows : [];
  const sortable = table.isSortable === true;
  const sort = table.sort || null;

  // The head row: the expand column, then the headers
  const headCells = [];

  // Add the header of the expand column
  if (table.expandable === true) {
    headCells.push(React.createElement(upstream.TableExpandHeader, table.expandToggle === true
      ? { key: 'expand', 'aria-label': 'Expand all rows', enableToggle: true, isExpanded: table.expandedAll === true, onExpand: noop }
      : { key: 'expand' }));
  }

  // Read the kind of the selection and count the selected rows
  const selection = table.selection === 'checkbox' || table.selection === 'radio' ? table.selection : null;
  const checked = rows.filter(function (row) {
    // Keep only the selected rows
    return row.isSelected === true;
  }).length;

  // Add the control that selects each row
  if (selection === 'checkbox') {
    headCells.push(React.createElement(upstream.TableSelectAll, {
      key: 'select',
      id: 'select-all',
      name: 'select-all',
      checked: checked > 0 && checked === rows.length,
      indeterminate: checked > 0 && checked < rows.length,
      onSelect: noop
    }));
  }

  // Add the empty header of the radio column
  if (selection === 'radio') {
    headCells.push(React.createElement(upstream.TableHeader, { key: 'select' }));
  }

  // Add one header for each column
  columns.forEach(function (label, index) {
    // Read if this column has the sort
    const isSortHeader = sort !== null && sort.index === index;
    headCells.push(React.createElement(upstream.TableHeader, sortable
      ? { key: index, isSortable: true, isSortHeader: isSortHeader, sortDirection: isSortHeader ? sort.direction : 'NONE', onClick: noop }
      : { key: index }, label));
  });

  // The body rows; an expanded row's child row after it
  const bodyRows = [];
  rows.forEach(function (row) {
    // A radio keeps its own default name: a shared one joins every
    // reference cell's radios into one group
    const select = selection === null ? [] : [React.createElement(upstream.TableSelectRow, {
      key: 'select',
      id: 'select-' + row.id,
      name: selection === 'radio' ? undefined : 'select-' + row.id,
      'aria-label': 'Select row',
      checked: row.isSelected === true,
      radio: selection === 'radio',
      onSelect: noop
    })];
    const cells = select.concat(row.cells.map(function (text, index) {
      // Return the cell of this text
      return React.createElement(upstream.TableCell, { key: index }, text);
    }));

    // Add a plain row when the row cannot expand
    if (typeof row.isExpanded !== 'boolean') {
      bodyRows.push(React.createElement(upstream.TableRow, { key: row.id, isSelected: row.isSelected === true }, cells));
      return;
    }

    // Add the row that expands
    bodyRows.push(React.createElement(upstream.TableExpandRow, { key: row.id, 'aria-label': 'Expand row', isExpanded: row.isExpanded, isSelected: row.isSelected === true, onExpand: noop }, cells));

    // Add the content row of an open row
    if (row.isExpanded && typeof row.expansion === 'string') {
      bodyRows.push(React.createElement(upstream.TableExpandedRow, { key: row.id + '-expanded', colSpan: columns.length + 1 + (selection === null ? 0 : 1) }, row.expansion));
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
  const container = React.createElement(upstream.TableContainer, { title: table.title, description: table.description },
    table.toolbar ? mountToolbar(React, upstream, table.toolbar) : null, element);
  // The toolbar menu's panel mounts inside the cell, not on the page body
  return React.createElement('div', { 'data-floating-menu-container': true, style: { position: 'relative' } }, container);

}


/********************************************************************
The upstream toolbar for our toolbar data (TableToolbar's props: `size`,
`batch` `{ totalSelected, totalCount, selectAll, actions }`, `content`
`{ search, searchExpanded, menu, menuOpen, button }`).

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} bar      - The toolbar data

@return {Object} - React element
*********************************************************************/
function mountToolbar (React, upstream, bar) {

  // Read the batch bar and the content of the toolbar
  const noop = function () {};
  const batch = bar.batch || null;
  const content = bar.content || {};
  const hidden = batch !== null;
  const batchElement = batch === null ? null : React.createElement(upstream.TableBatchActions, {
    key: 'batch',
    onCancel: noop,
    onSelectAll: batch.selectAll === true ? noop : undefined,
    shouldShowBatchActions: true,
    totalCount: batch.totalCount,
    totalSelected: batch.totalSelected
  }, (batch.actions || []).map(function (action, index) {
    // Return the upstream action with its icon
    return React.createElement(upstream.TableBatchAction, { key: index, renderIcon: upstream.icon(action.icon), iconDescription: action.label, onClick: noop }, action.label);
  }));
  const search = content.search ? React.createElement(upstream.TableToolbarSearch, {
    key: 'search',
    persistent: content.search === 'persistent',
    defaultExpanded: content.searchExpanded === true,
    tabIndex: hidden ? -1 : 0,
    onChange: noop
  }) : null;
  const menu = Array.isArray(content.menu) ? React.createElement(upstream.TableToolbarMenu, Object.assign({ key: 'menu', tabIndex: hidden ? -1 : 0 }, content.menuOpen === true ? { open: true } : {}),
    content.menu.map(function (label, index) {
      // Return the upstream menu action
      return React.createElement(upstream.TableToolbarAction, { key: index, onClick: noop }, label);
    })) : null;
  const button = typeof content.button === 'string' ? React.createElement(upstream.Button, { key: 'button', kind: 'primary', tabIndex: hidden ? -1 : 0, onClick: noop }, content.button) : null;

  // Return the upstream toolbar with the batch bar and the content
  return React.createElement(upstream.TableToolbar, { key: 'toolbar', 'aria-label': 'data table toolbar', size: bar.size },
    batchElement,
    React.createElement(upstream.TableToolbarContent, { key: 'content', 'aria-hidden': hidden }, search, menu, button));

}

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([target('firstRow', ['default', 'zebra'])]),
  // Taller than the measurement grid's 160 pitch: the body declares its
  // height so the cell spans its rows
  body: Object.freeze({ width: 800, height: 270, stage: true }),
  mount: function (React, upstream, props) {

    // Return the upstream table of this state
    return mountTable(React, upstream, props);
  },
  parts: partsOf(['container', 'table', 'headRow', 'headers', 'headerLabels', 'sorts', 'rows', 'cells', 'labels'])
});
