# s11 source facts - TreeView + Card

1. `@carbon/react es/components/TreeView/TreeNode.js:257-268` `calcOffset()`: `children && Icon` -> `depth + 1 + depth * .5`; `children` -> `depth + 1`; `Icon` -> `depth + 2 + depth * .5`; else `depth + 2.5`. Applied to the label: `style.marginInlineStart = `-${calcOffset()}rem`` and `style.paddingInlineStart = `${calcOffset()}rem``.
2. `@carbon/ibm-products es/components/Card/Card.js:20,23,26` + `CardFooter.js:24-42`: `primaryButtonKind = "primary"`, `secondaryButtonKind = "secondary"`; footer (`hasFooterButton`) renders when `secondaryButtonText` is set or `primaryButtonText` with `primaryButtonPlacement === "bottom"`.
3. `Card.js:87-140`: `clickable = hasClickEvent && !productive || hasClickEvent && productive && clickZone === "one"` - `role`/`tabIndex`/`onKeyDown` go on the card only for zone one (or a non-productive card); other zones pass the events to the inner clickable element instead.
