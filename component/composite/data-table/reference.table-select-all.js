// Info: TableSelectAll measurement reference. Upstream draws the head
// checkbox of a table with a selection column (`referenceProps.table`): the
// member is compared in its container, as its states draw it. Parts and
// targets are the table's (`reference.table.js`).

import { mountTable, partsOf } from './reference.table.js';

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([]),
  body: Object.freeze({ width: 800, height: 320, stage: true }),
  mount: function (React, upstream, props) {

    // Return the upstream table of this state
    return mountTable(React, upstream, props.table);
  },
  parts: partsOf(['table', 'headRow', 'headers', 'headerLabels', 'selectAll', 'selectCells', 'checkboxes', 'rows', 'cells', 'labels', 'expandHeaders', 'expandCells', 'childCells'])
});
