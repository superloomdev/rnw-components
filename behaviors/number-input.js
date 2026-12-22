// Info: Bounded numeric text-field behavior.
//
// A number field keeps the user's editing text verbatim while a companion
// callback reports a parsed number only when the parse is finite, or the
// empty string when the field may be empty. Steppers and the arrow keys
// step from a finite parse or the step start, stay inside [min, max], and
// never emit callbacks for a clamped no-op.


/********************************************************************
Build the numeric field behavior for one component system.

@param {Object} deps                        - Injected dependencies
@param {Object} deps.Utils                  - helper-utils
@param {Object} deps.React                  - The host's React
@param {Object} deps.useControllableState   - state family hook
@param {Object} deps.useButton              - controls family hook

@return {Object} - { useNumberInput }
*********************************************************************/
export default function createNumberInputBehaviors (deps) {

  // Bind the dependencies the hook composes
  const Utils = deps.Utils;
  const React = deps.React;
  const useControllableState = deps.useControllableState;
  const useButton = deps.useButton;

  // Name the checks and the hook in use
  const { isEmptyString, isNullOrUndefined, isNumber, isString } = Utils;
  const { useCallback } = React;


  /********************************************************************
  A finite JS number only; NaN and infinities are not bounds or steps.

  @param {*} value - Candidate

  @return {Boolean}
  *********************************************************************/
  function isFiniteNumber (value) {

    // Return false for a value that is no number, or not a finite one
    return isNumber(value) && Number.isFinite(value);
  }


  /********************************************************************
  Serialize a numeric prop to editing text; absent stays absent.

  @param {*} value - Prop value

  @return {String|undefined}
  *********************************************************************/
  function asText (value) {

    // Keep an absent value absent, so the default can apply
    return isNullOrUndefined(value) ? undefined : String(value);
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
  Own the raw editing text, bounded stepping and the parsed-value
  callback contract for a number field.

  @param {Object}   props                   - Component props
  @param {String|Number} [props.value]      - Controlled editing text
  @param {String|Number} [props.defaultValue] - Initial text
  @param {Function} [props.onChangeText]    - Raw text callback
  @param {Function} [props.onChange]        - Finite number or '' callback
  @param {Number}   [props.min]             - Lower bound
  @param {Number}   [props.max]             - Upper bound
  @param {Number}   [props.step=1]          - Step increment
  @param {Boolean}  [props.allowEmpty]      - Empty input is permitted
  @param {Boolean}  [props.disabled]        - Disables editing
  @param {Boolean}  [props.invalid]         - External invalid flag
  @param {String}   [props.decrementLabel]  - Stepper name
  @param {String}   [props.incrementLabel]  - Stepper name

  @return {Object} - { state, setText, increment, decrement, onKeyPress, actions }
  *********************************************************************/
  function useNumberInput (props) {

    // Read the flags
    const disabled = props.disabled === true;
    const allowEmpty = props.allowEmpty === true;

    // Read the bounds and the step
    const min = props.min;
    const max = props.max;
    const step = isNullOrUndefined(props.step) ? 1 : props.step;

    // Reject a lower bound that is not usable
    if (!isNullOrUndefined(min) && !isFiniteNumber(min)) {
      throw new TypeError('useNumberInput: min must be a finite number');
    }

    // Reject an upper bound that is not usable
    if (!isNullOrUndefined(max) && !isFiniteNumber(max)) {
      throw new TypeError('useNumberInput: max must be a finite number');
    }

    // Reject bounds in the wrong order
    if (!isNullOrUndefined(min) && !isNullOrUndefined(max) && min > max) {
      throw new TypeError('useNumberInput: min must not exceed max');
    }

    // Reject a step that does not move the value
    if (!isFiniteNumber(step) || step <= 0) {
      throw new TypeError('useNumberInput: step must be a finite number greater than 0');
    }

    // Every text request reports the raw text; the number callback reports a
    // finite parse, or '' when the empty request is allowed
    const report = useCallback(function (next) {
      // Report the raw text
      if (typeof props.onChangeText === 'function') {
        props.onChangeText(next);
      }

      // Leave when the caller wants no number
      if (typeof props.onChange !== 'function') {
        return;
      }

      // Report an empty text only where it is allowed
      if (!isString(next) || isEmptyString(next.trim())) {
        // Report the empty value
        if (allowEmpty) {
          props.onChange('');
        }

        // Leave: an empty text has no number
        return;
      }

      // Read the number of the text
      const parsed = parseText(next);

      // Report the number; an unfinished one reports nothing
      if (parsed !== undefined) {
        props.onChange(parsed);
      }
    }, [props.onChangeText, props.onChange, allowEmpty]);

    // Resolve the text by its owner
    const [text, setTextInternal] = useControllableState({
      value: asText(props.value),
      defaultValue: asText(props.defaultValue) === undefined ? '0' : asText(props.defaultValue),
      onChange: report
    });

    // An empty request rewrites to '' when allowed, else the step start;
    // every other edit is preserved verbatim
    const setText = useCallback(function (request) {
      // Ignore an edit on a disabled field
      if (disabled) {
        return;
      }

      // Rewrite an empty request and keep every other one
      const empty = !isString(request) || isEmptyString(request.trim());
      setTextInternal(empty ? (allowEmpty ? '' : '0') : request);
    }, [disabled, allowEmpty, setTextInternal]);

    // Derive the number and the validity of the text
    const number = parseText(text);
    const outOfBounds = number !== undefined && (
      (!isNullOrUndefined(min) && number < min) ||
      (!isNullOrUndefined(max) && number > max));
    const emptyText = !isString(text) || isEmptyString(text.trim());
    const invalid = !disabled && (props.invalid === true || outOfBounds === true
      || (!emptyText && number === undefined) || (emptyText && !allowEmpty));

    // Stepping keeps decimal precision through integer math when the scaled
    // operands and their sum stay safe integers
    const applyStep = useCallback(function (direction) {
      // Ignore a step on a disabled field
      if (disabled) {
        return;
      }

      // Read the start and the distance of the step
      const base = parseText(text) === undefined ? 0 : parseText(text);
      const delta = step * direction;
      const places = Math.max(decimalsOf(base), decimalsOf(delta));

      // Find the next value
      let next;

      // Use whole numbers when the step has decimal places
      if (places > 0) {
        // Scale both numbers up to whole ones
        const scale = Math.pow(10, places);
        const a = Math.round(base * scale);
        const b = Math.round(delta * scale);
        next = Number.isSafeInteger(a) && Number.isSafeInteger(b) && Number.isSafeInteger(a + b)
          ? (a + b) / scale
          : base + delta;
      } else {
        next = base + delta;
      }

      // Stop at the lower bound
      if (!isNullOrUndefined(min) && next < min) {
        next = min;
      }

      // Stop at the upper bound
      if (!isNullOrUndefined(max) && next > max) {
        next = max;
      }

      // Write the value as text
      const nextText = String(next);

      // Ask for nothing when the text stays the same
      if (nextText === text) {
        return;
      }

      // Request the new text
      setTextInternal(nextText);
    }, [disabled, text, step, min, max, setTextInternal]);

    // Step up
    const increment = useCallback(function () {
      // Move by one step
      applyStep(1);
    }, [applyStep]);

    // Step down
    const decrement = useCallback(function () {
      // Move by one step in the other direction
      applyStep(-1);
    }, [applyStep]);

    // Handle the arrow keys
    const onKeyPress = useCallback(function (event) {
      // Ignore a key on a disabled field or without an event
      if (disabled || isNullOrUndefined(event)) {
        return;
      }

      // Read the key from the event of the web or of the native host
      const key = event.key !== undefined
        ? event.key
        : (isNullOrUndefined(event.nativeEvent) ? undefined : event.nativeEvent.key);

      // Step with the vertical arrows
      if (key === 'ArrowUp') {
        // Keep the cursor of the input in its place
        if (typeof event.preventDefault === 'function') {
          event.preventDefault();
        }

        // Step up
        applyStep(1);
      } else if (key === 'ArrowDown') {
        // Keep the cursor in its place for the step down too
        if (typeof event.preventDefault === 'function') {
          event.preventDefault();
        }

        // Step down
        applyStep(-1);
      }
    }, [disabled, applyStep]);

    // Parent-owned seats render these results; hooks stay unconditional
    const decrementAction = useButton({
      accessibilityLabel: props.decrementLabel === undefined ? 'Decrement number' : props.decrementLabel,
      disabled: disabled,
      onPress: decrement
    });
    const incrementAction = useButton({
      accessibilityLabel: props.incrementLabel === undefined ? 'Increment number' : props.incrementLabel,
      disabled: disabled,
      onPress: increment
    });

    // Return the state, the actions and the two steppers
    return {
      state: {
        value: text,
        number: number,
        disabled: disabled,
        invalid: invalid
      },
      setText: setText,
      increment: increment,
      decrement: decrement,
      onKeyPress: onKeyPress,
      actions: {
        decrement: decrementAction,
        increment: incrementAction
      }
    };

  }


  // Name the state keys for the callers that check them
  useNumberInput.stateKeys = ['value', 'number', 'disabled', 'invalid'];

  // Return the family's public behavior
  return {
    useNumberInput: useNumberInput
  };

}
