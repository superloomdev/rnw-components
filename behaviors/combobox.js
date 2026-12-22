// Info: Editable single-choice control behavior (combobox).
//
// Composes the controls layer's useSelect: the base hook owns the
// value-keyed selection, the open answer, option ids and the disabled
// boundary over the FILTERED items; this hook owns only the raw draft
// text and its dirty flag. A committed selection shows its label and an
// unfiltered list; editing marks the draft dirty and filters by it.
//
// This layer owns state, keyboard, focus and accessibility props. It owns
// no appearance: no color, size, radius, border, font, token read or
// design system name appears anywhere in this package, and a test
// enforces that.
//
// New item contract for this hook: values are unique strings or finite
// numbers (null is reserved for the controlled-empty selection) and
// labels are strings. The base useSelect keeps its opaque-value promise.


/********************************************************************
Build the combobox behaviors for one component system.

@param {Object} deps           - Injected dependencies
@param {Object} deps.React     - The host's React
@param {Object} deps.Utils     - helper-utils
@param {Object} deps.useSelect - The controls layer's select behavior
@param {Object} deps.dom - The dom.js family's reach helpers

@return {Object} - { useCombobox }
*********************************************************************/
export default function createComboboxBehaviors (deps) {

  // Bind the dependencies and the hooks in use
  const React = deps.React;
  const Utils = deps.Utils;
  const useSelect = deps.useSelect;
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

  // The displayed text under the latest live fields: the host's answer
  // when the text is controlled, the raw draft while editing, the
  // committed label otherwise
  function syncDisplayed (live) {

    // Pick the text by its owner: the host, the edit, then the selection
    live.displayed = live.inputControlled ? live.inputText : (live.dirty ? live.raw : live.storedLabel);
  }

  // onInputChange is a user text REQUEST: an edit, a selection or a
  // clear/cancel restoration - never an external-sync notification
  function requestInput (live, text) {

    // Ask only when the caller listens
    if (typeof live.onInputChange === 'function') {
      live.onInputChange(text);
    }
  }

  // The index of the first enabled filtered row whose label matches the
  // text exactly, or -1
  function filteredIndexOfLabel (live, text) {

    // Look through the visible rows in order
    for (let index = 0; index < live.filtered.length; index = index + 1) {
      // Read the row
      const item = live.filtered[index];

      // Return the first row that can be chosen and shows this text
      if (item.disabled !== true && item.label === text) {
        return index;
      }
    }

    // Return no index when no row matches
    return -1;
  }

  // The input's ref focus capability, duck-typed; a clear or caret press
  // returns focus to the input without any DOM or platform read
  function focusInput (inputRef) {

    // Hand the input's node to the focus helper
    focusNode(inputRef.current);
  }

  /********************************************************************
  Combobox behavior: an editable text field owning a draft over one
  committed selection.

  `value` undefined means an uncontrolled selection, null a controlled
  empty one; `inputValue` supplied makes the text controlled - the
  caller's query, which always filters. `onChange` receives the selected
  value or null on clear; `onInputChange` is a user text REQUEST (edit,
  selection or clear/cancel restoration), never an external-sync echo.

  @param {Object} props - { items, value, defaultValue, onChange,
                          inputValue, defaultInputValue, onInputChange,
                          shouldFilterItem, open, onOpenChange, disabled,
                          invalid, label, clearLabel }

  @return {Object} - { rootProps, labelProps, listProps, inputProps,
                      toggleProps, clearProps, getOptionProps, setOpen,
                      dismiss, clearSelection, items, selectedItem,
                      value, inputRef, state }
  *********************************************************************/
  function useCombobox (props) {

    // Read the items, with a stable list when the prop is not one
    const items = Utils.isArray(props.items) ? props.items : NO_ITEMS;

    // This hook's item contract: every option is a non-null object whose
    // value is a unique string or finite number and whose label is a
    // string. The label and record maps cover the FULL list, so a
    // selection filtered out of the visible rows still resolves
    const labelByValue = new Map();
    const itemByValue = new Map();

    // Check each item and index it by its value
    for (const item of items) {
      // Reject an item whose value cannot be an identity
      if (!Utils.isObject(item) ||
          (!Utils.isString(item.value) && !(Utils.isNumber(item.value) && Number.isFinite(item.value)))) {
        throw new TypeError('useCombobox: every item requires a string or finite-number value');
      }

      // Reject an item with no text to show or to filter by
      if (!Utils.isString(item.label)) {
        throw new TypeError('useCombobox: every item requires a string label');
      }

      // Reject a value that is used two times
      if (labelByValue.has(item.value)) {
        throw new TypeError('useCombobox: duplicate item value');
      }

      // Index the label and the record
      labelByValue.set(item.value, item.label);
      itemByValue.set(item.value, item);
    }

    // Read the two flags; a disabled field is never invalid
    const disabled = props.disabled === true;
    const invalid = props.invalid === true && !disabled;
    // The text contract is strings: a provided inputValue, a seeded
    // defaultInputValue and every edit payload are strings, undefined
    // means absent
    const inputControlled = props.inputValue !== undefined;

    // Reject a controlled text that is not a string
    if (inputControlled && !Utils.isString(props.inputValue)) {
      throw new TypeError('useCombobox: inputValue must be a string');
    }

    // Reject a seed that is not a string
    if (props.defaultInputValue !== undefined && !Utils.isString(props.defaultInputValue)) {
      throw new TypeError('useCombobox: defaultInputValue must be a string');
    }

    // Read the host's text only when the host owns it
    const inputText = inputControlled ? props.inputValue : undefined;

    // The draft: the raw edit plus the dirty flag that says the user, not
    // the committed label, owns the text. A seeded defaultInputValue
    // arrives already dirty so it both shows and filters
    const [raw, setRaw] = useState(function () {
      // Start from the seed, else from an empty draft
      return props.defaultInputValue === undefined ? '' : props.defaultInputValue;
    });
    const [dirty, setDirty] = useState(props.defaultInputValue !== undefined);

    // The filter query: the host's text when controlled, the raw draft
    // while editing, empty while a committed label shows
    const query = inputControlled ? inputText : (dirty ? raw : '');

    // Pick the caller's filter, else the curated one
    const predicate = typeof props.shouldFilterItem === 'function' ? props.shouldFilterItem : defaultFilter;

    // Filter the items again only when an input of the filter changes
    const filtered = useMemo(function () {
      // Keep each item the filter accepts
      return items.filter(function (item) {
        // Take only an explicit true as a match
        return predicate({ item: item, inputValue: query }) === true;
      });
    }, [items, query, predicate]);

    // Everything an action needs, latest: the draft, the committed label,
    // the displayed text, the open answer and the current callbacks.
    // liveRef.current is rebuilt every render; eager writes during one
    // act compose the same way the base hook's do
    const liveRef = useRef(null);
    const mountedRef = useRef(false);
    const inputRef = useRef(null);

    // The base hook owns the selection, the open answer and traversal
    // over the filtered rows. Its internal onSelect seam reports every
    // accepted choice - including a reselect - so the draft can be
    // canonicalized even when the value cannot change; its onChange
    // reports real changes and the clear, translated here to the public
    // null
    const select = useSelect({
      items: filtered,
      value: props.value,
      defaultValue: props.defaultValue,
      open: props.open,
      onOpenChange: props.onOpenChange,
      disabled: props.disabled,
      label: props.label,
      onSelect: function (value) {

        // Read the latest state of the hook
        const live = liveRef.current;

        // Ignore a choice before the first render has completed
        if (live === null) {
          return;
        }
        // An accepted choice commits its label as the next text: applied
        // to the uncontrolled draft, requested of the host either way.
        // For uncontrolled the store already moved, so the committed
        // label is the chosen label; for controlled it stays the
        // caller's answer until the echo, and a refused request renders
        // that old label
        const before = live.displayed;
        const label = live.labelByValue.get(value);

        // Move the draft when this hook owns the text
        if (!live.inputControlled) {
          // Drop the edit and take the label as the text
          live.dirty = false;
          setDirty(false);
          live.raw = label;
          setRaw(label);

          // Remember the label when this hook owns the selection too
          if (!live.controlled) {
            live.storedLabel = label;
          }

          // Bring the displayed text up to date for the same act
          syncDisplayed(live);
        }

        // Remember the value when this hook owns the selection
        if (!live.controlled) {
          live.storedValue = value;
        }

        // Request the text only when the label changes what is shown
        if (label !== before) {
          requestInput(live, label);
        }
      },
      onChange: function (value) {

        // Read the latest state of the hook
        const live = liveRef.current;

        // Ignore a change before the first render has completed
        if (live === null) {
          return;
        }
        // The value request only: the text request already went out in
        // onSelect, preserving text-before-value order, and a reselect
        // never reaches here so it can never fake a change
        if (typeof live.onChange === 'function') {
          live.onChange(value === undefined ? null : value);
        }
      }
    });

    // Derive the committed label and the text to show
    const storedValue = select.value;
    const storedLabel = storedValue === undefined || !labelByValue.has(storedValue) ? '' : labelByValue.get(storedValue);
    const displayed = inputControlled ? inputText : (dirty ? raw : storedLabel);
    const open = select.state.open;
    const highlightedIndex = select.state.highlightedIndex;
    // The base hook's stable keydown handler, delegated to for the arrows
    const selectKeyDown = select.triggerProps.onKeyDown;

    // Give the actions this render's answers
    liveRef.current = {
      controlled: props.value !== undefined,
      inputControlled: inputControlled,
      inputText: inputControlled ? inputText : '',
      raw: raw,
      dirty: dirty,
      storedValue: storedValue,
      storedLabel: storedLabel,
      displayed: displayed,
      labelByValue: labelByValue,
      filtered: filtered,
      open: open,
      highlightedIndex: highlightedIndex,
      onChange: props.onChange,
      onInputChange: props.onInputChange,
      disabled: disabled
    };

    // Track the mount, so a retained handler does nothing after it
    useEffect(function () {
      // Mark the hook as mounted
      mountedRef.current = true;

      // Return the cleanup of the mark
      return function () {
        // Mark the hook as gone
        mountedRef.current = false;
      };
    }, []);

    // The one live boundary every interactive path answers to: mounted
    // and not currently disabled
    const canInteract = useCallback(function () {
      // Return true only for a live and enabled control
      return mountedRef.current === true && liveRef.current !== null && liveRef.current.disabled !== true;
    }, []);

    // The committed label restores on caret, dismiss, Escape and Tab:
    // the uncontrolled draft drops its edit; a controlled text keeps the
    // host's answer and only requests the restoration
    const restoreDraft = useCallback(function (live) {
      // Read the shown text before the draft changes
      const before = live.displayed;

      // Drop an edit this hook owns
      if (!live.inputControlled && live.dirty) {
        // Clear the edit and bring the shown text up to date
        live.dirty = false;
        setDirty(false);
        syncDisplayed(live);
      }

      // Request the committed label when another text was shown
      if (live.storedLabel !== before) {
        requestInput(live, live.storedLabel);
      }
    }, []);

    // A prop-driven selection change resets the draft silently: nothing
    // fires for a mount, an external value or text echo, a rename, a
    // reorder or a changed default
    const lastValue = useRef(NOT_MOUNTED);
    useEffect(function () {
      // Compare the selection with the one of the last commit
      const current = select.value;
      const changed = lastValue.current !== NOT_MOUNTED && current !== lastValue.current;
      lastValue.current = current;
      const live = liveRef.current;

      // Drop the edit when the selection changed from outside
      if (changed === true && !live.inputControlled && live.dirty) {
        // Clear the edit without a request
        live.dirty = false;
        setDirty(false);
        syncDisplayed(live);
      }
    });

    // Typing highlights the first enabled row of the NEW filter once it
    // has rendered, never a stale row of the pre-edit array. The
    // reconcile is keyed to the actual query: a fresh array identity or
    // a keyboard-only highlight move never resets it, a still-valid
    // value highlight survives a mere reorder, and a membership change
    // that dropped the active result while editing falls back to the
    // first enabled one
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
        // Highlight the first row of the new filter
        select.highlightFirst();
        return;
      }

      // Restore a highlight that the new rows no longer hold
      if ((liveRef.current.inputControlled === true || liveRef.current.dirty === true) &&
          highlightedIndex < 0 &&
          filtered.some(function (item) {
            // Look for a row that can be chosen
            return item.disabled !== true;
          })) {
        select.highlightFirst();
      }
    });

    // An edit writes the draft, requests the new text and opens the
    // list; a request matching the displayed text emits nothing
    const onChangeText = useCallback(function (text) {
      // Reject an edit that is not a string
      if (!Utils.isString(text)) {
        throw new TypeError('useCombobox: text edits must be strings');
      }

      // Ignore an edit on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Read the shown text before the edit
      const live = liveRef.current;
      const before = live.displayed;

      // Write the draft when this hook owns the text
      if (!live.inputControlled) {
        // Mark the text as the user's own edit
        live.raw = text;
        setRaw(text);
        live.dirty = true;
        setDirty(true);
        syncDisplayed(live);
      }

      // Request the text only when it differs from the shown one
      if (text !== before) {
        requestInput(live, text);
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

    // Dismiss: restore the committed label, then request the close. The
    // overlay host's dismissal lands here too
    const dismiss = useCallback(function () {
      // Ignore a dismissal on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Restore the label first, then request the close
      restoreDraft(liveRef.current);
      select.setOpen(false);
    }, [canInteract, restoreDraft, select.setOpen]);

    // Clear empties the selection and the draft, requests the empty text
    // and null selection once each and only for real changes, closes the
    // menu and keeps the input focused. A numeric zero selection clears
    // like any other
    const clearSelection = useCallback(function () {
      // Ignore a clear on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Read the shown text before the clear
      const live = liveRef.current;
      const before = live.displayed;

      // Empty the draft when this hook owns the text
      if (!live.inputControlled) {
        // Drop the edit and its text
        live.dirty = false;
        setDirty(false);
        live.raw = '';
        setRaw('');

        // Forget the label when this hook owns the selection too
        if (!live.controlled) {
          live.storedLabel = '';
        }

        // Bring the shown text up to date for the same act
        syncDisplayed(live);
      }

      // Request the empty text only when a text was shown
      if (!Utils.isEmptyString(before)) {
        requestInput(live, '');
      }
      // Only a real stored choice notifies a clear: the controlled-empty
      // null and an already-cleared answer have nothing to report. The
      // live store moves only for uncontrolled - a controlled answer the
      // owner refuses stays requestable on the next clear
      if (live.storedValue !== undefined && live.storedValue !== null) {
        select.clearSelection();

        // Forget the value when this hook owns the selection
        if (!live.controlled) {
          live.storedValue = undefined;
        }
      }

      // Close the list and keep the input focused
      select.setOpen(false);
      focusInput(inputRef);
    }, [canInteract, select.clearSelection, select.setOpen]);

    // The caret toggles the list and returns focus to the input
    const onTogglePress = useCallback(function () {
      // Ignore a press on a control that cannot answer
      if (canInteract() !== true) {
        return;
      }

      // Close an open list with its restoration, else open the list
      if (select.getOpen() === true) {
        dismiss();
      } else {
        select.setOpen(true);
      }

      // Return the focus to the input
      focusInput(inputRef);
    }, [canInteract, dismiss, select.getOpen, select.setOpen]);

    // Keyboard on the input: arrows delegate to the base traversal over
    // the filtered rows, Enter commits the highlight or an exact enabled
    // label match and otherwise opens, Escape and Tab restore and close,
    // and Space, Home, End, ArrowLeft and ArrowRight stay native text
    // editing. A composing (IME) event is ignored entirely: no commit,
    // no claimed default
    const onKeyDown = useCallback(function (event) {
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

      // Move over the rows with the vertical arrows
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        // The base handler opens or moves over the filtered rows and
        // claims the default
        selectKeyDown(event);
        return;
      }

      // Commit on Enter, or open the list when nothing can be committed
      if (key === 'Enter') {
        // Keep the Enter from a form around the field
        prevent();
        // An open list commits its LIVE highlight - including one set by
        // an ArrowDown earlier in this act that no render snapshot saw
        if (select.getOpen() === true && select.commitHighlighted() === true) {
          return;
        }

        // Look for a row with exactly the shown text
        const match = filteredIndexOfLabel(live, live.displayed);

        // Commit that row
        if (match >= 0) {
          select.selectValue(live.filtered[match].value);
          return;
        }
        // Never accept arbitrary text: open the filtered list
        select.setOpen(true);

        // Leave: the open list is the answer to this Enter
        return;
      }

      // Cancel on Escape
      if (key === 'Escape') {
        // Restore the committed label and close; the default is claimed
        // only while there is something to cancel: an open list, a dirty
        // draft, or a host-provided text that is not the stored label
        if (select.getOpen() === true || live.dirty === true || live.displayed !== live.storedLabel) {
          prevent();
          dismiss();
        }

        // Leave: Escape has no other meaning here
        return;
      }

      // Let Tab leave the field
      if (key === 'Tab') {
        // Restore and close, but never claim the default: focus still
        // leaves the input
        if (select.getOpen() === true || live.dirty === true || live.displayed !== live.storedLabel) {
          dismiss();
        }

        // Leave: the host moves the focus
        return;
      }
    }, [canInteract, dismiss, select.getOpen, select.commitHighlighted, select.selectValue,
      select.setOpen, selectKeyDown]);

    // Focus only tracks; blur never unmounts the menu, so an option
    // press can still finish
    const state = useMemo(function () {
      // Return the state a component styles by
      return {
        open: open,
        focused: select.state.focused,
        hovered: select.state.hovered,
        disabled: disabled,
        selectedIndex: select.state.selectedIndex,
        highlightedIndex: highlightedIndex,
        inputValue: displayed,
        query: query,
        populated: Utils.isString(displayed) && !Utils.isEmptyString(displayed),
        invalid: invalid
      };
    }, [open, select.state.focused, select.state.hovered, disabled, select.state.selectedIndex,
      highlightedIndex, displayed, query, invalid]);

    // Return the props of each part and the actions
    return {
      rootProps: select.rootProps,
      labelProps: select.labelProps,
      listProps: select.listProps,
      // The input is the combobox: it reuses the base hook's label, list
      // and active-descendant wiring on the editable element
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
        value: displayed,
        onChangeText: onChangeText,
        onKeyDown: onKeyDown,
        onPress: onInputPress,
        onFocus: select.triggerProps.onFocus,
        onBlur: select.triggerProps.onBlur,
        onPointerEnter: select.triggerProps.onPointerEnter,
        onPointerLeave: select.triggerProps.onPointerLeave
      },
      // The caret is not a tab stop; the input is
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
        // The clear is not a tab stop (upstream ListBoxSelection tabIndex -1); the input is
        tabIndex: -1,
        onPress: clearSelection
      },
      getOptionProps: select.getOptionProps,
      setOpen: select.setOpen,
      dismiss: dismiss,
      clearSelection: clearSelection,
      items: filtered,
      selectedItem: storedValue === undefined || !itemByValue.has(storedValue) ? null : itemByValue.get(storedValue),
      value: storedValue === undefined ? null : storedValue,
      inputRef: inputRef,
      state: state
    };

  }

  // Name the state keys for the callers that check them
  useCombobox.stateKeys = ['open', 'focused', 'hovered', 'disabled', 'selectedIndex', 'highlightedIndex',
    'inputValue', 'query', 'populated', 'invalid'];

  // Return the family's public behavior
  return {
    useCombobox: useCombobox
  };

}
