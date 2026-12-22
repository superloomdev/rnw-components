// Info: Roving tab index for composite widgets.
//
// For tabs, radio groups, menus, switchers, trees, pagination navs.
// Exactly one item carries focusable=true; every other carries
// focusable=false. Arrows move the active index, Home and End jump to the
// ends, and movement loops or clamps by the loop option.
//
// focusable=false must be passed explicitly: react-native-web auto-assigns
// tabindex=0 to radio and checkbox roles, so omitting it leaves a tab stop
// on every item. On native there is no key handler - screen readers use
// swipe order, not tab order - but the item props are identical.


/********************************************************************
Build the roving behaviors for one component system.

@param {Object} deps - { React, platform }

@return {Object} - { useRovingTabIndex }
*********************************************************************/
export default function createRovingBehaviors (deps) {

  // Bind the injected React and the platform
  const React = deps.React;
  const platform = deps.platform;


  /********************************************************************
  Arrow/Home/End navigation over an indexable item set.

  @param {Object}   options
  @param {Number}   options.count               - Item count
  @param {Number}   options.activeIndex         - The focusable item's index
  @param {Function} [options.onActiveIndexChange] - Called with the next index
  @param {String}   [options.orientation]       - 'horizontal' (default) or 'vertical'
  @param {Boolean}  [options.loop]              - Wrap at the ends (default true)

  @return {Object} - { getItemProps, containerProps }
  *********************************************************************/
  function useRovingTabIndex (options) {

    // Read the options; the ends wrap by default
    const count = options.count;
    const activeIndex = options.activeIndex;
    const onActiveIndexChange = options.onActiveIndexChange;
    const orientation = options.orientation || 'horizontal';
    const loop = options.loop !== false;

    // Handle a key of the container
    const handleKeyDown = React.useCallback(function (event) {

      // An empty set has no valid index to move to
      if (count <= 0) {
        return;
      }

      // Name the two arrows of this orientation
      const isHorizontal = orientation === 'horizontal';
      const forwardKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
      const backwardKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';

      // Init the place the key moves to
      let nextIndex;

      // Find that place
      if (event.key === forwardKey) {
        nextIndex = activeIndex + 1;
      } else if (event.key === backwardKey) {
        // Move to the item before
        nextIndex = activeIndex - 1;
      } else if (event.key === 'Home') {
        // Jump to the first item
        nextIndex = 0;
      } else if (event.key === 'End') {
        // Jump to the last item
        nextIndex = count - 1;
      } else {
        return;
      }

      // Bring a place past an end back into the set
      if (loop) {
        // Wrap past the last item to the first
        if (nextIndex >= count) {
          nextIndex = 0;
        } else if (nextIndex < 0) {
          // Wrap past the first item to the last
          nextIndex = count - 1;
        }
      } else {
        nextIndex = Math.max(0, Math.min(count - 1, nextIndex));
      }

      // Only handled keys suppress the browser's default scroll/focus move
      event.preventDefault();

      // Report the move, but not a move to the same item
      if (nextIndex !== activeIndex && typeof onActiveIndexChange === 'function') {
        onActiveIndexChange(nextIndex);
      }

    }, [activeIndex, count, orientation, loop, onActiveIndexChange]);

    // Mark the one item that takes the focus
    const getItemProps = function (index) {

      // Return true for the active item alone
      return {
        focusable: index === activeIndex
      };
    };

    // Init the props of the container
    const containerProps = {};

    // Handle keys on the web only
    if (platform.os === 'web') {
      containerProps.onKeyDown = handleKeyDown;
    }

    // Return the props of the items and of the container
    return {
      getItemProps: getItemProps,
      containerProps: containerProps
    };

  }


  // Return the family's public behavior
  return {
    useRovingTabIndex: useRovingTabIndex
  };

}
