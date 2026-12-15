// Info: Upstream mount for the CopyButton probe (recipes/m5-pilot.md).
// upstream.CopyButton { iconDescription, feedback, feedbackTimeout, align,
// onClick } with no children; the body is 320 wide. `feedback` carries a
// long timeout so the bubble is still drawn when the probe reads it.
// `kind: ''` is the Default story's argument (`CopyButton.stories.js:19`):
// at v11.120.0 a bare CopyButton takes ButtonBase's primary kind.

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': {},
    'feedback': { autoPress: true, feedbackTimeout: 60000 },
    'small': { size: 'sm' },
    'large': { size: 'lg' }
  }),
  target: '.cds--copy-btn',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    button: Object.freeze({ selector: '.cds--copy-btn' }),
    icon: Object.freeze({ selector: '.cds--copy-btn svg path' }),
    tooltip: Object.freeze({ selector: '.cds--popover-content', optional: true })
  }),
  mount: function (React, upstream, props) {
    function Press (inner) {
      const host = React.useRef(null);
      React.useEffect(function () {
        if (inner.autoPress === true && host.current !== null) {
          const button = host.current.querySelector('.cds--copy-btn');
          if (button !== null) {
            button.click();
          }
        }
      }, []);
      return React.createElement('div', { ref: host, style: { display: 'contents' } }, inner.children);
    }
    return React.createElement(Press, { autoPress: props.autoPress === true },
      React.createElement(upstream.CopyButton, {
        kind: '',
        iconDescription: 'Copy to clipboard',
        feedback: 'Copied!',
        feedbackTimeout: props.feedbackTimeout || 2000,
        align: props.align,
        size: props.size,
        onClick: function () {}
      }));
  }
});
