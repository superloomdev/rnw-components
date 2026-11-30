// Info: DataTableSkeleton sample states for the showcase, the browser gates
// and the docs. Mirrors `recipes/probe/DataTableSkeleton.mount.js`: the
// skeleton with its header and toolbar, with head labels, bare, zebra, one
// row of three columns, small.

export const FRAME = Object.freeze({ width: 800 });

const HEADERS = Object.freeze(['Name', 'Protocol', 'Port', 'Rule', 'Status'].map(function (header) {
  return Object.freeze({ header: header });
}));
const BARE = Object.freeze({ showHeader: false, showToolbar: false });

export default Object.freeze([
  Object.freeze({ label: 'default', props: Object.freeze({}) }),
  Object.freeze({ label: 'headers', props: Object.freeze({ headers: HEADERS }) }),
  Object.freeze({ label: 'bare', props: BARE }),
  Object.freeze({ label: 'zebra', props: Object.freeze(Object.assign({ zebra: true }, BARE)) }),
  Object.freeze({ label: 'one', props: Object.freeze(Object.assign({ columnCount: 3, rowCount: 1 }, BARE)) }),
  Object.freeze({ label: 'sm', props: Object.freeze(Object.assign({ size: 'sm' }, BARE)) })
]);
