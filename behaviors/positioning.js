// Info: Anchored positioning - pure placement arithmetic for a floating
// surface relative to an anchor rectangle within a viewport, the hook that
// measures the anchor and applies it, and outside-press or escape dismissal.
// The offset is caller policy; nothing here reads a token.

/********************************************************************
Build the positioning behaviors for one component system.

@param {Object} deps - { Utils, React, ReactNative, platform, dom, OverlayContext? }
        `dom` is the dom.js family's reach helpers, wired by
        createBehaviors; `OverlayContext` is the overlay family's context,
        wired by createBehaviors; a context-free call gets an empty one

@return {Object} - { getAnchoredPosition, useAnchoredPosition, useLayerSpace, usePopoverDismiss, useViewportLayer, useViewportSize }
*********************************************************************/
export default function createPositioningBehaviors (deps) {

  // Bind the dependencies and the reach helpers in use
  const Utils = deps.Utils;
  const React = deps.React;
  const ReactNative = deps.ReactNative;
  const Debug = deps.Debug;
  const platform = deps.platform;
  const { focusNode, getComputedStyleOf, getViewportSize, measureRect, nodeContains, onDocumentEvent, onWindowEvent, requestFrame } = deps.dom;
  // The overlay host's context carries `origin`, the layer root's window
  // position; a native layer computes window coordinates and must shift
  // them back into the host's own space
  const OverlayContext = deps.OverlayContext === undefined ? React.createContext(null) : deps.OverlayContext;


  // Split a placement into its side and its alignment
  function parsePlacement (placement) {

    // Find the dash between the two parts
    const dashIndex = placement.indexOf('-');

    // Return the side alone when there is no dash
    if (dashIndex < 0) {
      return { base: placement, alignment: null };
    }

    // Return both parts
    return { base: placement.substring(0, dashIndex), alignment: placement.substring(dashIndex + 1) };

  }

  // Find the point a surface opens at
  function getAnchoredPosition (rect, placement = 'bottom', offset = 8, viewport = { width: 0, height: 0 }, flip = true, alignmentAxisOffset = 0, alignmentReach = null) {

    // Init the answer from the wanted placement
    const parsed = parsePlacement(placement);
    let base = parsed.base;
    const alignment = parsed.alignment;
    let actualPlacement = placement;
    let top = 0;
    let left = 0;

    // Turn to the other side when the wanted one has no room
    if (flip) {
      // Compare the anchor's edge with the edge of the space
      if (base === 'bottom' && rect.bottom + offset > viewport.height) {
        actualPlacement = alignment ? 'top-' + alignment : 'top';
        base = 'top';
      } else if (base === 'top' && rect.top - offset < 0) {
        // Open below when there is no room above
        actualPlacement = alignment ? 'bottom-' + alignment : 'bottom';
        base = 'bottom';
      } else if (base === 'right' && rect.right + offset > viewport.width) {
        // Open to the left when there is no room to the right
        actualPlacement = alignment ? 'left-' + alignment : 'left';
        base = 'left';
      } else if (base === 'left' && rect.left - offset < 0) {
        // Open to the right when there is no room to the left
        actualPlacement = alignment ? 'right-' + alignment : 'right';
        base = 'right';
      }
    }

    // Set the distance along the side
    if (base === 'bottom') {
      top = rect.bottom + offset;
    } else if (base === 'top') {
      // A top surface ends above the anchor
      top = rect.top - offset;
    } else if (base === 'right') {
      // A right surface starts after the anchor
      left = rect.right + offset;
    } else if (base === 'left') {
      // A left surface ends before the anchor
      left = rect.left - offset;
    }

    // An aligned edge meets the anchor's edge, or, with a reach, stands
    // that far past the anchor's middle
    const reach = typeof alignmentReach === 'number';

    // Align the surface across the side
    if (base === 'top' || base === 'bottom') {
      // Align it along the anchor's width
      if (alignment === 'start') {
        left = reach ? rect.left + rect.width / 2 - alignmentReach : rect.left;
      } else if (alignment === 'end') {
        // An end alignment meets the right edge
        left = reach ? rect.left + rect.width / 2 + alignmentReach : rect.right;
      } else {
        left = rect.left + rect.width / 2;
      }
    } else {
      // Align it along the anchor's height
      if (alignment === 'start') {
        top = reach ? rect.top + rect.height / 2 - alignmentReach : rect.top;
      } else if (alignment === 'end') {
        // An end alignment meets the bottom edge
        top = reach ? rect.top + rect.height / 2 + alignmentReach : rect.bottom;
      } else {
        top = rect.top + rect.height / 2;
      }
    }

    // Add the caller's own shift across the side
    if (base === 'top' || base === 'bottom') {
      left += alignmentAxisOffset;
    } else {
      top += alignmentAxisOffset;
    }

    // The position names the point on the anchor's edge the popover anchors
    // to; `shift` is the popover's own translation (in percents of itself) so
    // the right edge lands there: a top popover sits its bottom edge at the
    // point, a left one its right edge, and the cross axis centers unless an
    // alignment names an edge
    const shiftX = base === 'left' ? -100
      : (base === 'top' || base === 'bottom') ? (alignment === 'start' ? 0 : alignment === 'end' ? -100 : -50)
        : 0;
    const shiftY = base === 'top' ? -100
      : (base === 'left' || base === 'right') ? (alignment === 'start' ? 0 : alignment === 'end' ? -100 : -50)
        : 0;

    // Return the point, the side in use and the translation
    return {
      position: { top: top, left: left },
      actualPlacement: actualPlacement,
      shift: { x: shiftX, y: shiftY }
    };

  }

  // The space an unhosted layer positions against: the live window on the
  // web, `Dimensions.get('window')` on a native platform (there is no
  // `window` there, so an unguarded read would answer a zero box and make
  // every placement flip)
  function currentViewport () {

    // Read the window of a native host
    if (platform.isNative) {
      // Take a zero box when the host has no window to read
      const size = ReactNative.Dimensions !== undefined && typeof ReactNative.Dimensions.get === 'function'
        ? ReactNative.Dimensions.get('window')
        : { width: 0, height: 0 };
      return { width: size.width, height: size.height };
    }

    // Return the size of the page's window
    return getViewportSize();

  }

  // Describe the host for a caller with no source of its own
  function defaultSource () {

    // Return the platform and its space
    return {
      platform: platform.os,
      viewport: currentViewport()
    };

  }

  // Read the node behind an anchor
  function resolveAnchor (anchor) {

    // Return no node without an anchor
    if (Utils.isNullOrUndefined(anchor)) {
      return null;
    }

    // Return the node itself, or the one behind the ref
    return anchor.current === undefined ? anchor : anchor.current;

  }


  /********************************************************************
  The origin of the coordinate space a `position: fixed` layer resolves
  in: the nearest ancestor that is its fixed containing block - a
  transform, perspective, filter or backdrop-filter, a `contain` naming
  paint, layout, strict or content, or a `will-change` naming one of
  those - or {0, 0} when there is none. The layer mounts in the anchor's
  own subtree, so the walk starts at the anchor.

  @param {Object} element - DOM element
  @return {Object} - { x, y }
  *********************************************************************/
  function fixedSpaceOrigin (element) {

    // Walk up the ancestors
    for (let node = element.parentElement; node !== null && node !== undefined; node = node.parentElement) {
      // Read the style of the ancestor
      const style = getComputedStyleOf(node);

      // Return the page's origin where no style can be read
      if (style === null) {
        return { x: 0, y: 0 };
      }

      // Tell if a property has a value that is drawn
      const drawn = function (value) {

        // Return false for an empty value and for none
        return Utils.isString(value) === true && value.length && value !== 'none';
      };

      // Stop at the first ancestor that holds fixed layers
      if (drawn(style.transform) || drawn(style.perspective) || drawn(style.filter) || drawn(style.backdropFilter) ||
          /(paint|layout|strict|content)/.test(style.contain || '') || /(transform|perspective|filter)/.test(style.willChange || '')) {
        // Return the inside corner of its border
        const rect = measureRect(node);
        return { x: rect.x + (node.clientLeft || 0), y: rect.y + (node.clientTop || 0) };
      }
    }

    // Return the page's origin when no ancestor holds them
    return { x: 0, y: 0 };

  }

  // A measure whose answer never converges loops a write per commit; the
  // cap ends it inside the track cycle it started in (D43)
  const MEASURE_CAP = 8;
  const CAP_WINDOW_MS = 1000;

  // Compare two points
  function samePoint (a, b) {

    // Match a missing point only with a missing one
    if (a === null || a === undefined) {
      return b === null || b === undefined;
    }

    // Compare the two sides
    return b !== null && b !== undefined && a.left === b.left && a.top === b.top;

  }

  // Compare two translations
  function sameShift (a, b) {

    // Match a missing translation only with a missing one
    if (a === null || a === undefined) {
      return b === null || b === undefined;
    }

    // Compare the two directions
    return b !== null && b !== undefined && a.x === b.x && a.y === b.y;

  }

  // Compare two rectangles of the anchor
  function sameAnchorRect (a, b) {

    // Match a missing rectangle only with a missing one
    if (a === null || a === undefined) {
      return b === null || b === undefined;
    }

    // Compare the place and the size
    return b !== null && b !== undefined &&
      a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;

  }

  // Compare two answers of a measure
  function samePlacement (a, b) {

    // Match a missing answer only with the same missing one
    if (a === null || a === undefined || b === null || b === undefined) {
      return a === b;
    }

    // Compare each part of the answer
    return samePoint(a.position, b.position) &&
      a.actualPlacement === b.actualPlacement &&
      sameShift(a.shift, b.shift) &&
      sameAnchorRect(a.anchor, b.anchor);

  }

  // Measure the anchor and keep the position of its surface
  function useAnchoredPosition (options = {}) {

    // Read the options, with the default of each
    const placement = options.placement === undefined ? 'bottom' : options.placement;
    const offset = options.offset === undefined ? 8 : options.offset;
    const flip = options.flip !== false;
    const alignmentAxisOffset = options.alignmentAxisOffset === undefined ? 0 : options.alignmentAxisOffset;
    const alignmentReach = typeof options.alignmentReach === 'number' ? options.alignmentReach : null;
    const [state, setState] = React.useState({
      position: null,
      actualPlacement: placement,
      shift: null,
      anchor: null
    });
    const capRef = React.useRef({ count: 0, since: 0, warned: false });
    const lastRef = React.useRef(null);

    // The overlay context at call time, not render time: `measure` is
    // memoized, and the host's origin and size may arrive after mount
    const overlay = React.useContext(OverlayContext);
    const overlayRef = React.useRef(overlay);
    overlayRef.current = overlay;

    // Measure the anchor and place the surface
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
          Debug.warn('useAnchoredPosition: 8 re-measures in one open; the fit did not converge');
        }

        // Leave the surface where it is
        return;
      }

      // Read the mounted anchor
      const anchor = resolveAnchor(options.anchor);

      // Leave when the anchor is not mounted
      if (!anchor) {
        return;
      }

      // Read the platform and the space, the caller's own first
      const source = options.source || {};
      const defaults = defaultSource();
      const platform = source.platform || defaults.platform;
      const viewport = source.viewport || defaults.viewport;

      // Measure at once where the web can answer at once
      const measured = platform === 'web' ? measureRect(anchor) : null;

      // Place the surface from that answer
      if (measured !== null) {
        // Complete the rectangle and find the position
        const rect = {
          left: measured.x,
          top: measured.y,
          right: measured.x + measured.width,
          bottom: measured.y + measured.height,
          width: measured.width,
          height: measured.height
        };
        const computed = getAnchoredPosition(rect, placement, offset, viewport, flip, alignmentAxisOffset, alignmentReach);
        // Inside a host the answer a caller composes with is the host's own
        // space: the window rect shifts back by the host's origin, as the
        // native branch's measured rect does
        const current = overlayRef.current;
        const hosted = current !== null && current.hosted === true;
        const origin = hosted === true
          ? (current.origin !== undefined ? (typeof current.getOrigin === 'function' ? current.getOrigin() : current.origin) : { x: 0, y: 0 })
          : fixedSpaceOrigin(anchor);
        // No state write when the answer is unchanged: a caller's layout
        // effect may re-measure, and a same-position write would loop
        const next = {
          position: { left: computed.position.left - origin.x, top: computed.position.top - origin.y },
          actualPlacement: computed.actualPlacement,
          shift: computed.shift,
          anchor: { x: measured.x - origin.x, y: measured.y - origin.y, width: measured.width, height: measured.height }
        };
        // The budget spends on changed answers only: an identical measure
        // cannot re-render, so it cannot be the loop
        if (!samePlacement(lastRef.current, next)) {
          cap.count += 1;
          lastRef.current = next;
        }

        // Store the answer only when it changed
        setState(function (previous) {
          // Keep the same object for the same answer, to save a render
          return samePlacement(previous, next) ? previous : next;
        });

        // Leave: the web needs no second way to measure
        return;
      }

      // Ask a native node for its place in the window
      if (typeof anchor.measureInWindow === 'function') {
        anchor.measureInWindow(function (x, y, width, height) {
          // Inside a host on a native platform the host's space is the
          // coordinate space: the window rect shifts back by the host's
          // origin and the placement is bounded by the host's own size
          const current = overlayRef.current;
          const hosted = current !== null && current.hosted === true;
          const origin = hosted && current.origin !== undefined ? (typeof current.getOrigin === 'function' ? current.getOrigin() : current.origin) : { x: 0, y: 0 };
          const rect = {
            left: x - origin.x,
            top: y - origin.y,
            width: width,
            height: height,
            right: x - origin.x + width,
            bottom: y - origin.y + height
          };
          let measuredViewport;

          // Ask the caller's source for the space
          if (typeof source.getViewport === 'function') {
            // Read the space of the device
            const deviceViewport = source.getViewport();

            // Take the space when the source could answer
            if (deviceViewport && deviceViewport.success) {
              measuredViewport = { width: deviceViewport.width, height: deviceViewport.height };
            }
          }

          // Take the space of the host, else the window
          if (measuredViewport === undefined) {
            measuredViewport = hosted && current.size !== undefined
              ? { width: current.size.width, height: current.size.height }
              : currentViewport();
          }

          // Find the position in that space
          const computed = getAnchoredPosition(rect, placement, offset, measuredViewport, flip, alignmentAxisOffset, alignmentReach);
          const next = {
            position: computed.position,
            actualPlacement: computed.actualPlacement,
            shift: computed.shift,
            anchor: { x: rect.left, y: rect.top, width: rect.width, height: rect.height }
          };

          // Spend the budget only on a changed answer
          if (!samePlacement(lastRef.current, next)) {
            cap.count += 1;
            lastRef.current = next;
          }

          // Store the answer only when it changed
          setState(function (previous) {
            // Keep the same object for the same answer, to save a render
            return samePlacement(previous, next) ? previous : next;
          });
        });
      }

    }, [options.anchor, options.source, placement, offset, flip, alignmentAxisOffset, alignmentReach]);

    // A new track cycle gets a fresh measure budget
    React.useEffect(function () {
      // Start the budget only when the tracking starts
      if (options.track === true) {
        // Reset the count, its window and its warning
        const cap = capRef.current;
        cap.count = 0;
        cap.since = Date.now();
        cap.warned = false;
      }
    }, [options.track]);

    // A fixed surface does not scroll with its anchor: while tracking, every
    // scroll (any ancestor, so capture) or viewport resize re-measures it.
    // An external event is never a loop, so it restarts the cap's cycle
    React.useEffect(function () {
      // Listen for nothing unless the web tracks the anchor
      if (options.track !== true || platform.os !== 'web') {
        return undefined;
      }

      // Measure again after an outside event
      const onReflow = function () {

        // Start a new budget
        const cap = capRef.current;
        cap.count = 0;
        cap.since = Date.now();
        cap.warned = false;
        measure();
      };

      // Listen for each scroll and each resize
      const offScroll = onWindowEvent('scroll', onReflow, true);
      const offResize = onWindowEvent('resize', onReflow);

      // Return the cleanup of the two listeners
      return function () {
        // Remove both listeners
        offScroll();
        offResize();
      };
    }, [options.track, measure]);

    // A scrollIntoView can move the anchor a frame after the scroll
    // event itself fired: while tracking, re-measure on the frame the
    // anchor's rect actually changes (the cap bounds any loop)
    React.useEffect(function () {
      // Watch no frame unless the web tracks the anchor
      if (options.track !== true || platform.os !== 'web') {
        return undefined;
      }

      // Init the loop and the last rectangle
      let stopped = false;
      let last = null;
      let cancelFrame = function () {};
      const tick = function () {

        // End the loop after the cleanup
        if (stopped === true) {
          return;
        }

        // Read the rectangle of this frame
        const rect = measureRect(resolveAnchor(options.anchor));

        // Compare it when the anchor could be measured
        if (rect !== null) {
          // Write the rectangle as one text to compare
          const signature = String(rect.x) + ',' + String(rect.y) + ',' + String(rect.width) + ',' + String(rect.height);

          // Measure again only when the anchor has moved
          if (signature !== last) {
            last = signature;
            measure();
          }
        }

        // Ask for the next frame
        cancelFrame = requestFrame(tick);
      };

      // Start the loop
      cancelFrame = requestFrame(tick);

      // Return the cleanup of the loop
      return function () {
        // Stop the loop and its pending frame
        stopped = true;
        cancelFrame();
      };
    }, [options.track, measure]);

    // The style the measured layer mounts with: `fixed` at viewport
    // coordinates on the web, `absolute` on a native platform. Hosted on a
    // native platform the position was already converted into the host's
    // space at measure time, so the style mounts it directly. Before the
    // first measure the layer sits at the frame origin
    const layerStyle = {
      left: state.position === null ? 0 : state.position.left,
      position: platform.isNative ? 'absolute' : 'fixed',
      top: state.position === null ? 0 : state.position.top
    };

    // Return the position, the style and the measure
    return {
      position: state.position,
      actualPlacement: state.actualPlacement,
      shift: state.shift,
      anchor: state.anchor,
      layerStyle: layerStyle,
      measure: measure
    };

  }

  /********************************************************************
  The layer a viewport-covering surface mounts with. Inside a host the
  layer covers the host's space instead: `absolute` inset 0 on every
  platform, because a hosted layer is meant to live in the host's bounds
  (a staged cell, the app root), not the window's. Unhosted keeps the old
  answer: `fixed` sized to the live viewport on the web, `absolute` inset
  0 on a native platform.

  @return {Object} - The layer style
  *********************************************************************/
  function useViewportLayer () {

    // Read the space and the host
    const viewport = useViewportSize();
    const overlay = React.useContext(OverlayContext);
    const hosted = overlay !== null && overlay.hosted === true;

    // Return the box of the host, or the one of the window
    return hosted || platform.isNative
      ? { bottom: 0, left: 0, position: 'absolute', right: 0, top: 0 }
      : { height: viewport.height, left: 0, position: 'fixed', top: 0, width: viewport.width };

  }

  /********************************************************************
  The viewport's live size. A fixed layer sized to the screen reads it
  here: a component never touches `window` itself, and on a platform with
  no window the answer is the zero box.
  *********************************************************************/
  function useViewportSize () {

    // Init the size of the space
    const [size, setSize] = React.useState(function () {
      // Start at the size it has now
      return defaultSource().viewport;
    });

    // Follow the size while the component is mounted
    React.useEffect(function () {
      // Read the size again after a change
      const onResize = function () {

        // Store the new size
        setSize(defaultSource().viewport);
      };
      // The window on a native platform is Dimensions'; the web stays on
      // the resize listener
      if (platform.isNative) {
        // Listen for nothing when the host cannot notify
        if (ReactNative.Dimensions === undefined || typeof ReactNative.Dimensions.addEventListener !== 'function') {
          return undefined;
        }

        // Listen for a change of the window
        const subscription = ReactNative.Dimensions.addEventListener('change', onResize);

        // Return the cleanup of the listener
        return function () {
          // Remove the listener when the host gave a way to do it
          if (subscription !== null && subscription !== undefined && typeof subscription.remove === 'function') {
            subscription.remove();
          }
        };
      }

      // Listen for nothing on a host that is not the web
      if (platform.os !== 'web') {
        return undefined;
      }

      // Return the cleanup of the resize listener
      return onWindowEvent('resize', onResize);
    }, []);

    // Return the size
    return size;

  }

  /********************************************************************
  The space a layer lives in: the host's laid-out box when one is mounted
  and has reported one, else the viewport.

  @return {Object} - { width, height }
  *********************************************************************/
  function useLayerSpace () {

    // Read the host and the space around it
    const overlay = React.useContext(OverlayContext);
    const viewport = useViewportSize();
    // A hosted layer covers its host: before the host is measured its space is unknown (0), never the window - a fixed layer in a transformed stage resolves against the stage, not the viewport
    if (overlay !== null && overlay.hosted === true) {
      return overlay.size;
    }

    // Return the space of the window
    return viewport;

  }

  // Close a popover on Escape and on a press outside
  function usePopoverDismiss (options = {}) {

    // Keep the latest options and the memory of the pointer
    const latestRef = React.useRef(options);
    latestRef.current = options;
    const pointerInsideRef = React.useRef(false);
    const timerRef = React.useRef(null);
    const open = options.open === true;
    const eventSource = options.eventSource;

    // Remember a press that starts inside the content
    const onMouseDown = React.useCallback(function (event) {
      // Read the latest options and tell where the press is
      const current = latestRef.current;
      const timers = current.timerSource || { setTimeout: setTimeout, clearTimeout: clearTimeout };
      pointerInsideRef.current = Boolean(
        current.contentRef &&
        nodeContains(current.contentRef.current, event.target)
      );

      // Stop the timer of an earlier press
      if (timerRef.current !== null) {
        timers.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      // Forget the press after the blur it causes
      if (pointerInsideRef.current) {
        // Wait one turn, in which the blur arrives
        timerRef.current = timers.setTimeout(function () {
          // Clear the memory and the timer
          pointerInsideRef.current = false;
          timerRef.current = null;
        }, 0);
      }
    }, []);

    // Handle a focus that leaves the popover
    const onBlur = React.useCallback(function (event) {
      // Read where the focus goes
      const current = latestRef.current;
      const related = event.relatedTarget;

      // Keep the popover open for a press on its own content
      if (related === null && pointerInsideRef.current) {
        // Use the memory up for this one blur
        pointerInsideRef.current = false;
        return;
      }

      // Read the root of the popover
      const root = current.rootRef && current.rootRef.current;

      // Close only when the focus left the root
      if (!nodeContains(root, related)) {
        // Ask the caller to close
        if (typeof current.onRequestClose === 'function') {
          current.onRequestClose(event);
        }
      }
    }, []);

    // Stop the timer when the popover unmounts
    React.useEffect(function () {
      // Return the cleanup of the timer
      return function () {
        // Read the timers in use
        const current = latestRef.current;
        const timers = current.timerSource || { setTimeout: setTimeout, clearTimeout: clearTimeout };

        // Stop the timer when one is pending
        if (timerRef.current !== null) {
          timers.clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      };
    }, []);

    // Listen for the two ways out while the popover is open
    React.useEffect(function () {
      // Listen for nothing while the popover is closed
      if (!open) {
        return undefined;
      }

      // Handle a key of the source
      const onKeyDown = function (event) {

        // Leave every other key, and an Escape that is used up
        if (event.key !== 'Escape' || event.defaultPrevented) {
          return;
        }

        // Read the mounted content
        const current = latestRef.current;
        const content = current.contentRef && current.contentRef.current;

        // Leave an Escape from outside the content alone
        if (!nodeContains(content, event.target)) {
          return;
        }

        // Ask the caller to close
        if (typeof current.onRequestClose === 'function') {
          current.onRequestClose(event);
        }

        // Return the focus to the trigger
        focusNode(current.triggerRef && current.triggerRef.current);
      };

      // Handle a click of the source
      const onClick = function (event) {

        // Read the root and the content
        const current = latestRef.current;
        const root = current.rootRef && current.rootRef.current;
        const content = current.contentRef && current.contentRef.current;

        // Close only for a click outside both
        if (event.target && root && !nodeContains(root, event.target) &&
            !nodeContains(content, event.target)) {
          // Ask the caller to close
          if (typeof current.onRequestClose === 'function') {
            current.onRequestClose(event);
          }
        }
      };

      // Listen on the caller's own source when there is one
      const source = eventSource;

      // Use the source only when it takes listeners
      if (!Utils.isNullOrUndefined(source)) {
        // Listen for nothing on a source that takes no listeners
        if (typeof source.addEventListener !== 'function' ||
            typeof source.removeEventListener !== 'function') {
          return undefined;
        }

        // Listen for both events on the source
        source.addEventListener('keydown', onKeyDown);
        source.addEventListener('click', onClick);

        // Return the cleanup of the two listeners
        return function () {
          // Remove both listeners
          source.removeEventListener('keydown', onKeyDown);
          source.removeEventListener('click', onClick);
        };
      }

      // Listen for both events on the document
      const offKeyDown = onDocumentEvent('keydown', onKeyDown);
      const offClick = onDocumentEvent('click', onClick);

      // Return the cleanup of the two listeners
      return function () {
        // Remove both listeners
        offKeyDown();
        offClick();
      };
    }, [open, eventSource]);

    // Return the handlers of the root
    return {
      rootProps: {
        onMouseDown: onMouseDown,
        onBlur: onBlur
      }
    };

  }


  // Return the family's public behaviors
  return {
    getAnchoredPosition: getAnchoredPosition,
    useAnchoredPosition: useAnchoredPosition,
    useLayerSpace: useLayerSpace,
    usePopoverDismiss: usePopoverDismiss,
    useViewportLayer: useViewportLayer,
    useViewportSize: useViewportSize
  };

}
