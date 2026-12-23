// Info: SkipToContent web half. The link and its two drawings; the
// dispatcher (`skip-to-content.js`) picks this half for web only.

import SPEC from './spec.js';


/********************************************************************
SkipToContent web factory.

@param {Object} ctx - Component context

@return {Function} - The SkipToContent web component
*********************************************************************/
export default function SkipToContentWeb (ctx) {

  // Bind the injected React and the host elements
  const React = ctx.React;
  const { Pressable, Text } = ctx.ReactNative;


  /********************************************************************
  SkipToContent web component.

  @param {Object} props - See `api.js`

  @return {Object} - React element
  *********************************************************************/
  function SkipToContentComponent (props) {

    // Read the focus and the place of the shown link
    const [focused, setFocused] = React.useState(false);
    const offset = ctx.metric('SkipToContent', 'offset');

    // Return the link, hidden until it has the focus
    return React.createElement(Pressable, {
      accessibilityRole: 'link',
      href: props.href === undefined ? '#main-content' : props.href,
      onFocus: function () {

        // Show the link
        setFocused(true);
      },
      onBlur: function () {

        // Hide the link again
        setFocused(false);
      },
      testID: props.testID,
      style: focused === true ? {
        backgroundColor: ctx.color('skip_link_container'),
        borderColor: ctx.color('skip_link_border'),
        borderWidth: ctx.metric('SkipToContent', 'borderWidth'),
        outlineStyle: 'none',
        height: ctx.metric('SkipToContent', 'height'),
        justifyContent: 'center',
        left: offset,
        paddingHorizontal: ctx.metric('SkipToContent', 'paddingInline'),
        position: 'absolute',
        top: offset,
        zIndex: ctx.metric('SkipToContent', 'level')
      } : {
        height: 1,
        left: 0,
        overflow: 'hidden',
        position: 'absolute',
        top: 0,
        width: 1
      }
    },
    React.createElement(Text, {
      style: [ctx.typeStyle('skip_link'), { color: ctx.color('skip_link_label'), textDecorationLine: 'underline' }]
    }, props.children === undefined ? 'Skip to main content' : props.children));

  }

  // Name the component for the inspector
  SkipToContentComponent.displayName = 'SkipToContent';

  // Return the component
  return SkipToContentComponent;

}

SkipToContentWeb.spec = SPEC;
