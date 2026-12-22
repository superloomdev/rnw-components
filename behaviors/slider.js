// Info: Slider behavior: bounded numeric selection by keys, pointer drag
// and a raw text draft.
//
// The hook owns the value on a min-anchored step grid, a draft the text
// edit may hold verbatim, and the track responder gesture that maps a
// page coordinate onto the measured host width. Values clamp to the
// inclusive endpoints and snap to grid points; the endpoints themselves
// always stay reachable even when the span is not divisible by the step.
// Every handler is a stable callback reading a latest-value box, so a
// retained gesture, text or accessibility callback cannot modify a
// now-disabled hook. Appearance is never decided here.


/********************************************************************
Build the slider behavior for one component system.

@param {Object} deps                        - Injected dependencies
@param {Object} deps.React                  - The host's React
@param {Object} deps.Utils                  - helper-utils
@param {Object} deps.platform               - The injected platform answer
@param {Object} deps.dom                    - The dom.js family's reach helpers
@param {Object} deps.useControllableState   - state family hook
@param {Object} deps.useInteractionState    - local family hook

@return {Object} - { useSlider }
*********************************************************************/
export default function createSliderBehaviors (deps) {

  // Bind the dependencies the hook composes
  const React = deps.React;
  const Utils = deps.Utils;
  const platform = deps.platform;
  const useControllableState = deps.useControllableState;
  const useInteractionState = deps.useInteractionState;
  const { focusNode, measureRect } = deps.dom;

  // Name the checks and the hooks in use
  const { isFunction, isNullOrUndefined, isNumber, isString } = Utils;
  const { useCallback, useEffect, useRef, useState } = React;


  /********************************************************************
  A finite JS number only; NaN and infinities are not geometry or values.

  @param {*} value - Candidate

  @return {Boolean}
  *********************************************************************/
  function isFiniteNumber (value) {

    // Return false for a value that is no number, or not a finite one
    return isNumber(value) && Number.isFinite(value);
  }


  /********************************************************************
  Decimal places in a number's shortest JS serialization, including
  scientific notation.

  @param {Number} value - Finite number

  @return {Number}
  *********************************************************************/
  function decimalsOf (value) {

    // Split the text into its digits and its exponent
    const text = String(value);
    const exponent = /[eE][+-]?\d+$/.exec(text);
    const mantissa = exponent === null ? text : text.slice(0, exponent.index);
    const point = mantissa.indexOf('.');
    const digits = point === -1 ? 0 : mantissa.length - point - 1;
    const shift = exponent === null ? 0 : parseInt(text.slice(exponent.index + 1), 10);

    // Return the places, less the ones the exponent takes away
    return Math.max(0, digits - shift);
  }


  /********************************************************************
  The scale and integer grid for min-anchored arithmetic, defined by min
  and step alone so request noise cannot shrink it; null when the scaled
  endpoints cannot be represented safely.

  @param {Number} min  - Lower endpoint
  @param {Number} step - Grid step

  @return {Object|null} - { scale, minI, stepI }
  *********************************************************************/
  function scaledGrid (min, step) {

    // Scale both numbers up to whole ones
    const places = Math.max(decimalsOf(min), decimalsOf(step));
    const scale = Math.pow(10, places);
    const minI = Math.round(min * scale);
    const stepI = Math.round(step * scale);

    // Return no grid when whole numbers cannot hold it
    if (!Number.isSafeInteger(minI) || !Number.isSafeInteger(stepI) || stepI < 1) {
      return null;
    }

    // Return the grid
    return { scale: scale, minI: minI, stepI: stepI };
  }


  /********************************************************************
  Normalize a request: clamp to the inclusive endpoints, then snap onto
  the min-anchored grid. The endpoints answer as themselves even off-grid.

  @param {Number} min   - Lower endpoint
  @param {Number} max   - Upper endpoint
  @param {Number} step  - Grid step
  @param {Number} value - Requested value

  @return {Number}
  *********************************************************************/
  function snapValue (min, max, step, value) {

    // Return the lower endpoint for everything below it
    if (value <= min) {
      return min;
    }

    // Return the upper endpoint for everything above it
    if (value >= max) {
      return max;
    }

    // Read the whole-number grid
    const grid = scaledGrid(min, step);

    // Snap on that grid when it exists
    if (grid !== null) {
      // Find the nearest grid point
      const index = Math.round((value * grid.scale - grid.minI) / grid.stepI);
      const snappedI = grid.minI + index * grid.stepI;

      // Use the point only while it is exact
      if (Number.isSafeInteger(snappedI)) {
        // Scale the point back
        const snapped = snappedI / grid.scale;

        // Return the point, kept between the endpoints
        return snapped <= min ? min : snapped >= max ? max : snapped;
      }
    }

    // Fall back to plain arithmetic
    const index = (value - min) / step;

    // Check that the quotient names a grid point
    if (!isFiniteNumber(index) || !Number.isSafeInteger(Math.round(index))) {
      // The quotient carries no usable grid unit: the value stays where it
      // is rather than collapsing to a wrong quotient product
      return value;
    }

    // Build the value of that point
    const next = min + Math.round(index) * step;

    // Return the request as it is when the result is not finite
    if (!Number.isFinite(next)) {
      return value;
    }

    // Return the point, kept between the endpoints
    return next <= min ? min : next >= max ? max : next;
  }


  /********************************************************************
  The grid point `multiplier` steps in `direction` from `value`. An
  off-grid endpoint steps to the immediately preceding grid point, not
  to a value re-snapped toward it.

  @param {Number} min        - Lower endpoint
  @param {Number} max        - Upper endpoint
  @param {Number} step       - Grid step
  @param {Number} value      - Value to step from (on grid or an endpoint)
  @param {Number} direction  - 1 or -1
  @param {Number} multiplier - Positive integer step count

  @return {Number}
  *********************************************************************/
  function steppedValue (min, max, step, value, direction, multiplier) {

    // Read the whole-number grid
    const grid = scaledGrid(min, step);

    // Step on that grid when it exists
    if (grid !== null) {
      // Find where the value is on the grid
      const index = (value * grid.scale - grid.minI) / grid.stepI;
      const nearest = Math.round(index);
      const onGrid = Number.isSafeInteger(nearest) &&
        (grid.minI + nearest * grid.stepI) / grid.scale === value;

      // Count from the value, or from the grid point beside it
      const k = direction > 0
        ? (onGrid ? nearest + multiplier : Math.floor(index) + multiplier)
        : (onGrid ? nearest - multiplier : Math.ceil(index) - multiplier);
      const nextI = grid.minI + k * grid.stepI;
      const next = nextI / grid.scale;

      // Return the point, kept between the endpoints
      return next <= min ? min : next >= max ? max : next;
    }

    // Fall back to plain arithmetic
    const index = (value - min) / step;
    const nearest = Math.round(index);

    // Check that the quotient names a grid point
    if (!isFiniteNumber(index) || !Number.isSafeInteger(nearest)) {
      // The quotient carries no usable grid unit: step directly from the
      // current value and clamp; a sub-ULP candidate equal to the current
      // value is a no-op
      const candidate = value + direction * step * multiplier;
      return candidate <= min ? min : candidate >= max ? max : candidate;
    }

    // Find where the value is on the grid
    const onGrid = min + nearest * step === value;
    const k = direction > 0
      ? (onGrid ? nearest + multiplier : Math.floor(index) + multiplier)
      : (onGrid ? nearest - multiplier : Math.ceil(index) - multiplier);
    const next = min + k * step;

    // Return the point, kept between the endpoints
    return next <= min ? min : next >= max ? max : next;
  }


  /********************************************************************
  Ratio into a value. A finite difference maps linearly; when the finite
  endpoints span an overflowing difference the half-scaled difference is
  equivalent and stays finite.

  @param {Number} min   - Lower endpoint
  @param {Number} max   - Upper endpoint
  @param {Number} ratio - Ratio in [0, 1] (callers clamp)

  @return {Number}
  *********************************************************************/
  function valueForRatio (min, max, ratio) {

    // Read the distance between the endpoints
    const span = max - min;

    // Map the ratio directly while the distance is finite
    if (Number.isFinite(span)) {
      return min + ratio * span;
    }

    // Return the same value from halves that cannot overflow
    return 2 * (min / 2 + ratio * (max / 2 - min / 2));
  }


  /********************************************************************
  Value into its ratio along the span; half-scaled when the finite
  endpoints span an overflowing difference.

  @param {Number} min   - Lower endpoint
  @param {Number} max   - Upper endpoint
  @param {Number} value - Value in [min, max]

  @return {Number}
  *********************************************************************/
  function ratioForValue (min, max, value) {

    // Read the distance between the endpoints
    const span = max - min;

    // Divide directly while the distance is finite
    if (Number.isFinite(span)) {
      return (value - min) / span;
    }

    // Return the same ratio from halves that cannot overflow
    return (value / 2 - min / 2) / (max / 2 - min / 2);
  }


  /********************************************************************
  Parse whole editing text to a finite number; a partial token, a lone
  sign or an exponent with no digits is not a number at all.

  @param {*} text - Editing text

  @return {Number|undefined}
  *********************************************************************/
  function parseText (text) {

    // Drop the white space around the text
    const trimmed = String(text).trim();

    // Return no number unless the whole text is one
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed)) {
      return undefined;
    }

    // Convert the text
    const value = Number(trimmed);

    // Return no number when the text is too large for one
    return Number.isFinite(value) ? value : undefined;
  }


  /********************************************************************
  The pointer page coordinate of a gesture event; anything else is
  unusable geometry.

  @param {*} event - Gesture event

  @return {Number|undefined}
  *********************************************************************/
  function pageXOf (event) {

    // Read the native part of the event
    const nativeEvent = isNullOrUndefined(event) ? undefined : event.nativeEvent;

    // Return no coordinate when the event has none
    return isNullOrUndefined(nativeEvent) ? undefined : nativeEvent.pageX;
  }


  /********************************************************************
  Whether a gesture event is a primary press; a button code other than
  the primary one is ignored.

  @param {*} event - Gesture event

  @return {Boolean}
  *********************************************************************/
  function isPrimaryPress (event) {

    // Read the button of the native event
    const nativeEvent = isNullOrUndefined(event) ? undefined : event.nativeEvent;
    const button = isNullOrUndefined(nativeEvent) ? undefined : nativeEvent.button;

    // Count a press with no button, as a touch has none
    return button === undefined || button === 0;
  }


  // Name the two actions a screen reader can start
  const ACCESSIBILITY_ACTIONS = Object.freeze([
    Object.freeze({ name: 'increment' }),
    Object.freeze({ name: 'decrement' })
  ]);

  // The web half measures synchronously from the viewport rect plus the
  // node's own document scroll, so a page coordinate compares to it; the
  // native half measures asynchronously through the node
  const measureSync = platform.split({
    web: function (node) {

      // Read the rectangle of the node
      const rect = measureRect(node);

      // Return no geometry when the node cannot be measured
      if (rect === null) {
        return null;
      }

      // Read the scroll of the node's own window
      const view = isNullOrUndefined(node.ownerDocument) ? undefined : node.ownerDocument.defaultView;
      const scrollX = isNullOrUndefined(view) ? 0 : view.scrollX;

      // Return the place on the page
      return { x: rect.x + scrollX, width: rect.width };
    }
  });
  const measureAsync = platform.split({
    native: function (node, done) {

      // Ask the node for its place in the window
      node.measureInWindow(function (x, y, width) {
        // Hand the place and the width on
        done({ x: x, width: width });
      });
    }
  });


  /********************************************************************
  Bounded slider state: the value on its min-anchored grid, the raw text
  draft, the measured host width and the pointer/keyboard contract.

  @param {Object}   props                          - Component props
  @param {Number}   [props.min=0]                  - Lower endpoint
  @param {Number}   [props.max=100]                - Upper endpoint
  @param {Number}   [props.step=1]                 - Grid step
  @param {Number}   [props.value]                  - Controlled value
  @param {Number}   [props.defaultValue]           - Initial uncontrolled value
  @param {Function} [props.onChange]               - Called with the next number
  @param {Function} [props.onRelease]              - Called once when a drag ends
  @param {Boolean}  [props.disabled]               - Disables the control
  @param {Boolean}  [props.invalid]                - External invalid flag
  @param {Number}   [props.stepMultiplier=4]       - Shift/Page step count
  @param {Number}   [props.travelInset=0]          - Handle travel inset inside the host

  @return {Object} - { state, setValue, setRatio, setText, commitText, trackProps, thumbProps }
  *********************************************************************/
  function useSlider (props) {

    // Read the options, with the default of each
    const min = props.min === undefined ? 0 : props.min;
    const max = props.max === undefined ? 100 : props.max;
    const step = props.step === undefined ? 1 : props.step;
    const stepMultiplier = props.stepMultiplier === undefined ? 4 : props.stepMultiplier;
    const travelInset = props.travelInset === undefined ? 0 : props.travelInset;

    // Reject a lower endpoint that is not usable
    if (!isFiniteNumber(min)) {
      throw new TypeError('useSlider: min must be a finite number');
    }

    // Reject an upper endpoint that is not usable
    if (!isFiniteNumber(max)) {
      throw new TypeError('useSlider: max must be a finite number');
    }

    // Reject endpoints in the wrong order
    if (!(min < max)) {
      throw new TypeError('useSlider: min must be less than max');
    }

    // Reject a step that does not move the value
    if (!isFiniteNumber(step) || step <= 0) {
      throw new TypeError('useSlider: step must be a finite number greater than 0');
    }

    // Reject a controlled value that is not usable
    if (props.value !== undefined && !isFiniteNumber(props.value)) {
      throw new TypeError('useSlider: value must be a finite number');
    }

    // Reject a seed that is not usable
    if (props.defaultValue !== undefined && !isFiniteNumber(props.defaultValue)) {
      throw new TypeError('useSlider: defaultValue must be a finite number');
    }

    // Reject a multiplier that is no count of steps
    if (!Number.isInteger(stepMultiplier) || stepMultiplier <= 0) {
      throw new TypeError('useSlider: stepMultiplier must be a positive integer');
    }

    // Reject an inset that is not usable
    if (!isFiniteNumber(travelInset) || travelInset < 0) {
      throw new TypeError('useSlider: travelInset must be a nonnegative finite number');
    }

    // Read the flag
    const disabled = props.disabled === true;

    // Resolve the value by its owner and put it on the grid
    const [rawValue, setRawValue] = useControllableState({
      value: props.value,
      defaultValue: props.defaultValue === undefined ? min : snapValue(min, max, step, props.defaultValue),
      onChange: props.onChange
    });
    const value = snapValue(min, max, step, rawValue);

    // Init the text draft and the measured width
    const [draft, setDraft] = useState();
    const [trackWidth, setTrackWidth] = useState(0);

    // Init the refs of the parts and the memory of the drag
    const trackRef = useRef(null);
    const thumbRef = useRef(null);
    const hostRef = useRef(null);
    const baseRef = useRef(value);
    const anchorRef = useRef();
    const echoRef = useRef();
    const dragRef = useRef({ generation: 0, active: false, measured: false, lastPageX: undefined, lastRequested: undefined, requested: false });
    const liveRef = useRef(null);

    // The issued base re-anchors to the effective value on every render;
    // requests in the same batch (before any render) step from the last
    // issued value, and a controlled prop that never moved re-anchors
    baseRef.current = value;

    // A draft stays while the effective value is where the edit started
    // or is the echo the draft itself requested; any other external value
    // replaces it
    let draftText;

    // Look at the draft only when there is one
    if (draft !== undefined) {
      // Keep the draft while the value is its anchor or its echo
      if (echoRef.current === value || anchorRef.current === value) {
        anchorRef.current = value;
        draftText = draft;
      }
    }

    // Derive the validity of the draft and of the control
    const parsedDraft = draftText === undefined ? undefined : parseText(draftText);
    const draftBad = draftText !== undefined &&
      (parsedDraft === undefined || parsedDraft < min || parsedDraft > max);
    const invalid = !disabled && (props.invalid === true || draftBad);

    // Give the actions this render's answers
    liveRef.current = {
      min: min,
      max: max,
      step: step,
      stepMultiplier: stepMultiplier,
      travelInset: travelInset,
      disabled: disabled,
      value: value,
      draft: draftText,
      onRelease: props.onRelease
    };

    // A genuine numeric request only: normalized onto the grid, reported
    // once per distinct value, guarded live against disablement
    const issueNumber = useCallback(function (requested) {
      // Read the latest answers
      const live = liveRef.current;

      // Ignore a request that cannot count
      if (live.disabled || !isFiniteNumber(requested)) {
        return undefined;
      }

      // Put the request on the grid
      const next = snapValue(live.min, live.max, live.step, requested);

      // Report nothing for the value that was issued last
      if (next === baseRef.current) {
        return undefined;
      }

      // Remember the value and request it
      baseRef.current = next;
      setRawValue(next);

      // Return the value the caller was asked for
      return next;
    }, [setRawValue]);

    // A request from keys, pointer or commit also serializes its
    // normalized value into the draft so the text echoes the requested
    // number - even when the numeric boundary suppresses a duplicate
    // callback, the draft still resets to the requested serialization
    const issueValue = useCallback(function (requested) {
      // Read the latest answers
      const live = liveRef.current;

      // Ignore a request that cannot count
      if (live.disabled || !isFiniteNumber(requested)) {
        return;
      }

      // Show the request as text, then issue it
      const next = snapValue(live.min, live.max, live.step, requested);
      anchorRef.current = live.value;
      echoRef.current = next;
      setDraft(String(next));
      issueNumber(requested);
    }, [issueNumber]);

    // Set the value
    const setValue = useCallback(function (request) {
      // Issue the request like one from a key
      issueValue(request);
    }, [issueValue]);

    // Set the value by its ratio
    const setRatio = useCallback(function (request) {
      // Read the latest answers
      const live = liveRef.current;

      // Ignore a request that cannot count
      if (live.disabled || !isFiniteNumber(request)) {
        return;
      }

      // Keep the ratio in its range, then issue its value
      const clamped = request <= 0 ? 0 : request >= 1 ? 1 : request;
      issueValue(valueForRatio(live.min, live.max, clamped));
    }, [issueValue]);

    // The draft keeps raw valid formatting and partial invalid text; a
    // whole in-range number requests its snapped value without rewriting
    // the text, out-of-range stays put until commit
    const setText = useCallback(function (next) {
      // Read the latest answers
      const live = liveRef.current;

      // Ignore an edit that cannot count
      if (live.disabled || !isString(next)) {
        return;
      }

      // Keep the text as the user wrote it
      anchorRef.current = live.value;
      echoRef.current = undefined;
      setDraft(next);
      const parsed = parseText(next);

      // Request the value of a complete number inside the range
      if (parsed !== undefined && parsed >= live.min && parsed <= live.max) {
        // Issue the value without a change to the text
        const requested = issueNumber(parsed);

        // Remember the request, so its echo keeps the draft
        if (requested !== undefined) {
          echoRef.current = requested;
        }
      }
    }, [issueNumber]);

    // Commit: valid text clamps/snaps into a request; malformed or empty
    // text resets to the actual value and clears draft invalidity
    const commitText = useCallback(function () {
      // Read the latest answers
      const live = liveRef.current;

      // Leave when there is no text to commit
      if (live.disabled || live.draft === undefined) {
        return;
      }

      // Read the number of the text
      const parsed = parseText(live.draft);

      // Go back to the actual value when the text is no number
      if (parsed === undefined) {
        // Drop the draft and its memory
        anchorRef.current = live.value;
        echoRef.current = undefined;
        setDraft(undefined);

        // Leave: nothing is requested
        return;
      }

      // Issue the value; the endpoints limit it
      issueValue(parsed);
    }, [issueValue]);

    // Compose the interaction states of the thumb
    const interaction = useInteractionState({
      disabled: disabled
    });

    // An external effective value that is neither the draft's anchor nor
    // its accepted echo permanently retires the draft, so returning to
    // the old anchor can never resurrect stale text
    useEffect(function () {
      // Retire the draft after a value from outside
      if (draft !== undefined && echoRef.current !== value && anchorRef.current !== value) {
        // Drop the draft and its memory
        anchorRef.current = undefined;
        echoRef.current = undefined;
        setDraft(undefined);
      }
    }, [value, draft]);

    // Becoming disabled or unmounting cancels any active or pending drag;
    // a late measurement can never move the value or report a release
    useEffect(function () {
      // Read the drag
      const drag = dragRef.current;

      // Cancel only on the way into the disabled state
      if (disabled) {
        // End the drag and make its late measure stale
        drag.active = false;
        drag.measured = false;
        drag.generation += 1;
        anchorRef.current = undefined;
        echoRef.current = undefined;
        setDraft(undefined);
      }
    }, [disabled]);

    // Cancel the drag when the control unmounts
    useEffect(function () {
      // Return the cleanup of the drag
      return function () {
        // End the drag and make its late measure stale
        dragRef.current.active = false;
        dragRef.current.generation += 1;
      };
    }, []);

    // Take a measured host
    const applyHost = useCallback(function (host) {
      // Keep the geometry for the drag
      hostRef.current = host;

      // Publish a width that is usable
      if (!isNullOrUndefined(host) && isFiniteNumber(host.width)) {
        setTrackWidth(host.width);
      }
    }, []);

    // Measure the host now when the platform answers synchronously, else
    // start the asynchronous measure; a stale generation discards the
    // late answer entirely
    const measureHost = useCallback(function (onMeasured) {
      // Read the mounted track
      const node = trackRef.current;

      // Leave when the track is not mounted
      if (isNullOrUndefined(node)) {
        return undefined;
      }

      // Measure at once where the platform can
      if (measureSync !== null) {
        // Read the geometry and keep it
        const host = measureSync(node);
        applyHost(host);

        // Return the geometry
        return host;
      }

      // Start the measure that answers later
      if (measureAsync !== null) {
        // Remember which drag asks
        const generation = dragRef.current.generation;
        measureAsync(node, function (host) {
          // Drop an answer that belongs to an earlier drag
          if (dragRef.current.generation !== generation) {
            return;
          }

          // Keep the geometry
          applyHost(host);

          // Tell the caller that waits for it
          if (isFunction(onMeasured)) {
            onMeasured(host);
          }
        });
      }

      // Return no geometry for now
      return undefined;
    }, [applyHost]);

    // A page coordinate becomes a ratio against the measured host minus
    // the travel inset on both ends; unusable geometry emits nothing. A
    // repeated position inside one drag does not request again, even
    // after an interleaved render re-anchors the numeric base
    const applyPageX = useCallback(function (pageX) {
      // Read the latest answers, the drag and the host
      const live = liveRef.current;
      const drag = dragRef.current;
      const host = hostRef.current;

      // Ignore a coordinate that cannot be mapped
      if (live.disabled || !drag.active || isNullOrUndefined(host) ||
          !isFiniteNumber(host.x) || !isFiniteNumber(host.width) || host.width <= 0 ||
          !isFiniteNumber(pageX)) {
        return;
      }

      // Find the width the handle travels
      const width = host.width - 2 * live.travelInset;

      // Leave when the insets take all of the width
      if (width <= 0) {
        return;
      }

      // Map the coordinate to a value on the grid
      const next = snapValue(live.min, live.max, live.step,
        valueForRatio(live.min, live.max, (pageX - host.x - live.travelInset) / width));
      // The first accepted request always serializes its value into the
      // draft - a grant on the unchanged value still resets a stale draft
      // without emitting; only later repeats of the same position dedup
      if (drag.requested === true && next === drag.lastRequested) {
        return;
      }

      // Remember the request, then issue it
      drag.requested = true;
      drag.lastRequested = next;
      issueValue(next);
    }, [issueValue]);

    // Measure again after each layout
    const onLayout = useCallback(function () {
      // Keep the new geometry
      measureHost();
    }, [measureHost]);

    // Claim a primary press before the parts inside do
    const onStartShouldSetResponderCapture = useCallback(function (event) {
      // Return false for a disabled control or another button
      return liveRef.current.disabled !== true && isPrimaryPress(event);
    }, []);

    // Decide on a move that started elsewhere
    const onMoveShouldSetResponderCapture = useCallback(function () {
      // Return false, because only a press starts a drag
      return false;
    }, []);

    // Decide when another view asks for the gesture
    const onResponderTerminationRequest = useCallback(function () {
      // Return true, so a scroll can take over
      return true;
    }, []);

    // Grant: mark the pointer origin before the thumb takes focus, press
    // in, then measure; the latest pointer applies the moment a pending
    // measurement resolves
    const onResponderGrant = useCallback(function (event) {
      // Read the latest answers
      const live = liveRef.current;

      // Ignore a press that cannot start a drag
      if (live.disabled || !isPrimaryPress(event)) {
        return;
      }

      // Move the focus to the thumb and press it
      interaction.rootProps.onPointerDown(event);
      const thumb = thumbRef.current;
      focusNode(thumb);
      interaction.rootProps.onPressIn(event);

      // Start a new drag at this pointer
      const drag = dragRef.current;
      drag.generation += 1;
      drag.active = true;
      drag.measured = false;
      drag.lastPageX = pageXOf(event);
      drag.lastRequested = live.value;
      drag.requested = false;

      // Measure the host, now or later
      const host = measureHost(function () {
        // Apply the latest pointer when the late answer arrives
        const current = dragRef.current;
        current.measured = true;
        applyPageX(current.lastPageX);
      });

      // Apply the pointer when the answer is there already
      if (host !== undefined) {
        drag.measured = true;
        applyPageX(drag.lastPageX);
      }
    }, [interaction, measureHost, applyPageX]);

    // Follow the pointer
    const onResponderMove = useCallback(function (event) {
      // Read the drag
      const drag = dragRef.current;

      // Ignore a move without an active drag
      if (!drag.active || liveRef.current.disabled) {
        return;
      }

      // Read the coordinate
      const pageX = pageXOf(event);

      // Ignore an event with no usable coordinate
      if (!isFiniteNumber(pageX)) {
        return;
      }

      // Remember the latest pointer
      drag.lastPageX = pageX;

      // Apply it once the host is measured
      if (drag.measured) {
        applyPageX(pageX);
      }
    }, [applyPageX]);

    // Release an established drag reports once with its last requested
    // value (or the current value when it never moved); a drag that never
    // measured cancels silently
    const onResponderRelease = useCallback(function (event) {
      // Read the latest answers and the drag
      const live = liveRef.current;
      const drag = dragRef.current;

      // Ignore a release without an active drag
      if (!drag.active || live.disabled) {
        return;
      }

      // Keep the result, then end the drag
      const established = drag.measured;
      const lastRequested = drag.lastRequested;
      drag.active = false;
      drag.measured = false;
      drag.generation += 1;
      interaction.rootProps.onPressOut(event);

      // Report the release of a drag that was measured
      if (established && isFunction(live.onRelease)) {
        live.onRelease(lastRequested);
      }
    }, [interaction]);

    // End a drag that another view takes over
    const onResponderTerminate = useCallback(function (event) {
      // Read the drag
      const drag = dragRef.current;

      // Ignore the end of a drag that is not active
      if (!drag.active) {
        return;
      }

      // End the drag without a report
      drag.active = false;
      drag.measured = false;
      drag.generation += 1;
      interaction.rootProps.onPressOut(event);
    }, [interaction]);

    // Arrows step by one grid point, Shift and Page by the multiplier,
    // Home and End reach the endpoints; only handled keys preventDefault
    const onKeyDown = useCallback(function (event) {
      // Read the latest answers
      const live = liveRef.current;

      // Ignore a key on a disabled control or without an event
      if (live.disabled || isNullOrUndefined(event)) {
        return;
      }

      // Read the key
      const key = event.key;
      let next;

      // Find the value the key asks for
      if (key === 'ArrowRight' || key === 'ArrowUp') {
        next = steppedValue(live.min, live.max, live.step, baseRef.current, 1,
          event.shiftKey === true ? live.stepMultiplier : 1);
      } else if (key === 'ArrowLeft' || key === 'ArrowDown') {
        // Step down
        next = steppedValue(live.min, live.max, live.step, baseRef.current, -1,
          event.shiftKey === true ? live.stepMultiplier : 1);
      } else if (key === 'PageUp') {
        // Step up by the multiplier
        next = steppedValue(live.min, live.max, live.step, baseRef.current, 1, live.stepMultiplier);
      } else if (key === 'PageDown') {
        // Step down by the multiplier
        next = steppedValue(live.min, live.max, live.step, baseRef.current, -1, live.stepMultiplier);
      } else if (key === 'Home') {
        // Go to the lower endpoint
        next = live.min;
      } else if (key === 'End') {
        // Go to the upper endpoint
        next = live.max;
      } else {
        return;
      }

      // Keep the page from scrolling
      if (isFunction(event.preventDefault)) {
        event.preventDefault();
      }

      // Issue the value
      issueValue(next);
    }, [issueValue]);

    // Handle an action of a screen reader
    const onAccessibilityAction = useCallback(function (event) {
      // Read the latest answers
      const live = liveRef.current;

      // Ignore an action that cannot count
      if (live.disabled || isNullOrUndefined(event) || isNullOrUndefined(event.nativeEvent)) {
        return;
      }

      // Step by one grid point in the direction of the action
      if (event.nativeEvent.actionName === 'increment') {
        issueValue(steppedValue(live.min, live.max, live.step, baseRef.current, 1, 1));
      } else if (event.nativeEvent.actionName === 'decrement') {
        // Step down by one grid point
        issueValue(steppedValue(live.min, live.max, live.step, baseRef.current, -1, 1));
      }
    }, [issueValue]);

    // Return the state, the actions and the props of each part
    return {
      state: {
        value: value,
        ratio: ratioForValue(min, max, value),
        text: draftText === undefined ? String(value) : draftText,
        invalid: invalid,
        disabled: disabled,
        focused: interaction.state.focused,
        focusVisible: interaction.state.focusVisible,
        hovered: interaction.state.hovered,
        pressed: interaction.state.pressed,
        trackWidth: trackWidth
      },
      setValue: setValue,
      setRatio: setRatio,
      setText: setText,
      commitText: commitText,
      trackProps: {
        ref: trackRef,
        onLayout: onLayout,
        onStartShouldSetResponderCapture: onStartShouldSetResponderCapture,
        onMoveShouldSetResponderCapture: onMoveShouldSetResponderCapture,
        onResponderGrant: onResponderGrant,
        onResponderMove: onResponderMove,
        onResponderRelease: onResponderRelease,
        onResponderTerminate: onResponderTerminate,
        onResponderTerminationRequest: onResponderTerminationRequest
      },
      thumbProps: Object.assign({}, interaction.rootProps, {
        ref: thumbRef,
        onKeyDown: onKeyDown,
        onAccessibilityAction: onAccessibilityAction,
        accessibilityRole: 'adjustable',
        'aria-valuemin': min,
        'aria-valuemax': max,
        'aria-valuenow': value,
        'aria-valuetext': String(value),
        'aria-disabled': disabled ? true : undefined,
        accessibilityActions: ACCESSIBILITY_ACTIONS,
        tabIndex: disabled ? -1 : 0
      })
    };

  }

  // Name the state keys for the callers that check them
  useSlider.stateKeys = ['value', 'ratio', 'text', 'invalid', 'disabled',
    'focused', 'focusVisible', 'hovered', 'pressed', 'trackWidth'];


  // Return the family's public behavior
  return {
    useSlider: useSlider
  };

}
