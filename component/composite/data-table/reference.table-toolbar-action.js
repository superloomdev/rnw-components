// Info: TableToolbarAction measurement reference. Upstream draws the option
// first in the toolbar menu's open panel, inside the cell
// (`referenceProps.table`): the member is compared in its container, as its
// states draw it. Parts and targets are the table's (`reference.table.js`).

import { menuReopen, mountTable, partsOf } from './reference.table.js';

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([]),
  reopen: menuReopen(['default', 'sm']),
  body: Object.freeze({ width: 800 }),
  mount: function (React, upstream, props) {

    // Return the upstream table of this state
    return mountTable(React, upstream, props.table);
  },
  parts: partsOf(['toolbar', 'toolbarMenu', 'toolbarMenuPanel', 'toolbarMenuItems'])
});
