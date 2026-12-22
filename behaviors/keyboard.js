// Info: Global Escape-key dismissal behavior.
//
// Escape dismissal is universal shell behavior: dismissible layers,
// expanded navigation, and open disclosures all close on Escape and
// must clean up their listener. The component supplies the callback and an
// optional event source; this hook owns listener lifecycle and latest
// callback delegation.


/********************************************************************
Build the keyboard behaviors for one component system.

@param {Object} deps - { Utils, React, dom }
        `dom` is the dom.js family's reach helpers, wired by createBehaviors

@return {Object} - { useEscapeKey, getSearchHandlers }
*********************************************************************/
export default function createKeyboardBehaviors (deps) {

  // Bind the injected helpers and React
  const Utils = deps.Utils;
  const React = deps.React;

  // Name the checks and the reach helpers in use
  const { isNullOrUndefined } = Utils;
  const { focusNode, onDocumentEvent } = deps.dom;


  /********************************************************************
  Invoke the latest onEscape callback when the source dispatches an
  Escape keydown. The listener attaches only while active and always
  removes the exact handler it added.

  @param {Function} onEscape      - Escape callback (latest wins)
  @param {Boolean}  [active=true] - Attach the listener only while true
  @param {Object}   [source]      - Event source; defaults to document

  @return {void}
  *********************************************************************/
  function useEscapeKey (onEscape, active = true, source) {

    // Keep the latest callback without a new listener for each render
    const callbackRef = React.useRef(onEscape);
    callbackRef.current = onEscape;

    // Attach the listener while the hook is active
    React.useEffect(function () {

      // Attach nothing while the hook is inactive
      if (!active) {
        return undefined;
      }

      // Tell if the caller names the source of the events
      const explicit = !Utils.isNullOrUndefined(source);

      // Reject a source that takes no listeners
      if (explicit &&
          (typeof source.addEventListener !== 'function' || typeof source.removeEventListener !== 'function')) {
        // A caller-supplied source that cannot take listeners is a
        // programmer error
        throw new TypeError('useEscapeKey: source must provide addEventListener and removeEventListener');
      }

      // Handle a key of the source
      const handler = function (event) {

        // Leave every key but Escape alone
        if (event.key === 'Escape') {
          // Call the latest callback, when there is one
          if (typeof callbackRef.current === 'function') {
            callbackRef.current(event);
          }
        }
      };

      // Listen on the caller's own source
      if (explicit) {
        source.addEventListener('keydown', handler);

        // Return the cleanup of the listener
        return function () {
          // Remove the same handler
          source.removeEventListener('keydown', handler);
        };
      }
      // No source means the document: a host without one gets a no-op
      return onDocumentEvent('keydown', handler);

    }, [active, source]);

  }


  /********************************************************************
  Wire the shared search keyboard contract as pure event handlers: the
  clear action empties the field and returns focus to the input, Escape
  clears a populated field or asks a collapsed owner to close, and
  submitting reports the current text. A disabled field answers none
  of them.

  @param {Object}   options                  - Search wiring
  @param {Boolean}  options.populated        - The field holds text
  @param {Boolean}  options.disabled         - The field is disabled
  @param {Function} [options.onChangeText]   - Text setter
  @param {Function} [options.onClear]        - Clear notification
  @param {Function} [options.onCollapseRequest] - Empty-Escape request
  @param {Function} [options.onSubmit]       - Submission callback
  @param {String}   [options.value]          - Current text
  @param {Object}   [options.inputRef]       - Input host ref

  @return {Object} - { clear, onKeyPress, onSubmitEditing }
  *********************************************************************/
  function getSearchHandlers (options) {

    // Reject a call without its wiring
    if (isNullOrUndefined(options)) {
      throw new TypeError('getSearchHandlers requires options');
    }

    // Read the flag; a disabled field answers no key
    const disabled = options.disabled === true;

    // Return the focus to the input
    const focusInput = function () {

      // Read the input behind the ref, when there is one
      const ref = options.inputRef;
      const input = isNullOrUndefined(ref) ? undefined : ref.current;
      focusNode(input);
    };

    // Empty the field
    const clear = function () {

      // Ignore a clear on a disabled field
      if (disabled) {
        return;
      }

      // Request the empty text
      if (typeof options.onChangeText === 'function') {
        options.onChangeText('');
      }

      // Tell a caller that listens for the clear itself
      if (typeof options.onClear === 'function') {
        options.onClear();
      }

      // Keep the focus in the field
      focusInput();
    };

    // Handle a key of the input
    const onKeyPress = function (event) {

      // Ignore a key on a disabled field
      if (disabled) {
        return;
      }

      // Read the key from the event of the web or of the native host
      const key = isNullOrUndefined(event)
        ? undefined
        : (event.key !== undefined ? event.key
          : (isNullOrUndefined(event.nativeEvent) ? undefined : event.nativeEvent.key));

      // Leave every key but Escape to the input
      if (key !== 'Escape') {
        return;
      }
      // Escape is claimed by the search contract: populated clears, an
      // empty field asks its expandable owner to collapse
      if (typeof event.preventDefault === 'function') {
        event.preventDefault();
      }

      // Clear a field that holds text, and keep it open
      if (options.populated === true) {
        clear();
        return;
      }

      // Ask the owner to collapse an empty field
      if (typeof options.onCollapseRequest === 'function') {
        options.onCollapseRequest();
      }
    };

    // Handle the submission of the text
    const onSubmitEditing = function () {

      // Ignore a submission on a disabled field
      if (disabled) {
        return;
      }

      // Report the current text
      if (typeof options.onSubmit === 'function') {
        options.onSubmit(options.value);
      }
    };

    // Return the handlers a component wires
    return {
      clear: clear,
      onKeyPress: onKeyPress,
      onSubmitEditing: onSubmitEditing
    };

  }


  // Return the family's public behaviors
  return {
    useEscapeKey: useEscapeKey,
    getSearchHandlers: getSearchHandlers
  };

}
