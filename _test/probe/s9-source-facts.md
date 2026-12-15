# s9 source facts - Tile family (@carbon/react 1.115.0 es/)

1. ExpandableTile (`es/components/Tile/Tile.js`): collapsed `max-height` is set imperatively as
   `tile.current.style.maxHeight = ${baseHeight + pad}px` where
   `baseHeight = tileMaxHeight > 0 ? tileMaxHeight : measured`
   (`measured = measuredAboveHeight || aboveTheFold.current?.scrollHeight || 0`) and
   `pad = tilePadding > 0 ? tilePadding : measuredPadding`
   (`measuredPadding` = computed `padding-top + padding-bottom` of the tile) - Tile.js:388-396
   (measurement at :370-378). When expanded the style is cleared to `""` (:390-391).
   `interactive` starts `true` (:339) and flips in a mount `useIsomorphicEffect`: true iff
   `getInteractiveContent`/`getRoleContent` finds interactive content in the above- or
   below-the-fold ref, or `slug || decorator` is present - Tile.js:380-389. `interactive` picks the
   render: `cds--tile--expandable--interactive` + `cds--tile__chevron--interactive` (:362-368,412,415)
   where the chevron alone is the toggle.

2. Disabled ClickableTile renders `Link` (`../Link/index.js`, Tile.js:13,118): the element stays
   `<a>` (`BaseComponent ?? "a"`, Link.js:38) with `role="link"` and `aria-disabled` true
   (Link.js:34-36); `href` is only assigned when `!disabled` so it is dropped (Link.js:33); click is
   `preventDefault` + `stopPropagation` (Link.js:40-43). Tile side: `tabIndex` dropped when disabled
   (`!href && !disabled ? 0 : void 0`, Tile.js:121), `onClick` dropped (Tile.js:122), and under the
   v12 default-icons branch `renderIcon` becomes `Error` with `cds--tile--disabled-icon` (Tile.js:112-116).

3. TileGroup `disabled` does NOT reach each RadioTile as a prop: `traverseAndModifyChildren` injects
   only `required, name, key, value, onChange: handleChange, checked: value === selected`
   (TileGroup.js:39-47); the group's `disabled` goes to the wrapping `<fieldset disabled>`
   (TileGroup.js:58-59) so inputs are inert through the fieldset mechanism. RadioTile's input
   `tabIndex` = the `tabIndex` prop (default `0`) while enabled and `void 0` (attribute removed) when
   its own `disabled` is true (RadioTile.js:30, :68).
