// Info: TagSet molecule. A row of tags that shows as many as fit and gathers
// the rest behind a `+n` overflow tag; the overflow tag opens an inverse
// popover listing them, and past ten a "view all" link opens a searchable
// dialog. `multiline` wraps every tag with no overflow. `maxVisible` caps the
// row. Fitting is measured with one `onLayout` pass over the container and
// each tag - no hidden sizing copies.

import SPEC from './spec.tag-set.js';


/********************************************************************
TagSet factory.

@param {Object} ctx - Component context

@return {Function} - The TagSet component
*********************************************************************/
export default function TagSet (ctx) {

  // Bind the injected React, the utilities, the host elements and the behaviors
  const React = ctx.React;
  const Utils = ctx.Utils;
  const { Text, View } = ctx.ReactNative;
  const { useEscapeKey } = ctx.behaviors;


  /********************************************************************
  One tag: a `DismissibleTag` when the entry names `onClose`, else a `Tag`
  of its type, carrying the set's gap as end and bottom margin.

  @param {Object}   tag      - { label, type?, onClose? }
  @param {Number}   index    - Position in the list
  @param {Number}   gap      - The `tag_set_gap` cell
  @param {Function} onLayout - The width recorder

  @return {Object} - React element
  *********************************************************************/
  function oneTag (tag, index, gap, onLayout) {

    // Build the tag, with a close button when it has a handler
    const style = { marginBottom: gap, marginEnd: gap };
    const body = Utils.isFunction(tag.onClose)
      ? React.createElement(ctx.Registry.DismissibleTag, { onClose: tag.onClose, text: tag.label, type: tag.type })
      : React.createElement(ctx.Registry.Tag, { type: tag.type }, tag.label);

    // Return the tag in a seat that reports its width
    return React.createElement(View, { key: index, onLayout: onLayout, style: style }, body);

  }


  /********************************************************************
  TagSet component.

  @param {Object} props - See `api.tag-set.js`

  @return {Object} - React element
  *********************************************************************/
  function TagSetComponent (props) {

    // Read the tags, the limit and the alignment
    const tags = Utils.isArray(props.tags) ? props.tags : [];
    const gap = ctx.metric('TagSet', 'gap');
    const multiline = props.multiline === true;
    const cap = Utils.isNumber(props.maxVisible) ? props.maxVisible : tags.length;
    const align = Utils.isString(props.align) ? props.align : 'start';

    // Measured widths: the container and each tag. One layout pass; the
    // overflow tag's own seat is measured when it mounts
    const [containerWidth, setContainerWidth] = React.useState(-1);
    const widths = React.useRef({});
    const [, setMeasureTick] = React.useState(0);
    const [overflowSeat, setOverflowSeat] = React.useState(-1);
    const [overflowOpen, setOverflowOpen] = React.useState(false);
    const [modalOpen, setModalOpen] = React.useState(props.defaultAllTagsOpen === true);
    const [query, setQuery] = React.useState('');

    // The most tags that fit beside the overflow seat, capped by maxVisible;
    // every tag measured before a fit count is trusted
    const measured = !Utils.isEmptyArray(tags) && tags.every(function (tag, i) {
      // Tell if this tag has a width
      return Utils.isNumber(widths.current[i]);
    });
    const measuredAll = measured === true && overflowSeat >= 0;
    // maxVisible caps the row before and after measurement (upstream TagSet.js:146)
    let visible = Math.min(tags.length, cap);

    // Fit the tags only when each width is known
    if (multiline !== true && measuredAll === true && containerWidth >= 0) {
      // Start with no tag, and look for the largest count that fits
      visible = 0;

      // Try each count up to the limit
      for (let k = 0; k <= Math.min(cap, tags.length); k++) {
        // Count the tags that this try hides
        const hiding = tags.length - k;
        let width = 0;

        // Add the width of each shown tag
        for (let i = 0; i < k; i++) {
          width += widths.current[i] + gap;
        }

        // Add the width of the overflow tag when some are hidden
        if (hiding > 0) {
          width += overflowSeat + gap;
        }

        // Keep the count while it fits, and stop at the first one that does not
        if (width <= containerWidth) {
          visible = k;
        } else {
          break;
        }
      }

      // Keep the limit of the caller
      if (Utils.isNumber(props.maxVisible)) {
        visible = Math.min(visible, cap);
      }
    }

    // Show each tag when the set can wrap
    if (multiline === true) {
      visible = tags.length;
    }

    // Split the tags into the shown and the hidden ones
    const shown = tags.slice(0, visible);
    const hidden = tags.slice(visible);
    const many = hidden.length > 10;
    const filtered = Utils.isEmptyString(query) ? tags : tags.filter(function (tag) {
      // Keep a tag whose label holds the search text
      return tag.label.toLowerCase().indexOf(query.toLowerCase()) !== -1;
    });

    // Close the overflow on Escape
    useEscapeKey(function () {
      // Close the overflow
      setOverflowOpen(false);
    }, overflowOpen === true);

    // The overflow popover: the inverse cells, hidden tags as plain rows of
    // the compact body - or the tags themselves under overflowType `tag` -
    // and the view-all link past ten
    const overflowContent = React.createElement(View, { style: { padding: ctx.token('spacing.spacing_05') } },
      hidden.map(function (tag, i) {
        // Draw a hidden tag as a tag or as a row of text
        return props.overflowType === 'tag'
          ? React.createElement(View, { key: i, style: { marginBottom: gap, marginEnd: gap } },
            React.createElement(ctx.Registry.Tag, { type: 'high-contrast' }, tag.label))
          : React.createElement(Text, { key: i, style: [ctx.typeStyle('body_compact_01'), { color: ctx.color('tooltip_label') }] }, tag.label);
      }),
      many === true ? React.createElement(ctx.Registry.Link, {
        inverse: true,
        onPress: function () {

          // Open the dialog in the place of the overflow
          setModalOpen(true);
          setOverflowOpen(false);
        },
        style: { marginTop: ctx.token('spacing.spacing_05') }
      }, Utils.isString(props.showAllTagsLabel) ? props.showAllTagsLabel : 'View all tags') : null);

    // Draw the overflow tag, unseen until each width is known
    const overflowTag = !Utils.isEmptyArray(hidden) || measuredAll !== true
      ? React.createElement(View, {
        'aria-hidden': Utils.isEmptyArray(hidden) ? true : undefined,
        onLayout: function (e) {

          // Keep the width of the overflow tag
          setOverflowSeat(e.nativeEvent.layout.width);
        },
        style: { marginBottom: gap, marginEnd: gap, opacity: !Utils.isEmptyArray(hidden) ? 1 : 0 }
      },
      React.createElement(ctx.Registry.OperationalTag, {
        disabled: Utils.isEmptyArray(hidden),
        onPress: function () {

          // Open or close the overflow
          setOverflowOpen(overflowOpen !== true);
        },
        text: '+' + hidden.length
      }))
      : null;

    // Map the alignment to the row
    const justify = align === 'center' ? 'center' : align === 'end' ? 'flex-end' : 'flex-start';

    // Return the row with its overflow and its dialog
    return React.createElement(View, {
      onLayout: function (e) {

        // Keep the width of the row
        setContainerWidth(e.nativeEvent.layout.width);
      },
      style: { flexDirection: 'row', flexWrap: multiline === true ? 'wrap' : 'nowrap', justifyContent: justify, overflow: 'hidden' },
      testID: props.testID
    },
    shown.map(function (tag, i) {
      // Draw one tag and keep its width
      return oneTag(tag, i, gap, function (e) {
        // A tag's width lands in a ref; the tick re-renders so the fit count never waits on another layout
        const width = e.nativeEvent.layout.width;

        // Render again only when the width changed
        if (widths.current[i] !== width) {
          widths.current[i] = width;
          setMeasureTick(function (n) {
            // Count one more change
            return n + 1;
          });
        }
      });
    }),
    React.createElement(ctx.Registry.Popover, {
      caret: true,
      content: overflowContent,
      dropShadow: false,
      highContrast: true,
      onRequestClose: function () {

        // Close the overflow
        setOverflowOpen(false);
      },
      open: overflowOpen === true
    },
    overflowTag),
    // The all-tags dialog, upstream's TagSetModal (`TagSet/TagSetModal.tsx`):
    // a passive small dialog, the search under the heading, the tags in a
    // scrolling form body; from md its height is the layer's
    // `tag_set_dialog_height_ratio`, at most `tag_set_dialog_max_height`
    // (`_tag-set.scss:89-94`); its header ends `spacing.spacing_05` from
    // the container, the close seat given up (`:100-103`)
    modalOpen === true ? React.createElement(ctx.Registry.ComposedModal, {
      body: { hasForm: true, hasScrollingContent: true },
      heightRatio: ctx.metric('TagSet', 'dialogHeightRatio'),
      maxHeight: ctx.metric('TagSet', 'dialogMaxHeight'),
      header: {
        children: React.createElement(View, { style: { marginTop: ctx.token('spacing.spacing_05') } },
          React.createElement(ctx.Registry.Search, {
            label: Utils.isString(props.allTagsModalSearchLabel) ? props.allTagsModalSearchLabel : 'Search all tags',
            onChangeText: setQuery,
            size: 'lg'
          })),
        endMargin: ctx.token('spacing.spacing_05'),
        title: Utils.isString(props.allTagsModalTitle) ? props.allTagsModalTitle : 'All tags'
      },
      onClose: function () {

        // Close the dialog
        setModalOpen(false);
      },
      open: true,
      size: 'sm'
    },
    React.createElement(View, { style: { flexDirection: 'row', flexWrap: 'wrap' } },
      filtered.map(function (tag, i) {
        // Draw one tag of the dialog
        return oneTag(tag, i, gap);
      }))) : null);

  }

  // Name the component for the inspector
  TagSetComponent.displayName = 'TagSet';

  // Return the component
  return TagSetComponent;

}

TagSet.spec = SPEC;
