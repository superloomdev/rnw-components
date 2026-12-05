// Info: `react-native` for the mobile upstream's page bundles: react-native-web
// plus two changes. The one iOS-only module the upstream's ActionSheet imports
// is inert, since the web never draws the system sheet
// (`ActionSheet/index.tsx:177-179`). A `Modal` draws its content in place,
// filling its staged cell, as the TagSet reference pins its fixed layer to its
// cell, so each state's sheet or panel is measured in its own cell instead of
// the document's one portal. Not product code.

import React from 'react';
import { StyleSheet, View } from 'react-native-web';

export * from 'react-native-web';

export const ActionSheetIOS = Object.freeze({
  showActionSheetWithOptions: function () {}
});


/********************************************************************
A modal layer drawn in place: its children over its cell, or nothing
while it is not visible.

@param {Object} props - The upstream's Modal props ({ visible, children })

@return {Object} - React element, or null
*********************************************************************/
export function Modal (props) {

  // A modal that is not visible draws nothing
  if (props.visible === false) {
    return null;
  }

  // The layer fills its cell
  return React.createElement(View, { style: StyleSheet.absoluteFill, testID: 'upstream-modal' }, props.children);

}
