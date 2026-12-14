// Info: Upstream mount for the AccordionSkeleton probe (recipes/m5-pilot.md).
// upstream.AccordionSkeleton { count, open, align, isFlush, ordered }; the
// body is 320 wide. The skeleton is inert: no interactions.

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': { count: 4, open: true },
    'closed': { count: 4, open: false },
    'start': { count: 4, open: true, align: 'start' },
    'flush': { count: 4, open: true, isFlush: true }
  }),
  target: null,
  interactions: Object.freeze([]),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--accordion' }),
    openItem: Object.freeze({ selector: '.cds--accordion__item:nth-child(1)' }),
    heading: Object.freeze({ selector: '.cds--accordion__item:nth-child(1) .cds--accordion__heading' }),
    arrow: Object.freeze({ selector: '.cds--accordion__item:nth-child(1) .cds--accordion__arrow path' }),
    titleBar: Object.freeze({ selector: '.cds--accordion__item:nth-child(1) .cds--accordion__title' }),
    contentBars: Object.freeze({ selector: '.cds--accordion__item:nth-child(1) .cds--accordion__content .cds--skeleton__text', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.AccordionSkeleton, {
      count: props.count,
      open: props.open !== false,
      align: props.align,
      isFlush: props.isFlush === true,
      ordered: props.ordered === true
    });
  }
});
