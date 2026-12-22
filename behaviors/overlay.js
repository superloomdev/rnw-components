// Info: Overlay behavior core - host registration and layer membership.
//
// A host owns an ordered stack of overlay layers; an overlay component
// registers itself while open. This layer owns no presentation: it returns
// no zIndex, geometry, or stack offset. Which layer paints on top, and how
// it looks, is the component's or provider's decision - the behavior answers
// only "am I hosted, under which id, and am I the topmost layer".
//
// IDs come from a monotonic counter, never from stack length: removing a
// non-tail layer must not make the next registration reuse a live id.


/********************************************************************
Build the overlay behaviors for one component system.

@param {Object} deps - { Utils, React, Debug, platform, dom,
        LayerContext?, DisabledContext?, HeadingLevelContext? }:
        the structural contexts a hosted layer re-publishes, wired by
        the composer; absent, local defaults are created once below

@return {Object} - { OverlayContext, useOverlayHost, useOverlay }
*********************************************************************/
export default function createOverlayBehaviors (deps) {

  // Bind the dependencies and the reach helper in use
  const Utils = deps.Utils;
  const React = deps.React;
  const Debug = deps.Debug;
  const platform = deps.platform;
  const { measureRect } = deps.dom;

  // The structural contexts a hosted layer re-publishes inside the host's
  // tree: a hosted overlay renders outside its origin's providers, so the
  // layer view wraps the latest content in the values the origin read. A
  // standalone caller that never wires them gets local defaults, created
  // once here - never during a hook.
  const LayerContext = deps.LayerContext === undefined ? React.createContext(1) : deps.LayerContext;
  const DisabledContext = deps.DisabledContext === undefined ? React.createContext(false) : deps.DisabledContext;
  const HeadingLevelContext = deps.HeadingLevelContext === undefined ? React.createContext(1) : deps.HeadingLevelContext;

  // The component names already warned about a native overlay outside a host
  const warned = new Set();


  /********************************************************************
  Overlay context. The default value means no host is mounted: hosted is
  false and register is a no-op returning null, so an overlay rendered
  outside a host simply never gets a layer.

  @type {Object}
  *********************************************************************/
  const OverlayContext = React.createContext({
    hosted: false,
    layers: [],
    origin: { x: 0, y: 0 },
    size: { width: 0, height: 0 },
    register: function () {

      // Return no id, because no host takes the layer
      return null;
    },
    unregister: function () {}
  });


  /********************************************************************
  Host-side hook: owns the layer stack and the context value a provider
  publishes. `origin` is the layer root's window position and `size` its
  laid-out box, both measured by the provider's onLayout: a layer computes
  viewport coordinates, so inside the host they must be shifted back by the
  host's own origin and bounded by the host's own space.

  @return {Object} - { contextValue, layers, setOrigin, setSize }
  *********************************************************************/
  function useOverlayHost (rootRef) {

    // Init the ids, the layers and the box of the host
    const nextIdRef = React.useRef(0);
    const [layers, setLayers] = React.useState([]);
    const [origin, setOrigin] = React.useState({ x: 0, y: 0 });
    const [size, setSize] = React.useState({ width: 0, height: 0 });

    // Take a layer into the host
    const register = React.useCallback(function (layer) {
      // Issue the next id
      const id = nextIdRef.current;
      nextIdRef.current += 1;

      // Put the layer on top of the others
      setLayers(function (current) {
        // Return the longer list
        return current.concat(Object.assign({}, layer, { id: id }));
      });

      // Return the id the overlay unregisters with
      return id;
    }, []);

    // Take a layer out of the host
    const unregister = React.useCallback(function (id) {
      // Drop the layer from the latest list
      setLayers(function (current) {
        // Return the shorter list
        return current.filter(function (layer) {
          // Keep each other layer
          return layer.id !== id;
        });
      });
    }, []);

    // A web window scroll moves the root without a layout event, so the
    // origin a hosted layer subtracts must read the live rect, not the
    // layout-time state; a caller composes getOrigin over a stable dep
    const getOrigin = React.useCallback(function () {
      // Measure the root where the host can answer
      const node = rootRef !== undefined && rootRef !== null ? rootRef.current : null;
      const r = measureRect(node);

      // Return the live place when there is one
      if (r !== null) {
        return { x: r.x, y: r.y };
      }

      // Return the place of the last layout
      return origin;
    }, [rootRef, origin]);

    // Build the context value again only when a part of it changes
    const contextValue = React.useMemo(function () {
      // Return what an overlay reads from its host
      return {
        hosted: true,
        getOrigin: getOrigin,
        layers: layers,
        origin: origin,
        size: size,
        register: register,
        unregister: unregister
      };
    }, [layers, origin, size, register, unregister, getOrigin]);

    // Return the value for the provider and the setters for its layout
    return {
      contextValue: contextValue,
      layers: layers,
      setOrigin: setOrigin,
      setSize: setSize
    };

  }


  /********************************************************************
  The painted boundary of one registered layer.

  A layer delegates to the overlay's latest options through a ref. That
  ref is written during the overlay's own render, which happens AFTER the
  host's render has already invoked this view - so the view subscribes to
  a per-commit version bump and repaints itself with the current options.
  Without the subscription the layer would lag the overlay by one commit.

  @param {Object} props - { store, optionsRef }

  @return {Object} - the overlay's rendered children
  *********************************************************************/
  function OverlayLayerView (props) {

    // Paint again when the overlay has committed new options
    React.useSyncExternalStore(
      props.store.subscribe,
      props.store.getVersion,
      props.store.getVersion
    );

    // Re-publish the origin's structural contexts inside the host's tree:
    // the latest options ref carries the values the overlay read on its
    // last render, so the hosted content stays in its layer level,
    // inherited disabled and heading level after the parent returned
    const options = props.optionsRef.current;

    // Return the content inside the origin's own contexts
    return React.createElement(LayerContext.Provider, { value: options.layerLevel },
      React.createElement(DisabledContext.Provider, { value: options.inheritedDisabled },
        React.createElement(HeadingLevelContext.Provider, { value: options.headingLevel },
          options.render())));

  }


  /********************************************************************
  Overlay-side hook: registers the overlay with the host while open.

  The registered layer delegates trap/onClose/render through a latest-value
  ref, so a fresh inline closure from the consumer never causes a
  re-registration: the effect depends only on open state and host identity.
  A per-commit version bump repaints the mounted layer view with whatever
  the ref then holds.

  @param {Object} options
  @param {Boolean}  options.isOpen  - Whether the overlay is open
  @param {String}   [options.name]  - The overlay component's name, for the unhosted warning
  @param {Boolean}  [options.trap]  - Whether the layer traps focus
  @param {Function} options.onClose - Called on Escape/outside dismissal
  @param {Function} options.render  - Returns the overlay children

  @return {Object} - { hosted, layerId, isTopmost }
  *********************************************************************/
  function useOverlay (options) {

    // Read the open flag
    const isOpen = options.isOpen;

    // Capture only what the effect needs; depending on the whole context
    // object would re-run the effect on every layers change.
    const ctx = React.useContext(OverlayContext);
    const hosted = ctx.hosted === true;
    const register = ctx.register;
    const unregister = ctx.unregister;
    const layers = ctx.layers;

    // The origin's structural values, re-read on every render so the
    // hosted layer follows the origin's providers
    const layerLevel = React.useContext(LayerContext);
    const inheritedDisabled = React.useContext(DisabledContext);
    const headingLevel = React.useContext(HeadingLevelContext);

    // Remember the id of the registered layer
    const layerIdRef = React.useRef(null);

    // Latest-value box updated every render: the host always reads the
    // current options through the registered layer's delegators.
    const optionsRef = React.useRef(null);
    optionsRef.current = {
      trap: options.trap,
      onClose: options.onClose,
      render: options.render,
      layerLevel: layerLevel,
      inheritedDisabled: inheritedDisabled,
      headingLevel: headingLevel,
      name: options.name
    };

    // Version store each mounted layer view subscribes to. Bumped after
    // every commit so the view repaints the options the ref now holds.
    const storeRef = React.useRef(null);

    // Build the store at the first render only
    if (storeRef.current === null) {
      // Keep the views that listen
      const listeners = new Set();
      const store = {
        version: 0,
        subscribe: function (listener) {

          // Add the listener
          listeners.add(listener);

          // Return the cancel of the subscription
          return function () {
            // Drop the listener
            listeners.delete(listener);
          };
        },
        getVersion: function () {

          // Return the version a view compares
          return store.version;
        },
        notify: function () {

          // Count the version up, then tell each view
          store.version += 1;
          listeners.forEach(function (listener) {
            // Ask the view to compare its version
            listener();
          });
        }
      };

      // Keep the store for the life of the overlay
      storeRef.current = store;
    }

    // Tell the mounted layer about each commit
    React.useEffect(function () {
      // Count the version up
      storeRef.current.notify();
    });

    // Register the layer while the overlay is open
    React.useEffect(function () {

      // Register only with a host to hold the layer
      if (isOpen && hosted) {
        layerIdRef.current = register({
          get name () {

            // Return the latest name
            return optionsRef.current.name;
          },
          get trap () {

            // Return the latest answer for the trap
            return optionsRef.current.trap;
          },
          get onClose () {

            // Return the latest callback
            return optionsRef.current.onClose;
          },
          render: function () {

            // Return the view that paints the latest content
            return React.createElement(OverlayLayerView, {
              store: storeRef.current,
              optionsRef: optionsRef
            });
          }
        });
      }

      // Return the cleanup of the registration
      return function () {
        // Unregister only a layer that was registered
        if (layerIdRef.current !== null) {
          unregister(layerIdRef.current);
          layerIdRef.current = null;
        }
      };

    }, [isOpen, hosted, register, unregister]);

    // An open overlay with no host renders in place; on a native platform
    // that keeps it inside its parent's bounds and clipping, so warn once
    // per component name that an OverlayHost is required
    React.useEffect(function () {
      // Say nothing for a hosted overlay or on the web
      if (isOpen !== true || hosted === true || platform.isNative !== true) {
        return;
      }

      // Read the name of the component
      const name = options.name;

      // Warn one time for each name
      if (Utils.isString(name) && !warned.has(name)) {
        warned.add(name);
        Debug.warn(name + ': an overlay rendered without a mounted OverlayHost; on a native platform it stays inside its parent\'s bounds');
      }
    }, [isOpen, hosted, options.name]);

    // Tell if this layer is the last one of the stack
    const isTopmost = layerIdRef.current !== null
      && !Utils.isEmptyArray(layers)
      && layers[layers.length - 1].id === layerIdRef.current;

    // Return the state of the layer
    return {
      hosted: hosted,
      layerId: layerIdRef.current,
      isTopmost: isTopmost,
      layers: layers
    };

  }


  // Return the family's public behaviors
  return {
    OverlayContext: OverlayContext,
    useOverlayHost: useOverlayHost,
    useOverlay: useOverlay
  };

}
