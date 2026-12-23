// Info: TableBody member. The table's body row group
// (`data-table/_data-table.scss:138-143`): `color.data_table_container`
// behind its rows. It tells each row its place (the first draws a rule
// above it, the last closes the table, every second one takes the zebra
// fill) and keeps the row under the pointer: a TableExpandRow and the
// TableExpandedRow after it are one row to the pointer (`TableExpandedRow.js`
// `toggleParentHoverClass`), and the child row draws only while its parent
// row is expanded (`expandable/_data-table-expandable.scss:41-64`). From
// data it draws `rows` (`{ id, cells, isSelected }`, with `isExpanded` a
// TableExpandRow and its `expansion` text the TableExpandedRow under it;
// under `selection`, `checkbox` or `radio`, each row starts with a
// TableSelectRow checked as the row is selected) before its children. It
// must be composed inside DataTable.

import SPEC from './spec.table-body.js';
import { createBodyContext, createSectionContext } from './data-table-context.js';


/********************************************************************
TableBody factory.

@param {Object} ctx - Component context

@return {Function} - The TableBody component
*********************************************************************/
export default function TableBody (ctx) {

  // Bind the injected React, the host elements and the shared contexts
  const React = ctx.React;
  const { View } = ctx.ReactNative;
  const SectionContext = createSectionContext(ctx);
  const BodyContext = createBodyContext(ctx);


  /********************************************************************
  TableBody component.

  @param {Object} props - See `api.table-body.js`

  @return {Object} - React element
  *********************************************************************/
  function TableBodyComponent (props) {

    // Init the row under the pointer
    const [hovered, setHovered] = React.useState(null);

    // The rows from data, then the children
    const R = ctx.Registry;
    const data = [];

    // Build the rows of the data
    if (ctx.Utils.isArray(props.rows)) {
      props.rows.filter(ctx.Utils.isObject).forEach(function (row, at) {
        // Build the key and the selection control of the row
        const key = ctx.Utils.isString(row.id) ? row.id : 'row-' + at;
        const select = props.selection === 'checkbox' || props.selection === 'radio'
          ? React.createElement(R.TableSelectRow, { accessibilityLabel: 'Select row', checked: row.isSelected === true, key: 'select', radio: props.selection === 'radio' })
          : null;

        // Add a plain row when the row cannot expand
        if (typeof row.isExpanded !== 'boolean') {
          data.push(React.createElement(R.TableRow, { cells: row.cells, isSelected: row.isSelected === true, key: key }, select));
          return;
        }

        // Add the row that expands
        data.push(React.createElement(R.TableExpandRow, { accessibilityLabel: 'Expand row', cells: row.cells, isExpanded: row.isExpanded, isSelected: row.isSelected === true, key: key }, select));

        // Add the content row of an open row
        if (row.isExpanded && ctx.Utils.isString(row.expansion)) {
          data.push(React.createElement(R.TableExpandedRow, { key: key + '-expanded' }, row.expansion));
        }
      });
    }

    // Each row's place: a child row belongs to the row before it (alone, it
    // draws)
    const rows = data.concat(React.Children.toArray(props.children)).filter(function (element) {
      // Keep only the elements
      return React.isValidElement(element);
    });
    const placed = [];
    let index = 0;
    let parent = null;
    rows.forEach(function (element, at) {
      // Read the key of the row and if it is the last one
      const key = element.key === null ? 'row-' + at : String(element.key);
      const last = at === rows.length - 1;

      // Place a content row with the row before it
      if (element.type === ctx.Registry.TableExpandedRow) {
        placed.push(React.cloneElement(element, {
          key: key,
          place: { expanded: parent === null || parent.expanded, first: at === 0, index: index - 1, last: last, rowKey: parent === null ? key : parent.rowKey, selected: parent !== null && parent.selected }
        }));
        return;
      }

      // Keep this row as the parent of the next content row
      parent = { expanded: element.props.isExpanded === true, rowKey: key, selected: element.props.isSelected === true };
      placed.push(React.cloneElement(element, { key: key, place: { first: at === 0, index: index, last: last, rowKey: key } }));
      index = index + 1;
    });

    // Return the row group with the hover shared by its rows
    return React.createElement(SectionContext.Provider, { value: 'body' },
      React.createElement(BodyContext.Provider, { value: { hovered: hovered, setHovered: setHovered } },
        React.createElement(View, {
          'aria-live': 'polite',
          dataSet: { part: 'rowGroup' },
          role: 'rowgroup',
          testID: props.testID,
          style: { backgroundColor: ctx.color('data_table_container') }
        }, placed)));

  }

  // Name the component for the inspector
  TableBodyComponent.displayName = 'TableBody';

  // Return the component
  return TableBodyComponent;

}

TableBody.spec = SPEC;
