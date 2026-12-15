// Info: Upstream mount for the AccordionItem probe (recipes/m5-pilot.md). One
// AccordionItem inside a default Accordion, three mounts: open, closed,
// disabled. The body is 320 wide.

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'open': { open: true },
    'closed': {},
    'disabled': { disabled: true }
  }),
  target: '.cds--accordion__heading',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    heading: Object.freeze({ selector: '.cds--accordion__heading' }),
    arrow: Object.freeze({ selector: '.cds--accordion__arrow path' }),
    title: Object.freeze({ selector: '.cds--accordion__title' }),
    content: Object.freeze({ selector: '.cds--accordion__content', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.Accordion, null,
      React.createElement(upstream.AccordionItem, {
        title: 'Section one',
        open: props.open === true,
        disabled: props.disabled === true
      }, React.createElement('p', { style: upstream.fixtureTextStyle('bodyCompact01') }, 'Section one body text.')));
  }
});
