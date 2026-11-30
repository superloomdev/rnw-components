// Info: TableContainer sample states for the showcase, the browser gates and
// the docs. `requires_parent`: it is the DataTable's container and draws
// here alone, its header without a table. Mirrors
// `recipes/probe/TableContainer.mount.js`: a title and a description, a
// title alone, a description alone, and a description past its window
// cap: 80ch from lg (the primary set), 50ch from md (the medium set), none
// below md (the narrow set).

export const FRAME = Object.freeze({ width: 800 });

export const TITLE = 'Load balancers';
export const DESCRIPTION = 'Traffic routing for every region';
// Wider than 80ch: the window cap draws (`_data-table.scss:109-121`)
export const DESCRIPTION_LONG = 'Every load balancer routes incoming traffic between the application servers of its region and moves sessions to a standby region whenever a health check fails.';

export default Object.freeze([
  Object.freeze({ label: 'titled', props: Object.freeze({ description: DESCRIPTION, title: TITLE }) }),
  Object.freeze({ label: 'titleOnly', props: Object.freeze({ title: TITLE }) }),
  Object.freeze({ label: 'descriptionOnly', props: Object.freeze({ description: DESCRIPTION }) }),
  Object.freeze({ label: 'longDescription', props: Object.freeze({ description: DESCRIPTION_LONG, title: TITLE }) })
]);
