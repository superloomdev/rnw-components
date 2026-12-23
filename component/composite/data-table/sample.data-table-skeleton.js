// Info: DataTableSkeleton sample states for the showcase, the browser gates
// and the docs. Mirrors `recipes/probe/DataTableSkeleton.mount.js`: the
// skeleton with its header and toolbar, with head labels, bare, zebra, one
// row of three columns, small. The head labels are three short words in
// three columns: each stays more than 4 clear of its column at the
// Android walk's 262 room (55.33; `Status` 42.92 at its widest), where
// five columns leave 20.4 and every label breaks letter by letter.

export const FRAME = Object.freeze({ width: 800 });

const HEADERS = Object.freeze(['Name', 'Port', 'Status'].map(function (header) {
  // Return the header with its label
  return Object.freeze({ header: header });
}));
const BARE = Object.freeze({ showHeader: false, showToolbar: false });

export default Object.freeze([
  Object.freeze({ label: 'default', props: Object.freeze({}) }),
  Object.freeze({ label: 'headers', props: Object.freeze({ columnCount: 3, headers: HEADERS }) }),
  Object.freeze({ label: 'bare', props: BARE }),
  Object.freeze({ label: 'zebra', props: Object.freeze(Object.assign({ zebra: true }, BARE)) }),
  Object.freeze({ label: 'one', props: Object.freeze(Object.assign({ columnCount: 3, rowCount: 1 }, BARE)) }),
  Object.freeze({ label: 'sm', props: Object.freeze(Object.assign({ size: 'sm' }, BARE)) })
]);
