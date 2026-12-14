// Info: Upstream mount for the Accordion probe (recipes/m5-pilot.md). The
// upstream Accordion takes align/size/disabled/isFlush/ordered with
// AccordionItem children built from the recipe's items; the body is 320 wide.

export default Object.freeze({
  bodyWidth: 320,
  states: Object.freeze({
    'default': { items: [
      { title: 'Section 1', children: 'Section one body text.' },
      { title: 'Section 2', children: 'Section two body text.' },
      { title: 'Section 3', children: 'Section three body text.' }
    ] },
    'open': { items: [
      { title: 'Section 1', children: 'Section one body text.' },
      { title: 'Section 2', open: true, children: 'Section two body text.' },
      { title: 'Section 3', children: 'Section three body text.' }
    ] },
    'start': { align: 'start', items: [
      { title: 'Section 1', children: 'Section one body text.' },
      { title: 'Section 2', open: true, children: 'Section two body text.' },
      { title: 'Section 3', children: 'Section three body text.' }
    ] },
    'flush': { isFlush: true, items: [
      { title: 'Section 1', children: 'Section one body text.' },
      { title: 'Section 2', open: true, children: 'Section two body text.' },
      { title: 'Section 3', children: 'Section three body text.' }
    ] },
    'small': { size: 'sm', items: [
      { title: 'Section 1', children: 'Section one body text.' },
      { title: 'Section 2', open: true, children: 'Section two body text.' },
      { title: 'Section 3', children: 'Section three body text.' }
    ] },
    'large': { size: 'lg', items: [
      { title: 'Section 1', children: 'Section one body text.' },
      { title: 'Section 2', open: true, children: 'Section two body text.' },
      { title: 'Section 3', children: 'Section three body text.' }
    ] },
    'disabled': { items: [
      { title: 'Section 1', disabled: true, children: 'Section one body text.' },
      { title: 'Section 2', children: 'Section two body text.' },
      { title: 'Section 3', children: 'Section three body text.' }
    ] },
    'ordered': { ordered: true, items: [
      { title: 'Step 1', children: 'Step one body text.' },
      { title: 'Step 2', open: true, children: 'Step two body text.' },
      { title: 'Step 3', children: 'Step three body text.' }
    ] }
  }),
  target: '.cds--accordion__item:nth-child(1) .cds--accordion__heading',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.cds--accordion' }),
    item: Object.freeze({ selector: '.cds--accordion__item:nth-child(1)' }),
    lastItem: Object.freeze({ selector: '.cds--accordion__item:last-child' }),
    heading: Object.freeze({ selector: '.cds--accordion__item:nth-child(1) .cds--accordion__heading' }),
    arrow: Object.freeze({ selector: '.cds--accordion__item:nth-child(1) .cds--accordion__arrow path' }),
    title: Object.freeze({ selector: '.cds--accordion__item:nth-child(1) .cds--accordion__title' }),
    content: Object.freeze({ selector: '.cds--accordion__item:nth-child(1) .cds--accordion__content', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.Accordion, {
      align: props.align,
      size: props.size,
      disabled: props.disabled,
      isFlush: props.isFlush === true,
      ordered: props.ordered === true
    }, props.items.map(function (item) {
      return React.createElement(upstream.AccordionItem, {
        key: item.title,
        title: item.title,
        open: item.open === true,
        disabled: item.disabled === true
      }, React.createElement('p', { style: upstream.fixtureTextStyle('bodyCompact01') }, item.children));
    }));
  }
});
