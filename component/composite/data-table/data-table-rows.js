// Info: How a body row looks, shared by TableRow and TableExpandRow
// (`data-table/_data-table.scss:157-168,255-265,406-445,539-615`,
// `expandable/_data-table-expandable.scss:26-28,103-197`). Each cell
// draws the row's rules, as each `td` draws its borders: a rule below in
// `color.data_table_border`, and on the first row a rule above in the
// body's fill (`:255-265` `border-block-start: 1px solid $layer`, which
// the row before covers on every other row: collapsed borders let the
// upper cell's win). Under the pointer the row and its rule take
// `color.data_table_row_container_hover` and its labels
// `color.data_table_cell_label_hover`; selected, the row takes
// `color.data_table_row_container_selected` and its rule
// `color.data_table_row_border_selected` (the last row's its fill, the
// first row's top `color.data_table_row_border_selected_first`); selected
// under the pointer the row keeps the hover fill (`:157-161` outranks
// `:609-614`) and its rule `color.data_table_row_border_selected_hover`.
// Zebra, every second row and its rule take
// `color.data_table_zebra_container` and the others' rule the body's
// fill. An expandable table's first row and an expanded row draw their
// rules in `color.data_table_expand_border`.


/********************************************************************
The fill, the rules and the labels of a body row.

@param {Object} options - { zebra, index, first, last, hovered, selected,
                          expandable, expanded }

@return {Object} - { fill, top, bottom, active }: color leaves or null
*********************************************************************/
export function rowLook (options) {

  // Read the flags of the row
  const odd = options.zebra === true && options.index % 2 === 1;
  const hovered = options.hovered === true;
  const selected = options.selected === true;
  const expanded = options.expandable === true && options.expanded === true;

  // The fill
  let fill = null;

  // Fill the row by its state, with the hover first
  if (hovered) {
    fill = 'data_table_row_container_hover';
  } else if (selected) {
    // A selected row has its own fill
    fill = 'data_table_row_container_selected';
  } else if (odd) {
    // An odd row of a striped table has the stripe
    fill = 'data_table_zebra_container';
  }

  // The rule below
  let bottom = 'data_table_border';

  // Choose the rule by the state of the row
  if (options.expandable === true && selected && options.last === true) {
    // The last selected parent row draws a clear rule
    // (`expandable/_data-table-expandable.scss:386-389`)
    bottom = null;
  } else if (options.expandable === true && hovered && options.first === true && !expanded) {
    // The first collapsed parent row keeps its rules under the pointer
    // (`expandable/_data-table-expandable.scss:144-150`)
    bottom = 'data_table_expand_border';
  } else if (hovered && selected) {
    // A hovered selected row has its own rule
    bottom = 'data_table_row_border_selected_hover';
  } else if (expanded) {
    // An open row has the rule of the expandable table
    bottom = 'data_table_expand_border';
  } else if (hovered) {
    // A hovered row hides its rule in its fill
    bottom = 'data_table_row_container_hover';
  } else if (selected) {
    // A selected row has its own rule, and the last one hides it
    bottom = options.last === true ? 'data_table_row_container_selected' : 'data_table_row_border_selected';
  } else if (options.zebra === true) {
    // A striped row hides its rule in its own fill
    bottom = odd ? 'data_table_zebra_container' : 'data_table_container';
  }

  // The rule above, drawn by the first row only
  let top = null;

  // Draw the rule above the first row only
  if (options.first === true) {
    // Choose the rule above by the state of the row
    if (selected) {
      top = 'data_table_row_border_selected_first';
    } else if (options.expandable === true) {
      // An expandable table has its own rule above
      top = 'data_table_expand_border';
    } else {
      top = hovered ? 'data_table_row_container_hover' : 'data_table_container';
    }
  }

  // Return the look of the row
  return { active: hovered || selected, bottom: bottom, fill: fill, top: top };

}
