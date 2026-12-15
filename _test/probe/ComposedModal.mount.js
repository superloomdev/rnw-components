// Info: Upstream mount for the ComposedModal probe (recipes/m5-b16.md), which
// also measures ModalHeader, ModalBody and ModalFooter. The dialog renders
// open inside a staged 640 x 400 body, as the Modal anchor's reference.

const LONG = Array.from({ length: 12 }, function (unused, index) {
  return 'Line ' + (index + 1) + ' of the long body text, long enough to overflow the dialog and scroll.';
}).join(' ');

export default Object.freeze({
  bodyWidth: 640,
  bodyHeight: 400,
  stage: true,
  states: Object.freeze({
    'default': { footer: { primaryButtonText: 'Save', secondaryButtonText: 'Cancel' } },
    'xs': { size: 'xs', footer: { primaryButtonText: 'Save', secondaryButtonText: 'Cancel' } },
    'sm': { size: 'sm', footer: { primaryButtonText: 'Save', secondaryButtonText: 'Cancel' } },
    'lg': { size: 'lg', footer: { primaryButtonText: 'Save', secondaryButtonText: 'Cancel' } },
    'danger': { danger: true, footer: { primaryButtonText: 'Delete', secondaryButtonText: 'Cancel' } },
    'three': { footer: { primaryButtonText: 'Save', secondaryButtons: [{ buttonText: 'Keep both' }, { buttonText: 'Cancel' }] } },
    'passive': {},
    'scrolling': { scrolling: true, footer: { primaryButtonText: 'Save', secondaryButtonText: 'Cancel' } }
  }),
  target: '.cds--modal-close',
  interactions: Object.freeze(['hover', 'focus']),
  parts: Object.freeze({
    scrim: Object.freeze({ selector: '.cds--modal' }),
    container: Object.freeze({ selector: '.cds--modal-container' }),
    header: Object.freeze({ selector: '.cds--modal-header' }),
    label: Object.freeze({ selector: '.cds--modal-header__label' }),
    heading: Object.freeze({ selector: '.cds--modal-header__heading' }),
    close: Object.freeze({ selector: '.cds--modal-close' }),
    closeIcon: Object.freeze({ selector: '.cds--modal-close__icon' }),
    content: Object.freeze({ selector: '.cds--modal-content' }),
    prose: Object.freeze({ selector: '.cds--modal-content > p' }),
    footer: Object.freeze({ selector: '.cds--modal-footer', optional: true }),
    buttons: Object.freeze({ selector: '.cds--modal-footer .cds--btn', all: true, optional: true })
  }),
  mount: function (React, upstream, props) {
    const footer = props.footer === undefined ? null : React.createElement(upstream.ModalFooter, {
      danger: props.danger === true,
      primaryButtonText: props.footer.primaryButtonText,
      secondaryButtonText: props.footer.secondaryButtonText,
      secondaryButtons: props.footer.secondaryButtons
    });
    return React.createElement(upstream.ComposedModal, {
      danger: props.danger === true,
      onClose: function () {
        return false;
      },
      open: true,
      preventCloseOnClickOutside: true,
      size: props.size
    },
    React.createElement(upstream.ModalHeader, { label: 'Account', title: 'Confirm the change' }),
    React.createElement(upstream.ModalBody, { hasScrollingContent: props.scrolling === true },
      React.createElement('p', null, props.scrolling === true ? LONG : 'The dialog body.')),
    footer);
  },
  cells: Object.freeze([
    { part: 'container', prop: 'width', cell: 'control.dialog_width_ratio', read: true },
    { part: 'container', prop: 'width', cell: 'control.dialog_width_ratio_xs', state: 'xs', read: true },
    { part: 'container', prop: 'width', cell: 'control.dialog_width_ratio_sm', state: 'sm', read: true },
    { part: 'container', prop: 'width', cell: 'control.dialog_width_ratio_lg', state: 'lg', read: true },
    { part: 'container', prop: 'backgroundColor', cell: 'color.dialog_container' },
    { part: 'container', prop: 'borderTopColor', cell: 'color.dialog_border' },
    { part: 'container', prop: 'borderTopWidth', cell: 'control.dialog_border_width' },
    { part: 'header', prop: 'paddingTop', cell: 'control.dialog_padding_top' },
    { part: 'header', prop: 'paddingLeft', cell: 'control.dialog_padding_inline' },
    { part: 'label', prop: 'type', cell: 'type.label01' },
    { part: 'label', prop: 'color', cell: 'color.text_secondary' },
    { part: 'heading', prop: 'type', cell: 'type.dialog_heading' },
    { part: 'heading', prop: 'color', cell: 'color.dialog_heading' },
    { part: 'close', prop: 'width', cell: 'control.icon_button_size' },
    { part: 'closeIcon', prop: 'width', cell: 'control.dialog_close_icon_size' },
    { part: 'content', prop: 'paddingTop', cell: 'control.dialog_body_padding_top' },
    { part: 'content', prop: 'paddingBottom', cell: 'control.dialog_body_padding_bottom' },
    { part: 'content', prop: 'type', cell: 'type.dialog_body' },
    { part: 'content', prop: 'color', cell: 'color.dialog_body' },
    { part: 'footer', prop: 'height', cell: 'control.dialog_actions_height' },
    { part: 'buttons', index: 0, prop: 'paddingTop', cell: 'control.dialog_action_padding_top' },
    { part: 'buttons', index: 0, prop: 'paddingBottom', cell: 'control.dialog_action_padding_bottom' },
    { part: 'buttons', index: 0, prop: 'width', cell: 'control.dialog_action_ratio', read: true },
    { part: 'buttons', index: 0, prop: 'width', cell: 'control.dialog_action_ratio_three', state: 'three', read: true }
  ])
});
