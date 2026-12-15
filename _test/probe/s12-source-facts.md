# s12 source facts - EmptyState + PageHeader

1. `@carbon/ibm-products es/components/EmptyStates/EmptyStateContent.js:25-33`: `HeadingComponent = headingAs ?? Heading` - the title renders through Carbon `Heading` by default; the action Button is `kind: action.kind || "tertiary"`, `size: "sm"`.
2. `@carbon/ibm-products es/components/PageHeader/PageHeader.js`: breadcrumbs render through `BreadcrumbWithOverflow`; rows shown per prop at scroll top are navigation/breadcrumbs (top bar), title+icon (+ collapse toggle), actionBar (page actions), subtitle, tags; the title carries the breadcrumb-size `sm` path via `BreadcrumbWithOverflow` (`PageHeaderActions`/`BreadcrumbWithOverflow` wire the `sm` breadcrumb and `md` page-action buttons).
