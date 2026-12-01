# DataTable notes

## The table

The upstream table is a CSS table as wide as its container inside a horizontal scroller
(`_data-table.scss:38-41,126-130`): every column takes its width from every row's cells by the browser's automatic
table layout, the one the structured list draws. Each text cell, head or body, measures its text through a hidden
copy beside it and hands the Table its min-content and max-content widths, padding included; the expand column hands
in its fixed width. The Table measures its room and shares it out as the browser does
(`structured-list-layout.js` `distributeColumns`); past the columns' min-content widths it keeps them and its
content scrolls sideways, as the upstream's `overflow-x: auto` does. A sortable head cell's widths hold its arrow
(16 + label + 8 + 20 + 8).

The members draw from data as well as from children, since a state of one member is drawn as data
(`sample.*.js`): a Table draws a head from `columns` before its children and a body from `rows` after them, a
TableHead one row of `columns`, a TableBody its `rows` (`isExpanded` makes a parent row and `expansion` its child
row), a TableRow and a TableExpandRow a cell per text of `cells` after their children. DataTable takes the upstream's
data shape (`headers` `{ key, header }`, `rows` `{ id, <key>: value }`) and keeps the sort.

## Rows, sizes and rules

A row is at least the `size.*` step of the table's size (xs 24, sm 32, md 40, lg 48, xl 64; probe MATCH at every
size). The cell and head label paddings follow the size: none at lg with the text in the middle, xs 2 / 2, sm and md
7 / 6 (labels 7 / 7), xl 16 / 16 with the text at the top (`:627-757`). A sortable label's line is as tall as its
type (`sort/_data-table-sort.scss:39-56` `line-height: 1`) and its letters are not tracked: the label sits in a
button, whose browser style `letter-spacing: normal` neither the button's `font: inherit` (`:47`) nor
`utilities/_button-reset.scss:14-32` resets (probe: 'Name' 38.14, 'Protocol' 54.27, 'Port' 27.38 against the tracked
38.78, 55.55, 28.02, which made every sortable column 0.6 off).

Upstream collapses the rules: each cell's box holds half of the rule on either side and the upper cell's rule wins.
Ours draws each rule inside its cell: the rule below in `color.data_table_border`, and on the first row only a rule
above in the body's fill (the upstream's `border-block-start: 1px solid $layer`, which every other row's upper
neighbour covers). A row and a cell agree with the upstream within half a pixel; the last rule's outer half is the
perceptual gate's.

## Rules with more than one outcome (plan 0162 E17)

| Rule | Outcomes | Sample states |
|---|---|---|
| Width shared out (`:126-130`) | room to spare / a sortable head holding its arrow / one fixed column | Table `default`; `sortable`; TableExpandHeader `default` |
| Row size (`:627-757`) | xs / sm / md / lg / xl | Table `xs`, `sm`, `md`, `default`, `xl` |
| Text in the middle or at the top (`:754-757`) | lg and below / xl | TableCell `default` / `xl` |
| Hover (`:157-168`) | a plain row / a selected row (the hover fill, the selected-hover rule) | TableRow `default` hover / TableBody `selected` hover |
| Selected (`:539-615`) | first (the selected top rule) / middle / last (its rule in its fill) | TableBody `selectedFirst`, `selected`, `selectedLast` |
| Zebra (`:406-445`) | every second row filled, the others' rule in the body's fill | Table `zebra`, TableBody `zebra` |
| Sort (`sort/_data-table-sort.scss`) | not sortable / unsorted (arrow under the pointer or focus) / ascending / descending | TableHeader `default` / `sortable` hover / `sortAscending` / `sortDescending` |
| Sort arrow at xl (`:240-243`) | in the middle / 13 below the top | TableHeader `sortAscending` / `sortableXl` |
| Expand toggle (`TableExpandHeader.js`) | blank head cell / the expand-all button collapsed / expanded | TableExpandHeader `default` / `toggle` / `toggleExpanded` |
| Expand cell paddings (`:491-517`, `expandable:242-246`) | lg 8 / xs and sm 0 / md 4 / xl 10 and 22 | TableExpandRow `default`, `xs`, `md`, `xl` |
| Expanded (`expandable:41-123`) | collapsed (no child row) / expanded (the child row, no rule under the expand cell) | TableExpandRow `default` / `expanded`, TableBody `expanded` |
| Child row under a selected parent (`expandable:438-446`) | plain / the hover fill and the selected rule above | TableExpandedRow `default` / `selected` |
| Description cap, read from the window (`:109-121`) | none below md / 50ch from md / 80ch from lg | TableContainer `longDescription` in the narrow set / in the medium set / `longDescription` |
| Container header (`TableContainer.js`) | none / title / description / both | DataTable `default` / TableContainer `titleOnly` / `descriptionOnly` / `titled` |
| Selection column (`:450-532`) | checkbox 40 / radio 48 / after the expand cell (6 / 6, the next cell's start 8) | TableSelectRow `default` / `radio` / `expand`; TableSelectAll `expand` |
| Selection paddings by size (`:650-730`) | lg and xs none / sm and md 3 / 3 / xl at the top (13, a radio 16) | TableSelectAll `default`, `xs`, `sm`, `md`, `xl`; TableSelectRow `radioXl` |
| Head checkbox (`TableSelectAll.js`) | none / some (mixed) / every row | TableSelectAll `default` / `some` / `all` |
| Selection cell's rule (`expandable:223-228`) | the row's / none while its row is expanded | TableSelectRow `expand` / `expanded` |
| Child row's start (`expandable:81-92`) | 56 / 88 with a selection column | TableExpandedRow `default` / `selection` |
| Toolbar size (`action:16-27`) | lg 48 / sm 32 / xs 24 | TableToolbar `default` / `sm` / `xs` |
| Toolbar content (`action:322-330`) | shown / hidden under the batch bar | TableToolbarContent `default` / `batch` |
| Toolbar search (`action:52-325`) | persistent / expandable closed (hover) / open | TableToolbarSearch `default` / `expandable` / `expanded` |
| Toolbar menu (`action:160-290`) | closed (hover, focus) / open | TableToolbarMenu `default` / `open` |
| Batch summary (`TableBatchActions.js`) | one item / n items / with select all | TableBatchActions `one` / `default` / `selectAll` |
| Cancel rule (`action:421-449`) | shown / hidden under the pointer on the cancel or the action before it | TableBatchAction `default` / its `cancel` and `lastAction` hover |
| Skeleton (`DataTableSkeleton.js`) | header and toolbar / bare / head labels (three, in three columns, clear of the 262 room by 12.41) / zebra / one row / small | DataTableSkeleton `default` / `bare` / `headers` / `zebra` / `one` / `sm` |

The description's 50ch cap holds only in a window from md to below lg (`_data-table.scss:114-116`), which neither the
fidelity window (1280) nor the narrow set (375) opens: the reference's `medium` set draws it, both pages in an 800
window with a 720 body, where the probe reads 420. The cap is read from the window through `breakpoint.md` and
`breakpoint.lg`.

## Expansion

An expand column is as wide as its button: `control.data_table_expand_padding_start`, the button's
`control.data_table_expand_button_padding_inline` either side and the 16 glyph (40 at every size: the declared 24 to
40 widths are narrower than the button's content). The chevron turns down while its row is collapsed and up while it
is expanded. A TableExpandedRow draws only while the row before it is expanded and shares its hover, as upstream's
child row toggles its parent's hover class (`TableExpandedRow.js`). The first row of an expandable table and an
expanded row draw their rules in `color.data_table_expand_border` (`expandable:26-28,113-117`).

## Sorting

DataTable sorts as the upstream's DataTable does (`state/sorting.js`): a press on the column that sorts cycles
ascending, descending, none; another column starts ascending; numbers compare by value and text by the locale with
numeric runs. `sortKey` and `sortDirection` give the first sort; `onSort` is told each.

## Selection

TableSelectAll and TableSelectRow draw the library's Checkbox and RadioButton with their labels hidden: the label
names the control (Checkbox's and RadioButton's `hideLabel` composition prop, as upstream's InlineCheckbox and
RadioButton `hideLabel`). The column is fixed at its width; a checkbox stands in its 24 label with its box 2 below
(`:450-457`), the label 23 at xs (`:658-664`). A selection cell reports itself to the Table, so a child row under a
table with a selection column starts at 88 (upstream `tbody:has(td.cds--table-column-checkbox)`). Upstream's head
radio column is a blank head cell, and ours too. A checked row is a selected row only when the row says so
(`isSelected`): as upstream, the selection's owner sets both. The Table and its body draw a selection column from
data (`selection`, `checkbox` or `radio`).

## Toolbar

The toolbar is as tall as its size (xs 24, sm 32, lg 48; upstream's md and xl draw 48). Its content holds the
search, the menu and a primary button at its end; while the batch bar shows, the content is hidden (upstream moves it
below the toolbar's clip, so nothing of it draws). The search is the library's Search with no border: persistent,
it takes the content's free width; expandable, a square magnifier opens it (`xs` draws the field's `sm`, Search's
smallest). The menu is the library's OverflowMenu (its `fillOpenLeaf` and `panelLeaf` composition props carry the
toolbar's open fill and panel fill); its options are its TableToolbarAction children. The reference wraps the
table in a floating-menu container, so upstream's panel mounts in the cell, as ours does.

## Batch actions

The batch bar lies over the toolbar while it shows: the count (`1 item selected`, `n items selected`), with
`onSelectAll` a divider and `Select all (n)`, then the actions and `Cancel`. Its buttons are upstream's primary
buttons restyled (`action:360-420`), drawn by one part: 16 either side inside a 1 clear edge, the glyph 8 after the
label, the ring 2 inside the box. The cancel's rule hides while the cancel or the action before it is under the
pointer or focused; upstream names the third child (`nth-child(3)`), which is the action before the cancel with
three actions, as every state draws.

## Focus

The sort button, the batch actions, the collapsed toolbar search and the expand button draw their ring as an element
of their own (upstream's `focus-outline('outline')`, inside the box): it is mounted at rest with a clear border and
focus paints it, and the pressable draws no browser outline (`outlineStyle: 'none'`). A ring mounted on focus reads
to a host's focus check as content focus opened, and the browser's own outline then shows beside it (the demo's brand
reach check, U11: every one of these parts read `focus draws the browser ring` or `focus draws nothing`).

## Members

TableContainer, Table, TableHead, TableHeader, TableBody, TableRow, TableCell, TableExpandHeader, TableExpandRow,
TableExpandedRow, TableSelectAll, TableSelectRow, TableToolbar, TableToolbarContent, TableToolbarSearch,
TableToolbarMenu, TableToolbarAction, TableBatchActions, TableBatchAction and TableActionList carry `requires_parent`: each is drawn in a DataTable. TableContainer draws its header alone in its
states (it holds no table of its own).
