// Info: TableExpandRow measurement reference. Upstream draws a parent row alone in an expandable table
// (`referenceProps.table`, the table's columns come from every row): the
// member is compared in its table. Parts and targets are the table's,
// those its states draw (`reference.table.js`).

import { mountTable, partsOf, target } from './reference.table.js';

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([target('firstRow', ['default', 'expanded']), target('firstExpand', ['default'])]),
  body: Object.freeze({ width: 800, height: 140 }),
  mount: function (React, upstream, props) {

    // Return the upstream table of this state
    return mountTable(React, upstream, props.table);
  },
  parts: partsOf(['table', 'rows', 'cells', 'labels', 'expandCells', 'expandIcons'])
});
