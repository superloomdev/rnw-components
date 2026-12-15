// Info: Upstream mount for the PageHeader probe (recipes/m6-s12.md):
// ibm-products' `PageHeader` (as `upstream.ibm`) at scroll top. Body 1280
// (the `lg` breakpoint). The rows the header draws: breadcrumbs, title,
// subtitle, page actions, children, tags. In a window below md
// (`--viewport 375`) the body is the narrow set's 320
// (`reference.page-header.js` `narrow`), and `trail` gives the breadcrumb
// fit five items (U4c).

const STATIC = { $interactions: [] };
const BREADCRUMBS = [
  { href: '#', key: 'b1', label: 'Breadcrumb 1', title: 'Breadcrumb 1' },
  { href: '#', key: 'b2', label: 'Breadcrumb 2', title: 'Breadcrumb 2' }
];
const ACTIONS = [
  { key: 'secondary', kind: 'secondary', label: 'Secondary button', onClick: function () {} },
  { key: 'primary', kind: 'primary', label: 'Primary button', onClick: function () {} }
];
const TRAIL = [1, 2, 3, 4, 5].map(function (n) {
  return { href: '#', key: 'b' + n, label: 'Breadcrumb ' + n, title: 'Breadcrumb ' + n };
});
const TAGS = [{ label: 'Tag one', type: 'blue' }, { label: 'Tag two', type: 'green' }];

export default Object.freeze({
  bodyWidth: typeof window !== 'undefined' && window.innerWidth < 672 ? 320 : 1280,
  states: Object.freeze({
    'default': Object.assign({ breadcrumbs: true, subtitle: true, actions: true, tags: true }, STATIC),
    'title': Object.assign({}, STATIC),
    'breadcrumbs': Object.assign({ breadcrumbs: true }, STATIC),
    'subtitle': Object.assign({ subtitle: true }, STATIC),
    'actions': Object.assign({ actions: true }, STATIC),
    'children': Object.assign({ children: true }, STATIC),
    'tags': Object.assign({ tags: true }, STATIC),
    'icon': Object.assign({ icon: true }, STATIC),
    'trail': Object.assign({ trail: true, actions: true }, STATIC)
  }),
  target: '.c4p--page-header',
  interactions: Object.freeze([]),
  parts: Object.freeze({
    root: Object.freeze({ selector: '.c4p--page-header' }),
    breadcrumbRow: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row', optional: true }),
    breadcrumbs: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row .cds--breadcrumb-item', all: true, optional: true }),
    // The breadcrumb column and its drawn list (U4a: the 60 / 40 section
    // rule at md and up, 75 / 25 below; `_page-header.scss:167-171,232-242,299-304`)
    breadcrumbColumn: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row .c4p--page-header__breadcrumb-column', optional: true }),
    breadcrumbList: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container > .cds--breadcrumb', optional: true }),
    // U4c: the action column beside it, the drawn items and the overflow
    // trigger (`PageHeader.js:313-335`, `BreadcrumbWithOverflow.js:151-155`)
    actionColumn: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row .c4p--page-header__action-bar-column', optional: true }),
    breadcrumbItems: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container > .cds--breadcrumb > .cds--breadcrumb-item', all: true, optional: true }),
    // Below md only the back link and the (hidden) title item are drawn
    // (`BreadcrumbWithOverflow/_breadcrumb-with-overflow.scss` breakpoint-down(md))
    backItem: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container .c4p--breadcrumb-with-overflow__breadcrumb-back', optional: true }),
    backLink: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container .c4p--breadcrumb-with-overflow__breadcrumb-back .cds--link', optional: true }),
    backIcon: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container .c4p--breadcrumb-with-overflow__breadcrumb-back svg', optional: true }),
    backSeparator: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container .c4p--breadcrumb-with-overflow__breadcrumb-back', pseudo: '::after', optional: true }),
    titleItem: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container .cds--breadcrumb-item:last-child', optional: true }),
    titleItemLink: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container .cds--breadcrumb-item:last-child .cds--link', optional: true }),
    breadcrumbOverflow: Object.freeze({ selector: '.c4p--page-header__breadcrumb-row nav.c4p--breadcrumb-with-overflow__breadcrumb-container .cds--overflow-menu', optional: true }),
    titleRow: Object.freeze({ selector: '.c4p--page-header__title-row', optional: true }),
    title: Object.freeze({ selector: '.c4p--page-header__title' }),
    titleIcon: Object.freeze({ selector: '.c4p--page-header__title-icon', optional: true }),
    subtitleRow: Object.freeze({ selector: '.c4p--page-header__subtitle-row', optional: true }),
    subtitle: Object.freeze({ selector: '.c4p--page-header__subtitle', optional: true }),
    actions: Object.freeze({ selector: '.c4p--page-header__page-actions .cds--btn', all: true, optional: true }),
    // U4c: the drawn page actions in the title row, without the hidden
    // sizing copies (`ButtonSetWithOverflow.js:122-141`)
    actionSet: Object.freeze({ selector: '.c4p--page-header__title-row .c4p--button-set-with-overflow__button-container--visible', optional: true }),
    actionButtons: Object.freeze({ selector: '.c4p--page-header__title-row .c4p--button-set-with-overflow__button-container--visible .cds--btn', all: true, optional: true }),
    availableRow: Object.freeze({ selector: '.c4p--page-header__available-row', optional: true }),
    tags: Object.freeze({ selector: '.c4p--page-header .cds--tag', all: true, optional: true }),
    navigationRow: Object.freeze({ selector: '.c4p--page-header__navigation-row', optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(upstream.ibm.PageHeader, {
      breadcrumbs: props.trail === true ? TRAIL : props.breadcrumbs === true ? BREADCRUMBS : undefined,
      children: props.children === true ? React.createElement('div', { style: upstream.fixtureTextStyle('bodyCompact01') }, 'Available row content') : undefined,
      pageActions: props.actions === true ? ACTIONS : undefined,
      pageActionsOverflowLabel: 'More actions',
      subtitle: props.subtitle === true ? 'Optional subtitle if necessary' : undefined,
      tags: props.tags === true ? TAGS : undefined,
      title: props.icon === true ? { icon: upstream.icon('document'), text: 'Page title' } : 'Page title'
    });
  },
  cells: Object.freeze([
    { part: 'root', prop: 'backgroundColor', cell: 'color.page_header_container', state: 'title' },
    { part: 'title', prop: 'type', cell: 'type.page_header_title', state: 'title' },
    { part: 'title', prop: 'color', cell: 'color.page_header_title', state: 'title' },
    { part: 'title', prop: 'minHeight', cell: 'control.page_header_title_min_height', state: 'title' },
    { part: 'breadcrumbRow', prop: 'minHeight', cell: 'control.page_header_breadcrumb_height', state: 'breadcrumbs' },
    { part: 'subtitle', prop: 'type', cell: 'type.page_header_subtitle', state: 'subtitle' },
    { part: 'subtitle', prop: 'color', cell: 'color.page_header_subtitle', state: 'subtitle' },
    { part: 'subtitleRow', prop: 'marginTop', cell: 'control.page_header_subtitle_gap', state: 'subtitle' },
    { part: 'titleIcon', prop: 'height', cell: 'control.page_header_title_icon_size', state: 'icon' },
    { part: 'titleIcon', prop: 'marginRight', cell: 'control.page_header_title_icon_gap', state: 'icon' }
  ])
});
