// Info: Menu behavior - anchored placement for a menu surface and the
// collection state of its items (typeahead, highlight, selection). Owns
// geometry arithmetic and state only; the surface's appearance is the
// component's.

/********************************************************************
Build the menu behaviors for one component system.

@param {Object} deps - { Utils, React, ReactNative, platform, dom, OverlayContext? }
        `dom` is the dom.js family's reach helpers, wired by
        createBehaviors; `OverlayContext` is the overlay family's context,
        wired by createBehaviors; a context-free call gets an empty one

@return {Object} - { getMenuPosition, useMenuPosition, useMenuCollection }
*********************************************************************/
export default function createMenuBehaviors (deps) {

  // Bind the dependencies and the reach helpers in use
  const Utils = deps.Utils;
  const React = deps.React;
  const ReactNative = deps.ReactNative;
  const Debug = deps.Debug;
  const platform = deps.platform;
  // Inside a host the layer mounts `absolute` at the host's own
  // coordinates; unhosted keeps the window answer
  const OverlayContext = deps.OverlayContext === undefined ? React.createContext(null) : deps.OverlayContext;
  const { focusNode, getViewportSize, measureRect, nodeContains } = deps.dom;


  // Tell if a value is a number that geometry can use
  function finiteNumber (value) {

    // Return false for a value that is no number, or not a finite one
    return Utils.isNumber(value) && Number.isFinite(value);

  }

  // Turn a coordinate or a pair of them into a range
  function normalizeRange (value) {

    // Read a pair as the two ends of the range
    if (Array.isArray(value)) {
      // Drop the ends the caller left out
      const filtered = value.filter(function (entry) {
        // Keep an end that is present
        return !Utils.isNullOrUndefined(entry);
      });

      // Return the pair only when both ends are usable
      if (filtered.length === 2 && finiteNumber(filtered[0]) && finiteNumber(filtered[1])) {
        return [filtered[0], filtered[1]];
      }

      // Return no range for a pair with a missing end
      return null;
    }

    // Return a range of one point for a single coordinate
    return finiteNumber(value) ? [value, value] : null;

  }

  // Place the menu along one axis
  function fitMenuAxis (axis, name, spacing, topAlignment, preferEnd) {

    // At the anchor edge the surface starts (or ends) flush with the range's
    // start (end); a `-end` alignment or a `top` menu prefers the end side,
    // falling back to the start side, then clamping to the viewport margin
    const atStart = axis.max - spacing - axis.size - axis.anchor >= 0 ? axis.anchor - axis.offset : false;
    const atEnd = axis.reversedAnchor - axis.size >= 0 && axis.reversedAnchor <= axis.max - spacing
      ? axis.reversedAnchor - axis.size + axis.offset
      : false;
    const clamped = axis.max - spacing - axis.size;
    const candidates = preferEnd === true ? [atEnd, atStart, clamped] : [atStart, atEnd, clamped];

    // Keep a top menu at its anchor when the end side has no room
    if (topAlignment && candidates[0] === false && name === 'y') {
      candidates[0] = axis.anchor - axis.offset;
    }

    // Take the first side the menu fits on
    const best = candidates.find(function (candidate) {
      // Skip a side with no room
      return candidate !== false;
    });

    // Return the place, never closer to the edge than the margin
    return best >= spacing ? best : spacing;

  }

  // Find the point the menu opens at
  function getMenuPosition (options = {}) {

    // Read the options, with a neutral answer for each missing one
    const spacing = finiteNumber(options.spacing) ? options.spacing : 8;
    const menuSize = options.menuSize || { width: 0, height: 0 };
    const viewport = options.viewport || { width: 0, height: 0 };
    const menuAlignment = options.menuAlignment;
    const actionButtonWidth = options.actionButtonWidth;
    const rangeX = normalizeRange(options.x === undefined ? 0 : options.x);
    const rangeY = normalizeRange(options.y === undefined ? 0 : options.y);

    // Return the point outside the view when a coordinate is not usable
    if (!rangeX || !rangeY) {
      return { left: -1, top: -1 };
    }

    // Describe each axis by its space, its size and its anchor
    const axes = {
      x: {
        max: viewport.width,
        size: menuSize.width,
        anchor: rangeX[0],
        reversedAnchor: rangeX[1],
        offset: 0
      },
      y: {
        max: viewport.height,
        size: menuSize.height,
        anchor: rangeY[1],
        reversedAnchor: rangeY[0],
        offset: 0
      }
    };

    // Fit by the width of the button when the menu is wider
    if (finiteNumber(actionButtonWidth) && actionButtonWidth < axes.x.size &&
        (menuAlignment === 'bottom' || menuAlignment === 'top')) {
      axes.x.size = actionButtonWidth;
    }

    // Shift the anchor of an end-aligned menu that is wider than its button
    if (finiteNumber(actionButtonWidth) &&
        (menuAlignment === 'bottom-end' || menuAlignment === 'top-end') &&
        axes.x.anchor >= 87 && actionButtonWidth < axes.x.size) {
      const diff = axes.x.anchor + axes.x.reversedAnchor;
      axes.x.anchor = axes.x.anchor + diff;
    }

    // Read the side and the edge the alignment names
    const topAlignment =
      menuAlignment === 'top' || menuAlignment === 'top-end' || menuAlignment === 'top-start';
    // An `-end` alignment hangs the surface's end on the range's end; a `top`
    // alignment ends the surface at the range's start (the container's top)
    const endAligned = menuAlignment === 'bottom-end' || menuAlignment === 'top-end';
    // `fit: false` places by direction alone, as upstream's FloatingMenu:
    // below or above the anchor, start- or end-aligned, with no viewport
    // fitting or clamping
    if (options.fit === false) {
      return {
        left: endAligned ? rangeX[1] - menuSize.width : rangeX[0],
        top: topAlignment ? rangeY[0] - menuSize.height : rangeY[1]
      };
    }

    // Return the fitted point of each axis
    return {
      left: fitMenuAxis(axes.x, 'x', spacing, topAlignment, endAligned),
      top: fitMenuAxis(axes.y, 'y', spacing, topAlignment, topAlignment)
    };

  }

  // A fit that never converges loops a measure per commit (the surface's
  // own layout event re-fires measure, and a changed answer re-renders).
  // The cap ends the loop inside the open it started in: measures per
  // cycle, not the hook's life (D43)
  const MEASURE_CAP = 8;
  const CAP_WINDOW_MS = 1000;

  // Measure the menu and keep its fitted position
  function useMenuPosition (options = {}) {

    // Keep the latest options for the stable measure
    const latestRef = React.useRef(options);
    latestRef.current = options;
    const [position, setPosition] = React.useState(null);
    const capRef = React.useRef({ count: 0, since: 0, warned: false });
    const lastRef = React.useRef(null);

    // The overlay context at call time, not render time: `measure` is
    // memoized, and the host's size may arrive after mount
    const overlay = React.useContext(OverlayContext);
    const overlayRef = React.useRef(overlay);
    overlayRef.current = overlay;

    // Measure the menu and place it
    const measure = React.useCallback(function () {
      // Read the budget of measures
      const cap = capRef.current;
      const now = Date.now();

      // Start a new budget when the window of the last one is over
      if (now - cap.since > CAP_WINDOW_MS) {
        // Reset the count and its warning
        cap.count = 0;
        cap.since = now;
        cap.warned = false;
      }

      // Stop when the budget is spent
      if (cap.count >= MEASURE_CAP) {
        // Warn one time for each budget
        if (!cap.warned) {
          cap.warned = true;
          Debug.warn('useMenuPosition: 8 re-measures in one open; the fit did not converge');
        }

        // Leave the menu where it is
        return;
      }

      // Read the mounted menu
      const current = latestRef.current;
      const menu = current.menuRef && current.menuRef.current;

      // Leave when the menu is not mounted
      if (!menu) {
        return;
      }

      // Place the menu once its size is known
      const source = current.source || {};
      const finish = function (rect) {

        // Take the space from the caller, then from its source
        let viewport = source.viewport;

        // Ask the source when the caller gives no space
        if (!viewport && typeof source.getViewport === 'function') {
          const measured = source.getViewport();

          // Take the measured space when the source could answer
          if (measured && measured.success) {
            viewport = { width: measured.width, height: measured.height };
          }
        }

        // Find the space from the host or from the window
        if (!viewport) {
          // Tell if a host holds the menu
          const host = overlayRef.current;
          const hosted = host !== null && host.hosted === true;

          // Pick the space of the host, of the native window or of the page
          if (hosted && host.size !== undefined) {
            // A hosted menu's x/y are already host coordinates, so the
            // space it fits is the host's own
            viewport = { width: host.size.width, height: host.size.height };
          } else if (platform.isNative && ReactNative.Dimensions !== undefined &&
              typeof ReactNative.Dimensions.get === 'function') {
            // There is no `window` on a native platform; the window the
            // layer's coordinates live in is Dimensions'
            viewport = ReactNative.Dimensions.get('window');
          } else {
            viewport = getViewportSize();
          }
        }

        // Read the width of the button from the caller, else from the container
        const container = current.containerRef && current.containerRef.current;
        let actionButtonWidth = current.actionButtonWidth;
        const containerRect = measureRect(container);

        // Take the width of the container when the caller names none
        if (actionButtonWidth === undefined && containerRect !== null) {
          actionButtonWidth = containerRect.width;
        }
        // No state write when the answer is unchanged: the surface's own
        // onLayout re-fires measure, and a same-position write would loop
        const next = getMenuPosition({
          x: current.x,
          y: current.y,
          menuAlignment: current.menuAlignment,
          menuSize: { width: rect.width, height: rect.height },
          viewport: viewport,
          spacing: current.spacing,
          actionButtonWidth: actionButtonWidth,
          fit: current.fit
        });
        // Only a changed answer can re-render, so only a changed answer can
        // loop: the budget spends on those, never on a re-measure that lands
        // on the same spot
        const last = lastRef.current;

        // Spend the budget only on a changed position
        if (last === null || last.left !== next.left || last.top !== next.top) {
          cap.count += 1;
          lastRef.current = next;
        }

        // Store the position only when it changed
        setPosition(function (previous) {
          // Keep the same object for the same position, to save a render
          return previous !== null && previous.left === next.left && previous.top === next.top ? previous : next;
        });
      };

      // Measure at once where the host can answer at once
      const menuRect = measureRect(menu);

      // Place the menu from that answer
      if (menuRect !== null) {
        finish(menuRect);
        return;
      }

      // Ask a native node for its place in the window
      if (typeof menu.measureInWindow === 'function') {
        menu.measureInWindow(function (x, y, width, height) {
          // Place the menu when the answer arrives
          finish({
            left: x,
            top: y,
            right: x + width,
            bottom: y + height,
            width: width,
            height: height
          });
        });
      }
    }, []);

    // A tracked anchor moves on scroll and resize: re-fit the surface when
    // the range it opens against changes
    const rangeX = normalizeRange(options.x === undefined ? 0 : options.x);
    const rangeY = normalizeRange(options.y === undefined ? 0 : options.y);
    React.useEffect(function () {
      // Measure again for the new range
      measure();
    }, [measure,
      rangeX === null ? 0 : rangeX[0], rangeX === null ? 0 : rangeX[1],
      rangeY === null ? 0 : rangeY[0], rangeY === null ? 0 : rangeY[1]]);

    // A new open cycle gets a fresh measure budget
    React.useEffect(function () {
      // Start the budget only when the menu opens
      if (options.active === true) {
        // Reset the count, its window and its warning
        const cap = capRef.current;
        cap.count = 0;
        cap.since = Date.now();
        cap.warned = false;
      }
    }, [options.active]);

    // The style the measured surface mounts with: inside a host `absolute`
    // at host coordinates on every platform; unhosted `fixed` at viewport
    // coordinates on the web, `absolute` at window coordinates on a native
    // platform. Before the first measure it sits at the point the menu
    // opened on
    const hosted = overlay !== null && overlay.hosted === true;

    // Return the style, the position and the measure
    return {
      layerStyle: {
        left: position === null ? (finiteNumber(latestRef.current.x) ? latestRef.current.x : 0) : position.left,
        position: hosted || platform.isNative ? 'absolute' : 'fixed',
        top: position === null ? (finiteNumber(latestRef.current.y) ? latestRef.current.y : 0) : position.top
      },
      position: position,
      measure: measure
    };

  }

  // Map each key to the move it asks for
  const DIRECTIONS = Object.freeze({
    ArrowDown: 'next',
    ArrowUp: 'previous',
    Home: 'first',
    End: 'last'
  });

  // Keep the items of a menu and its keyboard
  function useMenuCollection (options = {}) {

    // Keep the latest options for the stable handlers
    const latestRef = React.useRef(options);
    latestRef.current = options;
    const itemsRef = React.useRef([]);
    const [state, setState] = React.useState({
      items: [],
      hasIcons: false,
      hasSelectableItems: false
    });

    // Add an item to the menu
    const registerItem = React.useCallback(function (item) {
      // Return a cancel that does nothing for an entry with no ref
      if (item === null || typeof item !== 'object' || !item.ref) {
        return function () {};
      }

      // Drop the entries that are gone and an older entry of this item
      itemsRef.current = itemsRef.current.filter(function (entry) {
        // Keep a mounted entry of another item
        return entry.ref.current && entry.ref !== item.ref;
      });
      itemsRef.current.push(item);

      // Show the new list
      setState(function (previous) {
        // Return the list with the two flags as they were
        return {
          items: itemsRef.current.slice(),
          hasIcons: previous.hasIcons,
          hasSelectableItems: previous.hasSelectableItems
        };
      });

      // Return the cancel of the registration
      return function () {
        // Drop the entry of this item
        itemsRef.current = itemsRef.current.filter(function (entry) {
          // Keep each other entry
          return entry.ref !== item.ref;
        });

        // Show the shorter list
        setState(function (previous) {
          // Return the list with the two flags as they were
          return {
            items: itemsRef.current.slice(),
            hasIcons: previous.hasIcons,
            hasSelectableItems: previous.hasSelectableItems
          };
        });
      };
    }, []);

    // Reserve the room for icons, once an item has one
    const enableIcons = React.useCallback(function () {
      // Set the flag against the latest state
      setState(function (previous) {
        // Keep the same state when the flag is set already
        return previous.hasIcons
          ? previous
          : {
            items: previous.items,
            hasIcons: true,
            hasSelectableItems: previous.hasSelectableItems
          };
      });
    }, []);

    // Reserve the room for marks, once an item can be selected
    const enableSelectableItems = React.useCallback(function () {
      // Set the flag against the latest state
      setState(function (previous) {
        // Keep the same state when the flag is set already
        return previous.hasSelectableItems
          ? previous
          : {
            items: previous.items,
            hasIcons: previous.hasIcons,
            hasSelectableItems: true
          };
      });
    }, []);

    // Move the focus to an item
    const focusItem = React.useCallback(function (direction, currentRef) {
      // List the items that can take the focus
      const valid = itemsRef.current.filter(function (item) {
        // Keep a mounted item that is not disabled
        return item.ref.current && item.disabled !== true;
      });

      // Return no item when none can take the focus
      if (Utils.isEmptyArray(valid)) {
        return null;
      }

      // Find the item the move starts from
      const index = currentRef
        ? valid.findIndex(function (item) {
          // Match the item by its ref
          return item.ref === currentRef;
        })
        : -1;

      // Pick the item the move lands on
      let target = null;

      // Name the first item for a jump to the start
      if (direction === 'first') {
        target = valid[0];
      } else if (direction === 'last') {
        // A jump to the end lands on the last item
        target = valid[valid.length - 1];
      } else if (direction === 'next') {
        // A step forward wraps to the first item
        target = valid[(index + 1) % valid.length];
      } else if (direction === 'previous') {
        // A step back wraps to the last item
        target = valid[(index - 1 + valid.length) % valid.length];
      }

      // Focus the item when the move has one
      if (target) {
        focusNode(target.ref && target.ref.current);
      }

      // Return the item that took the focus
      return target;
    }, []);

    // Handle a key of the menu
    const onKeyDown = React.useCallback(function (event) {
      // Read the latest options
      const current = latestRef.current;

      // Close on Escape and on Tab
      if (event.key === 'Escape' || event.key === 'Tab') {
        // Claim Escape only, because Tab must still move the focus
        if (event.key === 'Escape' && typeof event.preventDefault === 'function') {
          event.preventDefault();
        }

        // Ask the caller to close
        if (typeof current.onRequestClose === 'function') {
          current.onRequestClose(event);
        }

        // Leave: the key is used up
        return;
      }

      // Read the move of this key
      const direction = DIRECTIONS[event.key];

      // Leave every other key alone
      if (!direction) {
        return;
      }

      // Move the focus
      const target = focusItem(direction, null);

      // Keep the page from scrolling when an item took the focus
      if (target && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
    }, [focusItem]);

    // Handle a focus that leaves the menu
    const onBlur = React.useCallback(function (event) {
      // Read the root of the menu
      const current = latestRef.current;
      const isRoot = current.isRoot !== false;
      const root = current.rootRef && current.rootRef.current;

      // Close only when the focus left the root menu
      if (isRoot && !Utils.isNullOrUndefined(root) && !nodeContains(root, event.relatedTarget)) {
        // Ask the caller to close
        if (typeof current.onRequestClose === 'function') {
          current.onRequestClose(event);
        }
      }
    }, []);

    // Return the actions, the handlers and the state
    return {
      registerItem: registerItem,
      enableIcons: enableIcons,
      enableSelectableItems: enableSelectableItems,
      focusItem: focusItem,
      containerProps: {
        onKeyDown: onKeyDown,
        onBlur: onBlur
      },
      state: {
        hasIcons: state.hasIcons,
        hasSelectableItems: state.hasSelectableItems,
        items: state.items
      }
    };

  }

  // Name the state keys for the callers that check them
  useMenuCollection.stateKeys = ['hasIcons', 'hasSelectableItems', 'items'];


  // Return the family's public behaviors
  return {
    getMenuPosition: getMenuPosition,
    useMenuPosition: useMenuPosition,
    useMenuCollection: useMenuCollection
  };

}
