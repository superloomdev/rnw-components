// Info: Focus behavior core for overlay components.
//
// Owns the managed-overlay obligations that are behavior, not appearance:
// record and restore focus, move focus in on open, wrap Tab inside the
// container, dismiss on Escape (web) or hardware back (Android), and emit
// the dialog semantics. It returns no geometry, zIndex, or token value.
//
// `active` separates the topmost overlay from the layers beneath it: only
// the active layer listens for dismissal or wraps Tab, so a stacked layer
// under a Modal never intercepts its input.


/********************************************************************
Build the focus behaviors for one component system.

@param {Object} deps - { Utils, React, ReactNative, platform, dom }
        `dom` is the dom.js family's reach helpers, wired by createBehaviors

@return {Object} - { useFocusTrap }
*********************************************************************/
export default function createFocusBehaviors (deps) {

  // Bind the dependencies and the host's focus surface
  const Utils = deps.Utils;
  const React = deps.React;
  const { AccessibilityInfo, BackHandler, findNodeHandle } = deps.ReactNative;
  const platform = deps.platform;
  const { focusNode, getActiveElement, onDocumentEvent, queryNodes } = deps.dom;


  /********************************************************************
  Focus trap hook for a single overlay layer.

  @param {Object}   options
  @param {Boolean}  options.isOpen          - Whether the overlay is open
  @param {Boolean}  [options.active]        - Whether this is the topmost layer
  @param {Boolean}  [options.trap]          - Whether Tab cycles inside it
  @param {Function} [options.onClose]       - Called on Escape/back/outside press
  @param {Object}   [options.initialFocusRef] - Focused on open (default: container)
  @param {Object}   [options.finalFocusRef]   - Focused on close (default: previous)

  @return {Object} - { containerRef, onOutsidePress, accessibilityProps }
  *********************************************************************/
  function useFocusTrap (options) {

    // Read the options; a layer traps and is active by default
    const isOpen = options.isOpen;
    const trap = options.trap !== false;
    const active = options.active !== false;

    // Init the container and the memory of the previous focus
    const containerRef = React.useRef(null);
    const previousFocusRef = React.useRef(null);

    // Latest-value box so an inline onClose never detaches and reattaches
    // the global listeners on every render.
    const onCloseRef = React.useRef(options.onClose);
    onCloseRef.current = options.onClose;


    // Focus memory lifecycle: record on open, restore on close or unmount.
    React.useEffect(function () {

      // Record nothing while the overlay is closed
      if (!isOpen) {
        return;
      }

      // Remember the focused element, which only the web can tell
      if (platform.os === 'web') {
        previousFocusRef.current = getActiveElement();
      }

      // Return the cleanup that restores the focus
      return function () {
        // Read the caller's own target at the time of the close
        const explicit = options.finalFocusRef && options.finalFocusRef.current;

        // Go back to the previous element when the caller names none
        if (!focusNode(explicit)) {
          focusNode(previousFocusRef.current);
        }
      };

      // finalFocusRef is a ref object; reading .current at cleanup time is
      // the point of the pattern, so it is intentionally not a dependency.
    }, [isOpen]);


    // Active lifecycle: only the topmost layer takes focus.
    React.useEffect(function () {

      // Take no focus while closed or beneath another layer
      if (!isOpen || !active) {
        return;
      }

      // Read the caller's own first target
      const initial = options.initialFocusRef && options.initialFocusRef.current;

      // Focus the container when the caller names no target
      if (!focusNode(initial)) {
        focusNode(containerRef.current);
      }

      // Native rendering remains unconfirmed; preserve the existing timing
      // workaround (two setAccessibilityFocus calls) rather than inventing a
      // different native behavior.
      if (platform.os !== 'web' && containerRef.current) {
        const tag = findNodeHandle(containerRef.current);

        // Move the reader's focus when the container has a native handle
        if (tag != null) {
          AccessibilityInfo.setAccessibilityFocus(tag);
          AccessibilityInfo.setAccessibilityFocus(tag);
        }
      }

    }, [isOpen, active]);


    // Dismissal input: Escape on web, hardware back on Android, only while
    // this layer is the active one.
    React.useEffect(function () {

      // Listen for nothing while closed or beneath another layer
      if (!isOpen || !active) {
        return;
      }

      // Listen for Escape on the web
      if (platform.os === 'web') {

        const handleKeyDown = function (event) {

          // Close on Escape, and leave every other key alone
          if (event.key === 'Escape' && typeof onCloseRef.current === 'function') {
            onCloseRef.current();
          }
        };

        return onDocumentEvent('keydown', handleKeyDown);
      }

      // Listen for the hardware back on Android
      if (platform.os === 'android') {

        // Handle the press on the back button
        const handleBackPress = function () {

          // Ask the caller to close
          if (typeof onCloseRef.current === 'function') {
            onCloseRef.current();
          }

          // Report the press as handled, so the host does not leave the screen
          return true;
        };

        // Listen with the handler above
        const subscription = BackHandler.addEventListener('hardwareBackPress', handleBackPress);

        // Return the cleanup of the listener
        return function () {
          // Remove the listener by the way this host offers
          if (subscription && typeof subscription.remove === 'function') {
            subscription.remove();
          } else if (typeof BackHandler.removeEventListener === 'function') {
            // An older host removes by the name and the handler
            BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
          }
        };
      }

    }, [isOpen, active]);


    // Tab wrapping: only while the layer is open, active, and trapping.
    React.useEffect(function () {

      // Watch no key unless this layer traps on the web
      if (!isOpen || !active || !trap || platform.os !== 'web') {
        return;
      }

      // Handle the Tab key at the two ends of the container
      const handleTabKey = function (event) {

        // Leave every other key alone
        if (event.key !== 'Tab') {
          return;
        }

        // Read the container
        const container = containerRef.current;

        // Leave when the container is not mounted
        if (!container) {
          return;
        }

        // List what can take the focus inside the container
        const focusable = queryNodes(container,
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        // Hold the focus when nothing inside can take it
        if (Utils.isEmptyArray(focusable)) {
          event.preventDefault();

          return;
        }

        // Name the two ends of the cycle
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        // Wrap at the end the key moves toward
        if (event.shiftKey) {
          // Going back from the first element lands on the last
          if (getActiveElement() === first) {
            event.preventDefault();
            focusNode(last);
          }
        } else if (getActiveElement() === last) {
          // Going on from the last element lands on the first
          event.preventDefault();
          focusNode(first);
        }

      };

      // Return the cleanup of the listener
      return onDocumentEvent('keydown', handleTabKey);

    }, [isOpen, active, trap]);


    // Handle a press outside the container
    const onOutsidePress = function () {

      // Ask the caller to close only when this layer is the topmost
      if (active && typeof onCloseRef.current === 'function') {
        onCloseRef.current();
      }
    };


    // A non-trapping popover is still a dialog; it is simply not modal.
    // `role` carries the ARIA name on every platform; `accessibilityRole`
    // would throw on Android, whose TalkBack enum has no dialog value
    const accessibilityProps = {
      role: 'dialog',
      'aria-modal': trap ? true : undefined,
      focusable: true
    };

    // Return the container's ref, its props and the press handler
    return {
      containerRef: containerRef,
      onOutsidePress: onOutsidePress,
      accessibilityProps: accessibilityProps
    };

  }


  // Return the family's public behavior
  return {
    useFocusTrap: useFocusTrap
  };

}
