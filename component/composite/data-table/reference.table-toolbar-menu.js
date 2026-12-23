// Info: TableToolbarMenu measurement reference. Upstream draws the menu in
// the toolbar's content, its panel inside the cell
// (`referenceProps.table`): the member is compared in its container, as its
// states draw it. Parts and targets are the table's (`reference.table.js`).

import { menuReopen, mountTable, partsOf, target } from './reference.table.js';

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([target('toolbarMenu', ['default'])]),
  reopen: menuReopen(['open']),
  body: Object.freeze({ width: 800 }),
  mount: function (React, upstream, props) {

    // Return the upstream table of this state
    return mountTable(React, upstream, props.table);
  },
  parts: partsOf(['container', 'toolbar', 'toolbarContent', 'toolbarSearch', 'toolbarMenu', 'toolbarMenuIcon', 'toolbarButton', 'toolbarMenuPanel', 'toolbarMenuItems'])
});
