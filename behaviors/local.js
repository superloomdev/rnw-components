// Info: Generic local-state behavior primitives.
//
// The small owned-state machines that component behavior composes from:
// open/close disclosure, focus tracking, press/hover/focus interaction,
// and a timed flag. They own state and event wiring only - no appearance,
// no geometry, no token read.
//
// Timers live here because timing is behavior: a component's duration is
// policy and is passed in by the caller, never defaulted inside the
// primitive.


/********************************************************************
Build the local behaviors for one component system.

@param {Object} deps - { Utils, React, ReactNative, platform, useControllableState }

@return {Object} - { useDisclosure, useFocusState, useInteractionState, useTimedFlag,
  useReducedMotion, useLiveRegionHost, useFormSubmit,
  useResponsiveStack }
*********************************************************************/
export default function createLocalBehaviors (deps) {

  // Bind the dependencies and the native announcer
  const Utils = deps.Utils;
  const React = deps.React;
  const { AccessibilityInfo } = deps.ReactNative;
  const platform = deps.platform;
  const useControllableState = deps.useControllableState;


  /********************************************************************
  Open/close disclosure with controlled and uncontrolled modes.

  @param {Object}   options
  @param {Boolean}  [options.open]         - Controlled open value
  @param {Boolean}  [options.defaultOpen]  - Initial uncontrolled value
  @param {Function} [options.onOpenChange] - Called with the next open value
  @param {Boolean}  [options.disabled]     - Suppresses open/close/toggle

  @return {Object} - { state: { open, disabled }, open, close, toggle }
  *********************************************************************/
  function useDisclosure (options) {

    // Read the flag
    const disabled = options.disabled === true;

    // Resolve the open value by its owner
    const pair = useControllableState({
      value: options.open,
      defaultValue: options.defaultOpen === true,
      onChange: options.onOpenChange
    });
    const resolved = pair[0];
    const setValue = pair[1];

    // Keep the latest flag for the stable actions
    const disabledRef = React.useRef(disabled);
    disabledRef.current = disabled;

    // Open the disclosure
    const open = React.useCallback(function () {
      // Leave a disabled disclosure as it is
      if (!disabledRef.current) {
        setValue(true);
      }
    }, [setValue]);

    // Close the disclosure
    const close = React.useCallback(function () {
      // Leave a disabled disclosure as it is
      if (!disabledRef.current) {
        setValue(false);
      }
    }, [setValue]);

    // Turn the open value around
    const toggle = React.useCallback(function () {
      // Leave a disabled disclosure as it is
      if (!disabledRef.current) {
        // Turn the latest value, so two calls in one act cancel out
        setValue(function (current) {
          // Return the opposite value
          return current !== true;
        });
      }
    }, [setValue]);

    // Return the state and the actions
    return {
      state: {
        open: resolved === true,
        disabled: disabled
      },
      open: open,
      close: close,
      toggle: toggle
    };

  }

  // Name the state keys for the callers that check them
  useDisclosure.stateKeys = ['open', 'disabled'];


  /********************************************************************
  Focused flag with callback delegation.

  Focus is ignored while disabled; blur always clears a prior state and
  always delegates. Callbacks are read through a latest-value ref so an
  inline onFocus/onBlur never churns the returned handlers.

  @param {Object}   options
  @param {Function} [options.onFocus]  - Delegated focus callback
  @param {Function} [options.onBlur]   - Delegated blur callback
  @param {Boolean}  [options.disabled] - Suppresses focus entry

  @return {Object} - { focusProps, state: { focused, disabled } }
  *********************************************************************/
  function useFocusState (options) {

    // Init the flag
    const [focused, setFocused] = React.useState(false);
    const disabled = options.disabled === true;

    // Keep the latest callbacks for the stable handlers
    const liveRef = React.useRef(null);
    liveRef.current = {
      onFocus: options.onFocus,
      onBlur: options.onBlur,
      disabled: disabled
    };

    // A control disabled while focused may never receive the exit event;
    // the disabled state must not retain an active visual state.
    React.useEffect(function () {
      // Drop the focus on the way into the disabled state
      if (disabled) {
        setFocused(false);
      }
    }, [disabled]);

    // Handle the entry of the focus
    const onFocus = React.useCallback(function (event) {
      // Read the latest options
      const live = liveRef.current;

      // Ignore the entry on a disabled control
      if (live.disabled) {
        return;
      }

      // Mark the control as focused
      setFocused(true);

      // Pass the event on to the caller
      if (typeof live.onFocus === 'function') {
        live.onFocus(event);
      }
    }, []);

    // Handle the exit of the focus
    const onBlur = React.useCallback(function (event) {
      // Clear the flag, also on a disabled control
      const live = liveRef.current;
      setFocused(false);

      // Pass the event on to the caller
      if (typeof live.onBlur === 'function') {
        live.onBlur(event);
      }
    }, []);

    // Return the handlers and the state
    return {
      focusProps: {
        onFocus: onFocus,
        onBlur: onBlur
      },
      state: {
        focused: focused,
        disabled: disabled
      }
    };

  }

  // Name the state keys for the callers that check them
  useFocusState.stateKeys = ['focused', 'disabled'];


  /********************************************************************
  Press/hover/focus interaction state for a pressable surface.

  Entry handlers (press, hover, focus) are suppressed while disabled; exit
  handlers always clear existing state and always delegate. Every handler
  is a stable callback reading a latest-value ref, so fresh inline options
  never churn the props a component spreads.

  @param {Object}   options
  @param {Boolean}  [options.disabled]
  @param {Function} [options.onPress]
  @param {Function} [options.onPressIn]
  @param {Function} [options.onPressOut]
  @param {Function} [options.onHoverIn]
  @param {Function} [options.onHoverOut]
  @param {Function} [options.onFocus]
  @param {Function} [options.onBlur]

  @return {Object} - { rootProps, state: { focused, hovered, pressed, disabled } }
  *********************************************************************/
  function useInteractionState (options) {

    // Init the interaction states and the memory of the pointer
    const [focused, setFocused] = React.useState(false);
    const [focusVisible, setFocusVisible] = React.useState(false);
    const [hovered, setHovered] = React.useState(false);
    const [pressed, setPressed] = React.useState(false);
    const disabled = options.disabled === true;
    const pointerRef = React.useRef(false);

    // Keep the latest options for the stable handlers
    const liveRef = React.useRef(null);
    liveRef.current = {
      disabled: disabled,
      onPress: options.onPress,
      onPressIn: options.onPressIn,
      onPressOut: options.onPressOut,
      onHoverIn: options.onHoverIn,
      onHoverOut: options.onHoverOut,
      onFocus: options.onFocus,
      onBlur: options.onBlur
    };

    // A control disabled while focused/hovered/pressed may never receive the
    // exit events; disabled must not retain an active visual state.
    React.useEffect(function () {
      // Drop every active state on the way into the disabled state
      if (disabled) {
        // Clear the flags, because no exit event follows
        setFocused(false);
        setFocusVisible(false);
        setHovered(false);
        setPressed(false);
        pointerRef.current = false;
      }
    }, [disabled]);

    // Handle the press
    const onPress = React.useCallback(function (event) {
      // Read the latest options
      const live = liveRef.current;

      // Ignore the press on a disabled control
      if (live.disabled) {
        return;
      }

      // Pass the event on to the caller
      if (typeof live.onPress === 'function') {
        live.onPress(event);
      }
    }, []);

    // Handle the start of a press
    const onPressIn = React.useCallback(function (event) {
      // Read the latest options
      const live = liveRef.current;

      // Ignore the start on a disabled control
      if (live.disabled) {
        return;
      }

      // Mark the control as pressed
      setPressed(true);

      // Pass the event on to the caller
      if (typeof live.onPressIn === 'function') {
        live.onPressIn(event);
      }
    }, []);

    // Handle the end of a press
    const onPressOut = React.useCallback(function (event) {
      // Clear the flag, also on a disabled control
      const live = liveRef.current;
      setPressed(false);

      // Pass the event on to the caller
      if (typeof live.onPressOut === 'function') {
        live.onPressOut(event);
      }
    }, []);

    // Handle the entry of the pointer
    const onHoverIn = React.useCallback(function (event) {
      // Read the latest options
      const live = liveRef.current;

      // Ignore the entry on a disabled control
      if (live.disabled) {
        return;
      }

      // Mark the control as hovered
      setHovered(true);

      // Pass the event on to the caller
      if (typeof live.onHoverIn === 'function') {
        live.onHoverIn(event);
      }
    }, []);

    // Handle the exit of the pointer
    const onHoverOut = React.useCallback(function (event) {
      // Clear the flag, also on a disabled control
      const live = liveRef.current;
      setHovered(false);

      // Pass the event on to the caller
      if (typeof live.onHoverOut === 'function') {
        live.onHoverOut(event);
      }
    }, []);

    // Handle the entry of the focus
    const onFocus = React.useCallback(function (event) {
      // Read the latest options
      const live = liveRef.current;

      // Ignore the entry on a disabled control
      if (live.disabled) {
        return;
      }

      // Show the ring only for a focus with no pointer press before it
      setFocusVisible(!pointerRef.current);
      pointerRef.current = false;
      setFocused(true);

      // Pass the event on to the caller
      if (typeof live.onFocus === 'function') {
        live.onFocus(event);
      }
    }, []);

    // Handle the exit of the focus
    const onBlur = React.useCallback(function (event) {
      // Clear the flags, also on a disabled control
      const live = liveRef.current;
      setFocused(false);
      setFocusVisible(false);
      pointerRef.current = false;

      // Pass the event on to the caller
      if (typeof live.onBlur === 'function') {
        live.onBlur(event);
      }
    }, []);

    // Return the handlers and the state
    return {
      rootProps: {
        delayPressIn: 0,
        onPress: onPress,
        onPressIn: onPressIn,
        onPressOut: onPressOut,
        onHoverIn: onHoverIn,
        onHoverOut: onHoverOut,
        onFocus: onFocus,
        onBlur: onBlur,
        onPointerDown: function () {

          // Mark the next focus as one from the pointer
          pointerRef.current = true;
        }
      },
      state: {
        focused: focused,
        focusVisible: focusVisible,
        hovered: hovered,
        pressed: pressed,
        disabled: disabled
      }
    };

  }

  // Name the state keys for the callers that check them
  useInteractionState.stateKeys = ['focused', 'focusVisible', 'hovered', 'pressed', 'disabled'];


  /********************************************************************
  A flag that activates immediately and resets after a duration.

  The duration is required caller policy - a component like a copy button
  passes its own; the generic primitive hides no default.

  @param {Object} options
  @param {Number} options.duration - Milliseconds until the flag resets

  @return {Object} - { state: { active }, activate, clear }
  *********************************************************************/
  function useTimedFlag (options) {

    // Read the duration the caller must choose
    const duration = options && options.duration;

    // Reject a duration a timer cannot wait for
    if (!Utils.isNumber(duration) || !Number.isFinite(duration) || duration < 0) {
      throw new TypeError('useTimedFlag: duration must be a finite number greater than or equal to 0');
    }

    // Init the flag, its timer and the latest duration
    const [active, setActive] = React.useState(false);
    const timerRef = React.useRef(null);
    const durationRef = React.useRef(duration);
    durationRef.current = duration;

    // Set the flag for one duration
    const activate = React.useCallback(function () {
      // Stop the timer of an earlier activation
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }

      // Set the flag and start its timer
      setActive(true);
      timerRef.current = setTimeout(function () {
        // Clear the flag when the time is over
        timerRef.current = null;
        setActive(false);
      }, durationRef.current);
    }, []);

    // Clear the flag before its time
    const clear = React.useCallback(function () {
      // Stop the timer that would clear it later
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      // Clear the flag
      setActive(false);
    }, []);

    // Unmount cancels the pending timer without touching state
    React.useEffect(function () {
      // Return the cleanup of the timer
      return function () {
        // Stop the timer when one is pending
        if (timerRef.current !== null) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      };
    }, []);

    // Return the state and the actions
    return {
      state: {
        active: active
      },
      activate: activate,
      clear: clear
    };

  }

  // Name the state keys for the callers that check them
  useTimedFlag.stateKeys = ['active'];


  // Tell if the user asks for less motion
  function useReducedMotion (source) {

    // Take the caller's own source, else the host's setting
    const resolvedSource = source || AccessibilityInfo;

    // Reject a source that cannot answer or notify
    if (typeof resolvedSource.isReduceMotionEnabled !== 'function' ||
        typeof resolvedSource.addEventListener !== 'function') {
      throw new TypeError('useReducedMotion: source must provide isReduceMotionEnabled and addEventListener');
    }

    // Assume motion until the source has answered
    const [reducedMotion, setReducedMotion] = React.useState(false);

    // Follow the setting while the component is mounted
    React.useEffect(function () {
      // Init the mark that a late answer checks
      let active = true;
      const update = function (value) {

        // Ignore an answer that comes after the unmount
        if (active) {
          setReducedMotion(Boolean(value));
        }
      };

      // Read the setting now and listen for its changes
      Promise.resolve(resolvedSource.isReduceMotionEnabled()).then(update);
      const subscription = resolvedSource.addEventListener('reduceMotionChanged', update);

      // Return the cleanup of the listener
      return function () {
        // Stop every later answer
        active = false;

        // Remove the listener when the source gave a way to do it
        if (subscription && typeof subscription.remove === 'function') {
          subscription.remove();
        }
      };
    }, [resolvedSource]);

    // Return the state
    return {
      state: {
        reducedMotion: reducedMotion
      }
    };

  }

  // Name the state keys for the callers that check them
  useReducedMotion.stateKeys = ['reducedMotion'];


  /********************************************************************
  Live-region host: announcement routing and the message state the two
  mounted regions display. Native delegates to the platform announcer;
  web stores the exact message text and bumps a per-channel revision on
  every announcement so an identical repeated message still remounts its
  region text and re-announces.

  @param {Object}   [source]
  @param {String}   [source.platform] - Overrides platform.os
  @param {Function} [source.announce] - Overrides the native announcer

  @return {Object} - { announce, state: { isWeb, politeMessage,
    assertiveMessage, politeRevision, assertiveRevision } }
  *********************************************************************/
  function useLiveRegionHost (source) {

    // Pick the platform and the announcer, the caller's own first
    const os = !Utils.isNullOrUndefined(source) &&
      !Utils.isNullOrUndefined(source.platform)
      ? source.platform
      : platform.os;
    const announcer = !Utils.isNullOrUndefined(source) &&
      typeof source.announce === 'function'
      ? source.announce
      : AccessibilityInfo.announceForAccessibility;

    // Init one message and one revision for each channel
    const [messages, setMessages] = React.useState({
      politeMessage: '',
      assertiveMessage: '',
      politeRevision: 0,
      assertiveRevision: 0
    });

    // Announce one message
    const announce = React.useCallback(function (message, politeness) {

      // Announce politely unless the caller asks for more
      const level = politeness || 'polite';

      // Hand the message to the announcer of a native host
      if (os !== 'web') {
        // Speak only when the host has an announcer
        if (typeof announcer === 'function') {
          announcer(message);
        }

        // Leave: a native host has no region to fill
        return;
      }

      // Write the text into the region of its channel
      const text = String(message);

      // Count the revision up from the latest one
      setMessages(function (current) {
        // Fill the assertive region and leave the polite one alone
        if (level === 'assertive') {
          return Object.assign({}, current, {
            assertiveMessage: text,
            assertiveRevision: current.assertiveRevision + 1
          });
        }

        // Fill the polite region and leave the assertive one alone
        return Object.assign({}, current, {
          politeMessage: text,
          politeRevision: current.politeRevision + 1
        });
      });

    }, [os, announcer]);

    // Return the action and the state of the regions
    return {
      announce: announce,
      state: {
        isWeb: os === 'web',
        politeMessage: messages.politeMessage,
        assertiveMessage: messages.assertiveMessage,
        politeRevision: messages.politeRevision,
        assertiveRevision: messages.assertiveRevision
      }
    };

  }

  // Name the state keys for the callers that check them
  useLiveRegionHost.stateKeys = [
    'isWeb',
    'politeMessage',
    'assertiveMessage',
    'politeRevision',
    'assertiveRevision'
  ];


  /********************************************************************
  Form submit handling: native submission prevention plus latest-callback
  delegation. The returned formProps spreads onto the form element. The
  options are read through a latest-value ref, so a fresh inline onSubmit
  never churns the stable submit handler a component spreads.

  @param {Object}   [options]
  @param {Function} [options.onSubmit] - Delegated submit callback

  @return {Object} - { formProps: { onSubmit }, state: {} }
  *********************************************************************/
  function useFormSubmit (options) {

    // Keep the latest options for the stable handler
    const liveRef = React.useRef(null);
    liveRef.current = options;

    // Handle the submission of the form
    const handleSubmit = React.useCallback(function (event) {
      // Keep the page from loading again
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }

      // Read the latest options
      const live = liveRef.current;

      // Pass the event on to the caller
      if (live && typeof live.onSubmit === 'function') {
        live.onSubmit(event);
      }
    }, []);

    // Return the props of the form
    return {
      formProps: {
        onSubmit: handleSubmit
      },
      state: {}
    };

  }

  // Name no state key, because the hook has no state
  useFormSubmit.stateKeys = [];

  // Stack a row of items when they no longer fit side by side
  function useResponsiveStack (options = {}) {

    // Read the options, with zero for a measure that is not usable
    const enabled = options.enabled === true;
    const forced = options.stacked === true;
    const itemCount = Number.isFinite(options.itemCount) ? Math.max(0, options.itemCount) : 0;
    const minItemWidth = Number.isFinite(options.minItemWidth) ? Math.max(0, options.minItemWidth) : 0;
    const [width, setWidth] = React.useState(undefined);

    // Record the width the row was laid out at
    const onLayout = React.useCallback(function (event) {
      // Read the width from the layout event
      const next = event && event.nativeEvent && event.nativeEvent.layout
        ? event.nativeEvent.layout.width
        : undefined;

      // Keep only a width that can be compared
      if (Number.isFinite(next)) {
        setWidth(Math.max(0, next));
      }
    }, []);

    // Stack when the items at their least width no longer fit
    const responsive = enabled && width !== undefined && itemCount > 0 &&
      width <= itemCount * minItemWidth;

    // Return the handler and the state
    return {
      onLayout: onLayout,
      state: { stacked: enabled ? responsive : forced }
    };

  }

  // Name the state keys for the callers that check them
  useResponsiveStack.stateKeys = ['stacked'];


  // Return the family's public behaviors
  return {
    useDisclosure: useDisclosure,
    useFocusState: useFocusState,
    useInteractionState: useInteractionState,
    useTimedFlag: useTimedFlag,
    useReducedMotion: useReducedMotion,
    useLiveRegionHost: useLiveRegionHost,
    useFormSubmit: useFormSubmit,
    useResponsiveStack: useResponsiveStack
  };

}
