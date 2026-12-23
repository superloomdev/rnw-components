// Info: FormLabel molecule. The label a field's `aria-labelledby` points
// at: the theme's field label type and color, disabled on request, and no
// margin - the gap above a field belongs to the control, not the label.
//
// Behavior: none - a label takes no input.
//
// Accessibility: the text carries the caller's `id`, so the control it
// labels can name itself by it.

import SPEC from './spec.form-label.js';


/********************************************************************
FormLabel factory.

@param {Object} ctx - Component context

@return {Function} - The FormLabel component
*********************************************************************/
export default function FormLabel (ctx) {

  // Bind the injected React
  const React = ctx.React;


  /********************************************************************
  FormLabel component.

  @param {Object} props - See `api.form-label.js`

  @return {Object} - React element
  *********************************************************************/
  function FormLabelComponent (props) {

    // Return the label in the color of its state
    return React.createElement(ctx.Registry.Text, {
      color: props.disabled === true ? 'field_label_disabled' : 'field_label',
      id: props.id,
      testID: props.testID,
      type: 'field_label'
    }, props.children);

  }

  // Name the component for the inspector
  FormLabelComponent.displayName = 'FormLabel';

  // Return the component
  return FormLabelComponent;

}

FormLabel.spec = SPEC;
