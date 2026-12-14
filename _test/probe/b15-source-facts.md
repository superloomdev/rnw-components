# Batch 15 - source facts (read from `_test/node_modules/@carbon/react@1.115.0/es`, 2026-10-26)

Answers to the six "Behavior facts" in `recipes/m5-b15.md`. Line numbers are the shipped ESM build.

## 1. `Menu/MenuItem.js` handleClick: does a leaf item close the root menu?

Yes. A leaf item (plain, selectable, radio option) calls `requestCloseRoot` - the ROOT menu's close -
then its own `onClick`. An item with children only opens its submenu.

`Menu/MenuItem.js:87-92`:

```js
	function handleClick(e) {
		if (!isDisabled) if (hasChildren) openSubmenu();
		else {
			context.state.requestCloseRoot(e);
			if (onClick) onClick(e);
		}
	}
```

`requestCloseRoot` is the root Menu's `handleClose` (`Menu/Menu.js:41`):
`requestCloseRoot: isRoot ? handleClose : context.state.requestCloseRoot`.

## 2. `Menu/MenuItem.js`: the submenu's `offset` call verbatim

`Menu/MenuItem.js:46-51` (placement at :46 is `rtl ? "left-start" : "right-start"`):

```js
	middleware: [flip(), offset(({ placement }) => ({
		mainAxis: placement.startsWith("left") ? 10 : -6,
		crossAxis: -6
	}))],
```

So `mainAxis` is `-6` on the end side (default `right-start`), `+10` after a flip to the start side
(`left`/`left-start`), and `crossAxis` is `-6` always. That is `control.menu_submenu_offset_end` -6,
`control.menu_submenu_offset_start` 10, `control.menu_submenu_offset_block` -6.

## 3. `MenuItem.js` / `Menu.js`: ArrowLeft and Escape inside a submenu

`Menu/Menu.js:86-91`:

```js
	function handleKeyDown(e) {
		e.stopPropagation();
		if ((match(e, Escape) || match(e, Tab) || !isRoot && match(e, ArrowLeft)) && onClose) {
			e.preventDefault();
			handleClose();
		} else focusItem(e);
	}
```

Inside a submenu (`!isRoot`), both ArrowLeft and Escape run the submenu's `handleClose`; Escape is not
root-only. The submenu's `onClose` is wired in `MenuItem.js:188-191` to close only that submenu and
refocus the parent item:

```js
					onClose: () => {
						closeSubmenu();
						menuItem.current?.focus();
					},
```

`e.stopPropagation()` keeps the key from reaching the parent menu, so one Escape or ArrowLeft closes
one level. On the ROOT, `handleClose` (`Menu/Menu.js:82-84`) first runs `returnFocus()`
(`Menu/Menu.js:59-61`), focusing `focusReturn.current` - the element that was active when the menu
opened (`Menu/Menu.js:64-65`).

## 4. `OverflowMenu/OverflowMenu.js`: focus on open, and whether the roving focus wraps

Open focus: `OverflowMenu.js:84` defaults `selectorPrimaryFocus = "[data-floating-menu-primary-focus]"`,
passed to `FloatingMenu` at `OverflowMenu.js:272`. No rendered element carries
`data-floating-menu-primary-focus` (a repo-wide grep finds only the default), so the primary node is
null and `internal/FloatingMenu.js:136-141` falls to the first tabbable/focusable descendant - the
first enabled option's button (options are `role="menuitem"`, `tabIndex: -1`):

```js
	const focusMenuContent = (menuBody) => {
		const primaryFocusNode = selectorPrimaryFocus ? menuBody.querySelector(selectorPrimaryFocus) : null;
		const tabbableNode = menuBody.querySelector(selectorTabbable);
		const focusableNode = menuBody.querySelector(selectorFocusable);
		const focusTarget = primaryFocusNode || tabbableNode || focusableNode || menuBody;
		focusTarget.focus();
```

Roving: `OverflowMenu.js:195-208` wraps in both directions and skips disabled children:

```js
	const handleOverflowMenuItemFocus = ({ currentIndex = 0, direction }) => {
		const enabledIndices = Children.toArray(children).reduce((acc, curr, i) => {
			if (React.isValidElement(curr) && !curr.props.disabled) acc.push(i);
			return acc;
		}, []);
		const nextValidIndex = (() => {
			const nextIndex = enabledIndices.indexOf(currentIndex) + direction;
			switch (nextIndex) {
				case -1: return enabledIndices.length - 1;
				case enabledIndices.length: return 0;
				default: return nextIndex;
			}
		})();
		menuItemRefs.current[enabledIndices[nextValidIndex]]?.focus();
	};
```

Escape/Tab close and refocus the trigger: `OverflowMenu.js:185-186` calls `closeMenuOnEscape`, which
calls `focusMenuEl` -> `triggerRef.current.focus()` (`OverflowMenu.js:161-165`, `142-143`).

## 5. `MenuButton` / `useAttachedMenu.js`: Escape and item choice - focus returns to the trigger?

Yes. `MenuButton/index.js:53` builds `useAttachedMenu(triggerRef)`, whose `handleClose` is only
`setOpen(false)` (`internal/useAttachedMenu.js:33-35,49`); the Menu receives it as `onClose`
(`MenuButton/index.js:109`). The focus return lives in Menu itself: `handleClose`
(`Menu/Menu.js:82-84`) runs `returnFocus()` before `onClose`, and `focusReturn.current` was captured
as `document.activeElement` when the menu opened (`Menu/Menu.js:62-65`) - the trigger, since the
trigger's mousedown is `preventDefault`ed (`useAttachedMenu.js:40-42`) so it keeps focus. Escape
(`Menu/Menu.js:88-90`) and a leaf choice (`requestCloseRoot`, fact 1) both land on the root
`handleClose`, so both refocus the trigger.

## 6. `OverflowMenuItem/OverflowMenuItem.js`: the danger modifier class name on the `li`

`OverflowMenuItem/OverflowMenuItem.js:44-48`, on the `li` rendered as `Text as="li"` `role="none"`:

```js
	const overflowMenuItemClasses = cx(`${prefix}--overflow-menu-options__option`, {
		[`${prefix}--overflow-menu--divider`]: hasDivider,
		[`${prefix}--overflow-menu-options__option--danger`]: isDelete,
		[`${prefix}--overflow-menu-options__option--disabled`]: disabled
	}, wrapperClassName);
```

The class is `cds--overflow-menu-options__option--danger` (`prefix` = `cds`). `hasDivider` draws its
rule through `cds--overflow-menu--divider` on the same `li` (a prop-driven class, not an element).
