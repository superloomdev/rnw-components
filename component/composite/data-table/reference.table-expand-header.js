// Info: TableExpandHeader measurement reference. Upstream draws the expand column's head cell of an expandable table
// (`referenceProps.table`, the table's columns come from every row): the
// member is compared in its table. Parts and targets are the table's,
// those its states draw (`reference.table.js`).

import { mountTable, partsOf } from './reference.table.js';

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([]),
  // Taller than the measurement grid's 160 pitch: the body declares its
  // height so the cell spans its rows
  body: Object.freeze({ width: 800, height: 270, stage: true }),
  mount: function (React, upstream, props) {

    // Return the upstream table of this state
    return mountTable(React, upstream, props.table);
  },
  parts: partsOf(['table', 'headRow', 'headers', 'expandHeaders', 'expandIcons', 'expandCells'])
});
