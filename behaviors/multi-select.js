// Info: Multiple-choice listbox behavior (multiselect).
//
// Composes the controls layer's useSelect for navigation, open and focus
// only: the base hook sees an internal navigation selection (the first
// selected enabled row, or null), closeOnSelect:false, and its accepted-
// choice onSelect seam toggles membership - so reselecting an already
// chosen row unchecks it where the single-select onChange suppression
// would not. The selected ARRAY is owned once by useControllableState;
// this hook owns the optional filterable query text.
//
// Rows display selected-first by the snapshot taken when the open
// session committed: toggling a row while open never moves it, a
// close/reopen re-partitions, and a host reorder still applies to the
// current catalog with the highlight following the value.
//
// This layer owns state, keyboard, focus and accessibility props. It owns
// no appearance: no color, size, radius, border, font, token read or
// design system name appears anywhere in this package, and a test
// enforces that.
//
// Item contract: values are unique strings or finite numbers, labels are
// strings, and selected arrays hold unique scalar values that are never
// mutated. Unknown selected values survive catalog removal and still
// count until explicitly cleared.


/********************************************************************
Build the multiselect behaviors for one component system.

@param {Object} deps                        - Injected dependencies
@param {Object} deps.React                  - The host's React
@param {Object} deps.Utils                  - helper-utils
@param {Object} deps.useSelect              - The controls layer's select behavior
@param {Object} deps.useControllableState   - The state family's resolver
@param {Object} deps.dom                    - The dom.js family's reach helpers

@return {Object} - { useMultiSelect }
*********************************************************************/
export default function createMultiSelectBehaviors (deps) {

  // Bind the dependencies and the hooks in use
  const React = deps.React;
  const Utils = deps.Utils;
  const useSelect = deps.useSelect;
  const useControllableState = deps.useControllableState;
  const { focusNode } = deps.dom;
  const { useCallback, useEffect, useMemo, useRef, useState } = React;

  // Fallbacks keep identity stable so memos do not churn on bad props,
  // and the sentinel marks a ref that has not seen a commit
  const NO_ITEMS = [];
  const NOT_MOUNTED = {};

  /********************************************************************
  The curated filter policy: an empty query keeps every item, otherwise
  the item's label contains the query, case-insensitive.

  @param {Object} args - { item, inputValue }

  @return {Boolean}
  *********************************************************************/
  function defaultFilter (args) {

    // Read the text to filter by
    const query = args.inputValue;

    // Keep every item while the query is empty
    if (Utils.isEmptyString(query)) {
      return true;
    }

    // Compare without regard to case
    return args.item.label.toLowerCase().includes(query.toLowerCase());

  }

  /********************************************************************
  Validate a selected-values array: unique strings or finite numbers,
  never a repeated value and never a non-array shape.

  @param {String} name   - The prop name for the error
  @param {*}      values - The value under test
  *********************************************************************/
  function checkSelectedArray (name, values) {

    // Reject a selection that is not an array
    if (!Utils.isArray(values)) {
      throw new TypeError('useMultiSelect: ' + name + ' must be an array');
    }

    // Remember the values that were seen
    const seen = new Set();

    // Check each value
    for (const value of values) {
      // Reject a value that cannot be an identity
      if (!Utils.isString(value) && !(Utils.isNumber(value) && Number.isFinite(value))) {
        throw new TypeError('useMultiSelect: ' + name + ' values must be strings or finite numbers');
      }

      // Reject a value that is used two times
      if (seen.has(value)) {
        throw new TypeError('useMultiSelect: ' + name + ' contains a duplicate value');
      }

      // Remember the value
      seen.add(value);
    }

  }

  // onInputChange is a user text REQUEST: an edit or a clear/cancel -
  // never an external-sync notification
  function requestInput (live, text) {

    // Ask only when the caller listens
    if (typeof live.onInputChange === 'function') {
      live.onInputChange(text);
    }
  }

  // The focus target's ref capability, duck-typed; a clear or caret press
  // returns focus to the input or trigger without any DOM or platform read
  function focusInput (inputRef) {

    // Hand the target's node to the focus helper
    focusNode(inputRef.current);
  }


  /********************************************************************
  Multiselect behavior: a many-valued listbox, optionally filterable
  through an inline text field.

  `value` undefined means an uncontrolled selection, a provided array a
  controlled one ([] is the controlled empty); `onChange` receives the
  next fresh array. `inputValue` supplied makes the query text controlled;
  `onInputChange` is a user text REQUEST, never an external-sync echo.
  `filterable` is an internal option: without it the trigger alone drives
  the list and there is no text or query at all.

  @param {Object} props - { items, value, defaultValue, onChange,
                          open, onOpenChange, disabled, invalid, label,
                          filterable, inputValue, defaultInputValue,
                          onInputChange, shouldFilterItem, clearLabel,
                          selectionCountLabel, clearAnnouncement }

  @return {Object} - { rootProps, triggerProps, inputProps, toggleProps,
                      clearProps, listProps, labelProps, getOptionProps,
                      setOpen, toggleValue, clearSelection, setInputValue,
                      inputRef, selectedValues, items, state }
  *********************************************************************/
  function useMultiSelect (props) {

    // Read the items, with a stable list when the prop is not one
    const items = Utils.isArray(props.items) ? props.items : NO_ITEMS;

    // This hook's item contract: every option is a non-null object whose
    // value is a unique string or finite number and whose label is a
    // string
    const itemByValue = new Map();

    // Check each item and index it by its value
    for (const item of items) {
      // Reject an item whose value cannot be an identity
      if (!Utils.isObject(item) ||
          (!Utils.isString(item.value) && !(Utils.isNumber(item.value) && Number.isFinite(item.value)))) {
        throw new TypeError('useMultiSelect: every item requires a string or finite-number value');
      }

      // Reject an item with no text to show or to filter by
      if (!Utils.isString(item.label)) {
        throw new TypeError('useMultiSelect: every item requires a string label');
      }

      // Reject a value that is used two times
      if (itemByValue.has(item.value)) {
        throw new TypeError('useMultiSelect: duplicate item value');
      }

      // Index the record
      itemByValue.set(item.value, item);
    }

    // The selected array contract: a provided `value` controls, empty is
    // []; `defaultValue` seeds once. Values may be absent from the
    // catalog - a removed or filtered-out selection still counts until
    // explicitly cleared
    const controlled = props.value !== undefined;

    // Check the array of a controlled selection
    if (controlled) {
      checkSelectedArray('value', props.value);
    }

    // Check the array of a seeded selection
    if (props.defaultValue !== undefined) {
      checkSelectedArray('defaultValue', props.defaultValue);
    }

    // Read the flags; a disabled control is never invalid
    const disabled = props.disabled === true;
    const invalid = props.invalid === true && !disabled;
    const filterable = props.filterable === true;

    // The query text contract is strings, undefined absent; a
    // nonfilterable control has no text at all and never filters
    const inputControlled = props.inputValue !== undefined;

    // Reject a controlled text that is not a string
    if (inputControlled && !Utils.isString(props.inputValue)) {
      throw new TypeError('useMultiSelect: inputValue must be a string');
    }

    // Reject a seed that is not a string
    if (props.defaultInputValue !== undefined && !Utils.isString(props.defaultInputValue)) {
      throw new TypeError('useMultiSelect: defaultInputValue must be a string');
    }

    // Init the draft of the text
    const [raw, setRaw] = useState(function () {
      // Start from the seed, else from an empty draft
      return props.defaultInputValue === undefined ? '' : props.defaultInputValue;
    });
    const text = filterable ? (inputControlled ? props.inputValue : raw) : '';
    const query = filterable ? text : '';

    // The selected array: useControllableState owns it once. The setter
    // eagerly resolves uncontrolled updates before scheduling and always
    // reports the next array through onChange; controlled waits for the
    // echo
    const [selectedValues, setSelected] = useControllableState({
      value: props.value,
      defaultValue: props.defaultValue === undefined ? NO_ITEMS : props.defaultValue,
      onChange: props.onChange
    });

    // Index the selection for the checks of each row
    const selectedSet = useMemo(function () {
      // Return the values as a set
      return new Set(selectedValues);
    }, [selectedValues]);

    // Pick the caller's filter, else the curated one
    const predicate = typeof props.shouldFilterItem === 'function' ? props.shouldFilterItem : defaultFilter;

    // Filter the items again only when an input of the filter changes
    const filtered = useMemo(function () {
      // Return every item when the control has no filter
      if (filterable !== true) {
        return items;
      }

      // Keep each item the filter accepts
      return items.filter(function (item) {
        // Take only an explicit true as a match
        return predicate({ item: item, inputValue: query }) === true;
      });
    }, [items, filterable, query, predicate]);

    // The open-session ordering: while the last COMMITTED open answer is
    // true, rows partition by the snapshot latched when that session
    // opened; otherwise by the live selection. A committed close returns
    // ordering to the live values, so the next open re-partitions
    const sessionRef = useRef(null);
    const session = sessionRef.current;
    const ordering = session !== null && session.open === true ? session.values : selectedValues;
    const orderingSet = new Set(ordering);
    const rows = [];
    const rest = [];

    // Put each row into its half
    for (const item of filtered) {
      // Lead with the rows the ordering holds
      if (orderingSet.has(item.value)) {
        rows.push(item);
      } else {
        rest.push(item);
      }
    }

    // Show the selected half first
    const displayed = rows.concat(rest);

    // The base hook's navigation selection: the first selected enabled
    // displayed row, or null. It is internal only - real membership
    // lives in the array
    let navValue = null;

    // Look for the first row that is selected and enabled
    for (const item of displayed) {
      // Take that row and stop
      if (item.disabled !== true && selectedSet.has(item.value)) {
        navValue = item.value;

        // Stop at the first match, because the order decides
        break;
      }
    }

    // Init the latest state, the mount mark and the focus target
    const liveRef = useRef(null);
    const mountedRef = useRef(false);
    const inputRef = useRef(null);
    // Measured list geometry, all keyed by option VALUE so a reorder
    // never scrolls a different row: the viewport extent, the current
    // offset, and each row's top/bottom as its own onLayout reports it
    const scrollRef = useRef(null);
    const viewportRef = useRef(0);
    const offsetRef = useRef(0);
    const rowRef = useRef(new Map());

    // The one live boundary every interactive path answers to: mounted
    // and not currently disabled
    const canInteract = useCallback(function () {
      // Return true only for a live and enabled control
      return mountedRef.current === true && liveRef.current !== null && liveRef.current.disabled !== true;
    }, []);

    // Toggle one catalog value: a removed or item-disabled target is not
    // an accepted choice and cannot mutate the selection. The next array
    // is fresh and insertion ordered - removal preserves the order of
    // the rest. The uncontrolled live mirror moves before notifying so
    // same-act toggles compose; a controlled selection never moves
    // without the echo
    const toggleValue = useCallback(function (value) {
      // Ignore a toggle on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Look up the item of the value
      const live = liveRef.current;
      const item = live.itemByValue.get(value);

      // Ignore a value that is gone or disabled
      if (item === undefined || item.disabled === true) {
        return;
      }

      // Work on a copy of the selection
      const next = live.selected.slice();
      const at = next.indexOf(value);

      // Remove a chosen value, else add it at the end
      if (at >= 0) {
        next.splice(at, 1);
      } else {
        next.push(value);
      }

      // Move the live answer when this control owns the selection
      if (!live.controlled) {
        live.selected = next;
      }

      // Request the new selection
      setSelected(next);
    }, [canInteract, setSelected]);

    // Navigation, open, focus and traversal only: the internal selection
    // is navigation, closeOnSelect keeps the list open, and every
    // accepted choice - reselect included - toggles through onSelect,
    // then returns focus to the input or trigger the ref already names so
    // a pointer option doesn't strand focus on its row; the imperative
    // toggle itself never steals focus and an inert press focuses nothing
    const select = useSelect({
      items: displayed,
      value: navValue,
      closeOnSelect: false,
      onSelect: function (value) {

        // Toggle the row the base hook accepted
        toggleValue(value);

        // Return the focus only from a live and enabled control
        if (canInteract() === true) {
          focusInput(inputRef);
        }
      },
      open: props.open,
      onOpenChange: props.onOpenChange,
      disabled: props.disabled,
      label: props.label
    });

    // Read the answers of the base hook
    const open = select.state.open;
    const highlightedIndex = select.state.highlightedIndex;
    // The base trigger's stable keydown delegates arrows, ends and
    // activation; activation toggles through onSelect and stays open
    const selectKeyDown = select.triggerProps.onKeyDown;

    // Give the actions this render's answers
    liveRef.current = {
      controlled: controlled,
      inputControlled: inputControlled,
      filterable: filterable,
      disabled: disabled,
      itemByValue: itemByValue,
      selected: selectedValues,
      selectedSet: selectedSet,
      rows: displayed,
      text: text,
      query: query,
      open: open,
      highlightedIndex: highlightedIndex,
      onInputChange: props.onInputChange
    };

    // Track the mount, so a retained handler does nothing after it
    useEffect(function () {
      // Mark the control as mounted
      mountedRef.current = true;

      // Return the cleanup of the mark
      return function () {
        // Mark the control as gone
        mountedRef.current = false;
      };
    }, []);

    // Record the committed open answer; a false->true edge latches the
    // selection snapshot the next open session orders by. The opening
    // render already partitioned by the live values, so latching the
    // same values here cannot produce a wrong frame, and a same-act
    // close/reopen without a committed close stays one visible session
    useEffect(function () {
      // Read the record of the last commit
      const record = sessionRef.current;

      // Write the first record at the first commit
      if (record === null) {
        sessionRef.current = { open: open === true, values: selectedValues.slice() };
        return;
      }

      // Take the snapshot when the list has just opened
      if (record.open !== true && open === true) {
        record.values = selectedValues.slice();
      }

      // Record the open answer of this commit
      record.open = open === true;
    });

    // Typing highlights the first enabled row of the NEW filter once it
    // has rendered, never a stale row of the pre-edit array; a still-
    // valid value highlight survives a reorder, and a lost highlight
    // while editing a nonempty query falls back to the first enabled
    // displayed row. A plain opening with an empty query keeps the base
    // answer - no invented highlight - so the open list may carry an
    // empty active descendant; the press-only owner's trigger press
    // highlights first explicitly
    const lastQuery = useRef(NOT_MOUNTED);
    useEffect(function () {
      // Compare the query with the one of the last commit
      const prev = lastQuery.current;
      lastQuery.current = query;

      // Leave the highlight alone while the list is closed
      if (open !== true) {
        return;
      }

      // Move the highlight to the first row when the query changed
      if (prev !== NOT_MOUNTED && prev !== query) {
        select.highlightFirst();
        return;
      }

      // Restore a highlight that the new rows no longer hold
      if (Utils.isEmptyString(query) !== true &&
          highlightedIndex < 0 &&
          displayed.some(function (item) {
            // Look for a row that can be chosen
            return item.disabled !== true;
          })) {
        select.highlightFirst();
      }
    });

    // Announce the ACTUAL committed count change, never a fabricated
    // controlled request before its echo: initial is empty, a changed
    // count reads the caller's formatter (or the default) and zero reads
    // clearAnnouncement. This effect fires no onChange
    const [announcement, setAnnouncement] = useState('');
    const lastCount = useRef(NOT_MOUNTED);
    useEffect(function () {
      // Compare the count with the one of the last commit
      const count = selectedValues.length;
      const prev = lastCount.current;
      lastCount.current = count;

      // Say nothing for the first commit or for the same count
      if (prev === NOT_MOUNTED || prev === count) {
        return;
      }

      // Build the message for the new count
      const message = count === 0
        ? (Utils.isString(props.clearAnnouncement) ? props.clearAnnouncement : 'All items cleared')
        : (typeof props.selectionCountLabel === 'function'
          ? props.selectionCountLabel(count)
          : count + ' selected');

      // Reject a message that cannot be read out
      if (!Utils.isString(message)) {
        throw new TypeError('useMultiSelect: selectionCountLabel and clearAnnouncement must produce a string');
      }

      // Announce the message
      setAnnouncement(message);
    });

    // A user text request: applies to the uncontrolled draft, requests
    // the host's echo either way, and opens the list. A request matching
    // the displayed text emits nothing; a nonfilterable control has no
    // text to edit
    const setInputValue = useCallback(function (next) {
      // Reject an edit that is not a string
      if (!Utils.isString(next)) {
        throw new TypeError('useMultiSelect: text edits must be strings');
      }

      // Ignore an edit on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Read the latest state
      const live = liveRef.current;

      // Ignore an edit on a control with no text
      if (live.filterable !== true) {
        return;
      }

      // Read the shown text before the edit
      const before = live.text;

      // Write the draft when this control owns the text
      if (!live.inputControlled) {
        // Take the edit as the text and as the query
        live.raw = next;
        setRaw(next);
        live.text = next;
        live.query = next;
      }

      // Request the text only when it differs from the shown one
      if (next !== before) {
        requestInput(live, next);
      }

      // Open the list for the new filter
      select.setOpen(true);
    }, [canInteract, select.setOpen]);

    // A pointer press in the input opens, never toggles closed
    const onInputPress = useCallback(function () {
      // Open only on a live and enabled control
      if (canInteract() === true) {
        select.setOpen(true);
      }
    }, [canInteract, select.setOpen]);

    // The count-tag clear: empties the values and the query, closes and
    // keeps the focus target's focus. The empty-array request fires only
    // while the stored array is nonempty, so a controlled refusal stays
    // requestable and an already-empty clear reports nothing
    const clearSelection = useCallback(function () {
      // Ignore a clear on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Read the latest state
      const live = liveRef.current;

      // Empty the text of a control that has one
      if (live.filterable === true) {
        // Read the shown text before the clear
        const before = live.text;

        // Empty the draft when this control owns the text
        if (!live.inputControlled) {
          // Clear the text and the query
          live.raw = '';
          setRaw('');
          live.text = '';
          live.query = '';
        }

        // Request the empty text only when a text was shown
        if (!Utils.isEmptyString(before)) {
          requestInput(live, '');
        }
      }

      // Empty the selection only when it holds a value
      if (!Utils.isEmptyArray(live.selected)) {
        // Request a fresh empty array
        const next = [];

        // Move the live answer when this control owns the selection
        if (!live.controlled) {
          live.selected = next;
        }

        // Request the empty selection
        setSelected(next);
      }

      // Close the list and keep the focus on the control
      select.setOpen(false);
      focusInput(inputRef);
    }, [canInteract, select.setOpen, setSelected]);

    // The caret toggles the list and returns focus to the input/trigger
    const onTogglePress = useCallback(function () {
      // Ignore a press on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Turn the list around, then return the focus
      select.setOpen(select.getOpen() !== true);
      focusInput(inputRef);
    }, [canInteract, select.getOpen, select.setOpen]);

    // The nonfilterable trigger's pointer press only toggles the list: a
    // plain pointer open invents no highlight, the base open answer still
    // supplies the selected-value fallback when one exists, and keyboard
    // traversal keeps its own highlight answers
    const onTriggerPress = useCallback(function () {
      // Ignore a press on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Turn the list around
      select.setOpen(select.getOpen() !== true);
    }, [canInteract, select.getOpen, select.setOpen]);

    // The nonfilterable trigger's keyboard: Delete/Backspace on a CLOSED
    // trigger clears the stored values; everything else delegates to the
    // base traversal and activation, whose Enter/Space toggle through
    // onSelect without closing, Escape only closes and Tab closes
    // without claiming the default
    const onTriggerKeyDown = useCallback(function (event) {
      // Ignore a call with no event or on a control that cannot answer
      if (event === null || event === undefined || canInteract() !== true) {
        return;
      }

      // Read the key
      const key = event.key || (event.nativeEvent && event.nativeEvent.key);

      // Clear the selection on the two delete keys
      if (key === 'Backspace' || key === 'Delete') {
        // Read the latest state
        const live = liveRef.current;

        // Clear only from a closed list with a value to clear
        if (select.getOpen() !== true && !Utils.isEmptyArray(live.selected)) {
          // Claim the default where the host's event has one
          if (typeof event.preventDefault === 'function') {
            event.preventDefault();
          }

          // Clear the selection
          clearSelection();
        }

        // Leave: the delete keys have no other meaning here
        return;
      }

      // Hand every other key to the base hook
      selectKeyDown(event);
    }, [canInteract, select.getOpen, selectKeyDown, clearSelection]);

    // The filterable input's keyboard: arrows and Enter delegate to the
    // base navigation/activation, Escape closes and clears the query
    // while preserving values, Tab closes without claiming, a closed
    // empty-query Backspace/Delete clears the values, and Space, Home,
    // End, ArrowLeft and ArrowRight stay native text editing. A
    // composing (IME) event is ignored entirely: no commit, no claimed
    // default
    const onInputKeyDown = useCallback(function (event) {
      // Ignore a call that carries no event
      if (event === null || event === undefined) {
        return;
      }

      // Tell if the key belongs to an unfinished composition
      const composing = event.isComposing === true ||
        (event.nativeEvent !== null && event.nativeEvent !== undefined && event.nativeEvent.isComposing === true);

      // Leave a composing key to the input, and ignore a dead control
      if (composing === true || canInteract() !== true) {
        return;
      }

      // Read the latest state and the key
      const live = liveRef.current;
      const key = event.key || (event.nativeEvent && event.nativeEvent.key);
      const prevent = function () {

        // Claim the default where the host's event has one
        if (typeof event.preventDefault === 'function') {
          event.preventDefault();
        }
      };

      // Hand the moves and the choice to the base hook
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter') {
        selectKeyDown(event);
        return;
      }

      // Cancel on Escape
      if (key === 'Escape') {
        // Close and clear the query, keeping the values; the default is
        // claimed only while there is something to cancel
        if (select.getOpen() === true || !Utils.isEmptyString(live.query)) {
          // Claim the key, then read the shown text
          prevent();
          const before = live.text;

          // Empty the draft when this control owns the text
          if (!live.inputControlled) {
            // Clear the text and the query
            live.raw = '';
            setRaw('');
            live.text = '';
            live.query = '';
          }

          // Request the empty text only when a text was shown
          if (!Utils.isEmptyString(before)) {
            requestInput(live, '');
          }

          // Close the list and keep the values
          select.setOpen(false);
        }
        return;
      }

      // Let Tab leave the field
      if (key === 'Tab') {
        // Close, but never claim the default: focus still leaves
        if (select.getOpen() === true) {
          select.setOpen(false);
        }
        return;
      }

      // Clear the selection on the two delete keys
      if (key === 'Backspace' || key === 'Delete') {
        // Only a closed control with an empty query clears: while typing
        // the key edits the text and never touches the selection
        if (select.getOpen() !== true && Utils.isEmptyString(live.query) && !Utils.isEmptyArray(live.selected)) {
          prevent();
          clearSelection();
        }
        return;
      }
    }, [canInteract, select.getOpen, selectKeyDown, select.setOpen, clearSelection]);

    // Scroll one row into the measured viewport: only while interactive
    // and open, and only when the row actually falls outside
    // [offset, offset + viewport]. A row taller than the viewport aligns
    // its top once instead of alternating top and bottom targets
    const scrollRowIntoView = useCallback(function (value) {
      // Scroll nothing while closed or on a control that cannot answer
      if (canInteract() !== true || select.getOpen() !== true) {
        return;
      }

      // Read the measured list and the measured row
      const node = scrollRef.current;
      const row = rowRef.current.get(value);
      const viewport = viewportRef.current;
      const offset = offsetRef.current;

      // Leave when a part of the geometry is missing
      if (node === null || node === undefined || typeof node.scrollTo !== 'function' ||
          row === undefined || viewport <= 0 ||
          !Number.isFinite(row.top) || !Number.isFinite(row.bottom)) {
        return;
      }

      // Find the offset that shows the row
      let target;

      // Pick the offset by the edge the row is over
      if (row.bottom - row.top > viewport) {
        // Leave when a tall row is at the top already
        if (row.top === offset) {
          return;
        }

        // Show the top of a row that is taller than the view
        target = row.top;
      } else if (row.top < offset) {
        // A row above the view goes to its top edge
        target = row.top;
      } else if (row.bottom > offset + viewport) {
        // A row below the view goes to its bottom edge
        target = row.bottom - viewport;
      } else {
        return;
      }

      // Leave when the offset is not usable
      if (!Number.isFinite(target)) {
        return;
      }
      // Track the request BEFORE the call: a synchronous scroll event can
      // report the actual clamped offset, which must not be overwritten
      // by the stale requested target afterward
      offsetRef.current = target;
      node.scrollTo({ y: target, animated: false });
    }, [canInteract, select.getOpen]);

    // The ScrollView's measured extent and offset; invalid, nonfinite or
    // negative reports are ignored
    const onScrollLayout = useCallback(function (event) {
      // Read the height from the layout event
      const layout = event !== null && event !== undefined &&
        event.nativeEvent !== null && event.nativeEvent !== undefined ? event.nativeEvent.layout : undefined;
      const height = layout === null || layout === undefined ? undefined : layout.height;

      // Ignore a height that is not usable
      if (!Utils.isNumber(height) || !Number.isFinite(height) || height < 0) {
        return;
      }

      // Record the height of the view
      viewportRef.current = height;
      // A late-arriving or resized viewport reconciles the current active
      // row itself: the active value did not change, so no effect reruns.
      // scrollRowIntoView still gates on interactive and open
      const live = liveRef.current;

      // Show the highlighted row in the new view
      if (live !== null && live.highlightedIndex >= 0 &&
          Utils.isObject(live.rows[live.highlightedIndex])) {
        scrollRowIntoView(live.rows[live.highlightedIndex].value);
      }
    }, [scrollRowIntoView]);

    // Follow the scroll of the list
    const onScrollTrack = useCallback(function (event) {
      // Read the offset from the scroll event
      const content = event !== null && event !== undefined &&
        event.nativeEvent !== null && event.nativeEvent !== undefined ? event.nativeEvent.contentOffset : undefined;
      const y = content === null || content === undefined ? undefined : content.y;

      // Keep only an offset that is usable
      if (Utils.isNumber(y) && Number.isFinite(y) && y >= 0) {
        offsetRef.current = y;
      }
    }, []);

    // The open active highlight scrolls into view when it CHANGES; a row
    // whose layout has not been measured yet reconciles when its own
    // onLayout lands
    const lastActive = useRef(NOT_MOUNTED);
    useEffect(function () {
      // Name the value the open list highlights
      const active = open === true && highlightedIndex >= 0 && Utils.isObject(displayed[highlightedIndex])
        ? displayed[highlightedIndex].value : NOT_MOUNTED;

      // Leave when the highlight did not change
      if (active === lastActive.current) {
        return;
      }

      // Remember the highlight
      lastActive.current = active;

      // Show the row when there is one
      if (active !== NOT_MOUNTED) {
        scrollRowIntoView(active);
      }
    });

    // The membership truth lives in the selected set, not the navigation
    // index; the base row's key, id, disabled state and stale-callback
    // guards carry over unchanged. Each row's onLayout records its own
    // measured top/bottom by value - a removed value's late callback
    // writes nothing - and reconciles the scroll when it is the active
    // row
    const getOptionProps = function (index) {

      // Take the props of the base row
      const option = select.getOptionProps(index);
      const item = displayed[index];
      const chosen = Utils.isObject(item) && selectedSet.has(item.value);
      const overridden = Object.assign({}, option);
      overridden['aria-selected'] = chosen === true;
      overridden['aria-checked'] = chosen === true;

      // Measure the row when it holds an item
      if (Utils.isObject(item)) {
        // Record the geometry under the value of the row
        const value = item.value;
        overridden.onLayout = function (event) {

          // Read the layout of the row
          const layout = event !== null && event !== undefined &&
            event.nativeEvent !== null && event.nativeEvent !== undefined ? event.nativeEvent.layout : undefined;

          // Ignore an event with no layout
          if (layout === null || layout === undefined) {
            return;
          }

          // Read the top and the height
          const top = layout.y;
          const height = layout.height;

          // Ignore a geometry that is not usable
          if (!Utils.isNumber(top) || !Number.isFinite(top) || top < 0 ||
              !Utils.isNumber(height) || !Number.isFinite(height) || height < 0) {
            return;
          }

          // Read the latest state
          const live = liveRef.current;

          // Ignore a row whose value is gone
          if (live === null || !live.itemByValue.has(value)) {
            return;
          }

          // Record the two edges of the row
          rowRef.current.set(value, { top: top, bottom: top + height });

          // Show the row when it is the highlighted one
          if (select.getOpen() === true && live.highlightedIndex >= 0 &&
              Utils.isObject(live.rows[live.highlightedIndex]) &&
              live.rows[live.highlightedIndex].value === value) {
            scrollRowIntoView(value);
          }
        };
      }

      // Return the props of the row
      return overridden;
    };

    // Build the state again only when a part of it changes
    const state = useMemo(function () {
      // Return the state a component styles by
      return {
        open: open,
        focused: select.state.focused,
        hovered: select.state.hovered,
        disabled: disabled,
        highlightedIndex: highlightedIndex,
        selectedCount: selectedValues.length,
        inputValue: text,
        query: query,
        invalid: invalid,
        populated: !Utils.isEmptyArray(selectedValues) || !Utils.isEmptyString(text),
        announcement: announcement
      };
    }, [open, select.state.focused, select.state.hovered, disabled, highlightedIndex,
      selectedValues, text, query, invalid, announcement]);

    // Return the props of each part and the actions
    return {
      rootProps: select.rootProps,
      // The nonfilterable trigger delegates everything but the toggle
      // press and the closed-control Delete/Backspace clear
      triggerProps: Object.assign({}, select.triggerProps, {
        ref: inputRef,
        onPress: onTriggerPress,
        onKeyDown: onTriggerKeyDown
      }),
      // The filterable input is the combobox: it reuses the base label,
      // list and active-descendant wiring on the editable element
      inputProps: {
        ref: inputRef,
        accessibilityRole: 'combobox',
        'aria-autocomplete': 'list',
        'aria-labelledby': select.triggerProps['aria-labelledby'],
        'aria-expanded': open,
        'aria-controls': select.triggerProps['aria-controls'],
        'aria-activedescendant': select.triggerProps['aria-activedescendant'],
        'aria-disabled': disabled ? true : undefined,
        'aria-invalid': invalid ? true : undefined,
        editable: !disabled,
        disabled: disabled,
        value: text,
        onChangeText: setInputValue,
        onKeyDown: onInputKeyDown,
        onPress: onInputPress,
        onFocus: select.triggerProps.onFocus,
        onBlur: select.triggerProps.onBlur,
        onPointerEnter: select.triggerProps.onPointerEnter,
        onPointerLeave: select.triggerProps.onPointerLeave
      },
      // The caret is not a tab stop; the input/trigger is
      toggleProps: {
        accessibilityRole: 'button',
        accessible: false,
        focusable: false,
        'aria-hidden': true,
        'aria-disabled': disabled ? true : undefined,
        disabled: disabled,
        tabIndex: -1,
        onPress: onTogglePress
      },
      // Rendered only when the component chooses; visibility is not
      // policy this hook owns
      clearProps: {
        accessibilityRole: 'button',
        accessibilityLabel: Utils.isString(props.clearLabel) && !Utils.isEmptyString(props.clearLabel)
          ? props.clearLabel : 'Clear selection',
        'aria-disabled': disabled ? true : undefined,
        disabled: disabled,
        onPress: clearSelection
      },
      listProps: Object.assign({}, select.listProps, {
        'aria-multiselectable': true
      }),
      // The real scroll capability: the renderer mounts an injected
      // ScrollView and reports viewport, offset and per-row geometry
      scrollProps: {
        ref: scrollRef,
        onLayout: onScrollLayout,
        onScroll: onScrollTrack
      },
      labelProps: select.labelProps,
      getOptionProps: getOptionProps,
      setOpen: select.setOpen,
      toggleValue: toggleValue,
      clearSelection: clearSelection,
      setInputValue: setInputValue,
      inputRef: inputRef,
      selectedValues: selectedValues,
      items: displayed,
      state: state
    };

  }

  // Name the state keys for the callers that check them
  useMultiSelect.stateKeys = ['open', 'focused', 'hovered', 'disabled', 'highlightedIndex',
    'selectedCount', 'inputValue', 'query', 'invalid', 'populated', 'announcement'];

  // Return the family's public behavior
  return {
    useMultiSelect: useMultiSelect
  };

}
