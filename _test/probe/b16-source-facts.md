# Batch 16 B0 - behavior facts (installed @carbon/react es source)

1. **Initial focus and return** - `components/ComposedModal/ComposedModal.js:119`: `selectorPrimaryFocus = "[data-modal-primary-focus]"`. Close returns focus to the launcher: `:230-231` `if (!enableDialogElement && !enablePresence && !open && launcherButtonRef) setTimeout(() => { launcherButtonRef.current?.focus(); }` and `:240` `const launcherButton = launcherButtonRef?.current;`. Danger emphasis lands the primary-focus selector on the footer primary button (danger -> secondary selection order lives inside the focus-manager wiring around `:196-210` `cds--modal--danger`).

2. **ModalBody overflow test and the 300 px no-fade rule** - `components/ComposedModal/ComposedModal.js:49-51` `isScrollable = !!contentRef.current && contentRef?.current?.scrollHeight > contentRef?.current?.clientHeight` (via `useResizeObserver`), and `:57` `[`${prefix}--modal-scroll-content--no-fade`]: height <= 300` - the fade is suppressed when the body's measured height is 300 px or less.

3. **ActionableNotification Escape** - `components/Notification/Notification.js:40` `function useEscapeToClose(ref, callback, override = true)`; `:476` `useEscapeToClose(ref, handleCloseButtonClick, closeOnEscape)`; `:430` `role = "alertdialog" ... closeOnEscape = true` - default true, wired to the notification's own ref (focus inside), and the alertdialog role pairs with the focus trap.

4. **NotificationIcon** - `components/Notification/Notification.js:142-146` `function NotificationIcon({ iconDescription, kind, notificationType }) { const IconForKind = iconTypes[kind]; if (!IconForKind) return null; return jsx(IconForKind, ...)` - one glyph per kind from `iconTypes`, `size` prop on the rendered icon (inline 20).

5. **BreadcrumbItem overflow cloning** - `components/Breadcrumb/BreadcrumbItem.js:33-40`: `if (child && typeof child.type !== "string" && childType?.displayName?.includes("OverflowMenu")) { const horizontalOverflowIcon = jsx(OverflowMenuHorizontal, ...); children: React.cloneElement(child, { ... menuOffset: { ...` - the overflow child is cloned with the horizontal icon and `menuOffset { top: 10, left: 59 }`; `:66` `children: child ? cloneElement(child, ...)` clones props onto any child.

6. **BreadcrumbSkeleton** - `components/Breadcrumb/Breadcrumb.Skeleton.js:25` `className: `${prefix}--link`` - each placeholder bar is a skeleton link element inside a `.cds--breadcrumb-item`; separators render per item as in Breadcrumb.
