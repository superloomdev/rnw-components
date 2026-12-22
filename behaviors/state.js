// Info: Controlled/uncontrolled state hook.
//
// Every form component supports both controlled and uncontrolled use; this
// hook implements the pattern once. Controlled iff `value` is not
// undefined. The initial mode is remembered and a switch is reported at
// most once through onModeSwitch - a caller surfaces it how it chooses,
// so the behavior layer never reaches for a logging or debug dependency.
//
// The setter holds its identity across renders: it reads the live mode,
// resolved value, and callbacks through a latest-value ref, so an inline
// onChange never churns the setter.


/********************************************************************
Build the state behaviors for one component system.

@param {Object} deps - { React }

@return {Object} - { useControllableState, useAccordionItemState, useTabsState }
*********************************************************************/
export default function createStateBehaviors (deps) {

  // Bind the injected React
  const React = deps.React;


  /********************************************************************
  Resolve a controlled or uncontrolled value with a stable setter.

  @param {Object}   options
  @param {*}        [options.value]        - Controlled value
  @param {*}        [options.defaultValue] - Initial uncontrolled value
  @param {Function} [options.onChange]     - Called with the next value
  @param {Function} [options.onModeSwitch] - Called at most once with
    { from, to } when the mode diverges from the initial mode

  @return {Array} - [resolvedValue, setValue]
  *********************************************************************/
  function useControllableState (options) {

    // Tell if the caller owns the value
    const value = options.value;
    const controlled = value !== undefined;

    // Init the internal value
    const [internalValue, setInternalValue] = React.useState(options.defaultValue);

    // Take the value of the owner
    const resolvedValue = controlled ? value : internalValue;

    // Live box for everything the setter needs, so the setter's identity
    // does not depend on callback or value identity.
    const liveRef = React.useRef(null);
    liveRef.current = {
      controlled: controlled,
      resolved: resolvedValue,
      onChange: options.onChange,
      onModeSwitch: options.onModeSwitch
    };

    // Remember the first mode and whether a switch was reported
    const initialControlledRef = React.useRef(controlled);
    const reportedRef = React.useRef(false);

    // Report a switch of the mode
    React.useEffect(function () {

      // Leave when the mode is the first one or the report is out
      if (reportedRef.current || controlled === initialControlledRef.current) {
        return;
      }

      // Mark the report as made
      reportedRef.current = true;

      // Tell a caller that listens
      if (typeof liveRef.current.onModeSwitch === 'function') {
        liveRef.current.onModeSwitch({
          from: initialControlledRef.current ? 'controlled' : 'uncontrolled',
          to: controlled ? 'controlled' : 'uncontrolled'
        });
      }

    }, [controlled]);

    // Set the value
    const setValue = React.useCallback(function (nextValue) {

      // Read the latest answers
      const live = liveRef.current;

      // Functional updates evaluate against the resolved current value in
      // both modes: setValue(v => v + 1) works controlled and uncontrolled.
      let actual = nextValue;

      // Evaluate an update that is a function
      if (typeof actual === 'function') {
        actual = actual(live.resolved);
      }

      // Controlled delegates without mutating; uncontrolled mutates then
      // notifies. The live box is updated before scheduling so a second
      // setter call in the same batch composes on the first's result.
      if (!live.controlled) {
        live.resolved = actual;
        setInternalValue(actual);
      }

      // Report the value to a caller that listens
      if (typeof live.onChange === 'function') {
        live.onChange(actual);
      }

    }, []);

    // Return the value and its setter
    return [resolvedValue, setValue];

  }

  // Keep the open state of one accordion item
  function useAccordionItemState (options = {}) {

    // Init the state and the latest options
    const [open, setOpen] = React.useState(options.open === true);
    const previousOpenRef = React.useRef(options.open);
    const liveRef = React.useRef(null);
    liveRef.current = {
      open: open,
      disabled: options.disabled === true,
      onHeadingClick: options.onHeadingClick
    };

    // Follow the open prop when the caller changes it
    React.useEffect(function () {
      // Act on a real change of the prop only
      if (options.open !== previousOpenRef.current) {
        // Take the new value in each place
        previousOpenRef.current = options.open;
        liveRef.current.open = options.open === true;
        setOpen(options.open === true);
      }
    }, [options.open]);

    // Turn the open state around
    const toggle = React.useCallback(function (event) {
      // Read the latest answers
      const live = liveRef.current;

      // Ignore a toggle on a disabled item
      if (live.disabled) {
        return;
      }

      // Turn the latest state, so two calls in one act cancel out
      const next = !live.open;
      live.open = next;
      setOpen(next);

      // Report the new state to a caller that listens
      if (typeof live.onHeadingClick === 'function') {
        live.onHeadingClick({ isOpen: next, event: event });
      }
    }, []);

    // Return the action and the state
    return {
      toggle: toggle,
      state: {
        open: open,
        disabled: options.disabled === true
      }
    };

  }

  // Name the state keys for the callers that check them
  useAccordionItemState.stateKeys = ['open', 'disabled'];

  // Keep the active tab and the selected tab
  function useTabsState (options = {}) {

    // Start both at the same tab
    const initial = options.defaultSelectedIndex === undefined ? 0 : options.defaultSelectedIndex;
    const [activeIndex, setActiveIndex] = React.useState(initial);
    const selected = useControllableState({
      value: options.selectedIndex,
      defaultValue: initial,
      onChange: function (nextIndex) {

        // Report the selection to a caller that listens
        if (typeof options.onChange === 'function') {
          options.onChange({ selectedIndex: nextIndex });
        }
      }
    });

    // Read how a tab is activated
    const manual = options.activation === 'manual';

    // Move the active index only: manual activation leaves the selection
    // untouched until the caller asks for it
    const moveActiveIndex = function (index) {

      // Select along with the move unless activation is manual
      if (manual === true) {
        setActiveIndex(index);
      } else {
        setActiveIndex(index);
        selected[1](index);
      }
    };

    // Select the given index (used by manual activation on Enter or Space)
    const selectIndex = function (index) {

      // Make the tab active and select it
      setActiveIndex(index);
      selected[1](index);
    };

    // Return the actions and the state
    return {
      moveActiveIndex: moveActiveIndex,
      selectIndex: selectIndex,
      setActiveIndex: setActiveIndex,
      setSelectedIndex: selected[1],
      state: {
        activeIndex: activeIndex,
        selectedIndex: selected[0]
      }
    };

  }

  // Name the state keys for the callers that check them
  useTabsState.stateKeys = ['activeIndex', 'selectedIndex'];


  // Return the family's public behaviors
  return {
    useControllableState: useControllableState,
    useAccordionItemState: useAccordionItemState,
    useTabsState: useTabsState
  };

}
