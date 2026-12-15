# B17 source facts (installed @carbon/react + @carbon/styles, verbatim)

1. `isActionSearch` (es/components/ContainedList/ContainedList.js): detected by the action's component type -
   `36: const isActionSearch = isSearchComponent(action);` - and where it renders: the action mounts in
   `51-52: className: \`${prefix}--contained-list__action\`, children: action` inside the header, and at
   `66: children: isActionSearch ? filteredChildren : children` it swaps the item list for `filteredChildren`
   (`filterChildren(children)` at :35) - the search filters items itself.
2. `disabled` on a non-clickable ContainedListItem (es/components/ContainedList/ContainedListItem/ContainedListItem.js):
   `17: const isClickable = onClick !== void 0;` - a non-clickable item renders `jsx("div", { className:
   \`${prefix}--contained-list-item__content\`, children: content })` (:36-38) with NO disabled attribute; `disabled`
   only reaches the `button` (:33-34 `disabled, onClick`). So disabled has no effect on a non-clickable item.
3. Ordered marker (scss/components/list/_list.scss): `:43 .#{$prefix}--list--ordered--native { list-style: decimal; }` -
   the number is the native ::marker; placement comes from `:33-35 .#{$prefix}--list--unordered:not(.#{$prefix}--list--nested)
   { margin-inline-start: $spacing-05; }` (unordered only), `:51-52 .#{$prefix}--list--nested { margin-inline-start:
   convert.to-rem(32px); }`, `:55-56 .#{$prefix}--list--nested .#{$prefix}--list__item { padding-inline-start:
   $spacing-02; }`, and `:59 .#{$prefix}--list--ordered:not(.#{$prefix}--list--nested) { counter-reset: item; }` (custom
   counter for non-native). OrderedList.js:20-28 renders a plain `<ol>` adding only `--list--nested` when nested.
