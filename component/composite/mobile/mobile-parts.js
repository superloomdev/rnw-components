// Info: Parts the mobile bars share. The upstream's bars draw their items
// with its own ghost icon button and its own link (`Button/index.tsx`,
// `Link/index.tsx`), which neither the library's IconButton nor its Link
// draws: a glyph square that takes `color.bottom_toolbar_item_active`
// pressed, and a text action in the bar's link cells that fades to
// `control.navigation_link_pressed_opacity` while pressed
// (`helpers/index.tsx:67-76`, `Link/index.tsx:110`). Both draw the
// `border.width_02` ring in `color.focus` on keyboard focus only.


/********************************************************************
The bars' glyph button factory.

@param {Object} ctx - Component context

@return {Function} - The GlyphButton component
*********************************************************************/
export function createGlyphButton (ctx) {

  // Bind the injected React, the host elements and the behaviors
  const React = ctx.React;
  const { Pressable, View } = ctx.ReactNative;
  const { useButton } = ctx.behaviors;


  /********************************************************************
  A glyph square that names itself.

  @param {Object} props - { owner, icon, label, disabled, onPress,
                          onLongPress, color, colorDisabled, fill, testID }

  @return {Object} - React element
  *********************************************************************/
  function GlyphButton (props) {

    // Init the button's state and metrics
    const disabled = props.disabled === true;
    const interaction = useButton({ accessibilityLabel: props.label, disabled: disabled, onPress: props.onPress });
    const state = interaction.state;
    const size = ctx.metric(props.owner, 'itemSize');
    const focusWidth = ctx.metric(props.owner, 'focusWidth');
    let fill = props.fill;

    // Fill a pressed item
    if (state.pressed === true && !disabled) {
      fill = 'bottom_toolbar_item_active';
    }

    // The square and its glyph
    return React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      dataSet: { part: 'glyphButton' },
      onLongPress: disabled ? undefined : props.onLongPress,
      testID: props.testID,
      style: {
        alignItems: 'center',
        backgroundColor: typeof fill === 'string' ? ctx.color(fill) : undefined,
        height: size,
        justifyContent: 'center',
        outlineColor: state.focusVisible === true ? ctx.color('focus') : undefined,
        outlineOffset: state.focusVisible === true ? -focusWidth : undefined,
        outlineStyle: state.focusVisible === true ? 'solid' : 'none',
        outlineWidth: state.focusVisible === true ? focusWidth : undefined,
        width: size
      }
    }), React.createElement(View, { 'aria-hidden': true, dataSet: { part: 'glyph' } },
      React.createElement(ctx.Registry.Icon, { color: disabled ? props.colorDisabled : props.color, name: props.icon, size: ctx.metric(props.owner, 'iconSize') })));

  }

  // Return the button component
  return GlyphButton;

}


/********************************************************************
The bars' text action factory.

@param {Object} ctx - Component context

@return {Function} - The TextAction component
*********************************************************************/
export function createTextAction (ctx) {

  // Bind the injected React, the host elements and the behaviors
  const React = ctx.React;
  const { Pressable } = ctx.ReactNative;
  const { useButton } = ctx.behaviors;


  /********************************************************************
  A link-styled text action.

  @param {Object} props - { owner, text, disabled, onPress, onLongPress,
                          type, color, align, padding, style, onLayout, testID }

  @return {Object} - React element
  *********************************************************************/
  function TextAction (props) {

    // Init the action's state; a pressed action fades
    const disabled = props.disabled === true;
    const interaction = useButton({ accessibilityLabel: props.text, disabled: disabled, onPress: props.onPress });
    const state = interaction.state;
    const focusWidth = ctx.metric(props.owner, 'focusWidth');
    const opacity = state.pressed === true && !disabled ? ctx.metric(props.owner, 'linkPressedOpacity') : undefined;

    // The action and its text
    return React.createElement(Pressable, Object.assign({}, interaction.rootProps, {
      accessibilityRole: 'link',
      dataSet: { part: 'textAction' },
      onLayout: props.onLayout,
      onLongPress: disabled ? undefined : props.onLongPress,
      testID: props.testID,
      style: Object.assign({
        opacity: opacity,
        outlineColor: state.focusVisible === true ? ctx.color('focus') : undefined,
        outlineOffset: state.focusVisible === true ? -focusWidth : undefined,
        outlineStyle: state.focusVisible === true ? 'solid' : 'none',
        outlineWidth: state.focusVisible === true ? focusWidth : undefined
      }, props.padding, props.style)
    }), React.createElement(ctx.Registry.Text, {
      breakMode: 'tail',
      color: disabled ? 'text_disabled' : props.color,
      style: { textAlign: props.align },
      type: props.type
    }, props.text));

  }

  // Return the action component
  return TextAction;

}


/********************************************************************
A toolbar's height: the upstream's fixed height (its rule inside it, so a
48 item overflows a 48 bar by its rule) at a text scale of 1, and a
minimum under a larger host text scale, so a scaled text action never
overflows it.

@param {Object} ctx    - Component context
@param {Number} height - The bar's height

@return {Object} - Style fragment
*********************************************************************/
export function barHeightOf (ctx, height) {

  // A scaled host grows the bar from its height
  const scale = ctx.config.textScale;

  // Let the bar grow with a larger text
  if (ctx.Utils.isNumber(scale) && scale > 1) {
    return { minHeight: height };
  }

  // The fixed height
  return { height: height };

}


/********************************************************************
The margins that align an item in its space: `left` keeps it at the
start, `right` at the end, anything else in the middle (`BottomToolbar/index.tsx:59-71`).

@param {String} [align] - `left`, `right` or `center`

@return {Object} - Style fragment
*********************************************************************/
export function alignmentOf (align) {

  // Start, end or middle
  if (align === 'left') {
    return { marginEnd: 'auto' };
  }

  // Push a right item to the end
  if (align === 'right') {
    return { marginStart: 'auto' };
  }

  // The middle
  return { marginEnd: 'auto', marginStart: 'auto' };

}
