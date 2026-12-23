// Info: The contexts the data table's members share. Module-level so every
// factory shares one React context instance each. The table context
// carries the table's form (size, zebra, sortable, the expand and
// selection columns) and its columns (each cell's measure, the widths the
// table shares out); the section context whether a row stands in the head
// or the body; the body context the row under the pointer (a parent row
// and its child row share it); the row context what a row's cells draw
// (its fill's labels, its rules, whether it is expanded); the cell
// context a cell's column and its neighbours (after the expand cell, after
// the expand and selection cells); the toolbar context the toolbar's size
// and whether its batch bar shows.

let tableContext = null;
let sectionContext = null;
let bodyContext = null;
let rowContext = null;
let cellContext = null;
let toolbarContext = null;


export function createTableContext (ctx) {

  // Create the table context one time for each load
  if (tableContext === null) {
    tableContext = ctx.React.createContext(null);
  }

  // Return the shared table context
  return tableContext;

}


export function createSectionContext (ctx) {

  // Create the section context one time for each load
  if (sectionContext === null) {
    sectionContext = ctx.React.createContext(null);
  }

  // Return the shared section context
  return sectionContext;

}


export function createBodyContext (ctx) {

  // Create the body context one time, with no hovered row
  if (bodyContext === null) {
    bodyContext = ctx.React.createContext(Object.freeze({ hovered: null, setHovered: null }));
  }

  // Return the shared body context
  return bodyContext;

}


export function createRowContext (ctx) {

  // Create the row context one time, with a plain row
  if (rowContext === null) {
    rowContext = ctx.React.createContext(Object.freeze({ active: false, bottom: null, expanded: false, head: false, top: null }));
  }

  // Return the shared row context
  return rowContext;

}


export function createCellContext (ctx) {

  // Create the cell context one time, with the first column
  if (cellContext === null) {
    cellContext = ctx.React.createContext(Object.freeze({ afterExpand: false, column: 0, followsSelection: false, span: false }));
  }

  // Return the shared cell context
  return cellContext;

}


export function createToolbarContext (ctx) {

  // Create the toolbar context one time, with the large size
  if (toolbarContext === null) {
    toolbarContext = ctx.React.createContext(Object.freeze({ batch: false, given: null, size: 'lg' }));
  }

  // Return the shared toolbar context
  return toolbarContext;

}
