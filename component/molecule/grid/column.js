// Info: Column molecule. One column of the grid: the span of the
// breakpoint's track count through `calc`, the context's gutter halves as
// margins (CSS-grid mode) or padding (row mode), and `offset` as the
// matching start margin. `span: 0` draws nothing.
import SPEC from './spec.column.js';
import createGridContext from './grid-context.js';

export default function Column (ctx) {

  // Bind the injected React, the utilities, the host elements and the grid context
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { View } = ctx.ReactNative;
  const GridContext = createGridContext(ctx);
  const ORDER = ['sm', 'md', 'lg', 'xlg', 'max'];

  // A column that names breakpoints but none at or below the current one
  const UNSET = 'unset';

  // Resolve the breakpoint cascade: the largest defined bp <= the current
  // wins. A column that names none shares the row (`cds--col`,
  // `Grid/Column.tsx:133-138`); one that names only wider breakpoints has
  // no class that applies yet: one track in the CSS grid, the whole row in
  // the flexbox grid (`col-<bp>-<n>` sizes from its breakpoint only)
  function resolve (props, bp) {

    // Find the place of the breakpoint in the order
    const index = ORDER.indexOf(bp);

    // Search from this breakpoint down to the smallest one
    for (let i = index; i >= 0; i = i - 1) {
      const v = props[ORDER[i]];

      // Take the first value the caller set
      if (v !== undefined && v !== null) {
        return v;
      }
    }

    // Return the unset mark when only a wider breakpoint has a value
    return ORDER.some(function (name) {
      // Tell if this breakpoint has a value
      return props[name] !== undefined && props[name] !== null;
    }) ? UNSET : true;
  }

  // Draw one column of the grid
  function ColumnComponent (props) {

    // Read the grid the column is in
    const context = React.useContext(GridContext);
    // The breakpoint's track count (4 at sm, 8 at md, 16 from lg)
    const columns = ctx.token('grid.columns_' + context.breakpoint);
    const spec = resolve(props, context.breakpoint);

    // Draw nothing for a column that is hidden at this breakpoint
    if (Utils.isNumber(spec) && spec === 0) {
      return null;
    }

    // Read the span and the offset out of the value
    const unset = spec === UNSET ? (context.mode === 'columns' ? 1 : columns) : null;
    const span = unset !== null ? unset : Utils.isNumber(spec) ? spec : Utils.isObject(spec) && Utils.isNumber(spec.span) ? spec.span : null;
    const offset = Utils.isObject(spec) && Utils.isNumber(spec.offset) ? spec.offset : 0;
    const gutterHalfS = context.gutterStart;
    const gutterHalfE = context.gutterEnd;
    const mode = context.mode;
    // The track wrapper takes the span's fraction of the grid's content
    // width (and the offset's start margin); the painting column inside
    // carries the gutter halves, so no box ever outgrows its track
    const track = { flexShrink: 0 };

    // Share the row evenly when the column has no span
    if (span === null) {
      track.flexGrow = 1;
      track.flexBasis = '0%';
    } else {
      track.width = (span * 100 / columns) + '%';
    }

    // Push the column by its offset
    if (offset > 0) {
      track.marginStart = (offset * 100 / columns) + '%';
    }

    // Pad the content with the gutters of the grid
    const gutterBlock = Utils.isNumber(context.gutterBlock) ? context.gutterBlock : 0;
    const style = mode === 'columns'
      ? { marginEnd: gutterHalfE, marginStart: gutterHalfS }
      : { paddingBottom: gutterBlock, paddingEnd: gutterHalfE, paddingStart: gutterHalfS, paddingTop: gutterBlock };

    // Return the track with the painted column inside
    return React.createElement(View, { style: track },
      React.createElement(View, { dataSet: { part: 'column' }, style: style, testID: props.testID },
        // A text child takes the page's primary text ink, as upstream's bare
        // div inherits the body color (`$text-primary`)
        Utils.isString(props.children) ? React.createElement(ctx.ReactNative.Text, { style: [{ color: ctx.color('text_primary') }, ctx.typeStyle('body_compact_01')] }, props.children) : props.children));
  }

  // Name the component for the inspector
  ColumnComponent.displayName = 'Column';

  // Return the component
  return ColumnComponent;
}
Column.spec = SPEC;
