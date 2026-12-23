// Info: AccordionItem composite. One headed section of an Accordion: the
// pressable heading with its chevron and the collapsible content. The item's
// own `useDisclosure` owns `open`; the parent Accordion passes align, size,
// flush and the divider-hover flags through props. Upstream the content sits
// in a padded wrapper (the block insets) holding a padded content box (the
// inline insets); both draw here.

import SPEC from './spec.accordion-item.js';

// The content's end padding follows the window with the upstream's own
// pixel steps (`accordion/_accordion.scss:202-213`): the
// inline density below 480, `spacing_09` from 480, the end ratio from 640
const CONTENT_END_STEPS = Object.freeze({ density: 480, spacing: 640 });

/********************************************************************
AccordionItem factory.

@param {Object} ctx - Component context

@return {Function} - The AccordionItem component
*********************************************************************/
export default function AccordionItem (ctx) {

  // Bind the injected React, the host elements and the behaviors
  const React = ctx.React;
  const { View, Text, Pressable } = ctx.ReactNative;
  const { useDisclosure, useInteractionState, useViewportSize } = ctx.behaviors;


  /********************************************************************
  AccordionItem component.

  @param {Object} props - See `api.accordion-item.js`

  @return {Object} - React element
  *********************************************************************/
  function AccordionItemComponent (props) {

    // Hold the open state and the interaction state
    const openState = useDisclosure({
      open: props.open,
      defaultOpen: props.defaultOpen === true,
      onOpenChange: props.onOpenChange,
      disabled: props.disabled === true
    });
    const interaction = useInteractionState({ disabled: props.disabled === true });

    // Read the alignment and the flags of the item
    const align = props.align || 'end';
    const live = props.disabled !== true;
    const open = openState.state.open === true;
    const flush = props.flush === true;
    const hoverRule = props.dividerHover === true || props.previousHover === true;

    // The measured item width resolves the content end ratio
    const [itemWidth, setItemWidth] = React.useState(0);
    const onItemLayout = function (event) {

      // Read the measured width of the item
      const width = event.nativeEvent.layout.width;

      // Keep the width only when it changed
      if (width !== itemWidth) {
        setItemWidth(width);
      }
    };

    // Resolve the end padding of the content from the window width and the item width
    const headingPadding = ctx.metric('AccordionItem', 'headingPaddingInline');
    const windowWidth = useViewportSize().width;
    const contentEnd = windowWidth > 0 && windowWidth < CONTENT_END_STEPS.density ? headingPadding
      : windowWidth > 0 && windowWidth < CONTENT_END_STEPS.spacing ? ctx.token('spacing.spacing_09')
        : Math.min(ctx.metric('AccordionItem', 'contentPaddingEnd'), Math.floor(itemWidth * ctx.metric('AccordionItem', 'contentEndRatio')));
    const iconSize = ctx.metric('AccordionItem', 'iconSize');
    const titleGap = ctx.metric('AccordionItem', 'titleGap');
    const dividerWidth = ctx.metric('AccordionItem', 'dividerWidth');
    const sizeName = props.size === 'sm' ? 'sizeSmall' : props.size === 'lg' ? 'sizeLarge' : 'sizeMedium';
    const height = ctx.metric('AccordionItem', sizeName);

    // Choose the color leaves and the side of the chevron
    const labelLeaf = live ? 'accordion_heading_label' : 'accordion_heading_label_disabled';
    const iconLeaf = live ? 'accordion_icon' : 'accordion_icon_disabled';
    const dividerLeaf = hoverRule ? 'accordion_divider_hover' : 'accordion_divider';
    const chevronFirst = align === 'start';
    const state = interaction.state;

    // Build the chevron
    const chevron = React.createElement(ctx.Registry.Icon, {
      color: iconLeaf,
      name: 'chevron_right',
      size: iconSize,
      style: Object.assign({
        transform: [{ rotate: open ? '-90deg' : '-270deg' }]
      }, chevronFirst
        ? { marginStart: headingPadding, marginTop: ctx.metric('AccordionItem', 'iconTop') }
        : {})
    });
    const title = React.createElement(Text, {
      numberOfLines: 1,
      style: [ctx.textPresentation(ctx.typeStyle('accordion_title')), {
        color: ctx.color(labelLeaf),
        flexBasis: 'auto',
        flexGrow: 1,
        flexShrink: 1
      }, chevronFirst ? { paddingStart: titleGap } : { paddingStart: titleGap, paddingEnd: titleGap }]
    }, props.title);

    // Build the rule of a flush item
    const rule = flush === true
      ? React.createElement(View, { style: {
        backgroundColor: ctx.color(dividerLeaf),
        height: dividerWidth,
        left: ctx.metric('AccordionItem', 'flushInset'),
        position: 'absolute',
        right: ctx.metric('AccordionItem', 'flushInset'),
        top: 0
      } })
      : null;

    // Build the heading with its focus ring
    const [faceSize, onLayout] = ctx.useFaceSize();
    const focusWidth = ctx.metric('AccordionItem', 'focusWidth');
    const focusColor = ctx.color('accordion_focus');
    const focusShadow = {
      boxShadow: ['0 -' + focusWidth / 2 + 'px 0 0 ', 'inset 0 ' + focusWidth / 2 + 'px 0 0 ', 'inset ' + focusWidth + 'px 0 0 0 ',
        '0 ' + focusWidth / 2 + 'px 0 0 ', 'inset 0 -' + focusWidth / 2 + 'px 0 0 ', 'inset -' + focusWidth + 'px 0 0 0 '].map(function (layer) {
        // Return the shadow layer in the focus color
        return layer + focusColor;
      }).join(', '),
      zIndex: 2
    };
    const heading = React.createElement(View, {
      style: { position: 'relative' }
    },
    React.createElement(View, {
      onLayout: onLayout,
      style: Object.assign({
        alignItems: 'center',
        backgroundColor: state.hovered === true ? ctx.color('accordion_heading_container_hover') : 'transparent',
        flexDirection: chevronFirst ? 'row' : 'row-reverse',
        minHeight: height,
        outlineStyle: 'none',
        paddingEnd: chevronFirst ? 0 : headingPadding
      }, state.focused === true ? focusShadow : {})
    },
    chevron,
    title
    ),
    React.createElement(Pressable, {
      accessibilityRole: 'button',
      'aria-controls': props.contentId,
      'aria-expanded': open,
      'aria-disabled': !live,
      disabled: !live,
      onPress: function () {

        // Open or close the item
        openState.toggle();
      },
      onPressIn: interaction.rootProps.onPressIn,
      onPressOut: interaction.rootProps.onPressOut,
      onHoverIn: interaction.rootProps.onHoverIn,
      onHoverOut: interaction.rootProps.onHoverOut,
      onPointerEnter: function (event) {

        // Tell the parent that the pointer is over the item
        if (typeof props.onHoverChange === 'function') {
          props.onHoverChange(true);
        }

        // Pass the hover to the interaction state
        if (typeof interaction.rootProps.onHoverIn === 'function') {
          interaction.rootProps.onHoverIn(event);
        }
      },
      onPointerLeave: function (event) {

        // Tell the parent that the pointer left the item
        if (typeof props.onHoverChange === 'function') {
          props.onHoverChange(false);
        }

        // Pass the end of the hover to the interaction state
        if (typeof interaction.rootProps.onHoverOut === 'function') {
          interaction.rootProps.onHoverOut(event);
        }
      },
      onFocus: interaction.rootProps.onFocus,
      onBlur: interaction.rootProps.onBlur,
      style: ctx.pressTarget(faceSize)
    })
    );

    // Build the content, hidden while the item is closed
    const content = React.createElement(View, {
      style: open === true ? {
        paddingBottom: ctx.metric('AccordionItem', 'contentPaddingBottom'),
        paddingTop: ctx.metric('AccordionItem', 'contentPaddingTop')
      } : { display: 'none' }
    }, React.createElement(View, {
      id: props.contentId,
      role: 'region',
      style: {
        marginStart: chevronFirst ? headingPadding + iconSize : 0,
        paddingEnd: contentEnd,
        paddingStart: headingPadding
      }
    }, typeof props.children === 'string' ? React.createElement(Text, { style: [ctx.textPresentation(ctx.typeStyle('body_compact_01')), { color: ctx.color('text_primary') }] }, props.children) : props.children));

    // Return the list item with its heading and its content
    return React.createElement(View, {
      onLayout: onItemLayout,
      role: 'listitem',
      style: {
        borderBottomColor: props.last === true ? (flush === true ? 'transparent' : ctx.color(dividerLeaf)) : undefined,
        borderBottomWidth: props.last === true ? dividerWidth : 0,
        borderTopColor: flush === true ? 'transparent' : ctx.color(dividerLeaf),
        borderTopWidth: dividerWidth,
        position: 'relative'
      }
    }, heading, rule, content);
  }

  // Name the component for the inspector
  AccordionItemComponent.displayName = 'AccordionItem';

  // Return the component
  return AccordionItemComponent;

}

AccordionItem.spec = SPEC;
