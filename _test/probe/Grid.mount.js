// Info: Upstream mount for the Grid probe (recipes/m6-s10.md, D60), which
// also measures Column. Carbon's shipped `Grid` is the CSS grid
// (`@carbon/react/es/feature-flags.js:18`): Columns are its direct
// children. Body 1280 = the `lg` breakpoint (1056-1311).

const STATIC = { $interactions: [] };
const FOUR = [{ lg: 4 }, { lg: 4 }, { lg: 4 }, { lg: 4 }];

export default Object.freeze({
  bodyWidth: 1280,
  states: Object.freeze({
    'default': Object.assign({ columns: FOUR }, STATIC),
    'condensed': Object.assign({ columns: FOUR, condensed: true }, STATIC),
    'narrow': Object.assign({ columns: FOUR, narrow: true }, STATIC),
    'fullWidth': Object.assign({ columns: FOUR, fullWidth: true }, STATIC),
    'offset': Object.assign({ columns: [{ lg: { span: 4, offset: 4 } }, { lg: 8 }] }, STATIC),
    'wrap': Object.assign({ columns: [{ lg: 8 }, { lg: 8 }, { lg: 16 }] }, STATIC),
    'rowGap': Object.assign({ columns: [{ lg: 8 }, { lg: 8 }, { lg: 8 }, { lg: 8 }], withRowGap: true }, STATIC)
  }),
  target: '.cds--css-grid',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    grid: Object.freeze({ selector: '.cds--css-grid' }),
    columns: Object.freeze({ selector: '.cds--css-grid > *', all: true }),
    cells: Object.freeze({ selector: '.cds--css-grid > * > div', all: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.Grid, {
      condensed: props.condensed === true,
      fullWidth: props.fullWidth === true,
      narrow: props.narrow === true,
      withRowGap: props.withRowGap === true
    }, props.columns.map(function (spec, index) {
      return React.createElement(upstream.Column, Object.assign({ key: index }, spec), React.createElement('div', null, 'Column'));
    }));
  },
  cells: Object.freeze([])
});
