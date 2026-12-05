// Info: The mobile upstream as a `parse-rn` mount reads it (`upstream` on the
// reference page, `upstream.native` on the probe page): its components
// through react-native-web, its colors, a safe-area provider with zero
// insets, and `icon(name)`, a semantic icon name's 20 asset from the icon
// set the upstream draws. The page bundles resolve `react-native` to
// `react-native-upstream-shim.js`. Not product code.

import { Text } from '@carbon/react-native/lib/module/components/Text/index.js';
import { BottomNavigationBar } from '@carbon/react-native/lib/module/components/BottomNavigationBar/index.js';
import { TopNavigationBar } from '@carbon/react-native/lib/module/components/TopNavigationBar/index.js';
import { BottomToolbar } from '@carbon/react-native/lib/module/components/BottomToolbar/index.js';
import { BottomToolbarPrimaryAction } from '@carbon/react-native/lib/module/components/BottomToolbarPrimaryAction/index.js';
import { ActionSheet } from '@carbon/react-native/lib/module/components/ActionSheet/index.js';
import { UiPanel } from '@carbon/react-native/lib/module/components/UiPanel/index.js';
import { UiPanelItem } from '@carbon/react-native/lib/module/components/UiPanelItem/index.js';
import { NavigationList } from '@carbon/react-native/lib/module/components/NavigationList/index.js';
import { NavigationListItem } from '@carbon/react-native/lib/module/components/NavigationListItem/index.js';
import { getColor } from '@carbon/react-native/lib/module/styles/colors.js';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Home from '@carbon/icons/es/home/20.js';
import Search from '@carbon/icons/es/search/20.js';
import Notification from '@carbon/icons/es/notification/20.js';
import User from '@carbon/icons/es/user/20.js';
import Settings from '@carbon/icons/es/settings/20.js';
import ArrowLeft from '@carbon/icons/es/arrow--left/20.js';
import Menu from '@carbon/icons/es/menu/20.js';
import Add from '@carbon/icons/es/add/20.js';
import Edit from '@carbon/icons/es/edit/20.js';
import Share from '@carbon/icons/es/share/20.js';
import Download from '@carbon/icons/es/download/20.js';
import Favorite from '@carbon/icons/es/favorite/20.js';
import ICONS from '../../data/icons.json';

// The upstream icon set's name -> its 20 asset
const ASSETS = Object.freeze({
  'home': Home, 'search': Search, 'notification': Notification, 'user': User, 'settings': Settings,
  'arrow--left': ArrowLeft, 'menu': Menu, 'add': Add, 'edit': Edit, 'share': Share, 'download': Download, 'favorite': Favorite
});


/********************************************************************
A semantic icon name's asset in the upstream's icon set.

@param {String} name - A semantic icon name of `data/icons.json`

@return {Object} - The icon asset
*********************************************************************/
function icon (name) {

  // Resolve through the icon map, then the asset list
  const asset = ASSETS[ICONS.icons[name].carbon];
  if (asset === undefined) {
    throw new TypeError('native-upstream: no asset for icon ' + name);
  }

  // The asset
  return asset;

}


export default Object.freeze({
  Text: Text,
  BottomNavigationBar: BottomNavigationBar,
  TopNavigationBar: TopNavigationBar,
  BottomToolbar: BottomToolbar,
  BottomToolbarPrimaryAction: BottomToolbarPrimaryAction,
  ActionSheet: ActionSheet,
  UiPanel: UiPanel,
  UiPanelItem: UiPanelItem,
  NavigationList: NavigationList,
  NavigationListItem: NavigationListItem,
  getColor: getColor,
  SafeAreaProvider: SafeAreaProvider,
  SAFE_AREA: Object.freeze({ frame: { x: 0, y: 0, width: 0, height: 0 }, insets: { top: 0, right: 0, bottom: 0, left: 0 } }),
  icon: icon
});
