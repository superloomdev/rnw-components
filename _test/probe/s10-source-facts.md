# s10 source facts - Pagination + Grid (@carbon/react 1.115.0 es/)

1. `es/components/Pagination/Pagination.js`: defaults (:52)
   `itemText = (min, max) => `${min}–${max} items``,
   `itemRangeText = (min, max, total) => `${min}–${max} of ${total} items``,
   `pageText = (page) => `page ${page}``,
   `pageRangeText = (_current, total) => `of ${total} ${total === 1 ? "page" : "pages"}``.
   When each shows: the items count renders `itemRangeText(min,max,totalItems)` clamped to totalItems
   unless `pagesUnknown || !totalItems`, in which case `totalItems === 0` draws `itemRangeText(0,0,0)`
   else `itemText(pageSize*(page-1)+1, page*pageSize)` (:238). The right side: `pagesUnknown` renders a
   `pageText(page)` span (:242-244); otherwise `pageSelectNode == null && renderPageSelect` renders
   `${page} ${pageRangeText(page, totalPages)}`, else `pageRangeText(page, totalPages)` (:257).

2. `es/components/PaginationNav/PaginationNav.js`: defaults `itemsShown = 10`, `size = "lg"` (:153);
   `isSm = useMatchMedia(max-width: sm.width)` (:154); `numberOfPages` per size (:155-164): smallest sizes
   `itemsShown === 4 ? itemsShown : 5`, mid `clamp(itemsShown, 4, 7)`, largest `4`.
   `itemsDisplayedOnPage` initial = `itemsShown >= 4 && !isSm ? itemsShown : numberOfPages` (:168).
   `calculateCuts` (:49-67): `itemsDisplayedOnPage >= totalItems` -> `{front:0,back:0}`;
   `split = splitPoint || Math.ceil(itemsDisplayedOnPage / 2) - 1`;
   `frontHidden = page + 1 - split`;
   `backHidden = totalItems - page - (itemsDisplayedOnPage - split) + 1`;
   `frontHidden <= 1` -> `backHidden -= frontHidden <= 0 ? Math.abs(frontHidden) + 1 : 0; frontHidden = 0`;
   `backHidden <= 1` -> `frontHidden -= backHidden <= 0 ? Math.abs(backHidden) + 1 : 0; backHidden = 0`.
   Effect (:211-213): `splitPoint = itemsDisplayedOnPage - 3` while paging, else
   `itemsDisplayedOnPage > 4 ? 2 : 1`.

3. `es/components/Grid/Column.js` `getClassNameForBreakpoints` (:224-297): per breakpoint name
   (`sm,md,lg,xlg,max`): `true` -> `${prefix}--${name}:col-span-auto`; string -> `col-span-` + value
   minus `%` (`"50%"` -> `col-span-50`); number -> `col-span-${n}`; object -> `{span,offset,start,end}`:
   `offset` number -> `col-start-${offset > 0 ? offset + 1 : 'auto'}`, `start` -> `col-start-${start||'auto'}`,
   `end` -> `col-end-${end}`, `span` number -> `col-span-${span}`, `span` string -> `col-span-` + percent
   minus `%` and `continue`s. No classes at all -> bare `${prefix}--col` (:45-50 return).
