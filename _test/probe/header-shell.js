// Info: The upstream UI shell the Header family's probe mounts share
// (Plan 0162 U5). It draws our Header's data shape in upstream's own
// composition: `menuButton`, `name`, `navigation` (links and menus),
// `actions` (the global bar) and `panel`, inside one `Header`. The header
// is `position: fixed` (`ui-shell/header/_header.scss:33-41`), so every
// mount stages its body: the cell is the header's containing block.

// The window decides the body: the narrow probe (`--viewport 375`) draws a
// 320 body, the primary an 800 one
export const BODY_WIDTH = typeof window !== 'undefined' && window.innerWidth < 672 ? 320 : 800;

export const NAME = Object.freeze({ prefix: 'Acme', label: 'Platform', href: '#' });
export const LINKS = Object.freeze([
  Object.freeze({ label: 'Catalog', href: '#catalog' }),
  Object.freeze({ label: 'Docs', href: '#docs', isActive: true }),
  Object.freeze({ label: 'Support', href: '#support' })
]);
export const MENU = Object.freeze({
  label: 'Products',
  items: Object.freeze([
    Object.freeze({ label: 'Compute', href: '#compute' }),
    Object.freeze({ label: 'Storage', href: '#storage' }),
    Object.freeze({ label: 'Network', href: '#network' })
  ])
});
export const ACTIONS = Object.freeze([
  Object.freeze({ icon: 'search', label: 'Search' }),
  Object.freeze({ icon: 'notification', label: 'Notifications' }),
  Object.freeze({ icon: 'user', label: 'Account' })
]);


/********************************************************************
One navigation entry: a link, or a menu of links.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} item     - { label, href, isActive } or { label, items }
@param {Number} index    - The entry's key

@return {Object} - React element
*********************************************************************/
export function navigationItem (React, upstream, item, index) {

  if (Array.isArray(item.items)) {
    return React.createElement(upstream.HeaderMenu, { 'aria-label': item.label, key: index, menuLinkName: item.label },
      item.items.map(function (entry, entryIndex) {
        return React.createElement(upstream.HeaderMenuItem, { href: entry.href, isActive: entry.isActive === true, key: entryIndex }, entry.label);
      }));
  }
  return React.createElement(upstream.HeaderMenuItem, { href: item.href, isActive: item.isActive === true, key: index }, item.label);

}


/********************************************************************
The shell's children in upstream order: the menu button, the name, the
navigation, the global bar, the panel.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} props    - Our Header data shape

@return {Array} - React elements
*********************************************************************/
export function shellChildren (React, upstream, props) {

  const children = [];
  if (props.menuButton) {
    children.push(React.createElement(upstream.HeaderMenuButton, {
      'aria-label': props.menuButton.label,
      isActive: props.menuButton.isActive === true,
      isCollapsible: props.menuButton.isCollapsible === true,
      key: 'menuButton'
    }));
  }
  if (props.name) {
    children.push(React.createElement(upstream.HeaderName, { href: props.name.href, key: 'name', prefix: props.name.prefix || '' }, props.name.label));
  }
  if (props.navigation) {
    children.push(React.createElement(upstream.HeaderNavigation, { 'aria-label': props.navigation.label, key: 'navigation' },
      props.navigation.items.map(function (item, index) {
        return navigationItem(React, upstream, item, index);
      })));
  }
  if (props.actions) {
    children.push(React.createElement(upstream.HeaderGlobalBar, { key: 'actions' },
      props.actions.map(function (action, index) {
        const Glyph = upstream.icon(action.icon);
        return React.createElement(upstream.HeaderGlobalAction, {
          'aria-label': action.label,
          isActive: action.isActive === true,
          key: index,
          tooltipAlignment: index === props.actions.length - 1 ? 'end' : 'center'
        }, React.createElement(Glyph, { size: 20 }));
      })));
  }
  if (props.panel) {
    children.push(React.createElement(upstream.HeaderPanel, { expanded: props.panel.expanded === true, key: 'panel' }, props.panel.text));
  }
  return children;

}


/********************************************************************
The whole shell: a Header holding the children above.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} props    - Our Header data shape

@return {Object} - React element
*********************************************************************/
export function shell (React, upstream, props) {

  return React.createElement(upstream.Header, { 'aria-label': props.accessibilityLabel || 'Acme Platform' }, shellChildren(React, upstream, props));

}
