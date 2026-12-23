// Info: TableHeader measurement reference. Upstream draws a head cell of a one-column table
// (`referenceProps.table`, the table's columns come from every row): the
// member is compared in its table. Parts and targets are the table's,
// those its states draw (`reference.table.js`).

import { mountTable, partsOf, target } from './reference.table.js';

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([target('firstSort', ['sortable', 'sortAscending'])]),
  body: Object.freeze({ width: 800, height: 140 }),
  mount: function (React, upstream, props) {

    // Return the upstream table of this state
    return mountTable(React, upstream, props.table);
  },
  parts: partsOf(['table', 'headRow', 'headers', 'headerLabels', 'sorts', 'sortIcons'])
});
