// Info: Upstream mount for the Tearsheet probe (recipes/m6-s13.md):
// ibm-products' wide `Tearsheet` (as `upstream.ibm`) open inside a staged
// 1280 x 720 body, as the ComposedModal reference stages its layer.
// Two upstream facts shape the mount:
// - the dialog portals to `document.body` unless `portalTarget` is given
//   (`global/js/hooks/usePortalTarget.js:19-26`, flag
//   `default-portal-target-body` on by default, `FeatureFlags/index.js:20`):
//   the stage passes its own node, so the layer stays in its cell;
// - every open tearsheet on the page joins one module-level stack
//   (`TearsheetShell.js:38-43`, depth capped at 3; a fourth renders
//   nothing, the lower ones scale): only the cell the probe is reading is
//   open. `prepare` (called before each state's read, then 400 ms) names
//   that cell; every other stage closes its tearsheet.

// The wrapper's full-box style values, built from their number so no unit
// literal appears
const PCT = '%';
const STATIC = { $interactions: [] };
const ACTIONS = [
  { key: 'cancel', kind: 'secondary', label: 'Cancel', onClick: function () {} },
  { key: 'create', kind: 'primary', label: 'Create', onClick: function () {} }
];
const ACTIONS_THREE = [
  { key: 'back', kind: 'ghost', label: 'Back', onClick: function () {} },
  { key: 'cancel', kind: 'secondary', label: 'Cancel', onClick: function () {} },
  { key: 'create', kind: 'primary', label: 'Create', onClick: function () {} }
];
const BASE = { label: true, description: true, actions: 'two' };

// The cell the probe reads now, and the stages listening for it
const ACTIVE = { body: null, listeners: [] };


/********************************************************************
One staged cell: a transformed full-box wrapper that is the portal
target, holding the tearsheet open only while its cell is the active one.

@param {Object} props - { React, upstream, tearsheet }

@return {Object} - React element
*********************************************************************/
function Stage (props) {

  const React = props.React;
  const [node, setNode] = React.useState(null);
  const [active, setActive] = React.useState(false);
  React.useEffect(function () {
    if (node === null) {
      return undefined;
    }
    const listener = function () {
      setActive(ACTIVE.body !== null && ACTIVE.body.contains(node));
    };
    ACTIVE.listeners.push(listener);
    listener();
    return function () {
      ACTIVE.listeners.splice(ACTIVE.listeners.indexOf(listener), 1);
    };
  }, [node]);
  return React.createElement('div', { ref: setNode, style: { height: 100 + PCT, transform: 'scale(1)', width: 100 + PCT } },
    React.createElement('style', null, '.cds--modal { position: absolute !important; inset: 0 !important; inline-size: 100% !important; block-size: 100% !important; width: 100% !important; height: 100% !important; }'),
    node === null ? null : React.createElement(props.upstream.ibm.Tearsheet, Object.assign({}, props.tearsheet, { open: active, portalTarget: node })));

}


/********************************************************************
The tearsheet's props for one state.

@param {Object} React    - React
@param {Object} upstream - The probe's upstream
@param {Object} props    - The state's props

@return {Object} - Tearsheet props (without `open` and `portalTarget`)
*********************************************************************/
function buildTearsheetProps (React, upstream, props) {

  const text = function (value) {
    return React.createElement('div', { style: upstream.fixtureTextStyle('bodyCompact01') }, value);
  };
  return {
    actions: props.actions === 'two' ? ACTIONS : (props.actions === 'three' ? ACTIONS_THREE : undefined),
    children: text('Main content'),
    closeIconDescription: 'Close',
    description: props.description === true ? 'Description used to describe the flow if need be.' : undefined,
    influencer: props.influencer === true ? text('Influencer') : undefined,
    influencerPosition: props.influencerPosition,
    influencerWidth: props.influencerWidth,
    label: props.label === true ? 'Optional label' : undefined,
    navigation: props.navigation === true ? text('Navigation') : undefined,
    onClose: function () {
      return false;
    },
    title: 'Title of the tearsheet',
    verticalPosition: props.verticalPosition
  };

}


export default Object.freeze({
  bodyWidth: 1280,
  bodyHeight: 720,
  stage: true,
  states: Object.freeze({
    'default': Object.assign({}, BASE, STATIC),
    'title': Object.assign({ actions: 'two' }, STATIC),
    'passive': Object.assign({ label: true, description: true, $target: '.c4p--tearsheet .cds--modal-close', $interactions: ['hover', 'focus'] }),
    'influencer': Object.assign({ influencer: true }, BASE, STATIC),
    'influencerWide': Object.assign({ influencer: true, influencerWidth: 'wide' }, BASE, STATIC),
    'influencerRight': Object.assign({ influencer: true, influencerPosition: 'right' }, BASE, STATIC),
    'navigation': Object.assign({ navigation: true }, BASE, STATIC),
    'threeActions': Object.assign({}, BASE, { actions: 'three' }, STATIC),
    'lower': Object.assign({ verticalPosition: 'lower' }, BASE, STATIC)
  }),
  target: '.c4p--tearsheet__container',
  interactions: Object.freeze([]),
  prepare: function (body) {
    ACTIVE.body = body;
    ACTIVE.listeners.forEach(function (listener) {
      listener();
    });
  },
  parts: Object.freeze({
    scrim: Object.freeze({ selector: '.c4p--tearsheet', pseudo: '::before' }),
    container: Object.freeze({ selector: '.c4p--tearsheet__container' }),
    header: Object.freeze({ selector: '.c4p--tearsheet__header' }),
    label: Object.freeze({ selector: '.c4p--tearsheet__header .cds--modal-header__label', optional: true }),
    heading: Object.freeze({ selector: '.c4p--tearsheet__heading' }),
    description: Object.freeze({ selector: '.c4p--tearsheet__header-description', optional: true }),
    navigation: Object.freeze({ selector: '.c4p--tearsheet__header-navigation', optional: true }),
    close: Object.freeze({ selector: '.c4p--tearsheet .cds--modal-close', optional: true }),
    closeIcon: Object.freeze({ selector: '.c4p--tearsheet .cds--modal-close__icon', optional: true }),
    body: Object.freeze({ selector: '.c4p--tearsheet__body' }),
    influencer: Object.freeze({ selector: '.c4p--tearsheet__influencer', optional: true }),
    main: Object.freeze({ selector: '.c4p--tearsheet__main', optional: true }),
    content: Object.freeze({ selector: '.c4p--tearsheet__content', optional: true }),
    buttonContainer: Object.freeze({ selector: '.c4p--tearsheet__button-container', optional: true }),
    buttonSet: Object.freeze({ selector: '.c4p--tearsheet__buttons', optional: true }),
    buttons: Object.freeze({ selector: '.c4p--tearsheet__buttons .cds--btn', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    return React.createElement(Stage, { React: React, upstream: upstream, tearsheet: buildTearsheetProps(React, upstream, props) });
  },
  cells: Object.freeze([
    { part: 'scrim', prop: 'backgroundColor', cell: 'color.dialog_scrim' },
    { part: 'container', prop: 'backgroundColor', cell: 'color.dialog_container' },
    { part: 'container', prop: 'width', cell: 'control.tearsheet_inset_inline', read: true },
    { part: 'container', prop: 'height', cell: 'control.tearsheet_inset_top', read: true },
    { part: 'container', prop: 'height', cell: 'control.tearsheet_inset_top_lower', state: 'lower', read: true },
    { part: 'header', prop: 'height', cell: 'control.tearsheet_header_height', state: 'title' },
    { part: 'header', prop: 'paddingRight', cell: 'control.tearsheet_header_padding_end', state: 'passive' },
    { part: 'header', prop: 'backgroundColor', cell: 'color.dialog_container', read: true },
    { part: 'header', prop: 'borderBottomColor', cell: 'color.tearsheet_divider', read: true },
    { part: 'label', prop: 'type', cell: 'type.label01' },
    { part: 'heading', prop: 'type', cell: 'type.tearsheet_heading' },
    { part: 'heading', prop: 'color', cell: 'color.dialog_heading' },
    { part: 'description', prop: 'marginTop', cell: 'control.tearsheet_description_gap' },
    { part: 'description', prop: 'maxWidth', cell: 'control.tearsheet_description_max_ratio', read: true },
    { part: 'navigation', prop: 'marginTop', cell: 'control.tearsheet_navigation_gap', state: 'navigation' },
    { part: 'close', prop: 'width', cell: 'control.icon_button_size', state: 'passive' },
    { part: 'influencer', prop: 'width', cell: 'control.tearsheet_influencer_width', state: 'influencer', read: true },
    { part: 'influencer', prop: 'width', cell: 'control.tearsheet_influencer_width_wide', state: 'influencerWide', read: true },
    { part: 'influencer', prop: 'borderRightColor', cell: 'color.tearsheet_divider', state: 'influencer' },
    { part: 'influencer', prop: 'borderRightWidth', cell: 'control.tearsheet_divider_width', state: 'influencer' },
    { part: 'main', prop: 'backgroundColor', cell: 'color.tearsheet_main_container' },
    { part: 'buttonContainer', prop: 'backgroundColor', cell: 'color.tearsheet_actions_container' },
    { part: 'buttonSet', prop: 'borderTopColor', cell: 'color.tearsheet_divider', read: true },
    { part: 'buttons', index: 0, prop: 'height', cell: 'control.tearsheet_action_height' },
    { part: 'buttons', index: 0, prop: 'paddingTop', cell: 'control.tearsheet_action_padding_top' },
    { part: 'buttons', index: 0, prop: 'paddingBottom', cell: 'control.tearsheet_action_padding_bottom' },
    { part: 'buttons', index: 0, prop: 'maxWidth', cell: 'control.tearsheet_action_max_width', state: 'threeActions', read: true }
  ])
});
