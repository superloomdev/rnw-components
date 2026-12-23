// Info: OrderedList measurement reference. Upstream draws an `ol`: `n.`
// markers (lower-latin `a.` nested); `native` uses the browser's decimal
// `::marker`.
export default Object.freeze({
  kind: 'render-web',
  interactions: Object.freeze([]),
  additionalTargets: Object.freeze([]),
  body: Object.freeze({ width: 400, hang: Object.freeze({ start: 32 }) }),
  mount: function (React, upstream, props) {

    // Build the upstream items
    const items = (props.items || []).map(function (entry, index) {
      // Tell if the item is more than a text
      const object = typeof entry === 'object';

      // Return the item, with its own list inside when it has one
      return React.createElement(upstream.ListItem, { key: index }, object ? entry.label : String(entry),
        object && Array.isArray(entry.items) ? React.createElement(upstream.OrderedList, { native: props.native, nested: true },
          entry.items.map(function (child, childIndex) {
            // Draw one item of the inner list
            return React.createElement(upstream.ListItem, { key: childIndex }, typeof child === 'object' ? child.label : String(child));
          })) : null);
    });

    // Return the upstream list with the same items
    return React.createElement(upstream.OrderedList, { isExpressive: props.isExpressive, native: props.native }, items);
  }
  ,
  parts: Object.freeze({
    list: Object.freeze({ upstream: '.cds--list--ordered, .cds--list--ordered--native:not(.cds--list--nested)', ours: '[data-part="list"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'marginLeft', 'fontSize', 'lineHeight', 'letterSpacing', 'fontWeight'] }),
    items: Object.freeze({ upstream: '.cds--list__item', all: true, ours: '[data-part="item"]', measure: 'box', compare: ['x', 'y', 'width', 'height', 'paddingLeft', 'color'] }),
    // The native and nested lists draw the browser's `::marker`, which no
    // computed style reads; their `::before` has no box (width auto), so
    // the marker's x and size are left out and `cssLeft` places it
    markers: Object.freeze({ upstream: '.cds--list__item', pseudo: '::before', all: true, ours: '[data-part="marker"]', measure: 'box', optional: true, compare: ['y', 'cssLeft', 'color', 'fontSize'], except: ['x', 'width', 'height'] }),
    nested: Object.freeze({ upstream: '.cds--list--nested', ours: '[data-part="nestedList"]', measure: 'box', optional: true, compare: ['x', 'y', 'width', 'height', 'marginLeft'] }),
    nestedMarkers: Object.freeze({ upstream: '.cds--list--nested .cds--list__item', pseudo: '::before', all: true, ours: '[data-part="nestedList"] [data-part="marker"]', measure: 'box', optional: true, compare: ['y', 'cssLeft'], except: ['x', 'width', 'height'] })
  })
});
