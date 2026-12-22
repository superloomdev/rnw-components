// Info: Headless control behaviors: text field, button, checkbox, select.
//
// This layer owns state, keyboard, focus, and accessibility props. It owns no
// appearance: no color, size, radius, border, font, token read, or design
// system name appears anywhere in this package, and a test enforces that.
//
// Every hook returns prop getters plus one flat `state` object. A component consumes
// `state` and never recomputes it; this layer never knows what `focused` looks
// like. React Native has no CSS, so an explicit state object is the RN-correct
// equivalent of the `data-state` attribute seam a web headless library uses.
//
// Each hook publishes its own `stateKeys` so the contract is assertable without
// rendering anything.


/********************************************************************
Build the controls behaviors for one component system.

@param {Object} deps - { Utils, React }

@return {Object} - { useTextField, useButton, useCheckbox, useSelect }
*********************************************************************/
export default function createControlsBehaviors (deps) {

  // Bind the injected helpers and the hooks in use
  const Utils = deps.Utils;
  const React = deps.React;
  const { useCallback, useEffect, useId, useMemo, useRef, useState } = React;


  /********************************************************************
  Whether a control's focus came from the keyboard: a pointer press
  focuses a control after its pointer goes down, so focus that arrives
  with no pointer down is keyboard focus. A theme that shows a focus ring
  on keyboard focus only reads this.

  @return {Object} - { focusVisible, onPointerDown, enter(), leave() }
  *********************************************************************/
  function useFocusSource () {

    // Remember a pointer press until the focus it causes arrives
    const pointer = useRef(false);
    const [focusVisible, setFocusVisible] = useState(false);

    // Return the answer with the three handlers that keep it
    return {
      focusVisible: focusVisible,
      onPointerDown: function () {

        // Mark the next focus as one from the pointer
        pointer.current = true;
      },
      enter: function () {

        // Show the ring only for a focus with no pointer press before it
        setFocusVisible(!pointer.current);
        pointer.current = false;
      },
      leave: function () {

        // Clear the answer when the focus leaves
        setFocusVisible(false);
        pointer.current = false;
      }
    };

  }


  // Press timing is BEHAVIOR, so it lives here rather than in a component. React
  // Native Web's PressResponder applies a 50ms DEFAULT_PRESS_DELAY_MS when
  // `delayPressIn` is unset, which emulates touch latency and is wrong for a
  // pointer-driven surface: a press-driven visual would lag the pointer by a
  // frame or three. Zeroing it once here keeps the decision in one place instead
  // of duplicated in every component.
  const PRESS_DELAY_IN = 0;

  /********************************************************************
  Resolve a controlled or uncontrolled value without branching at the
  call site.

  @param {*} controlled - The caller's value, or undefined
  @param {*} fallback - Internal value

  @return {*} - The value in effect
  *********************************************************************/
  function effective (controlled, fallback) {

    // Return the caller's value when there is one
    return controlled === undefined ? fallback : controlled;

  }


  /********************************************************************
  The index of the first/last enabled item, or -1 when none qualifies.

  @param {Array} items - Option items

  @return {Number}
  *********************************************************************/
  function firstEnabledItem (items) {

    // Look from the start of the list
    for (let index = 0; index < items.length; index = index + 1) {
      // Return the first item that can be chosen
      if (items[index].disabled !== true) {
        return index;
      }
    }

    // Return no index when every item is disabled
    return -1;
  }

  // Find the last item that can be chosen
  function lastEnabledItem (items) {

    // Look from the end of the list
    for (let index = items.length - 1; index >= 0; index = index - 1) {
      // Return the first enabled item from that side
      if (items[index].disabled !== true) {
        return index;
      }
    }

    // Return no index when every item is disabled
    return -1;
  }

  /********************************************************************
  Text field behavior: focus, hover, populated, invalid, disabled, and
  the label relation.

  `populated` exists because a floating-label field opens its notch
  when the field is focused OR already has a value. A core exposing only
  `focused` could not drive that anatomy, and the omission would surface
  only once the notch test ran.

  @param {Object} props - { value, onChangeText, label, invalid, disabled }

  @return {Object} - { rootProps, inputProps, labelProps, state }
  *********************************************************************/
  function useTextField (props) {

    // Init the interaction states
    const [focused, setFocused] = useState(false);
    const [hovered, setHovered] = useState(false);
    // An uncontrolled field starts at its defaultValue, once; a controlled
    // value always wins
    const [internalValue, setInternalValue] = useState(props.defaultValue === undefined ? '' : props.defaultValue);

    // Resolve the value in effect and the flags
    const labelId = useId();
    const value = effective(props.value, internalValue);
    const disabled = props.disabled === true;
    const invalid = props.invalid === true;

    // Handle an edit
    const onChangeText = useCallback(function (next) {
      // Keep the text, also when the caller owns it and refuses the edit
      setInternalValue(next);

      // Report the text to a caller that listens
      if (props.onChangeText) {
        props.onChangeText(next);
      }
    }, [props.onChangeText]);

    // Clear the interaction when the field is disabled
    useEffect(function () {
      // Clear only on the way into the disabled state
      if (disabled) {
        // Drop the focus and the hover, because no leave event follows
        setFocused(false);
        setHovered(false);
      }
    }, [disabled]);

    // Build the state again only when a part of it changes
    const state = useMemo(function () {
      // Return the state a component styles by
      return {
        focused: focused,
        hovered: hovered,
        disabled: disabled,
        invalid: invalid,
        populated: Utils.isString(value) && !Utils.isEmptyString(value),
        value: value
      };
    }, [focused, hovered, disabled, invalid, value]);

    // Return the props of each part
    return {
      rootProps: {
        onPointerEnter: function () {

          // Ignore the pointer on a disabled field
          if (disabled) {
            return;
          }

          // Mark the field as hovered
          setHovered(true);
        },
        onPointerLeave: function () {

          // Clear the hover
          setHovered(false);
        }
      },
      inputProps: {
        value: value,
        onChangeText: onChangeText,
        editable: !disabled,
        'aria-labelledby': props.label ? labelId : undefined,
        'aria-invalid': invalid ? true : undefined,
        'aria-disabled': disabled ? true : undefined,
        onFocus: function (event) {

          // Ignore the focus on a disabled field
          if (disabled) {
            return;
          }

          // Mark the field as focused
          setFocused(true);

          // Pass the event on to the caller
          if (typeof props.onFocus === 'function') {
            props.onFocus(event);
          }
        },
        onBlur: function (event) {

          // Clear the focus
          setFocused(false);

          // Pass the event on to the caller
          if (typeof props.onBlur === 'function') {
            props.onBlur(event);
          }
        }
      },
      labelProps: props.label ? { nativeID: labelId } : {},
      state: state
    };

  }

  // Name the state keys for the callers that check them
  useTextField.stateKeys = ['focused', 'hovered', 'disabled', 'invalid', 'populated', 'value'];

  /********************************************************************
  Button behavior: press, hover, focus, selected, disabled.

  State priority is disabled first, then selected, then pressed, then
  hovered, then focused.

  @param {Object} props - { children, disabled, selected, onPress }

  @return {Object} - { rootProps, state }
  *********************************************************************/
  function useButton (props) {

    // Init the interaction states and the source of the focus
    const [pressed, setPressed] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const source = useFocusSource();

    // Read the two flags
    const disabled = props.disabled === true;
    const selected = props.selected === true;

    // Build the state again only when a part of it changes
    const state = useMemo(function () {
      // Return the state a component styles by
      return {
        focused: focused,
        focusVisible: focused && source.focusVisible,
        hovered: hovered,
        pressed: pressed,
        disabled: disabled,
        selected: selected
      };
    }, [focused, source.focusVisible, hovered, pressed, disabled, selected]);

    // Take the name from the text, else from the caller's own label
    const label = Utils.isString(props.children) ? props.children : props.accessibilityLabel;

    // Return the props of the button
    return {
      rootProps: {
        accessibilityRole: 'button',
        accessibilityLabel: label,
        delayPressIn: PRESS_DELAY_IN,
        'aria-disabled': disabled ? true : undefined,
        disabled: disabled,
        onPress: disabled ? undefined : props.onPress,
        onPressIn: function () {

          // Mark the button as pressed
          setPressed(true);
        },
        onPressOut: function () {

          // Clear the press
          setPressed(false);
        },
        onPointerEnter: function () {

          // Mark the button as hovered
          setHovered(true);
        },
        onPointerLeave: function () {

          // Clear the hover
          setHovered(false);
        },
        onPointerDown: source.onPointerDown,
        onFocus: function (event) {

          // Settle the focus source before the focus itself
          source.enter();
          setFocused(true);

          // Pass the event on to the caller
          if (typeof props.onFocus === 'function') {
            props.onFocus(event);
          }
        },
        onBlur: function (event) {

          // Clear the focus source with the focus
          source.leave();
          setFocused(false);

          // Pass the event on to the caller
          if (typeof props.onBlur === 'function') {
            props.onBlur(event);
          }
        }
      },
      state: state
    };

  }

  // Name the state keys for the callers that check them
  useButton.stateKeys = ['focused', 'focusVisible', 'hovered', 'pressed', 'disabled', 'selected'];

  /********************************************************************
  Checkbox behavior: checked, indeterminate, and the interaction states.

  @param {Object} props - { checked, defaultChecked, indeterminate, disabled, label, onChange }

  @return {Object} - { rootProps, inputProps, labelProps, state }
  *********************************************************************/
  function useCheckbox (props) {

    // Init the internal answer, the interaction states and the focus source
    const [internalChecked, setInternalChecked] = useState(props.defaultChecked === true);
    const [focused, setFocused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [pressed, setPressed] = useState(false);
    const source = useFocusSource();

    // Resolve the answer in effect and the flags
    const labelId = useId();
    const checked = effective(props.checked, internalChecked);
    const indeterminate = props.indeterminate === true;
    const disabled = props.disabled === true;

    // Handle a change of the answer
    const toggle = useCallback(function () {
      // Turn the answer in effect around
      const next = !checked;
      setInternalChecked(next);

      // Report the new answer to a caller that listens
      if (props.onChange) {
        props.onChange(next);
      }
    }, [checked, props.onChange]);

    // Build the state again only when a part of it changes
    const state = useMemo(function () {
      // Return the state a component styles by
      return {
        checked: checked === true,
        indeterminate: indeterminate,
        focused: focused,
        focusVisible: focused && source.focusVisible,
        hovered: hovered,
        pressed: pressed,
        disabled: disabled
      };
    }, [checked, indeterminate, focused, source.focusVisible, hovered, pressed, disabled]);

    // Return the props of each part
    return {
      rootProps: {
        accessibilityRole: 'checkbox',
        delayPressIn: PRESS_DELAY_IN,
        'aria-labelledby': labelId,
        'aria-checked': indeterminate ? 'mixed' : checked === true,
        'aria-disabled': disabled ? true : undefined,
        disabled: disabled,
        onPress: disabled ? undefined : toggle,
        // The web press responder activates a checkbox on Enter only; the
        // checkbox pattern toggles on Space, so Space is handled here
        onKeyDown: function (event) {

          // Leave every key but Space to the host
          if (disabled || event.key !== ' ') {
            return;
          }

          // Keep Space from scrolling the page, then toggle
          event.preventDefault();
          toggle();
        },
        onPressIn: function () {

          // Mark the checkbox as pressed
          setPressed(true);
        },
        onPressOut: function () {

          // Clear the press
          setPressed(false);
        },
        onPointerEnter: function () {

          // Mark the checkbox as hovered
          setHovered(true);
        },
        onPointerLeave: function () {

          // Clear the hover
          setHovered(false);
        },
        onPointerDown: source.onPointerDown,
        onFocus: function () {

          // Settle the focus source before the focus itself
          source.enter();
          setFocused(true);
        },
        onBlur: function () {

          // Clear the focus source with the focus
          source.leave();
          setFocused(false);
        }
      },
      inputProps: { value: checked === true },
      labelProps: { nativeID: labelId },
      state: state
    };

  }

  // Name the state keys for the callers that check them
  useCheckbox.stateKeys = ['checked', 'indeterminate', 'focused', 'focusVisible', 'hovered', 'pressed', 'disabled'];

  /********************************************************************
  Select behavior: open and close, selection, keyboard traversal.

  Keyboard handling lives here, never in a component. Arrow keys move the
  highlight, Enter and Space commit, Escape closes and restores focus to
  the trigger.

  Options are addressed by VALUE, not ordinal: an index-only selection
  silently follows a different item after a reorder, and a retained
  option callback would commit whatever row now sits at its old index.
  The stored selection and highlight therefore hold the option's value,
  and the reported indices are derived from the current items.

  @param {Object} props - { items, value, defaultValue, disabled, label,
                          onChange, onOpenChange, closeOnSelect, onSelect }

  @return {Object} - { rootProps, triggerProps, listProps, labelProps,
                      setOpen, getOptionProps, items, value, selectValue,
                      clearSelection, highlightValue, highlightFirst,
                      highlightLast, state }
  *********************************************************************/
  function useSelect (props) {

    // Read the items, with an empty list when the prop is not one
    const items = Array.isArray(props.items) ? props.items : [];

    // An internal sentinel no valid user value can equal: `undefined`
    // stays free to mean "no selection" on the returned surface
    const EMPTY = useMemo(function () {
      // Return one sentinel for the life of the control
      return Symbol('empty');
    }, []);

    // Options are the identity: each must be a non-null option object with
    // a defined value, and values must be unique. Map identity is
    // SameValueZero, so the number 0 and the string '0' stay distinct
    // while NaN and object references still match themselves.
    const indexByValue = new Map();

    // Check each item and index its place by its value
    for (const item of items) {
      // Reject an item with no identity
      if (!Utils.isObject(item) || item.value === undefined) {
        throw new TypeError('useSelect: every item requires a defined value');
      }

      // Reject a value that is used two times
      if (indexByValue.has(item.value)) {
        throw new TypeError('useSelect: duplicate item value');
      }

      // Index the place of the item
      indexByValue.set(item.value, indexByValue.size);
    }

    // Read the flags; a choice closes the list by default
    const disabled = props.disabled === true;
    const controlled = props.value !== undefined;
    const closeOnSelect = props.closeOnSelect !== false;

    // State boxes keep values wrapped so a function used as an opaque
    // option value is stored, never invoked as an initializer or updater
    const [openState, setOpenState] = useState(false);
    const [focused, setFocused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [selectionBox, setSelectionBox] = useState({
      value: props.defaultValue === undefined ? EMPTY : props.defaultValue
    });
    const [highlightBox, setHighlightBox] = useState({ value: EMPTY });

    // Init the ids of the label and of the list
    const labelId = useId();
    const listId = useId();
    // Option IDs are issued per VALUE through one map and counter, so an
    // option keeps its id across reorder, filter, removal and re-addition,
    // and the number 0 and string '0' can never collide the way the old
    // `key: item.value` did
    const optionBaseId = useId();
    const optionIds = useRef(new Map()).current;
    const optionCounter = useRef(0);
    const optionId = function (value) {

      // Look up the id of this value
      let id = optionIds.get(value);

      // Issue an id at the first sight of the value
      if (id === undefined) {
        // Take the next number and keep the id
        optionCounter.current = optionCounter.current + 1;
        id = optionBaseId + '-' + optionCounter.current;
        optionIds.set(value, id);
      }

      // Return the id of the value
      return id;
    };

    // The effective open answer: a disabled control is never open, even
    // when the caller holds open:true; re-enabling resumes whatever the
    // caller still requests
    const requestedOpen = props.open === undefined ? openState : props.open === true;
    const open = requestedOpen && disabled !== true;
    const storedValue = controlled ? props.value : selectionBox.value;
    // Removing the selected item leaves an unmatched value whose index is
    // -1; the value itself is retained, so restoring the item restores the
    // selection without a callback
    const selectedIndex = indexByValue.has(storedValue) ? indexByValue.get(storedValue) : -1;

    // Resolve the highlight, which falls back to the selection while open
    const highlightIndex = highlightBox.value === EMPTY ? -1 : indexByValue.get(highlightBox.value);
    const highlighted = highlightIndex >= 0 && items[highlightIndex].disabled !== true ? highlightIndex
      : open && selectedIndex >= 0 && items[selectedIndex].disabled !== true ? selectedIndex : -1;

    // Everything a stable action needs, latest: props, the current items,
    // the resolved selection and the open answer
    const liveRef = useRef(null);
    liveRef.current = {
      items: items,
      indexByValue: indexByValue,
      controlled: controlled,
      storedValue: storedValue,
      selectedIndex: selectedIndex,
      highlighted: highlighted,
      open: open,
      openProp: props.open,
      disabled: disabled,
      closeOnSelect: closeOnSelect,
      onSelect: props.onSelect,
      onChange: props.onChange,
      onOpenChange: props.onOpenChange
    };

    // Handlers retained past unmount do nothing
    const mountedRef = useRef(false);
    useEffect(function () {
      // Mark the control as mounted
      mountedRef.current = true;

      // Return the cleanup of the mark
      return function () {
        // Mark the control as gone
        mountedRef.current = false;
      };
    }, []);

    // Name the two scans for the actions below
    const firstEnabled = firstEnabledItem;
    const lastEnabled = lastEnabledItem;

    // The one live boundary every interactive path answers to: mounted and
    // not currently disabled. Disabled and unmounted paths have no
    // callbacks, no state changes and no claimed defaults.
    const canInteract = useCallback(function () {
      // Return true only for a live and enabled control
      return mountedRef.current === true && liveRef.current !== null && liveRef.current.disabled !== true;
    }, []);

    // Open and close report the next state through onOpenChange, whether the
    // caller holds `open` or the control keeps it; a request matching the
    // effective answer emits nothing, the internal fallback moves only for
    // an uncontrolled `open`, and closing clears the highlight so the next
    // open starts clean
    const setOpen = useCallback(function (next) {
      // Ignore a request on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Read the latest answer and the wanted one
      const live = liveRef.current;
      const wanted = next === true;

      // Stay silent when the list is already as wanted
      if (live.open === wanted) {
        return;
      }

      // Settle the highlight for the new answer
      if (wanted === false) {
        live.highlighted = -1;
        setHighlightBox({ value: EMPTY });
      } else if (live.highlighted < 0 && live.selectedIndex >= 0 &&
          live.items[live.selectedIndex].disabled !== true) {
        // The derived open fallback: an open list carries the highlight on
        // the selected enabled option when no explicit highlight exists
        live.highlighted = live.selectedIndex;
      }

      // Move the open answer when this control owns it
      if (live.openProp === undefined) {
        live.open = wanted;
        setOpenState(wanted);
      }

      // Report the request to a caller that listens
      if (typeof live.onOpenChange === 'function') {
        live.onOpenChange(wanted);
      }
    }, [canInteract]);

    // A controlled close skips setOpen, so the highlight reset also runs
    // when the open answer goes false for any reason
    useEffect(function () {
      // Clear only while the list is closed
      if (open === false) {
        // Clear the highlight, unless it is already clear
        setHighlightBox(function (box) {
          // Keep the same box when there is nothing to clear, to save a render
          return box.value === EMPTY ? box : { value: EMPTY };
        });
      }
    }, [open]);

    // Disabled suppresses interaction and clears the internal uncontrolled
    // open, highlight, focus and hover without callbacks, so re-enabling
    // does not reopen a menu the caller never asked for
    useEffect(function () {
      // Clear only on the way into the disabled state
      if (disabled === true) {
        // Clear every answer this control keeps for itself
        setOpenState(false);
        setHighlightBox({ value: EMPTY });
        setFocused(false);
        setHovered(false);
      }
    }, [disabled]);

    // Opening lands the highlight on the selection; a keyboard open falls
    // to the first enabled option ('down') or the last ('up') while a
    // pointer open highlights nothing and the derived fallback shows the
    // selected enabled value
    const openList = useCallback(function (direction) {
      // Ignore a request on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Request the open list
      setOpen(true);

      // Leave the highlight to the fallback for a pointer open
      if (direction !== 'down' && direction !== 'up') {
        return;
      }

      // Pick the row to land on: the selection, else the end the key names
      const live = liveRef.current;
      const index = live.selectedIndex >= 0 && live.items[live.selectedIndex].disabled !== true
        ? live.selectedIndex
        : direction === 'down' ? firstEnabled(live.items) : lastEnabled(live.items);

      // Highlight that row
      live.highlighted = index;
      setHighlightBox({ value: index >= 0 ? live.items[index].value : EMPTY });
    }, [canInteract, setOpen]);

    // Highlight the row of one value
    const highlightValue = useCallback(function (value) {
      // Ignore a request on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Look up the place of the value
      const live = liveRef.current;
      const index = live.indexByValue.get(value);

      // Ignore a value that is gone or disabled
      if (index === undefined || live.items[index].disabled === true) {
        return;
      }

      // Highlight the row
      live.highlighted = index;
      setHighlightBox({ value: value });
    }, [canInteract]);

    // Highlight the first row that can be chosen
    const highlightFirst = useCallback(function () {
      // Ignore a request on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Find the row in the latest items
      const live = liveRef.current;
      const index = firstEnabled(live.items);

      // Highlight it, or clear the highlight when no row can be chosen
      live.highlighted = index;
      setHighlightBox({ value: index >= 0 ? live.items[index].value : EMPTY });
    }, [canInteract]);

    // Highlight the last row that can be chosen
    const highlightLast = useCallback(function () {
      // Ignore a request on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Find the row in the latest items
      const live = liveRef.current;
      const index = lastEnabled(live.items);

      // Highlight it, or clear the highlight when no row can be chosen
      live.highlighted = index;
      setHighlightBox({ value: index >= 0 ? live.items[index].value : EMPTY });
    }, [canInteract]);

    // Choose a live enabled value: a removed, disabled or control-disabled
    // target does nothing, so a callback retained by an old row can never
    // select whatever now sits at its old index. onChange reports a real
    // value change only; reselecting the current option still closes.
    const selectValue = useCallback(function (value) {
      // Ignore a choice on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Look up the place of the value
      const live = liveRef.current;
      const index = live.indexByValue.get(value);

      // Ignore a value that is gone or disabled
      if (index === undefined || live.items[index].disabled === true) {
        return;
      }
      // SameValueZero: NaN is the one value not equal to itself
      const changed = !(live.storedValue === value || (Number.isNaN(live.storedValue) && Number.isNaN(value)));

      // Move the selection when this control owns it
      if (changed && !live.controlled) {
        // The uncontrolled store moves immediately, before the scheduled
        // state lands, so a same-batch action reads the new answer
        live.storedValue = value;
        live.selectedIndex = index;
        setSelectionBox({ value: value });
      }
      // The internal onSelect seam reports every accepted choice -
      // including a reselect - so a text owner can canonicalize its
      // draft; onChange still reports real value changes only
      if (typeof live.onSelect === 'function') {
        live.onSelect(value);
      }

      // Report a real change to a caller that listens
      if (changed && typeof live.onChange === 'function') {
        live.onChange(value);
      }

      // Close the list when a choice ends the interaction
      if (live.closeOnSelect) {
        setOpen(false);
      }
    }, [canInteract, setOpen]);

    // Empty the stored selection without opening or closing; a control
    // holding nothing reports nothing
    const clearSelection = useCallback(function () {
      // Ignore a clear on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Read the latest selection
      const live = liveRef.current;

      // Stay silent when nothing is selected
      if (live.storedValue === EMPTY) {
        return;
      }

      // Empty the selection when this control owns it
      if (!live.controlled) {
        // Forget the value and its place
        live.storedValue = EMPTY;
        live.selectedIndex = -1;
        setSelectionBox({ value: EMPTY });
      }

      // Report the empty selection to a caller that listens
      if (typeof live.onChange === 'function') {
        live.onChange(undefined);
      }
    }, [canInteract, EMPTY]);

    // The composite-facing live open read: a caller's own render snapshot
    // can never see an eager same-act update, but this always can.
    // Unmounted (and disabled-suppressed) answers read false
    const getOpen = useCallback(function () {
      // Answer false for a control that is not mounted
      if (mountedRef.current !== true || liveRef.current === null) {
        return false;
      }

      // Return the latest open answer
      return liveRef.current.open === true;
    }, []);

    // Commit the latest highlighted row as a choice: the one canonical
    // activation path for the base keys and composite handlers. Reports
    // whether a live enabled row actually accepted
    const commitHighlighted = useCallback(function () {
      // Refuse on a control that cannot answer
      if (canInteract() !== true) {
        return false;
      }

      // Read the latest highlight
      const live = liveRef.current;

      // Refuse without a highlighted row
      if (live.highlighted < 0 || live.highlighted >= live.items.length) {
        return false;
      }

      // Read the row under the highlight
      const item = live.items[live.highlighted];

      // Refuse a row that cannot be chosen
      if (!Utils.isObject(item) || item.disabled === true) {
        return false;
      }

      // Choose the row
      selectValue(item.value);

      // Report that the row was accepted
      return true;
    }, [canInteract, selectValue]);

    // Move the highlight by one row
    const move = useCallback(function (delta) {
      // Ignore a move on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Start from the latest highlight
      const live = liveRef.current;
      const list = live.items;
      let next = live.highlighted;

      // Step over disabled rows, one full turn at most
      for (let steps = 0; steps < list.length; steps = steps + 1) {
        // Take the next row in this direction
        next = next + delta;

        // Continue at the end when the step passes the start
        if (next < 0) {
          next = list.length - 1;
        }

        // Continue at the start when the step passes the end
        if (next >= list.length) {
          next = 0;
        }

        // Stop at the first row that can be chosen
        if (list[next].disabled !== true) {
          // Highlight that row
          live.highlighted = next;
          setHighlightBox({ value: list[next].value });

          // Leave: the highlight has moved
          return;
        }
      }
    }, [canInteract]);

    // Handle the keys of the trigger
    const onKeyDown = useCallback(function (event) {
      // Ignore a key on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Read the latest state and the key
      const live = liveRef.current;
      const key = event && (event.key || (event.nativeEvent && event.nativeEvent.key));
      const prevent = function () {

        // Claim the default where the host's event has one
        if (event && typeof event.preventDefault === 'function') {
          event.preventDefault();
        }
      };

      // Move down, or open the list at its start
      if (key === 'ArrowDown') {
        // Keep the arrow from scrolling the page
        prevent();

        // Move in an open list, else open it
        if (live.open) {
          move(1);
        } else {
          openList('down');
        }

        // Leave: the arrow is used up
        return;
      }

      // Move up, or open the list at its end
      if (key === 'ArrowUp') {
        // Keep the arrow from scrolling the page
        prevent();

        // Move in an open list, else open it
        if (live.open) {
          move(-1);
        } else {
          openList('up');
        }

        // Leave: the arrow is used up
        return;
      }

      // Jump to an end of the list
      if (key === 'Home' || key === 'End') {
        // Jump only in an open list; a closed one leaves the key to the host
        if (live.open) {
          prevent();

          // Pick the end the key names
          if (key === 'Home') {
            highlightFirst();
          } else {
            highlightLast();
          }
        }

        // Leave: the key is used up
        return;
      }

      // Close on Escape
      if (key === 'Escape') {
        // Claim the key only while there is a list to close
        if (live.open) {
          prevent();
          setOpen(false);
        }

        // Leave: Escape has no other meaning here
        return;
      }

      // Close on Tab
      if (key === 'Tab') {
        // Tab closes but never takes the default: focus must still leave
        if (live.open) {
          setOpen(false);
        }

        // Leave: the host moves the focus
        return;
      }

      // Commit the highlight, or open the list
      if (key === 'Enter' || key === ' ') {
        prevent();

        // Open a closed list, else choose the highlighted row
        if (!live.open) {
          openList('down');
        } else {
          commitHighlighted();
        }
      }
    }, [openList, move, highlightFirst, highlightLast, commitHighlighted, setOpen]);

    // Build the state again only when a part of it changes
    const state = useMemo(function () {
      // Return the state a component styles by
      return {
        open: open,
        focused: focused,
        hovered: hovered,
        disabled: disabled,
        selectedIndex: selectedIndex,
        highlightedIndex: highlighted
      };
    }, [open, focused, hovered, disabled, selectedIndex, highlighted]);

    // Return the props of each part and the actions
    return {
      rootProps: {},
      triggerProps: {
        accessibilityRole: 'combobox',
        // A labelless select names itself through its own label prop; an
        // absent label leaves no element for the relation to name
        'aria-labelledby': props.label ? labelId : undefined,
        'aria-expanded': open,
        'aria-controls': listId,
        // A live enabled option only, and only while open
        'aria-activedescendant': open && highlighted >= 0 ? optionId(items[highlighted].value) : undefined,
        'aria-disabled': disabled ? true : undefined,
        disabled: disabled,
        onKeyDown: onKeyDown,
        onPress: disabled ? undefined : function () {
          // Ignore a press on a control that cannot answer
          if (canInteract() !== true) {
            return;
          }

          // Close an open list
          if (liveRef.current.open) {
            setOpen(false);

            return;
          }

          // Open a closed list with no key direction
          openList();
        },
        onPointerEnter: function () {

          // Mark the hover only on a live and enabled control
          if (canInteract() === true) {
            setHovered(true);
          }
        },
        onPointerLeave: function () {

          // Clear the hover only on a live and enabled control
          if (canInteract() === true) {
            setHovered(false);
          }
        },
        onFocus: function () {

          // Mark the focus only on a live and enabled control
          if (canInteract() === true) {
            setFocused(true);
          }
        },
        onBlur: function () {

          // Clear the focus only on a live and enabled control
          if (canInteract() === true) {
            setFocused(false);
          }
        }
      },
      // `role`, not `accessibilityRole`: the TalkBack enum backs the latter
      // and throws on ARIA names it lacks (option, listbox), which a Release
      // build never survives
      listProps: { nativeID: listId, role: 'listbox' },
      labelProps: { nativeID: labelId },
      // The open/close channel an overlay host's dismissal uses
      setOpen: setOpen,
      getOptionProps: function (index) {

        // Read the item of this row
        const item = items[index];

        // Return inert props for a row that does not exist
        if (!Utils.isObject(item)) {
          // An out-of-range index yields inert disabled props, never a
          // callback that could select an unrelated row
          return {
            role: 'option',
            'aria-selected': false,
            'aria-disabled': true,
            disabled: true
          };
        }
        // The value, not the ordinal, is captured: a later reorder cannot
        // retarget this row's handlers at another option
        const value = item.value;
        const id = optionId(value);
        const optionDisabled = disabled || item.disabled === true;

        // Return the props of the row
        return {
          role: 'option',
          'aria-selected': index === selectedIndex,
          'aria-disabled': optionDisabled ? true : undefined,
          disabled: optionDisabled ? true : undefined,
          nativeID: id,
          key: id,
          onPress: optionDisabled ? undefined : function () {
            // Choose the captured value
            selectValue(value);
          },
          onPointerEnter: optionDisabled ? undefined : function () {
            // Move the highlight to the row under the pointer
            highlightValue(value);
          }
        };
      },
      items: items,
      value: storedValue === EMPTY ? undefined : storedValue,
      getOpen: getOpen,
      commitHighlighted: commitHighlighted,
      selectValue: selectValue,
      clearSelection: clearSelection,
      highlightValue: highlightValue,
      highlightFirst: highlightFirst,
      highlightLast: highlightLast,
      state: state
    };

  }

  // Name the state keys for the callers that check them
  useSelect.stateKeys = ['open', 'focused', 'hovered', 'disabled', 'selectedIndex', 'highlightedIndex'];


  // Return the family's public behaviors
  return {
    useTextField: useTextField,
    useButton: useButton,
    useCheckbox: useCheckbox,
    useSelect: useSelect
  };

}
