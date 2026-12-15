// Info: Upstream mount for the Row probe (recipes/m6-s10.md, D60): Carbon's
// flexbox grid (`upstream.FlexGrid` + `Row` + `Column`), which our Grid
// draws when it holds Rows. Body 1280 = the `lg` breakpoint.

const STATIC = { $interactions: [] };
const FOUR = [{ lg: 4 }, { lg: 4 }, { lg: 4 }, { lg: 4 }];

export default Object.freeze({
  bodyWidth: 1280,
  states: Object.freeze({
    'default': Object.assign({ columns: FOUR }, STATIC),
    'condensed': Object.assign({ columns: FOUR, condensed: true }, STATIC),
    'narrow': Object.assign({ columns: FOUR, narrow: true }, STATIC),
    'offset': Object.assign({ columns: [{ lg: { span: 4, offset: 4 } }, { lg: 8 }] }, STATIC),
    'auto': Object.assign({ columns: [{}, {}, {}] }, STATIC),
    'rowGap': Object.assign({ columns: FOUR, rows: 2, withRowGap: true }, STATIC)
  }),
  target: '.cds--grid',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    grid: Object.freeze({ selector: '.cds--grid' }),
    rows: Object.freeze({ selector: '.cds--row', all: true }),
    columns: Object.freeze({ selector: '.cds--row > *', all: true }),
    cells: Object.freeze({ selector: '.cds--row > * > div', all: true })
  }),
  mount: function (React, upstream, props) {
    const rows = [];
    for (let r = 0; r < (props.rows || 1); r += 1) {
      rows.push(React.createElement(upstream.Row, { key: r }, props.columns.map(function (spec, index) {
        return React.createElement(upstream.Column, Object.assign({ key: index }, spec), React.createElement('div', null, 'Column'));
      })));
    }
    return React.createElement(upstream.FlexGrid, {
      condensed: props.condensed === true,
      narrow: props.narrow === true,
      withRowGap: props.withRowGap === true
    }, rows);
  },
  cells: Object.freeze([])
});
