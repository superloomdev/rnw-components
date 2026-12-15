// Info: Shared upstream mount for the StructuredList probes (Plan 0162 U7).
// The list is a CSS table (`structured-list/_structured-list.scss:31-38`
// `display: table`, `inline-size: 100%`, auto layout): every column's width
// comes from every row's content, so each member is probed inside a whole
// list. Props follow our data shape: `columns` (head labels), `rows`
// (`{ id, cells }`, a cell a string or `{ text, noWrap }`), `selection`
// with `marker` 'check' (the Selection story: a hidden input and a trailing
// checkmark cell, `StructuredList.stories.js:174-193`) or 'radio' (a row's
// own `selection`: a leading radio icon cell, `StructuredList.js` Row,
// `StructuredList.featureflag.stories.js:90-102`), `isCondensed`, `isFlush`,
// `selectedInitialRow`.

export const BODY_WIDTH = 800;

export const COLUMNS = Object.freeze(['Service', 'Status', 'Description']);
export const ROWS = Object.freeze([
  Object.freeze({ id: 'row-0', cells: Object.freeze([Object.freeze({ text: 'API gateway', noWrap: true }), 'Online', 'Routes and secures application traffic across environments.']) }),
  Object.freeze({ id: 'row-1', cells: Object.freeze([Object.freeze({ text: 'Data warehouse', noWrap: true }), 'Maintenance', 'Scheduled maintenance begins Friday at 22:00 UTC.']) })
]);
// A description wider than the room the other columns leave: the table
// takes its second distribution (min-content to max-content)
export const LONG = 'Scheduled maintenance begins Friday at 22:00 UTC; traffic moves to the standby region in Dallas until every health check of the warehouse passes again.';
// Every line of `wraps` and `wrapsAll` ends more than 4 short of its room at the walks' rooms (262, 344), and the
// next word passes it by more than 4 (plan 0162 E18; `wip/0162-yoga/structured-list-text.py lines`)
export const WRAPPED = 'Maintenance work begins Thursday at 22:00 UTC; traffic moves over to the secondary region in London until every health check of the warehouse passes again.';
export const ROWS_LONG = Object.freeze([
  ROWS[0],
  Object.freeze({ id: 'row-1', cells: Object.freeze([Object.freeze({ text: 'Data warehouse', noWrap: true }), 'Maintenance', WRAPPED]) })
]);
export const ROWS_LONG_WRAP = Object.freeze([
  Object.freeze({ id: 'row-0', cells: Object.freeze(['API gateway', 'Online', 'Routes and secures application traffic across environments.']) }),
  Object.freeze({ id: 'row-1', cells: Object.freeze(['Data warehouse', 'Maintenance', WRAPPED]) })
]);
export const SELECTION_COLUMNS = Object.freeze(['Environment', 'Region', 'Purpose']);
export const SELECTION_ROWS = Object.freeze([
  Object.freeze({ id: 'row-0', cells: Object.freeze(['Production', 'Frankfurt', 'Runs customer-facing services']) }),
  Object.freeze({ id: 'row-1', cells: Object.freeze(['Staging', 'Dallas', 'Validates releases before deployment']) }),
  Object.freeze({ id: 'row-2', cells: Object.freeze(['Development', 'London', 'Supports feature development and integration']) }),
  Object.freeze({ id: 'row-3', cells: Object.freeze(['Disaster recovery', 'Sydney', 'Provides a standby recovery environment']) })
]);

const STATIC = Object.freeze({ $interactions: [] });

// The states every list probe shares, our props per state
export const LIST_STATES = Object.freeze({
  'default': Object.assign({ columns: COLUMNS, rows: ROWS }, STATIC),
  'condensed': Object.assign({ columns: COLUMNS, rows: ROWS, isCondensed: true }, STATIC),
  'flush': Object.assign({ columns: COLUMNS, rows: ROWS, isFlush: true }, STATIC),
  'wraps': Object.assign({ columns: COLUMNS, rows: ROWS_LONG }, STATIC),
  'wrapsAll': Object.assign({ columns: COLUMNS, rows: ROWS_LONG_WRAP }, STATIC),
  // One column wider than the cell's `max-inline-size: 36rem` (`:178`)
  'twoColumns': Object.assign({ columns: Object.freeze(['Service', 'Description']), rows: Object.freeze([Object.freeze({ id: 'row-0', cells: Object.freeze(['Data warehouse', LONG]) })]) }, STATIC),
  'selection': { columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true },
  'selectionFocus': { columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, $target: '.cds--structured-list-tbody .cds--structured-list-row:first-child .cds--structured-list-input', $interactions: ['focus'] },
  'selected': Object.assign({ columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, selectedInitialRow: 'row-2' }, STATIC),
  // Hover leaves a selected row as it is (`:95-101` `:not(--selected)`)
  'selectedHover': { columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, selectedInitialRow: 'row-2', $target: '.cds--structured-list-tbody .cds--structured-list-row:nth-child(3)', $interactions: ['hover'] },
  // The last row selected colors the body's closing rule (`:79-82`, `:115-119`)
  'selectedLast': Object.assign({ columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, selectedInitialRow: 'row-3' }, STATIC),
  'selectionCondensed': Object.assign({ columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, isCondensed: true, selectedInitialRow: 'row-2' }, STATIC),
  'selectionFlush': Object.assign({ columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, isFlush: true }, STATIC),
  'radio': { columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, marker: 'radio' },
  'radioSelected': Object.assign({ columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, marker: 'radio', selectedInitialRow: 'row-1' }, STATIC),
  // A row draws its focus ring only when the row itself has `selection`
  // (`StructuredList.js` Row `onFocus`): the radio form, never the check form
  'radioFocus': { columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, marker: 'radio', $target: '.cds--structured-list-tbody .cds--structured-list-row:first-child .cds--structured-list-input', $interactions: ['focus'] },
  'radioCondensed': Object.assign({ columns: SELECTION_COLUMNS, rows: SELECTION_ROWS, selection: true, marker: 'radio', isCondensed: true, selectedInitialRow: 'row-1' }, STATIC)
});

// Hover acts on a body row of a selection list only (`:95-112`)
export const TARGET = '.cds--structured-list-tbody .cds--structured-list-row:first-child';
export const INTERACTIONS = Object.freeze(['hover']);

export const LIST_PARTS = Object.freeze({
  root: Object.freeze({ selector: '.cds--structured-list' }),
  head: Object.freeze({ selector: '.cds--structured-list-thead' }),
  headRow: Object.freeze({ selector: '.cds--structured-list-row--header-row' }),
  headCells: Object.freeze({ selector: '.cds--structured-list-th', all: true }),
  body: Object.freeze({ selector: '.cds--structured-list-tbody' }),
  rows: Object.freeze({ selector: '.cds--structured-list-tbody > .cds--structured-list-row', all: true }),
  cells: Object.freeze({ selector: '.cds--structured-list-td', all: true }),
  inputs: Object.freeze({ selector: '.cds--structured-list-input', all: true, optional: true }),
  checks: Object.freeze({ selector: '.cds--structured-list-svg', all: true, optional: true }),
  checkPaths: Object.freeze({ selector: '.cds--structured-list-svg path', all: true, optional: true }),
  radios: Object.freeze({ selector: '.cds--structured-list__icon', all: true, optional: true }),
  radioPaths: Object.freeze({ selector: '.cds--structured-list__icon path', all: true, optional: true })
});


/********************************************************************
The upstream list for our props.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} props    - Our props (see the Info block)

@return {Object} - React element
*********************************************************************/
export function list (React, upstream, props) {

  const marker = props.selection === true ? (props.marker || 'check') : null;
  const radio = marker === 'radio';
  const head = React.createElement(upstream.StructuredListHead, null,
    React.createElement(upstream.StructuredListRow, { head: true, selection: radio },
      props.columns.map(function (label, index) {
        return React.createElement(upstream.StructuredListCell, { head: true, key: index }, label);
      })));
  const Check = upstream.icon('checkmark_filled');
  const body = React.createElement(upstream.StructuredListBody, null, props.rows.map(function (row) {
    const cells = row.cells.map(function (cell, index) {
      const text = typeof cell === 'string' ? cell : cell.text;
      return React.createElement(upstream.StructuredListCell, { key: index, noWrap: typeof cell === 'string' ? undefined : cell.noWrap === true }, text);
    });
    if (marker !== null) {
      // The story's shared `name="row-0"` would join every list on the
      // probe page into one radio group, unchecking the earlier lists' rows:
      // the default name is the input's own
      cells.push(React.createElement(upstream.StructuredListInput, { key: 'input', id: row.id, value: row.id, title: row.id, 'aria-label': row.id }));
    }
    if (marker === 'check') {
      cells.push(React.createElement(upstream.StructuredListCell, { key: 'check' },
        React.createElement(Check, { className: 'cds--structured-list-svg', 'aria-label': 'select an option' })));
    }
    return React.createElement(upstream.StructuredListRow, { key: row.id, id: row.id, selection: radio }, cells);
  }));
  return React.createElement(upstream.StructuredListWrapper, {
    'aria-label': props.selection === true ? 'Deployment environments' : 'Service status',
    isCondensed: props.isCondensed === true,
    isFlush: props.isFlush === true,
    selection: props.selection === true,
    selectedInitialRow: props.selectedInitialRow
  }, head, body);

}
