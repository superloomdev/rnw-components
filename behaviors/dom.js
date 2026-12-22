// Info: DOM reach helpers - the only file in the library that touches
// `document`, `window`, or a node's own DOM methods.
//
// A native host has no document or window and a native ref has no
// `contains`, `querySelector*` or `getBoundingClientRect`, so each helper
// duck-types its capability and answers a no-op or a neutral value where
// the API is absent: a walk on a React Native host must find no DOM
// error at all. Behavior on a DOM host is a pass-through of the same
// calls the callers made before.


/********************************************************************
Build the DOM reach helpers for one component system.

@param {Object} deps - { Utils }

@return {Object} - { getActiveElement, focusNode, blurNode, nodeContains, queryNode, queryNodes, measureRect, getViewportSize, getComputedStyleOf, onWindowEvent, onDocumentEvent, onNodeEvent, fileEntries, canPickFiles, pickFiles, requestFrame }
*********************************************************************/
export default function createDomBehaviors (deps) {

  // Bind the injected helpers
  const Utils = deps.Utils;


  /********************************************************************
  The focused element of the document, or `null` where there is none.

  @return {Object|null} - `document.activeElement`, or `null` without a document
  *********************************************************************/
  function getActiveElement () {

    // Return the focused element, or null without a document
    return typeof document === 'undefined' ? null : (document.activeElement || null);

  }


  /********************************************************************
  Focus a node that can take focus.

  @param {Object} node - DOM element or native ref

  @return {Boolean} - Whether `focus` was called
  *********************************************************************/
  function focusNode (node) {

    // Refuse a node that cannot take the focus
    if (Utils.isNullOrUndefined(node) || typeof node.focus !== 'function') {
      return false;
    }

    // Focus the node
    node.focus();

    // Report that the node was asked
    return true;

  }


  /********************************************************************
  Blur a node that can lose focus.

  @param {Object} node - DOM element or native ref

  @return {Boolean} - Whether `blur` was called
  *********************************************************************/
  function blurNode (node) {

    // Refuse a node that cannot lose the focus
    if (Utils.isNullOrUndefined(node) || typeof node.blur !== 'function') {
      return false;
    }

    // Blur the node
    node.blur();

    // Report that the node was asked
    return true;

  }


  /********************************************************************
  Whether a node contains another.

  @param {Object} root - The candidate ancestor
  @param {Object} node - The candidate descendant

  @return {Boolean} - `false` without `contains` or a null node
  *********************************************************************/
  function nodeContains (root, node) {

    // Answer false where the host cannot tell
    if (Utils.isNullOrUndefined(root) || Utils.isNullOrUndefined(node) || typeof root.contains !== 'function') {
      return false;
    }

    // Return the node's own answer
    return root.contains(node);

  }


  /********************************************************************
  The first descendant matching a selector, or `null`.

  @param {Object} root - Node to query under
  @param {String} selector - CSS selector

  @return {Object|null} - The match, or `null` without `querySelector` or a match
  *********************************************************************/
  function queryNode (root, selector) {

    // Answer null where the host has no queries
    if (Utils.isNullOrUndefined(root) || typeof root.querySelector !== 'function') {
      return null;
    }

    // Return the first match
    return root.querySelector(selector);

  }


  /********************************************************************
  Every descendant matching a selector, as a real Array.

  @param {Object} root - Node to query under
  @param {String} selector - CSS selector

  @return {Array} - The matches, empty without `querySelectorAll`
  *********************************************************************/
  function queryNodes (root, selector) {

    // Answer an empty list where the host has no queries
    if (Utils.isNullOrUndefined(root) || typeof root.querySelectorAll !== 'function') {
      return [];
    }

    // Return the matches as a real array
    return Array.prototype.slice.call(root.querySelectorAll(selector));

  }


  /********************************************************************
  A node's viewport-space rectangle, or `null` where it cannot be read.

  @param {Object} node - DOM element

  @return {Object|null} - `{ x, y, width, height }`, or `null` without `getBoundingClientRect`
  *********************************************************************/
  function measureRect (node) {

    // Answer null where the host cannot measure
    if (Utils.isNullOrUndefined(node) || typeof node.getBoundingClientRect !== 'function') {
      return null;
    }

    // Read the rectangle
    const rect = node.getBoundingClientRect();

    // Return its place and its size
    return { x: rect.left, y: rect.top, width: rect.width, height: rect.height };

  }


  /********************************************************************
  The viewport's size, zeros where there is no window.

  @return {Object} - `{ width, height }`
  *********************************************************************/
  function getViewportSize () {

    // Return the inner size of the window
    return {
      width: typeof window === 'undefined' ? 0 : window.innerWidth,
      height: typeof window === 'undefined' ? 0 : window.innerHeight
    };

  }


  /********************************************************************
  A node's computed style, or `null` where computed styles do not exist.

  @param {Object} node - DOM element

  @return {Object|null} - The style, or `null` without `window.getComputedStyle`
  *********************************************************************/
  function getComputedStyleOf (node) {

    // Answer null where styles are not computed
    if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') {
      return null;
    }

    // Return the node's style
    return window.getComputedStyle(node);

  }


  /********************************************************************
  Listen for a window event.

  @param {String} name - Event name
  @param {Function} handler - Listener
  @param {Boolean} [capture] - Capture phase

  @return {Function} - Unsubscribe; a no-op where there is no window
  *********************************************************************/
  function onWindowEvent (name, handler, capture) {

    // Return a cancel that does nothing where there is no window
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function' ||
        typeof window.removeEventListener !== 'function') {
      return function () {};
    }

    // Listen on the window
    window.addEventListener(name, handler, capture);

    // Return the cancel
    return function () {
      // Remove the same listener
      window.removeEventListener(name, handler, capture);
    };

  }


  /********************************************************************
  Listen for a document event.

  @param {String} name - Event name
  @param {Function} handler - Listener

  @return {Function} - Unsubscribe; a no-op where there is no document
  *********************************************************************/
  function onDocumentEvent (name, handler) {

    // Return a cancel that does nothing where there is no document
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function' ||
        typeof document.removeEventListener !== 'function') {
      return function () {};
    }

    // Listen on the document
    document.addEventListener(name, handler);

    // Return the cancel
    return function () {
      // Remove the same listener
      document.removeEventListener(name, handler);
    };

  }


  /********************************************************************
  Listen for an event on a node, where the node takes listeners (a DOM
  element; a native ref takes none).

  @param {Object}   node    - The node
  @param {String}   name    - Event name
  @param {Function} handler - Listener

  @return {Function} - Unsubscribe; a no-op where the node takes no listener
  *********************************************************************/
  function onNodeEvent (node, name, handler) {

    // Return a cancel that does nothing where the node takes no listener
    if (node === null || node === undefined || typeof node.addEventListener !== 'function' ||
        typeof node.removeEventListener !== 'function') {
      return function () {};
    }

    // Listen on the node
    node.addEventListener(name, handler);

    // Return the cancel
    return function () {
      // Remove the same listener
      node.removeEventListener(name, handler);
    };

  }


  /********************************************************************
  The plain entries of a file list: name, size, type and the file itself.

  @param {Object} list - A FileList or an array of files

  @return {Array} - [{ name, size, type, file }]
  *********************************************************************/
  function fileEntries (list) {

    // Answer an empty list for a value that is no file list
    if (list === null || list === undefined || typeof list.length !== 'number') {
      return [];
    }

    // Return one entry for each file
    return Array.from(list).map(function (file) {
      // Return the plain fields with the file itself
      return { name: file.name, size: file.size, type: file.type, file: file };
    });

  }


  /********************************************************************
  Whether the host can open its file chooser through a file input.

  @return {Boolean} - True where a document can create elements
  *********************************************************************/
  function canPickFiles () {

    // Return true where an input can be made and attached
    return typeof document !== 'undefined' && typeof document.createElement === 'function' &&
      document.body !== null && document.body !== undefined;

  }


  /********************************************************************
  Open the host's file chooser through a hidden file input and resolve
  with the chosen files; a cancelled chooser resolves empty.

  @param {Object}  [options]          - { accept, multiple }
  @param {Array}   [options.accept]   - File types or extensions
  @param {Boolean} [options.multiple] - Allow several files

  @return {Promise<Array|null>} - [{ name, size, type, file }]; null without a document
  *********************************************************************/
  function pickFiles (options) {

    // Resolve with null where no chooser can open
    if (!canPickFiles()) {
      return Promise.resolve(null);
    }

    // Build the file input
    const opts = options || {};
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = opts.multiple === true;

    // Limit the chooser to the types the caller accepts
    if (Array.isArray(opts.accept)) {
      input.accept = opts.accept.join(',');
    }

    // Attach the input out of sight; some hosts open only an attached one
    input.style.display = 'none';
    document.body.appendChild(input);

    // Resolve when the user has answered the chooser
    return new Promise(function (resolve) {
      // Settle the promise one way for both answers
      const finish = function (files) {

        // Remove the input, then resolve with the files
        input.remove();
        resolve(files);
      };
      input.addEventListener('change', function () {
        // Resolve with the chosen files
        finish(fileEntries(input.files));
      });
      input.addEventListener('cancel', function () {
        // Resolve with no file when the user cancels
        finish([]);
      });
      input.click();
    });

  }


  /********************************************************************
  Run a callback on the next animation frame.

  @param {Function} callback - Frame callback

  @return {Function} - Cancel; a no-op where there is no animation frame
  *********************************************************************/
  function requestFrame (callback) {

    // Return a cancel that does nothing where there are no frames
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function' ||
        typeof window.cancelAnimationFrame !== 'function') {
      return function () {};
    }

    // Ask for the frame
    const frame = window.requestAnimationFrame(callback);

    // Return the cancel
    return function () {
      // Cancel the same frame
      window.cancelAnimationFrame(frame);
    };

  }


  // Return the family's public helpers
  return {
    getActiveElement: getActiveElement,
    focusNode: focusNode,
    blurNode: blurNode,
    nodeContains: nodeContains,
    queryNode: queryNode,
    queryNodes: queryNodes,
    measureRect: measureRect,
    getViewportSize: getViewportSize,
    getComputedStyleOf: getComputedStyleOf,
    onWindowEvent: onWindowEvent,
    onDocumentEvent: onDocumentEvent,
    onNodeEvent: onNodeEvent,
    fileEntries: fileEntries,
    canPickFiles: canPickFiles,
    pickFiles: pickFiles,
    requestFrame: requestFrame
  };

}
