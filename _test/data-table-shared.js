// Info: Shared helpers of the data table family's tests: every sample
// state of a member rendered under every template, and the theme's values
// read as the browser serializes them.

import { buildNative } from './harness/system.js';
import { cssValue } from './harness/render.js';
import { TEMPLATE_NAMES, registryFor, renderSample } from './header-shared.js';

export { TEMPLATE_NAMES };

const SIZE_TOKENS = Object.freeze({ lg: 'size.size_large', md: 'size.size_medium', sm: 'size.size_small', xl: 'size.size_xlarge', xs: 'size.size_xsmall' });


/********************************************************************
Render one sample state of a member under a template.

@param {String} template - Template name
@param {String} name     - Component name
@param {Object} state    - Sample state

@return {Promise<Object>} - { container, t, color, px }
*********************************************************************/
export async function renderState (template, name, state) {

  const t = buildNative(template).tokens;
  const container = await renderSample(registryFor(template), name, state);
  return {
    color: function (property, leaf) {
      return cssValue(property, t['color.' + leaf]);
    },
    container: container,
    px: function (token) {
      return t[token] + 'px';
    },
    t: t
  };

}


/********************************************************************
A serialized color with the fully clear one spelled as the keyword: the
host serializes a clear fill as either form.

@param {String} value - The style value

@return {String} - The value
*********************************************************************/
export function paint (value) {

  return value === 'rgba(0, 0, 0, 0)' ? 'transparent' : value;

}


/********************************************************************
The row height token of a size.

@param {String} size - A table size, `lg` when absent

@return {String} - The token name
*********************************************************************/
export function sizeToken (size) {

  return SIZE_TOKENS[size === undefined ? 'lg' : size];

}


/********************************************************************
The table props a member's state draws in: its Table wrapper's.

@param {Object} state - Sample state

@return {Object} - The Table's props
*********************************************************************/
export function tableOf (state) {

  const wrapper = (state.wrappers || []).find(function (entry) {
    return entry.component === 'Table';
  });
  return wrapper === undefined ? {} : wrapper.props;

}
