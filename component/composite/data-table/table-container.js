// Info: TableContainer member. The table's container (`TableContainer.js`,
// `data-table/_data-table.scss:32-36,88-121`):
// `control.data_table_container_padding_top` above its content and, with
// a `title` or a `description`, a header in `color.data_table_header_container`
// (`control.data_table_header_padding_top` over
// `control.data_table_header_padding_bottom`,
// `control.data_table_header_padding_inline` either side): the title a
// heading in `type.data_table_title` and `color.data_table_title`, the
// description in `type.data_table_description` and
// `color.data_table_description`, at most
// `control.data_table_description_max_width_md` wide from
// `breakpoint.md` and `control.data_table_description_max_width` from
// `breakpoint.lg`, read from the window (`:114-120`). Then its children:
// the toolbar, the Table. It must be composed inside DataTable.

import SPEC from './spec.table-container.js';


/********************************************************************
TableContainer factory.

@param {Object} ctx - Component context

@return {Function} - The TableContainer component
*********************************************************************/
export default function TableContainer (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;
  const { useViewportSize } = ctx.behaviors;


  /********************************************************************
  TableContainer component.

  @param {Object} props - See `api.table-container.js`

  @return {Object} - React element
  *********************************************************************/
  function TableContainerComponent (props) {

    // Init the header's parts and the description's cap from the window
    const metric = function (name) {

      // Return the metric of this component
      return ctx.metric('TableContainer', name);
    };
    const viewport = useViewportSize().width;
    const title = Utils.isString(props.title) ? props.title : null;
    const description = Utils.isString(props.description) ? props.description : null;
    let cap;

    // Cap the description by the width of the window
    if (viewport >= metric('bpLg')) {
      cap = metric('descriptionMaxWidth');
    } else if (viewport >= metric('bpMd')) {
      // A medium window has its own cap
      cap = metric('descriptionMaxWidthMd');
    }

    // The header: the title, then the description
    const header = title === null && description === null ? null : React.createElement(View, {
      dataSet: { part: 'header' },
      key: 'header',
      style: {
        backgroundColor: ctx.color('data_table_header_container'),
        paddingBottom: metric('headerPaddingBottom'),
        paddingEnd: metric('headerPaddingInline'),
        paddingStart: metric('headerPaddingInline'),
        paddingTop: metric('headerPaddingTop')
      }
    }, title === null ? null : React.createElement(View, { dataSet: { part: 'title' }, key: 'title' }, React.createElement(ctx.Registry.Text, {
      accessibilityRole: 'header',
      color: 'data_table_title',
      headingLevel: 2,
      type: 'data_table_title'
    }, title)), description === null ? null : React.createElement(Text, {
      dataSet: { part: 'description' },
      dir: 'auto',
      key: 'description',
      style: [ctx.textPresentation(ctx.typeStyle('data_table_description')), { color: ctx.color('data_table_description'), maxWidth: cap }]
    }, description));

    // Return the container with the header and the children
    return React.createElement(View, {
      dataSet: { part: 'container' },
      testID: props.testID,
      style: { paddingTop: metric('paddingTop'), width: '100%' }
    }, header, props.children);

  }

  // Name the component for the inspector
  TableContainerComponent.displayName = 'TableContainer';

  // Return the component
  return TableContainerComponent;

}

TableContainer.spec = SPEC;
