// Info: TableContainer measurement reference. Upstream draws the
// container's header (`data-table/_data-table.scss:32-36,88-121`) from the
// same `title` and `description`, no table. The description's cap is read
// from the window (80ch from lg, 50ch from md, none below): the narrow set
// draws it below md and the medium set from md to below lg
// (`_data-table.scss:114-116`).

import { partsOf } from './reference.table.js';

export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  body: Object.freeze({ width: 800, height: 200, stage: true }),
  narrow: Object.freeze({ window: 375, width: 320 }),
  medium: Object.freeze({ window: 800, width: 720 }),
  mount: function (React, upstream, props) {

    // Return the upstream container with its title and its description
    return React.createElement(upstream.TableContainer, { description: props.description, title: props.title });
  },
  parts: partsOf(['container', 'header', 'title', 'description'])
});
