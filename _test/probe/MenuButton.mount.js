// Info: Upstream mount for the MenuButton probe (recipes/m5-b15.md).
// upstream.MenuButton { label, kind, size, menuAlignment, disabled,
// menuTarget } with three items. `menuTarget` is a positioned wrapper inside
// the cell, so the fixed menu is a DOM descendant of the cell body; the
// opened states press the trigger in `prepare` before every read (the probe
// presses Escape after each interaction, which closes the menu).

export default Object.freeze({
  bodyWidth: 320,
  bodyHeight: 280,
  states: Object.freeze({
    'default': {},
    'open': { opened: true, $interactions: [] },
    'tertiary': { kind: 'tertiary' },
    'ghost': { kind: 'ghost' },
    'xs': { size: 'xs' },
    'sm': { size: 'sm', opened: true, $interactions: [] },
    'md': { size: 'md' },
    'alignStart': { menuAlignment: 'bottom-start', opened: true, $interactions: [] },
    'disabled': { disabled: true }
  }),
  target: '.cds--menu-button__trigger',
  interactions: Object.freeze(['hover', 'focus', 'pressed']),
  parts: Object.freeze({
    trigger: Object.freeze({ selector: '.cds--menu-button__trigger' }),
    chevron: Object.freeze({ selector: '.cds--menu-button__trigger svg' }),
    menu: Object.freeze({ selector: '.cds--menu', optional: true }),
    item: Object.freeze({ selector: '.cds--menu-item', optional: true }),
    itemLabel: Object.freeze({ selector: '.cds--menu-item__label', optional: true })
  }),
  prepare: function (body, props) {
    if (props.opened === true && body.querySelector('.cds--menu--open') === null) {
      const trigger = body.querySelector('.cds--menu-button__trigger');
      if (trigger !== null) {
        trigger.click();
      }
    }
  },
  mount: function (React, upstream, props) {
    function Host () {
      const host = React.useRef(null);
      const [target, setTarget] = React.useState(null);
      React.useEffect(function () {
        setTarget(host.current);
      }, []);
      return React.createElement('div', { ref: host, style: { height: '100%', position: 'relative', width: '100%' } },
        target === null ? null : React.createElement(upstream.MenuButton, {
          disabled: props.disabled === true,
          kind: props.kind,
          label: 'Actions',
          menuAlignment: props.menuAlignment,
          menuTarget: target,
          size: props.size
        },
        React.createElement(upstream.MenuItem, { label: 'First action' }),
        React.createElement(upstream.MenuItem, { label: 'Second action' }),
        React.createElement(upstream.MenuItem, { label: 'Third action' })));
    }
    return React.createElement(Host, null);
  },
  cells: Object.freeze([
    { part: 'trigger', prop: 'width', cell: 'control.menu_button_min_width', read: true },
    { part: 'chevron', prop: 'width', cell: 'control.button_icon_size' },
    { part: 'item', prop: 'height', cell: 'size.size_large', state: 'open' },
    { part: 'item', prop: 'height', cell: 'control.menu_item_height', state: 'sm' },
    { part: 'menu', prop: 'paddingTop', cell: 'control.menu_padding_block', state: 'open' },
    { part: 'menu', prop: 'backgroundColor', cell: 'color.list_container', state: 'open' }
  ])
});
