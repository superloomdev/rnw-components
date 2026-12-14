// Info: The upstream side navigation the Navigation family's probe mounts
// share (Plan 0162 U6). It draws our SideNav's data shape in upstream's
// own composition: `items` (links, menus of links, dividers) inside one
// `SideNavItems`, then the children. The side navigation is
// `position: fixed` (`ui-shell/side-nav/_side-nav.scss:30-46`), 48 under
// the window's top for upstream's fixed header (`:48-50`); ours is in
// flow under a header its host places, so the mount stages the body and
// starts the navigation at the body's top (`insetBlockStart: 0`). Its
// overlay keeps upstream's own 48 (`:77-101`).

// The window decides the side: below lg (`--viewport 375`) the navigation
// is 0 wide until expanded and its overlay covers the window (`:52-54`,
// `:90-101`)
export const BODY_WIDTH = 320;

export const LINKS = Object.freeze([
  Object.freeze({ label: 'Dashboard', href: '#dashboard', icon: 'home' }),
  Object.freeze({ label: 'Documents', href: '#documents', icon: 'document', isActive: true }),
  Object.freeze({ label: 'Settings', href: '#settings', icon: 'settings' })
]);
export const MENU = Object.freeze({
  title: 'Resources',
  icon: 'cube',
  items: Object.freeze([
    Object.freeze({ label: 'Compute', href: '#compute' }),
    Object.freeze({ label: 'Storage', href: '#storage' }),
    Object.freeze({ label: 'Network', href: '#network' })
  ])
});
export const NAVIGATION = Object.freeze([LINKS[0], LINKS[1], MENU, Object.freeze({ divider: true }), LINKS[2]]);


/********************************************************************
One entry of the navigation: a link, a menu of links, or a divider.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} entry    - { label, href, icon, isActive, large, inLargeItem }, { title, icon, isActive, defaultExpanded, large, items } or { divider }
@param {Number} index    - The entry's key

@return {Object} - React element
*********************************************************************/
export function navigationEntry (React, upstream, entry, index) {

  if (entry.divider === true) {
    return React.createElement(upstream.SideNavDivider, { key: index });
  }
  const renderIcon = typeof entry.icon === 'string' ? upstream.icon(entry.icon) : undefined;
  if (Array.isArray(entry.items)) {
    return React.createElement(upstream.SideNavMenu, {
      defaultExpanded: entry.defaultExpanded === true,
      isActive: entry.isActive === true,
      key: index,
      large: entry.large === true,
      renderIcon: renderIcon,
      title: entry.title
    }, entry.items.map(function (item, itemIndex) {
      return React.createElement(upstream.SideNavMenuItem, { href: item.href, isActive: item.isActive === true, key: itemIndex }, item.label);
    }));
  }
  const link = React.createElement(upstream.SideNavLink, {
    href: entry.href,
    isActive: entry.isActive === true,
    key: index,
    large: entry.large === true,
    renderIcon: renderIcon
  }, entry.label);
  // A link inside a large item is as tall as a large link
  // (`_side-nav.scss:360-362`, a descendant rule)
  return entry.inLargeItem === true ? React.createElement(upstream.SideNavItem, { key: index, large: true }, link) : link;

}


/********************************************************************
The side navigation: our SideNav data shape in upstream's composition.
`expanded` is passed only when the state names it, so a state without it
is upstream's uncontrolled navigation.

@param {Object} React    - React
@param {Object} upstream - The upstream module plus `icon(name)`
@param {Object} props    - { expanded, isRail, isPersistent, isFixedNav, items, children }

@return {Object} - React element
*********************************************************************/
export function sideNav (React, upstream, props) {

  const options = {
    'aria-label': 'Side navigation',
    isFixedNav: props.isFixedNav === true,
    isPersistent: props.isPersistent !== false,
    isRail: props.isRail === true,
    style: { insetBlockStart: 0 }
  };
  if (typeof props.expanded === 'boolean') {
    options.expanded = props.expanded;
  }
  const entries = Array.isArray(props.items) ? props.items : [];
  return React.createElement(upstream.SideNav, options,
    entries.length > 0 ? React.createElement(upstream.SideNavItems, { key: 'items' }, entries.map(function (entry, index) {
      return navigationEntry(React, upstream, entry, index);
    })) : null,
    props.children);

}
