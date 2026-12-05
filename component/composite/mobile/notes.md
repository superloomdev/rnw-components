# Mobile notes

## The family

Nine navigation and sheet patterns of the mobile upstream (the roster rows' pinned package) with no web twin, built for
every platform, the web included (`DECISIONS.md` 27), and measured as `parse-rn` rows: the reference page mounts the
upstream component through react-native-web, so its published style objects are what is drawn. Each upstream file is
`src/components/<Name>/index.tsx`; the line numbers below are that file's.

| Row | Upstream anatomy |
|---|---|
| BottomNavigationBar | A 49 row (`layer01`, a 1 `borderSubtle01` top rule) of equal tabs: each a 4 top rule (`borderInteractive` when active, else the bar's fill), 6 above a 20 glyph, 2 either side, the `label-01` label under it cut with an ellipsis, semibold when active; the glyph and label `iconSecondary`, `iconPrimary` active, `iconDisabled` disabled. Role `tablist` of `tab`s |
| TopNavigationBar | A column (`layer01`, a 1 `borderSubtle01` bottom rule): a 48 header row of a start seat, the title (`heading-compact-02`, centred, an ellipsis) over an optional subtitle (`helper-text-01`, `textSecondary`), and an end seat. A seat holds ghost icon buttons or a link (13 above and below, 16 at its outer side, 8 inner); its minimum width is 0 with no items, 50 with one item a side, 100 with more, the wider link's width with links. `headerMode` hides the centred title and draws it under the row as `heading-05` (16 either side, 8 below). Additional content 16 either side and below |
| BottomToolbar | A 49 row (`layer01`, 1 top rule), items spaced evenly: an icon item a 48 ghost icon button, a text item a link with 13 padding; each item aligned start, end or centred by auto margins |
| BottomToolbarPrimaryAction | A 48 row (1 top rule) with a 56 round `buttonPrimary` action (16 padding, a 24 glyph in `textOnColor`) raised 28 above it, 16 either side; items before and after it, start- and end-aligned, at the centre, the start or the end |
| ActionSheet | A sheet at the bottom of its layer (`layer01`, at most 480 wide, 16 from the edges unless `fullBleed`): a text area (22 top, 16 sides, a 1 `borderSubtle01` bottom rule) with the title (`heading-compact-01`) and an optional body (`helper-text-01`, `textHelper`), 8 under the last; options at most half the layer, scrolling, each 13 / 16 with its text and an optional 20 glyph at the end, a danger option on `buttonDangerPrimary`, a divider option a 1 `borderSubtle00` rule; the cancel option on `buttonSecondary`, its text `textOnColor`. On iOS the system sheet draws it (`adapters.ActionSheet`, `anatomy.action_sheet_widget`) |
| UiPanel | A modal layer: a 48 band at the top and the rest an `overlay` scrim, both closing it; the panel 48 short of the end (`layer01`, a 1 top rule) scrolling its items, 48 below the last; it fades in and out over 100 ms |
| UiPanelItem | A 48 row, top-aligned: optional start glyph (14 around a 20 glyph), the text (`heading-compact-02`, `textSecondary`, 16 either side, 13 above and below), an optional end glyph, and with children a chevron (down, up when open). Open: `backgroundSelected` fill, a 4 `borderInteractive` start indicator, its children under it (a 48 row each, 24 from the start with a glyph, 72 without, body text) |
| NavigationList | A column of NavigationListItems; the last has no rule |
| NavigationListItem | A row of at least 48 (`layer01`, a 1 `borderSubtle01` bottom rule): an optional selection control (48 seat, start or end), a pressable of the optional start glyph (48 seat, 14 padding), the content (13 above and below, 16 from the start, 30 with an unread badge: a 6 `buttonPrimary` dot at 17 / 22), an optional end text (`textSecondary`), end glyph and chevron, each 8 after. A subtitle (`helper-text-01`, `textSecondary`) under the text, or above it with `reverseSubText`, which moves the seats down to 29 |

## Rules with more than one outcome (plan 0162 E17)

| Rule | Outcomes | Sample states |
|---|---|---|
| Tab state (`BottomNavigationBar:62-70`) | inactive / active / disabled | BottomNavigationBar `default` (one active, one disabled, the rest inactive) |
| Tab label (`:84`) | fits / cut with an ellipsis | BottomNavigationBar `default` / `longLabel` |
| Tab count | three / five | BottomNavigationBar `three` / `default` |
| Seat width (`TopNavigationBar:168-176`) | no items (0) / one item a side (50) / more (100) / links (the wider link) | TopNavigationBar `title` / `items` / `manyItems` / `links` |
| Subtitle (`:158`) | with / without | TopNavigationBar `subtitle` / `title` |
| Header mode (`:157-158,210`) | centred title / page title under the row | TopNavigationBar `title` / `headerMode` |
| Additional content (`:211`) | with / without | TopNavigationBar `content` / `title` |
| Item kind (`BottomToolbar:51`) | icon / text | BottomToolbar `icons` / `text` |
| Link press (`helpers/index.tsx:67-76`, `Link/index.tsx:110`) | at rest / faded to `control.navigation_link_pressed_opacity` 0.8 while pressed / disabled, never pressed | TopNavigationBar `links`, BottomToolbar `text` and `aligned` at rest and `@pressed`; disabled in `bottom-toolbar.test.js` |
| Item alignment (`:59-71`) | start / end / centre | BottomToolbar `aligned` (one each) |
| Disabled item (`:55-57`) | enabled / disabled | BottomToolbar `icons` (one disabled) |
| Action position (`BottomToolbarPrimaryAction:131-156`) | centre / start / end | BottomToolbarPrimaryAction `default` / `left` / `right` |
| Action disabled (`:117-119`) | enabled / disabled | BottomToolbarPrimaryAction `default` / `disabled` |
| Item kind (`BottomToolbarPrimaryAction:84-104`) | glyph (48) / text (its share) | BottomToolbarPrimaryAction `default` / `text` |
| Sheet body (`ActionSheet:213-214`) | title alone (8 under it) / title and body (8 under the body) | ActionSheet `default` / `body` |
| Option kinds (`:220-245`) | plain / danger / divider / with a glyph | ActionSheet `default` (one each) |
| Danger label (`:230-232,248`) | primary template: `textPrimary` on `buttonDangerPrimary`, under 4.5:1 and exempt by its scoped contrast exception / default: `text_on_color` on its own danger fill, above 4.5:1 / a plain option's `textPrimary` on `layer01` in the primary template, not exempt, above 4.5:1 | ActionSheet `default` under both templates (one plain option, one danger option) |
| Divider on the last option (`:234-237`) | drawn / not drawn | ActionSheet `default` / `lastDivider` |
| Sheet width (`:75-76`) | the layer less 32 / 480 / the whole layer (`fullBleed`) | ActionSheet `default` (320 layer) / `wide` (600 layer) / `fullBleed` |
| Sheet widget (`:177-179`) | drawn / the system sheet (`anatomy.action_sheet_widget` `system`, the primary template's `platform.ios`) / no adapter: drawn, `adapter_missing` | every state on web, on Android and under the default template; the system sheet and the missing adapter in `action-sheet.test.js`, a stub adapter |
| System sheet danger (`:153-158`) | the first danger option destructive / none | `action-sheet.test.js` (the browser cannot draw the system sheet) |
| Panel items (`UiPanel:130`) | shown / hidden | UiPanel `default` (one hidden) |
| Panel fade (`UiPanel:78-92,104-113`) | transparent on the opening render, then shown over `motion.ui_panel_fade` 100 / at rest under reduced motion | UiPanel `default` (read at rest after the fade); `ui-panel.test.js` |
| Item children (`UiPanelItem:205-207`) | none / closed (chevron down) / open (chevron up, fill, indicator, children) | UiPanelItem `default` / `children` / `open` |
| Nested start (`:160`) | with a glyph (24) / without (72) | UiPanelItem `open` (one each) |
| Item glyphs (`:202-204`) | start / end / none | UiPanelItem `icons` / `default` |
| Item disabled (`:82-86,162-164`) | enabled / disabled | UiPanelItem `disabled` |
| Last item (`NavigationListItem:235-237`) | rule / no rule | NavigationList `default` |
| Subtitle (`:175-181`) | none / under / above (`reverseSubText`, seats at 29) | NavigationListItem `default` / `subText` / `reverseSubText` |
| Unread badge (`:101,183-185`) | without (16) / with (30, the dot) | NavigationListItem `default` / `unread` |
| End parts (`:247-253`) | end text / end glyph / chevron / none | NavigationListItem `end` (all three) / `default` |
| Selection (`:221,243,255`) | checkbox start / radio end / none | NavigationListItem `checkbox` / `radio` / `default` |
| Disabled (`:81,108,134`) | enabled / disabled | NavigationListItem `disabled` |

## Room rules (plan 0162 E13)

`python3 wip/0162-width-census.py list` over the nine folders prints no line: no rule reads the window. Two rules
read a room: TopNavigationBar's seats take the wider link's measured width, and ActionSheet's sheet is at most 480
wide inside its layer, which the `wide` state's layer passes.

## Reading the reference

- The mobile upstream names each weight of a family as a family of its own (the semibold face as one family), drawn
  from the same font files; the gates compare its family and its weight apart.
- Its light theme is g10 (`styles/colors.ts:2-3,202`), so a `parse-rn` row's light set draws ours under the primary
  template's g10 scheme, on the upstream's own page background.
- NavigationListItem's start glyph seat is 48 tall with 29 at its top and 14 at its bottom under a second line above
  the text (`:87,110-115`), 5 for a 20 glyph: a native layout lets the glyph overflow at 20, react-native-web shrinks
  it to about 4.5. Ours draws it at 20, as a device does; the `reverseSubText` state draws the moved seats with the end
  glyph and chevron, whose seats have no height.
- The upstream draws no focus at all. Ours draws the `border.width_02` ring in `color.focus` inside each pressable on
  keyboard focus only (a decision: keyboard users must see where they are), so a press, which focuses the pressable,
  draws the upstream's pressed fill and nothing else.
- The upstream's toolbars are a fixed 49 and 48 (`BottomToolbar/index.tsx:27-37`, `BottomToolbarPrimaryAction/index.tsx:44-53`),
  so a scaled text action overflows them. Ours keeps the fixed height at a text scale of 1 and makes it a minimum
  under a larger scale, where the structural gate requires no text to clip or overflow.
- A danger option's label keeps Text's own `textPrimary` on `buttonDangerPrimary` (`ActionSheet/index.tsx:230-232,248`):
  3.62:1 in g10. The primary template draws exactly that, and
  `_test/fixtures/contrast-exceptions.json` exempts it for ActionSheet on `color.action_sheet_option_danger` only; a
  plain option's label, the same color on `layer01`, still meets the minimum. The default template's danger fill is
  its own (`SEMANTIC.error`), with no upstream number to keep, so its `color.action_sheet_option_danger_label` is
  `{color.text_on_color}`, as its danger button's label is.
- UiPanelItem takes its nested rows as `items`, an array of item props, where the upstream names the prop `children`
  (`UiPanelItem/index.tsx:49`). In this library `children` is React's word for nodes, so a data array takes another
  name; the drawing is the same.
- ActionSheet's options are at most half of their parent's height (`ActionSheet/index.tsx:106-108`), a percentage of
  a sheet that sizes to its content, so no engine applies it: the sheet grows with its options. Ours draws them in a
  scroll view with no cap, which is the same drawing; the probe's `many` state measured the upstream's 576 tall.

