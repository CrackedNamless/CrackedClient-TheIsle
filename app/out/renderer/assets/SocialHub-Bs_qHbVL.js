// @__NO_SIDE_EFFECTS__
function makeMap(str) {
  const map = /* @__PURE__ */ Object.create(null);
  for (const key of str.split(",")) map[key] = 1;
  return (val) => val in map;
}
const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const NOOP = () => {
};
const NO = () => false;
const isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
(key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
const isModelListener = (key) => key.startsWith("onUpdate:");
const extend = Object.assign;
const remove = (arr, el) => {
  const i = arr.indexOf(el);
  if (i > -1) {
    arr.splice(i, 1);
  }
};
const hasOwnProperty$1 = Object.prototype.hasOwnProperty;
const hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
const isArray = Array.isArray;
const isMap = (val) => toTypeString(val) === "[object Map]";
const isSet = (val) => toTypeString(val) === "[object Set]";
const isDate = (val) => toTypeString(val) === "[object Date]";
const isFunction = (val) => typeof val === "function";
const isString = (val) => typeof val === "string";
const isSymbol = (val) => typeof val === "symbol";
const isObject = (val) => val !== null && typeof val === "object";
const isPromise = (val) => {
  return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);
const toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
const isPlainObject = (val) => toTypeString(val) === "[object Object]";
const isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
const isReservedProp = /* @__PURE__ */ makeMap(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
);
const cacheStringFunction = (fn) => {
  const cache = /* @__PURE__ */ Object.create(null);
  return ((str) => {
    const hit = cache[str];
    return hit || (cache[str] = fn(str));
  });
};
const camelizeRE = /-\w/g;
const camelize = cacheStringFunction(
  (str) => {
    return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
  }
);
const hyphenateRE = /\B([A-Z])/g;
const hyphenate = cacheStringFunction(
  (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
);
const capitalize = cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
const toHandlerKey = cacheStringFunction(
  (str) => {
    const s = str ? `on${capitalize(str)}` : ``;
    return s;
  }
);
const hasChanged = (value, oldValue) => !Object.is(value, oldValue);
const invokeArrayFns = (fns, ...arg) => {
  for (let i = 0; i < fns.length; i++) {
    fns[i](...arg);
  }
};
const def = (obj, key, value, writable = false) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    writable,
    value
  });
};
const looseToNumber = (val) => {
  const n = parseFloat(val);
  return isNaN(n) ? val : n;
};
const toNumber = (val) => {
  const n = isString(val) ? Number(val) : NaN;
  return isNaN(n) ? val : n;
};
let _globalThis;
const getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
function normalizeStyle(value) {
  if (isArray(value)) {
    const res = {};
    for (let i = 0; i < value.length; i++) {
      const item = value[i];
      const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
      if (normalized) {
        for (const key in normalized) {
          res[key] = normalized[key];
        }
      }
    }
    return res;
  } else if (isString(value) || isObject(value)) {
    return value;
  }
}
const listDelimiterRE = /;(?![^(]*\))/g;
const propertyDelimiterRE = /:([^]+)/;
const styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
  const ret = {};
  cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
    if (item) {
      const tmp = item.split(propertyDelimiterRE);
      tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return ret;
}
function normalizeClass(value) {
  let res = "";
  if (isString(value)) {
    res = value;
  } else if (isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const normalized = normalizeClass(value[i]);
      if (normalized) {
        res += normalized + " ";
      }
    }
  } else if (isObject(value)) {
    for (const name in value) {
      if (value[name]) {
        res += name + " ";
      }
    }
  }
  return res.trim();
}
const specialBooleanAttrs = `itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`;
const isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
function includeBooleanAttr(value) {
  return !!value || value === "";
}
function looseCompareArrays(a, b, seen) {
  if (a.length !== b.length) return false;
  let equal = true;
  for (let i = 0; equal && i < a.length; i++) {
    equal = looseEqual(a[i], b[i], seen);
  }
  return equal;
}
function looseCompareCollections(a, b, seen) {
  if (a.size !== b.size) return false;
  const candidates = Array.from(b);
  const matched = new Uint8Array(candidates.length);
  for (const item of a) {
    let index = -1;
    for (let i = 0; i < candidates.length; i++) {
      if (!matched[i] && looseEqual(item, candidates[i], seen)) {
        index = i;
        break;
      }
    }
    if (index < 0) return false;
    matched[index] = 1;
  }
  return true;
}
function looseCompareObjects(a, b, seen) {
  let aValidType = isMap(a);
  let bValidType = isMap(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
  }
  aValidType = isSet(a);
  bValidType = isSet(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
  }
  const aKeysCount = Object.keys(a).length;
  const bKeysCount = Object.keys(b).length;
  if (aKeysCount !== bKeysCount) {
    return false;
  }
  for (const key in a) {
    const aHasKey = a.hasOwnProperty(key);
    const bHasKey = b.hasOwnProperty(key);
    if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key], seen)) {
      return false;
    }
  }
  return String(a) === String(b);
}
function looseCompareNested(a, b, seen, compare) {
  if (!seen) {
    seen = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
  }
  const [seenA, seenB] = seen;
  if (seenA.has(a) || seenB.has(b)) {
    return seenA.get(a) === b && seenB.get(b) === a;
  }
  seenA.set(a, b);
  seenB.set(b, a);
  const equal = compare(a, b, seen);
  seenA.delete(a);
  seenB.delete(b);
  return equal;
}
function looseEqual(a, b, seen) {
  if (a === b) return true;
  let aValidType = isDate(a);
  let bValidType = isDate(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? a.getTime() === b.getTime() : false;
  }
  aValidType = isSymbol(a);
  bValidType = isSymbol(b);
  if (aValidType || bValidType) {
    return a === b;
  }
  aValidType = isArray(a);
  bValidType = isArray(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareNested(a, b, seen, looseCompareArrays) : false;
  }
  aValidType = isObject(a);
  bValidType = isObject(b);
  if (aValidType || bValidType) {
    if (!aValidType || !bValidType) {
      return false;
    }
    return looseCompareNested(a, b, seen, looseCompareObjects);
  }
  return String(a) === String(b);
}
function looseIndexOf(arr, val) {
  return arr.findIndex((item) => looseEqual(item, val));
}
const isRef$1 = (val) => {
  return !!(val && val["__v_isRef"] === true);
};
const toDisplayString = (val) => {
  return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
};
const replacer = (_key, val) => {
  if (isRef$1(val)) {
    return replacer(_key, val.value);
  } else if (isMap(val)) {
    return {
      [`Map(${val.size})`]: [...val.entries()].reduce(
        (entries, [key, val2], i) => {
          entries[stringifySymbol(key, i) + " =>"] = val2;
          return entries;
        },
        {}
      )
    };
  } else if (isSet(val)) {
    return {
      [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v))
    };
  } else if (isSymbol(val)) {
    return stringifySymbol(val);
  } else if (isObject(val) && !isArray(val) && !isPlainObject(val)) {
    return String(val);
  }
  return val;
};
const stringifySymbol = (v, i = "") => {
  var _a;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v
  );
};
let activeEffectScope;
class EffectScope {
  // TODO isolatedDeclarations "__v_skip"
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this._on = 0;
    this.effects = [];
    this.cleanups = [];
    this._isPaused = false;
    this._warnOnRun = true;
    this.__v_skip = true;
    if (!detached && activeEffectScope) {
      if (activeEffectScope.active) {
        this.parent = activeEffectScope;
        this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
          this
        ) - 1;
      } else {
        this._active = false;
        this._warnOnRun = false;
      }
    }
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = true;
      let i, l;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l = scopes.length; i < l; i++) {
          scopes[i].pause();
        }
      }
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].pause();
      }
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active) {
      if (this._isPaused) {
        this._isPaused = false;
        let i, l;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i = 0, l = scopes.length; i < l; i++) {
            scopes[i].resume();
          }
        }
        const effects = this.effects.slice();
        for (i = 0, l = effects.length; i < l; i++) {
          effects[i].resume();
        }
      }
    }
  }
  run(fn) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    if (++this._on === 1) {
      this.prevScope = activeEffectScope;
      activeEffectScope = this;
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (activeEffectScope === this) {
        activeEffectScope = this.prevScope;
      } else {
        let current = activeEffectScope;
        while (current) {
          if (current.prevScope === this) {
            current.prevScope = this.prevScope;
            break;
          }
          current = current.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(fromParent) {
    if (this._active) {
      this._active = false;
      let i, l;
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].stop();
      }
      this.effects.length = 0;
      for (i = 0, l = this.cleanups.length; i < l; i++) {
        this.cleanups[i]();
      }
      this.cleanups.length = 0;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l = scopes.length; i < l; i++) {
          scopes[i].stop(true);
        }
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
    }
  }
}
function getCurrentScope() {
  return activeEffectScope;
}
let activeSub;
const pausedQueueEffects = /* @__PURE__ */ new WeakSet();
class ReactiveEffect {
  constructor(fn) {
    this.fn = fn;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 1 | 4;
    this.next = void 0;
    this.cleanup = void 0;
    this.scheduler = void 0;
    if (activeEffectScope) {
      if (activeEffectScope.active) {
        activeEffectScope.effects.push(this);
      } else {
        this.flags &= -2;
      }
    }
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    if (this.flags & 64) {
      this.flags &= -65;
      if (pausedQueueEffects.has(this)) {
        pausedQueueEffects.delete(this);
        this.trigger();
      }
    }
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags & 2 && !(this.flags & 32)) {
      return;
    }
    if (!(this.flags & 8)) {
      batch(this);
    }
  }
  run() {
    if (!(this.flags & 1)) {
      return this.fn();
    }
    this.flags |= 2;
    cleanupEffect(this);
    prepareDeps(this);
    const prevEffect = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = this;
    shouldTrack = true;
    try {
      return this.fn();
    } finally {
      cleanupDeps(this);
      activeSub = prevEffect;
      shouldTrack = prevShouldTrack;
      this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let link = this.deps; link; link = link.nextDep) {
        removeSub(link);
      }
      this.deps = this.depsTail = void 0;
      cleanupEffect(this);
      this.onStop && this.onStop();
      this.flags &= -2;
    }
  }
  trigger() {
    if (this.flags & 64) {
      pausedQueueEffects.add(this);
    } else if (this.scheduler) {
      this.scheduler();
    } else {
      this.runIfDirty();
    }
  }
  /**
   * @internal
   */
  runIfDirty() {
    if (isDirty(this)) {
      this.run();
    }
  }
  get dirty() {
    return isDirty(this);
  }
}
let batchDepth = 0;
let batchedSub;
let batchedComputed;
function batch(sub, isComputed = false) {
  sub.flags |= 8;
  if (isComputed) {
    sub.next = batchedComputed;
    batchedComputed = sub;
    return;
  }
  sub.next = batchedSub;
  batchedSub = sub;
}
function startBatch() {
  batchDepth++;
}
function endBatch() {
  if (--batchDepth > 0) {
    return;
  }
  if (batchedComputed) {
    let e = batchedComputed;
    batchedComputed = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      e = next;
    }
  }
  let error;
  while (batchedSub) {
    let e = batchedSub;
    batchedSub = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      if (e.flags & 1) {
        try {
          ;
          e.trigger();
        } catch (err) {
          if (!error) error = err;
        }
      }
      e = next;
    }
  }
  if (error) throw error;
}
function prepareDeps(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    link.version = -1;
    link.prevActiveLink = link.dep.activeLink;
    link.dep.activeLink = link;
  }
}
function cleanupDeps(sub) {
  let head;
  let tail = sub.depsTail;
  let link = tail;
  while (link) {
    const prev = link.prevDep;
    if (link.version === -1) {
      if (link === tail) tail = prev;
      removeSub(link);
      removeDep(link);
    } else {
      head = link;
    }
    link.dep.activeLink = link.prevActiveLink;
    link.prevActiveLink = void 0;
    link = prev;
  }
  sub.deps = head;
  sub.depsTail = tail;
}
function isDirty(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
      return true;
    }
  }
  if (sub._dirty) {
    return true;
  }
  return false;
}
function refreshComputed(computed2) {
  if (computed2.flags & 4 && !(computed2.flags & 16)) {
    return;
  }
  computed2.flags &= -17;
  if (computed2.globalVersion === globalVersion) {
    return;
  }
  computed2.globalVersion = globalVersion;
  if (!computed2.isSSR && computed2.flags & 128 && (!computed2.deps && !computed2._dirty || !isDirty(computed2))) {
    return;
  }
  computed2.flags |= 2;
  const dep = computed2.dep;
  const prevSub = activeSub;
  const prevShouldTrack = shouldTrack;
  activeSub = computed2;
  shouldTrack = true;
  try {
    prepareDeps(computed2);
    const value = computed2.fn(computed2._value);
    if (dep.version === 0 || hasChanged(value, computed2._value)) {
      computed2.flags |= 128;
      computed2._value = value;
      dep.version++;
    }
  } catch (err) {
    dep.version++;
    throw err;
  } finally {
    activeSub = prevSub;
    shouldTrack = prevShouldTrack;
    cleanupDeps(computed2);
    computed2.flags &= -3;
  }
}
function removeSub(link, soft = false) {
  const { dep, prevSub, nextSub } = link;
  if (prevSub) {
    prevSub.nextSub = nextSub;
    link.prevSub = void 0;
  }
  if (nextSub) {
    nextSub.prevSub = prevSub;
    link.nextSub = void 0;
  }
  if (dep.subs === link) {
    dep.subs = prevSub;
    if (!prevSub && dep.computed) {
      dep.computed.flags &= -5;
      for (let l = dep.computed.deps; l; l = l.nextDep) {
        removeSub(l, true);
      }
    }
  }
  if (!soft && !--dep.sc && dep.map) {
    dep.map.delete(dep.key);
  }
}
function removeDep(link) {
  const { prevDep, nextDep } = link;
  if (prevDep) {
    prevDep.nextDep = nextDep;
    link.prevDep = void 0;
  }
  if (nextDep) {
    nextDep.prevDep = prevDep;
    link.nextDep = void 0;
  }
}
let shouldTrack = true;
const trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function cleanupEffect(e) {
  const { cleanup } = e;
  e.cleanup = void 0;
  if (cleanup) {
    const prevSub = activeSub;
    activeSub = void 0;
    try {
      cleanup();
    } finally {
      activeSub = prevSub;
    }
  }
}
let globalVersion = 0;
class Link {
  constructor(sub, dep) {
    this.sub = sub;
    this.dep = dep;
    this.version = dep.version;
    this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Dep {
  // TODO isolatedDeclarations "__v_skip"
  constructor(computed2) {
    this.computed = computed2;
    this.version = 0;
    this.activeLink = void 0;
    this.subs = void 0;
    this.map = void 0;
    this.key = void 0;
    this.sc = 0;
    this.__v_skip = true;
  }
  track(debugInfo) {
    if (!activeSub || !shouldTrack || activeSub === this.computed) {
      return;
    }
    let link = this.activeLink;
    if (link === void 0 || link.sub !== activeSub) {
      link = this.activeLink = new Link(activeSub, this);
      if (!activeSub.deps) {
        activeSub.deps = activeSub.depsTail = link;
      } else {
        link.prevDep = activeSub.depsTail;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
      }
      addSub(link);
    } else if (link.version === -1) {
      link.version = this.version;
      if (link.nextDep) {
        const next = link.nextDep;
        next.prevDep = link.prevDep;
        if (link.prevDep) {
          link.prevDep.nextDep = next;
        }
        link.prevDep = activeSub.depsTail;
        link.nextDep = void 0;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
        if (activeSub.deps === link) {
          activeSub.deps = next;
        }
      }
    }
    return link;
  }
  trigger(debugInfo) {
    this.version++;
    globalVersion++;
    this.notify(debugInfo);
  }
  notify(debugInfo) {
    startBatch();
    try {
      if (false) ;
      for (let link = this.subs; link; link = link.prevSub) {
        if (link.sub.notify()) {
          ;
          link.sub.dep.notify();
        }
      }
    } finally {
      endBatch();
    }
  }
}
function addSub(link) {
  link.dep.sc++;
  if (link.sub.flags & 4) {
    const computed2 = link.dep.computed;
    if (computed2 && !link.dep.subs) {
      computed2.flags |= 4 | 16;
      for (let l = computed2.deps; l; l = l.nextDep) {
        addSub(l);
      }
    }
    const currentTail = link.dep.subs;
    if (currentTail !== link) {
      link.prevSub = currentTail;
      if (currentTail) currentTail.nextSub = link;
    }
    link.dep.subs = link;
  }
}
const targetMap = /* @__PURE__ */ new WeakMap();
const ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
function track(target, type, key) {
  if (shouldTrack && activeSub) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = new Dep());
      dep.map = depsMap;
      dep.key = key;
    }
    {
      dep.track();
    }
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    globalVersion++;
    return;
  }
  const run = (dep) => {
    if (dep) {
      {
        dep.trigger();
      }
    }
  };
  startBatch();
  if (type === "clear") {
    depsMap.forEach(run);
  } else {
    const targetIsArray = isArray(target);
    const isArrayIndex = targetIsArray && isIntegerKey(key);
    if (targetIsArray && key === "length") {
      const newLength = Number(newValue);
      depsMap.forEach((dep, key2) => {
        if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
          run(dep);
        }
      });
    } else {
      if (key !== void 0 || depsMap.has(void 0)) {
        run(depsMap.get(key));
      }
      if (isArrayIndex) {
        run(depsMap.get(ARRAY_ITERATE_KEY));
      }
      switch (type) {
        case "add":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          } else if (isArrayIndex) {
            run(depsMap.get("length"));
          }
          break;
        case "delete":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          }
          break;
        case "set":
          if (isMap(target)) {
            run(depsMap.get(ITERATE_KEY));
          }
          break;
      }
    }
  }
  endBatch();
}
function reactiveReadArray(array) {
  const raw = /* @__PURE__ */ toRaw(array);
  if (raw === array) return raw;
  track(raw, "iterate", ARRAY_ITERATE_KEY);
  if (/* @__PURE__ */ isShallow(array)) return raw;
  if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
  return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
}
function shallowReadArray(arr) {
  track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
  return arr;
}
function toWrapped(target, item) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return /* @__PURE__ */ isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
  }
  return toReactive(item);
}
const arrayInstrumentations = {
  __proto__: null,
  [Symbol.iterator]() {
    return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
  },
  concat(...args) {
    return reactiveReadArray(this).concat(
      ...args.map((x) => isArray(x) ? reactiveReadArray(x) : x)
    );
  },
  entries() {
    return iterator(this, "entries", (value) => {
      value[1] = toWrapped(this, value[1]);
      return value;
    });
  },
  every(fn, thisArg) {
    return apply(this, "every", fn, thisArg, void 0, arguments);
  },
  filter(fn, thisArg) {
    return apply(
      this,
      "filter",
      fn,
      thisArg,
      (v) => v.map((item) => toWrapped(this, item)),
      arguments
    );
  },
  find(fn, thisArg) {
    return apply(
      this,
      "find",
      fn,
      thisArg,
      (item) => toWrapped(this, item),
      arguments
    );
  },
  findIndex(fn, thisArg) {
    return apply(this, "findIndex", fn, thisArg, void 0, arguments);
  },
  findLast(fn, thisArg) {
    return apply(
      this,
      "findLast",
      fn,
      thisArg,
      (item) => toWrapped(this, item),
      arguments
    );
  },
  findLastIndex(fn, thisArg) {
    return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(fn, thisArg) {
    return apply(this, "forEach", fn, thisArg, void 0, arguments);
  },
  includes(...args) {
    return searchProxy(this, "includes", args);
  },
  indexOf(...args) {
    return searchProxy(this, "indexOf", args);
  },
  join(separator) {
    return reactiveReadArray(this).join(separator);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...args) {
    return searchProxy(this, "lastIndexOf", args);
  },
  map(fn, thisArg) {
    return apply(this, "map", fn, thisArg, void 0, arguments);
  },
  pop() {
    return noTracking(this, "pop");
  },
  push(...args) {
    return noTracking(this, "push", args);
  },
  reduce(fn, ...args) {
    return reduce(this, "reduce", fn, args);
  },
  reduceRight(fn, ...args) {
    return reduce(this, "reduceRight", fn, args);
  },
  shift() {
    return noTracking(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(fn, thisArg) {
    return apply(this, "some", fn, thisArg, void 0, arguments);
  },
  splice(...args) {
    return noTracking(this, "splice", args);
  },
  toReversed() {
    return reactiveReadArray(this).toReversed();
  },
  toSorted(comparer) {
    return reactiveReadArray(this).toSorted(comparer);
  },
  toSpliced(...args) {
    return reactiveReadArray(this).toSpliced(...args);
  },
  unshift(...args) {
    return noTracking(this, "unshift", args);
  },
  values() {
    return iterator(this, "values", (item) => toWrapped(this, item));
  }
};
function iterator(self2, method, wrapValue) {
  const arr = shallowReadArray(self2);
  const iter = arr[method]();
  if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
    iter._next = iter.next;
    iter.next = () => {
      const result = iter._next();
      if (!result.done) {
        result.value = wrapValue(result.value);
      }
      return result;
    };
  }
  return iter;
}
const arrayProto = Array.prototype;
function apply(self2, method, fn, thisArg, wrappedRetFn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  const methodFn = arr[method];
  if (methodFn !== arrayProto[method]) {
    const result2 = methodFn.apply(self2, args);
    return needsWrap ? toReactive(result2) : result2;
  }
  let wrappedFn = fn;
  if (arr !== self2) {
    if (needsWrap) {
      wrappedFn = function(item, index) {
        return fn.call(this, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 2) {
      wrappedFn = function(item, index) {
        return fn.call(this, item, index, self2);
      };
    }
  }
  const result = methodFn.call(arr, wrappedFn, thisArg);
  return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self2, method, fn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  let wrappedFn = fn;
  let wrapInitialAccumulator = false;
  if (arr !== self2) {
    if (needsWrap) {
      wrapInitialAccumulator = args.length === 0;
      wrappedFn = function(acc, item, index) {
        if (wrapInitialAccumulator) {
          wrapInitialAccumulator = false;
          acc = toWrapped(self2, acc);
        }
        return fn.call(this, acc, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 3) {
      wrappedFn = function(acc, item, index) {
        return fn.call(this, acc, item, index, self2);
      };
    }
  }
  const result = arr[method](wrappedFn, ...args);
  return wrapInitialAccumulator ? toWrapped(self2, result) : result;
}
function searchProxy(self2, method, args) {
  const arr = /* @__PURE__ */ toRaw(self2);
  track(arr, "iterate", ARRAY_ITERATE_KEY);
  const res = arr[method](...args);
  if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
    args[0] = /* @__PURE__ */ toRaw(args[0]);
    return arr[method](...args);
  }
  return res;
}
function noTracking(self2, method, args = []) {
  pauseTracking();
  startBatch();
  const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
  endBatch();
  resetTracking();
  return res;
}
const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
const builtInSymbols = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
function hasOwnProperty(key) {
  if (!isSymbol(key)) key = String(key);
  const obj = /* @__PURE__ */ toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
class BaseReactiveHandler {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    if (key === "__v_skip") return target["__v_skip"];
    const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return isShallow2;
    } else if (key === "__v_raw") {
      if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
        return target;
      }
      return;
    }
    const targetIsArray = isArray(target);
    if (!isReadonly2) {
      let fn;
      if (targetIsArray && (fn = arrayInstrumentations[key])) {
        return fn;
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty;
      }
    }
    const res = Reflect.get(
      target,
      key,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (isShallow2) {
      return res;
    }
    if (/* @__PURE__ */ isRef(res)) {
      const value = targetIsArray && isIntegerKey(key) ? res : res.value;
      return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
    }
    if (isObject(res)) {
      return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
    }
    return res;
  }
}
class MutableReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(false, isShallow2);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
    if (!this._isShallow) {
      const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
      if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
        oldValue = /* @__PURE__ */ toRaw(oldValue);
        value = /* @__PURE__ */ toRaw(value);
      }
      if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
        if (isOldValueReadonly) {
          return true;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(
      target,
      key,
      value,
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (target === /* @__PURE__ */ toRaw(receiver) && result) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value);
      }
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey) {
      trigger(target, "delete", key, void 0);
    }
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key)) {
      track(target, "has", key);
    }
    return result;
  }
  ownKeys(target) {
    track(
      target,
      "iterate",
      isArray(target) ? "length" : ITERATE_KEY
    );
    return Reflect.ownKeys(target);
  }
}
class ReadonlyReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(true, isShallow2);
  }
  set(target, key) {
    return true;
  }
  deleteProperty(target, key) {
    return true;
  }
}
const mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
const readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
const shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
const shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
const toShallow = (value) => value;
const getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = /* @__PURE__ */ toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(
      rawTarget,
      "iterate",
      isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
    );
    return extend(
      // inheriting all iterator properties
      Object.create(innerIterator),
      {
        // iterator protocol
        next() {
          const { value, done } = innerIterator.next();
          return done ? { value, done } : {
            value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
            done
          };
        }
      }
    );
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    return type === "delete" ? false : type === "clear" ? void 0 : this;
  };
}
function createInstrumentations(readonly2, shallow) {
  const instrumentations = {
    get(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "get", key);
        }
        track(rawTarget, "get", rawKey);
      }
      const { has } = getProto(rawTarget);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      if (has.call(rawTarget, key)) {
        return wrap(target.get(key));
      } else if (has.call(rawTarget, rawKey)) {
        return wrap(target.get(rawKey));
      } else if (target !== rawTarget) {
        target.get(key);
      }
    },
    get size() {
      const target = this["__v_raw"];
      !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
      return target.size;
    },
    has(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "has", key);
        }
        track(rawTarget, "has", rawKey);
      }
      return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
    },
    forEach(callback, thisArg) {
      const observed = this;
      const target = observed["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
      return target.forEach((value, key) => {
        return callback.call(thisArg, wrap(value), wrap(key), observed);
      });
    }
  };
  extend(
    instrumentations,
    readonly2 ? {
      add: createReadonlyMethod("add"),
      set: createReadonlyMethod("set"),
      delete: createReadonlyMethod("delete"),
      clear: createReadonlyMethod("clear")
    } : {
      add(value) {
        const target = /* @__PURE__ */ toRaw(this);
        const proto = getProto(target);
        const rawValue = /* @__PURE__ */ toRaw(value);
        const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
        const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
        if (!hadKey) {
          target.add(valueToAdd);
          trigger(target, "add", valueToAdd, valueToAdd);
        }
        return this;
      },
      set(key, value) {
        if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
          value = /* @__PURE__ */ toRaw(value);
        }
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        const oldValue = get.call(target, key);
        target.set(key, value);
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value);
        }
        return this;
      },
      delete(key) {
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        get ? get.call(target, key) : void 0;
        const result = target.delete(key);
        if (hadKey) {
          trigger(target, "delete", key, void 0);
        }
        return result;
      },
      clear() {
        const target = /* @__PURE__ */ toRaw(this);
        const hadItems = target.size !== 0;
        const result = target.clear();
        if (hadItems) {
          trigger(
            target,
            "clear",
            void 0,
            void 0
          );
        }
        return result;
      }
    }
  );
  const iteratorMethods = [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ];
  iteratorMethods.forEach((method) => {
    instrumentations[method] = createIterableMethod(method, readonly2, shallow);
  });
  return instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = createInstrumentations(isReadonly2, shallow);
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(
      hasOwn(instrumentations, key) && key in target ? instrumentations : target,
      key,
      receiver
    );
  };
}
const mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
const shallowCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, true)
};
const readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
const shallowReadonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, true)
};
const reactiveMap = /* @__PURE__ */ new WeakMap();
const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
const readonlyMap = /* @__PURE__ */ new WeakMap();
const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function reactive(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return target;
  }
  return createReactiveObject(
    target,
    false,
    mutableHandlers,
    mutableCollectionHandlers,
    reactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReactive(target) {
  return createReactiveObject(
    target,
    false,
    shallowReactiveHandlers,
    shallowCollectionHandlers,
    shallowReactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function readonly(target) {
  return createReactiveObject(
    target,
    true,
    readonlyHandlers,
    readonlyCollectionHandlers,
    readonlyMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReadonly(target) {
  return createReactiveObject(
    target,
    true,
    shallowReadonlyHandlers,
    shallowReadonlyCollectionHandlers,
    shallowReadonlyMap
  );
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    return target;
  }
  if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
    return target;
  }
  if (target["__v_skip"] || !Object.isExtensible(target)) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const targetType = targetTypeMap(toRawType(target));
  if (targetType === 0) {
    return target;
  }
  const proxy = new Proxy(
    target,
    targetType === 2 ? collectionHandlers : baseHandlers
  );
  proxyMap.set(target, proxy);
  return proxy;
}
// @__NO_SIDE_EFFECTS__
function isReactive(value) {
  if (/* @__PURE__ */ isReadonly(value)) {
    return /* @__PURE__ */ isReactive(value["__v_raw"]);
  }
  return !!(value && value["__v_isReactive"]);
}
// @__NO_SIDE_EFFECTS__
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
// @__NO_SIDE_EFFECTS__
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
// @__NO_SIDE_EFFECTS__
function isProxy(value) {
  return value ? !!value["__v_raw"] : false;
}
// @__NO_SIDE_EFFECTS__
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
function markRaw(value) {
  if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) {
    def(value, "__v_skip", true);
  }
  return value;
}
const toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
const toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
// @__NO_SIDE_EFFECTS__
function isRef(r) {
  return r ? r["__v_isRef"] === true : false;
}
// @__NO_SIDE_EFFECTS__
function ref(value) {
  return createRef(value, false);
}
function createRef(rawValue, shallow) {
  if (/* @__PURE__ */ isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
class RefImpl {
  constructor(value, isShallow2) {
    this.dep = new Dep();
    this["__v_isRef"] = true;
    this["__v_isShallow"] = false;
    this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
    this._value = isShallow2 ? value : toReactive(value);
    this["__v_isShallow"] = isShallow2;
  }
  get value() {
    {
      this.dep.track();
    }
    return this._value;
  }
  set value(newValue) {
    const oldValue = this._rawValue;
    const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
    newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
    if (hasChanged(newValue, oldValue)) {
      this._rawValue = newValue;
      this._value = useDirectValue ? newValue : toReactive(newValue);
      {
        this.dep.trigger();
      }
    }
  }
}
function unref(ref2) {
  return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
}
const shallowUnwrapHandlers = {
  get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
      oldValue.value = value;
      return true;
    } else {
      return Reflect.set(target, key, value, receiver);
    }
  }
};
function proxyRefs(objectWithRefs) {
  return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
class ComputedRefImpl {
  constructor(fn, setter, isSSR) {
    this.fn = fn;
    this.setter = setter;
    this._value = void 0;
    this.dep = new Dep(this);
    this.__v_isRef = true;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 16;
    this.globalVersion = globalVersion - 1;
    this.next = void 0;
    this.effect = this;
    this["__v_isReadonly"] = !setter;
    this.isSSR = isSSR;
  }
  /**
   * @internal
   */
  notify() {
    this.flags |= 16;
    if (!(this.flags & 8) && // avoid infinite self recursion
    activeSub !== this) {
      batch(this, true);
      return true;
    }
  }
  get value() {
    const link = this.dep.track();
    refreshComputed(this);
    if (link) {
      link.version = this.dep.version;
    }
    return this._value;
  }
  set value(newValue) {
    if (this.setter) {
      this.setter(newValue);
    }
  }
}
// @__NO_SIDE_EFFECTS__
function computed$1(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  if (isFunction(getterOrOptions)) {
    getter = getterOrOptions;
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, isSSR);
  return cRef;
}
const INITIAL_WATCHER_VALUE = {};
const cleanupMap = /* @__PURE__ */ new WeakMap();
let activeWatcher = void 0;
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
  if (owner) {
    let cleanups = cleanupMap.get(owner);
    if (!cleanups) cleanupMap.set(owner, cleanups = []);
    cleanups.push(cleanupFn);
  }
}
function watch$1(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, once, scheduler, augmentJob, call } = options;
  const reactiveGetter = (source2) => {
    if (deep) return source2;
    if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
      return traverse(source2, 1);
    return traverse(source2);
  };
  let effect2;
  let getter;
  let cleanup;
  let boundCleanup;
  let forceTrigger = false;
  let isMultiSource = false;
  if (/* @__PURE__ */ isRef(source)) {
    getter = () => source.value;
    forceTrigger = /* @__PURE__ */ isShallow(source);
  } else if (/* @__PURE__ */ isReactive(source)) {
    getter = () => reactiveGetter(source);
    forceTrigger = true;
  } else if (isArray(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
    getter = () => source.map((s) => {
      if (/* @__PURE__ */ isRef(s)) {
        return s.value;
      } else if (/* @__PURE__ */ isReactive(s)) {
        return reactiveGetter(s);
      } else if (isFunction(s)) {
        return call ? call(s, 2) : s();
      } else ;
    });
  } else if (isFunction(source)) {
    if (cb) {
      getter = call ? () => call(source, 2) : source;
    } else {
      getter = () => {
        if (cleanup) {
          pauseTracking();
          try {
            cleanup();
          } finally {
            resetTracking();
          }
        }
        const currentEffect = activeWatcher;
        activeWatcher = effect2;
        try {
          return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
        } finally {
          activeWatcher = currentEffect;
        }
      };
    }
  } else {
    getter = NOOP;
  }
  if (cb && deep) {
    const baseGetter = getter;
    const depth = deep === true ? Infinity : deep;
    getter = () => traverse(baseGetter(), depth);
  }
  const scope = getCurrentScope();
  const watchHandle = () => {
    effect2.stop();
    if (scope && scope.active) {
      remove(scope.effects, effect2);
    }
  };
  if (once && cb) {
    const _cb = cb;
    cb = (...args) => {
      const res = _cb(...args);
      watchHandle();
      return res;
    };
  }
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = (immediateFirstRun) => {
    if (!(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
      return;
    }
    if (cb) {
      const newValue = effect2.run();
      if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
        if (cleanup) {
          cleanup();
        }
        const currentWatcher = activeWatcher;
        activeWatcher = effect2;
        try {
          const args = [
            newValue,
            // pass undefined as the old value when it's changed for the first time
            oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
            boundCleanup
          ];
          oldValue = newValue;
          call ? call(cb, 3, args) : (
            // @ts-expect-error
            cb(...args)
          );
        } finally {
          activeWatcher = currentWatcher;
        }
      }
    } else {
      effect2.run();
    }
  };
  if (augmentJob) {
    augmentJob(job);
  }
  effect2 = new ReactiveEffect(getter);
  effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
  boundCleanup = (fn) => onWatcherCleanup(fn, false, effect2);
  cleanup = effect2.onStop = () => {
    const cleanups = cleanupMap.get(effect2);
    if (cleanups) {
      if (call) {
        call(cleanups, 4);
      } else {
        for (const cleanup2 of cleanups) cleanup2();
      }
      cleanupMap.delete(effect2);
    }
  };
  if (cb) {
    if (immediate) {
      job(true);
    } else {
      oldValue = effect2.run();
    }
  } else if (scheduler) {
    scheduler(job.bind(null, true), true);
  } else {
    effect2.run();
  }
  watchHandle.pause = effect2.pause.bind(effect2);
  watchHandle.resume = effect2.resume.bind(effect2);
  watchHandle.stop = watchHandle;
  return watchHandle;
}
function traverse(value, depth = Infinity, seen) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
    return value;
  }
  seen = seen || /* @__PURE__ */ new Map();
  if ((seen.get(value) || 0) >= depth) {
    return value;
  }
  seen.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef(value)) {
    traverse(value.value, depth, seen);
  } else if (isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      traverse(value[i], depth, seen);
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v) => {
      traverse(v, depth, seen);
    });
  } else if (isPlainObject(value)) {
    for (const key in value) {
      traverse(value[key], depth, seen);
    }
    for (const key of Object.getOwnPropertySymbols(value)) {
      if (Object.prototype.propertyIsEnumerable.call(value, key)) {
        traverse(value[key], depth, seen);
      }
    }
  }
  return value;
}
const stack = [];
let isWarning = false;
function warn$1(msg, ...args) {
  if (isWarning) return;
  isWarning = true;
  pauseTracking();
  const instance = stack.length ? stack[stack.length - 1].component : null;
  const appWarnHandler = instance && instance.appContext.config.warnHandler;
  const trace = getComponentTrace();
  if (appWarnHandler) {
    callWithErrorHandling(
      appWarnHandler,
      instance,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        msg + args.map((a) => {
          var _a, _b;
          return (_b = (_a = a.toString) == null ? void 0 : _a.call(a)) != null ? _b : JSON.stringify(a);
        }).join(""),
        instance && instance.proxy,
        trace.map(
          ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
        ).join("\n"),
        trace
      ]
    );
  } else {
    const warnArgs = [`[Vue warn]: ${msg}`, ...args];
    if (trace.length && // avoid spamming console during tests
    true) {
      warnArgs.push(`
`, ...formatTrace(trace));
    }
    console.warn(...warnArgs);
  }
  resetTracking();
  isWarning = false;
}
function getComponentTrace() {
  let currentVNode = stack[stack.length - 1];
  if (!currentVNode) {
    return [];
  }
  const normalizedStack = [];
  while (currentVNode) {
    const last = normalizedStack[0];
    if (last && last.vnode === currentVNode) {
      last.recurseCount++;
    } else {
      normalizedStack.push({
        vnode: currentVNode,
        recurseCount: 0
      });
    }
    const parentInstance = currentVNode.component && currentVNode.component.parent;
    currentVNode = parentInstance && parentInstance.vnode;
  }
  return normalizedStack;
}
function formatTrace(trace) {
  const logs = [];
  trace.forEach((entry, i) => {
    logs.push(...i === 0 ? [] : [`
`], ...formatTraceEntry(entry));
  });
  return logs;
}
function formatTraceEntry({ vnode, recurseCount }) {
  const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
  const isRoot = vnode.component ? vnode.component.parent == null : false;
  const open = ` at <${formatComponentName(
    vnode.component,
    vnode.type,
    isRoot
  )}`;
  const close = `>` + postfix;
  return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
}
function formatProps(props) {
  const res = [];
  const keys = Object.keys(props);
  keys.slice(0, 3).forEach((key) => {
    res.push(...formatProp(key, props[key]));
  });
  if (keys.length > 3) {
    res.push(` ...`);
  }
  return res;
}
function formatProp(key, value, raw) {
  if (isString(value)) {
    value = JSON.stringify(value);
    return raw ? value : [`${key}=${value}`];
  } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
    return raw ? value : [`${key}=${value}`];
  } else if (/* @__PURE__ */ isRef(value)) {
    value = formatProp(key, /* @__PURE__ */ toRaw(value.value), true);
    return raw ? value : [`${key}=Ref<`, value, `>`];
  } else if (isFunction(value)) {
    return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
  } else {
    value = /* @__PURE__ */ toRaw(value);
    return raw ? value : [`${key}=`, value];
  }
}
function callWithErrorHandling(fn, instance, type, args) {
  try {
    return args ? fn(...args) : fn();
  } catch (err) {
    handleError(err, instance, type);
  }
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
  if (isFunction(fn)) {
    const res = callWithErrorHandling(fn, instance, type, args);
    if (res && isPromise(res)) {
      res.catch((err) => {
        handleError(err, instance, type);
      });
    }
    return res;
  }
  if (isArray(fn)) {
    const values = [];
    for (let i = 0; i < fn.length; i++) {
      values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
    }
    return values;
  }
}
function handleError(err, instance, type, throwInDev = true) {
  const contextVNode = instance ? instance.vnode : null;
  const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks) {
        for (let i = 0; i < errorCapturedHooks.length; i++) {
          if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    if (errorHandler) {
      pauseTracking();
      callWithErrorHandling(errorHandler, null, 10, [
        err,
        exposedInstance,
        errorInfo
      ]);
      resetTracking();
      return;
    }
  }
  logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
  if (throwInProd) {
    throw err;
  } else {
    console.error(err);
  }
}
const queue = [];
let flushIndex = -1;
const pendingPostFlushCbs = [];
let activePostFlushCbs = null;
let postFlushIndex = 0;
const resolvedPromise = /* @__PURE__ */ Promise.resolve();
let currentFlushPromise = null;
function nextTick(fn) {
  const p2 = currentFlushPromise || resolvedPromise;
  return fn ? p2.then(this ? fn.bind(this) : fn) : p2;
}
function findInsertionIndex(id) {
  let start2 = flushIndex + 1;
  let end = queue.length;
  while (start2 < end) {
    const middle = start2 + end >>> 1;
    const middleJob = queue[middle];
    const middleJobId = getId(middleJob);
    if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
      start2 = middle + 1;
    } else {
      end = middle;
    }
  }
  return start2;
}
function queueJob(job) {
  if (!(job.flags & 1)) {
    const jobId = getId(job);
    const lastJob = queue[queue.length - 1];
    if (!lastJob || // fast path when the job id is larger than the tail
    !(job.flags & 2) && jobId >= getId(lastJob)) {
      queue.push(job);
    } else {
      queue.splice(findInsertionIndex(jobId), 0, job);
    }
    job.flags |= 1;
    queueFlush();
  }
}
function queueFlush() {
  if (!currentFlushPromise) {
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray(cb)) {
    if (activePostFlushCbs && cb.id === -1) {
      activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
    } else if (!(cb.flags & 1)) {
      pendingPostFlushCbs.push(cb);
      cb.flags |= 1;
    }
  } else {
    for (let i = 0; i < cb.length; i++) {
      pendingPostFlushCbs.push(cb[i]);
    }
  }
  queueFlush();
}
function flushPreFlushCbs(instance, seen, i = flushIndex + 1) {
  for (; i < queue.length; i++) {
    const cb = queue[i];
    if (cb && cb.flags & 2) {
      if (instance && cb.id !== instance.uid) {
        continue;
      }
      queue.splice(i, 1);
      i--;
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      cb();
      if (!(cb.flags & 4)) {
        cb.flags &= -2;
      }
    }
  }
}
function flushPostFlushCbs(seen) {
  if (pendingPostFlushCbs.length) {
    const deduped = [...new Set(pendingPostFlushCbs)].sort(
      (a, b) => getId(a) - getId(b)
    );
    pendingPostFlushCbs.length = 0;
    if (activePostFlushCbs) {
      for (let i = 0; i < deduped.length; i++) {
        activePostFlushCbs.push(deduped[i]);
      }
      return;
    }
    activePostFlushCbs = deduped;
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      const cb = activePostFlushCbs[postFlushIndex];
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      if (!(cb.flags & 8)) cb();
      cb.flags &= -2;
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
const getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen) {
  try {
    for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job && !(job.flags & 8)) {
        if (false) ;
        if (job.flags & 4) {
          job.flags &= ~1;
        }
        callWithErrorHandling(
          job,
          job.i,
          job.i ? 15 : 14
        );
        if (!(job.flags & 4)) {
          job.flags &= ~1;
        }
      }
    }
  } finally {
    for (; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job) {
        job.flags &= -2;
      }
    }
    flushIndex = -1;
    queue.length = 0;
    flushPostFlushCbs();
    currentFlushPromise = null;
    if (queue.length || pendingPostFlushCbs.length) {
      flushJobs();
    }
  }
}
let currentRenderingInstance = null;
let currentScopeId = null;
function setCurrentRenderingInstance(instance) {
  const prev = currentRenderingInstance;
  currentRenderingInstance = instance;
  currentScopeId = instance && instance.type.__scopeId || null;
  return prev;
}
function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
  if (!ctx) return fn;
  if (fn._n) {
    return fn;
  }
  const renderFnWithContext = (...args) => {
    if (renderFnWithContext._d) {
      setBlockTracking(-1);
    }
    const prevInstance = setCurrentRenderingInstance(ctx);
    const prevStackSize = blockStack.length;
    let res;
    try {
      res = fn(...args);
    } finally {
      for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
      setCurrentRenderingInstance(prevInstance);
      if (renderFnWithContext._d) {
        setBlockTracking(1);
      }
    }
    return res;
  };
  renderFnWithContext._n = true;
  renderFnWithContext._c = true;
  renderFnWithContext._d = true;
  return renderFnWithContext;
}
function withDirectives(vnode, directives) {
  if (currentRenderingInstance === null) {
    return vnode;
  }
  const instance = getComponentPublicInstance(currentRenderingInstance);
  const bindings = vnode.dirs || (vnode.dirs = []);
  for (let i = 0; i < directives.length; i++) {
    let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
    if (dir) {
      if (isFunction(dir)) {
        dir = {
          mounted: dir,
          updated: dir
        };
      }
      if (dir.deep) {
        traverse(value);
      }
      bindings.push({
        dir,
        instance,
        value,
        oldValue: void 0,
        arg,
        modifiers
      });
    }
  }
  return vnode;
}
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
  const bindings = vnode.dirs;
  const oldBindings = prevVNode && prevVNode.dirs;
  for (let i = 0; i < bindings.length; i++) {
    const binding = bindings[i];
    if (oldBindings) {
      binding.oldValue = oldBindings[i].value;
    }
    let hook = binding.dir[name];
    if (hook) {
      pauseTracking();
      callWithAsyncErrorHandling(hook, instance, 8, [
        vnode.el,
        binding,
        vnode,
        prevVNode
      ]);
      resetTracking();
    }
  }
}
function provide(key, value) {
  if (currentInstance) {
    let provides = currentInstance.provides;
    const parentProvides = currentInstance.parent && currentInstance.parent.provides;
    if (parentProvides === provides) {
      provides = currentInstance.provides = Object.create(parentProvides);
    }
    provides[key] = value;
  }
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = getCurrentInstance();
  if (instance || currentApp) {
    let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    } else ;
  }
}
const ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
const useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    return ctx;
  }
};
function watch(source, cb, options) {
  return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, flush: flush2, once } = options;
  const baseWatchOptions = extend({}, options);
  const runsImmediately = cb && immediate || !cb && flush2 !== "post";
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    if (flush2 === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else if (!runsImmediately) {
      const watchStopHandle = () => {
      };
      watchStopHandle.stop = NOOP;
      watchStopHandle.resume = NOOP;
      watchStopHandle.pause = NOOP;
      return watchStopHandle;
    }
  }
  const instance = currentInstance;
  baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
  let isPre = false;
  if (flush2 === "post") {
    baseWatchOptions.scheduler = (job) => {
      queuePostRenderEffect(job, instance && instance.suspense);
    };
  } else if (flush2 !== "sync") {
    isPre = true;
    baseWatchOptions.scheduler = (job, isFirstRun) => {
      if (isFirstRun) {
        job();
      } else {
        queueJob(job);
      }
    };
  }
  baseWatchOptions.augmentJob = (job) => {
    if (cb) {
      job.flags |= 4;
    }
    if (isPre) {
      job.flags |= 2;
      if (instance) {
        job.id = instance.uid;
        job.i = instance;
      }
    }
  };
  const watchHandle = watch$1(source, cb, baseWatchOptions);
  if (isInSSRComponentSetup) {
    if (ssrCleanup) {
      ssrCleanup.push(watchHandle);
    } else if (runsImmediately) {
      watchHandle();
    }
  }
  return watchHandle;
}
function instanceWatch(source, value, options) {
  const publicThis = this.proxy;
  const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
  let cb;
  if (isFunction(value)) {
    cb = value;
  } else {
    cb = value.handler;
    options = value;
  }
  const reset = setCurrentInstance(this);
  const res = doWatch(getter, cb.bind(publicThis), options);
  reset();
  return res;
}
function createPathGetter(ctx, path) {
  const segments = path.split(".");
  return () => {
    let cur = ctx;
    for (let i = 0; i < segments.length && cur; i++) {
      cur = cur[segments[i]];
    }
    return cur;
  };
}
const TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
const isTeleport = (type) => type.__isTeleport;
const leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
const enterCbKey$1 = /* @__PURE__ */ Symbol("_enterCb");
function useTransitionState() {
  const state2 = {
    isMounted: false,
    isLeaving: false,
    isUnmounting: false,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  onMounted(() => {
    state2.isMounted = true;
  });
  onBeforeUnmount(() => {
    state2.isUnmounting = true;
  });
  return state2;
}
const TransitionHookValidator = [Function, Array];
const BaseTransitionPropsValidators = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: TransitionHookValidator,
  onEnter: TransitionHookValidator,
  onAfterEnter: TransitionHookValidator,
  onEnterCancelled: TransitionHookValidator,
  // leave
  onBeforeLeave: TransitionHookValidator,
  onLeave: TransitionHookValidator,
  onAfterLeave: TransitionHookValidator,
  onLeaveCancelled: TransitionHookValidator,
  // appear
  onBeforeAppear: TransitionHookValidator,
  onAppear: TransitionHookValidator,
  onAfterAppear: TransitionHookValidator,
  onAppearCancelled: TransitionHookValidator
};
const recursiveGetSubtree = (instance) => {
  const subTree = instance.subTree;
  return subTree.component ? recursiveGetSubtree(subTree.component) : subTree;
};
const BaseTransitionImpl = {
  name: `BaseTransition`,
  props: BaseTransitionPropsValidators,
  setup(props, { slots }) {
    const instance = getCurrentInstance();
    const state2 = useTransitionState();
    return () => {
      const children = slots.default && getTransitionRawChildren(slots.default(), true);
      const child = children && children.length ? findNonCommentChild(children) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        instance.subTree ? createCommentVNode() : void 0
      );
      if (!child) {
        return;
      }
      const rawProps = /* @__PURE__ */ toRaw(props);
      const { mode } = rawProps;
      if (state2.isLeaving) {
        return emptyPlaceholder(child);
      }
      const innerChild = getInnerChild$1(child);
      if (!innerChild) {
        return emptyPlaceholder(child);
      }
      let enterHooks = resolveTransitionHooks(
        innerChild,
        rawProps,
        state2,
        instance,
        // #11061, ensure enterHooks is fresh after clone
        (hooks) => enterHooks = hooks
      );
      if (innerChild.type !== Comment) {
        setTransitionHooks(innerChild, enterHooks);
      }
      let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
      if (oldInnerChild && oldInnerChild.type !== Comment && !isSameVNodeType(oldInnerChild, innerChild) && recursiveGetSubtree(instance).type !== Comment) {
        let leavingHooks = resolveTransitionHooks(
          oldInnerChild,
          rawProps,
          state2,
          instance
        );
        setTransitionHooks(oldInnerChild, leavingHooks);
        if (mode === "out-in" && innerChild.type !== Comment) {
          state2.isLeaving = true;
          leavingHooks.afterLeave = () => {
            state2.isLeaving = false;
            if (!(instance.job.flags & 8)) {
              instance.update();
            }
            delete leavingHooks.afterLeave;
            oldInnerChild = void 0;
          };
          return emptyPlaceholder(child);
        } else if (mode === "in-out" && innerChild.type !== Comment) {
          leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
            const leavingVNodesCache = getLeavingNodesForType(
              state2,
              oldInnerChild
            );
            leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
            el[leaveCbKey] = () => {
              earlyRemove();
              el[leaveCbKey] = void 0;
              delete enterHooks.delayedLeave;
              oldInnerChild = void 0;
            };
            enterHooks.delayedLeave = () => {
              delayedLeave();
              delete enterHooks.delayedLeave;
              oldInnerChild = void 0;
            };
          };
        } else {
          oldInnerChild = void 0;
        }
      } else if (oldInnerChild) {
        oldInnerChild = void 0;
      }
      return child;
    };
  }
};
function findNonCommentChild(children) {
  let child = children[0];
  if (children.length > 1) {
    for (const c of children) {
      if (c.type !== Comment) {
        child = c;
        break;
      }
    }
  }
  return child;
}
const BaseTransition = BaseTransitionImpl;
function getLeavingNodesForType(state2, vnode) {
  const { leavingVNodes } = state2;
  let leavingVNodesCache = leavingVNodes.get(vnode.type);
  if (!leavingVNodesCache) {
    leavingVNodesCache = /* @__PURE__ */ Object.create(null);
    leavingVNodes.set(vnode.type, leavingVNodesCache);
  }
  return leavingVNodesCache;
}
function resolveTransitionHooks(vnode, props, state2, instance, postClone) {
  const {
    appear,
    mode,
    persisted = false,
    onBeforeEnter,
    onEnter,
    onAfterEnter,
    onEnterCancelled,
    onBeforeLeave,
    onLeave,
    onAfterLeave,
    onLeaveCancelled,
    onBeforeAppear,
    onAppear,
    onAfterAppear,
    onAppearCancelled
  } = props;
  const key = String(vnode.key);
  const leavingVNodesCache = getLeavingNodesForType(state2, vnode);
  const callHook2 = (hook, args) => {
    hook && callWithAsyncErrorHandling(
      hook,
      instance,
      9,
      args
    );
  };
  const callAsyncHook = (hook, args) => {
    const done = args[1];
    callHook2(hook, args);
    if (isArray(hook)) {
      if (hook.every((hook2) => hook2.length <= 1)) done();
    } else if (hook.length <= 1) {
      done();
    }
  };
  const hooks = {
    mode,
    persisted,
    beforeEnter(el) {
      let hook = onBeforeEnter;
      if (!state2.isMounted) {
        if (appear) {
          hook = onBeforeAppear || onBeforeEnter;
        } else {
          return;
        }
      }
      if (el[leaveCbKey]) {
        el[leaveCbKey](
          true
          /* cancelled */
        );
      }
      const leavingVNode = leavingVNodesCache[key];
      if (leavingVNode && isSameVNodeType(vnode, leavingVNode) && leavingVNode.el[leaveCbKey]) {
        leavingVNode.el[leaveCbKey]();
      }
      callHook2(hook, [el]);
    },
    enter(el) {
      if (leavingVNodesCache[key] === vnode) return;
      let hook = onEnter;
      let afterHook = onAfterEnter;
      let cancelHook = onEnterCancelled;
      if (!state2.isMounted) {
        if (appear) {
          hook = onAppear || onEnter;
          afterHook = onAfterAppear || onAfterEnter;
          cancelHook = onAppearCancelled || onEnterCancelled;
        } else {
          return;
        }
      }
      let called = false;
      el[enterCbKey$1] = (cancelled) => {
        if (called) return;
        called = true;
        if (cancelled) {
          callHook2(cancelHook, [el]);
        } else {
          callHook2(afterHook, [el]);
        }
        if (hooks.delayedLeave) {
          hooks.delayedLeave();
        }
        el[enterCbKey$1] = void 0;
      };
      const done = el[enterCbKey$1].bind(null, false);
      if (hook) {
        callAsyncHook(hook, [el, done]);
      } else {
        done();
      }
    },
    leave(el, remove2) {
      const key2 = String(vnode.key);
      if (el[enterCbKey$1]) {
        el[enterCbKey$1](
          true
          /* cancelled */
        );
      }
      if (state2.isUnmounting) {
        return remove2();
      }
      callHook2(onBeforeLeave, [el]);
      let called = false;
      el[leaveCbKey] = (cancelled) => {
        if (called) return;
        called = true;
        remove2();
        if (cancelled) {
          callHook2(onLeaveCancelled, [el]);
        } else {
          callHook2(onAfterLeave, [el]);
        }
        el[leaveCbKey] = void 0;
        if (leavingVNodesCache[key2] === vnode) {
          delete leavingVNodesCache[key2];
        }
      };
      const done = el[leaveCbKey].bind(null, false);
      leavingVNodesCache[key2] = vnode;
      if (onLeave) {
        callAsyncHook(onLeave, [el, done]);
      } else {
        done();
      }
    },
    clone(vnode2) {
      const hooks2 = resolveTransitionHooks(
        vnode2,
        props,
        state2,
        instance,
        postClone
      );
      if (postClone) postClone(hooks2);
      return hooks2;
    }
  };
  return hooks;
}
function emptyPlaceholder(vnode) {
  if (isKeepAlive(vnode)) {
    vnode = cloneVNode(vnode);
    vnode.children = null;
    return vnode;
  }
}
function getInnerChild$1(vnode) {
  if (!isKeepAlive(vnode)) {
    if (isTeleport(vnode.type) && vnode.children) {
      return findNonCommentChild(vnode.children);
    }
    return vnode;
  }
  if (vnode.component) {
    return vnode.component.subTree;
  }
  const { shapeFlag, children } = vnode;
  if (children) {
    if (shapeFlag & 16) {
      return children[0];
    }
    if (shapeFlag & 32 && isFunction(children.default)) {
      return children.default();
    }
  }
}
function setTransitionHooks(vnode, hooks) {
  if (vnode.shapeFlag & 6 && vnode.component) {
    vnode.transition = hooks;
    const subTree = vnode.component.subTree;
    setTransitionHooks(
      isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree,
      hooks
    );
  } else if (vnode.shapeFlag & 128) {
    vnode.ssContent.transition = hooks.clone(vnode.ssContent);
    vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
  } else {
    vnode.transition = hooks;
  }
}
function getTransitionRawChildren(children, keepComment = false, parentKey) {
  let ret = [];
  let keyedFragmentCount = 0;
  for (let i = 0; i < children.length; i++) {
    let child = children[i];
    const key = parentKey == null ? child.key : String(parentKey) + String(child.key != null ? child.key : i);
    if (child.type === Fragment) {
      if (child.patchFlag & 128) keyedFragmentCount++;
      ret = ret.concat(
        getTransitionRawChildren(child.children, keepComment, key)
      );
    } else if (keepComment || child.type !== Comment) {
      ret.push(key != null ? cloneVNode(child, { key }) : child);
    }
  }
  if (keyedFragmentCount > 1) {
    for (let i = 0; i < ret.length; i++) {
      ret[i].patchFlag = -2;
    }
  }
  return ret;
}
// @__NO_SIDE_EFFECTS__
function defineComponent(options, extraOptions) {
  return isFunction(options) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))()
  ) : options;
}
function markAsyncBoundary(instance) {
  instance.ids = [instance.ids[0] + instance.ids[2]++ + "-", 0, 0];
}
function isTemplateRefKey(refs, key) {
  let desc;
  return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
}
const pendingSetRefMap = /* @__PURE__ */ new WeakMap();
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
  if (isArray(rawRef)) {
    rawRef.forEach(
      (r, i) => setRef(
        r,
        oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef),
        parentSuspense,
        vnode,
        isUnmount
      )
    );
    return;
  }
  if (isAsyncWrapper(vnode) && !isUnmount) {
    if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
      setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
    }
    return;
  }
  const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
  const value = isUnmount ? null : refValue;
  const { i: owner, r: ref3 } = rawRef;
  const oldRef = oldRawRef && oldRawRef.r;
  const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
  const setupState = owner.setupState;
  const rawSetupState = /* @__PURE__ */ toRaw(setupState);
  const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
    if (isTemplateRefKey(refs, key)) {
      return false;
    }
    return hasOwn(rawSetupState, key);
  };
  const canSetRef = (ref22, key) => {
    if (key && isTemplateRefKey(refs, key)) {
      return false;
    }
    return true;
  };
  if (oldRef != null && oldRef !== ref3) {
    invalidatePendingSetRef(oldRawRef);
    if (isString(oldRef)) {
      refs[oldRef] = null;
      if (canSetSetupRef(oldRef)) {
        setupState[oldRef] = null;
      }
    } else if (/* @__PURE__ */ isRef(oldRef)) {
      const oldRawRefAtom = oldRawRef;
      if (canSetRef(oldRef, oldRawRefAtom.k)) {
        oldRef.value = null;
      }
      if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
    }
  }
  if (isFunction(ref3)) {
    callWithErrorHandling(ref3, owner, 12, [value, refs]);
  } else {
    const _isString = isString(ref3);
    const _isRef = /* @__PURE__ */ isRef(ref3);
    if (_isString || _isRef) {
      const doSet = () => {
        if (rawRef.f) {
          const existing = _isString ? canSetSetupRef(ref3) ? setupState[ref3] : refs[ref3] : canSetRef() || !rawRef.k ? ref3.value : refs[rawRef.k];
          if (isUnmount) {
            isArray(existing) && remove(existing, refValue);
          } else {
            if (!isArray(existing)) {
              if (_isString) {
                refs[ref3] = [refValue];
                if (canSetSetupRef(ref3)) {
                  setupState[ref3] = refs[ref3];
                }
              } else {
                const newVal = [refValue];
                if (canSetRef(ref3, rawRef.k)) {
                  ref3.value = newVal;
                }
                if (rawRef.k) refs[rawRef.k] = newVal;
              }
            } else if (!existing.includes(refValue)) {
              existing.push(refValue);
            }
          }
        } else if (_isString) {
          refs[ref3] = value;
          if (canSetSetupRef(ref3)) {
            setupState[ref3] = value;
          }
        } else if (_isRef) {
          if (canSetRef(ref3, rawRef.k)) {
            ref3.value = value;
          }
          if (rawRef.k) refs[rawRef.k] = value;
        } else ;
      };
      if (value) {
        const job = () => {
          doSet();
          pendingSetRefMap.delete(rawRef);
        };
        job.id = -1;
        pendingSetRefMap.set(rawRef, job);
        queuePostRenderEffect(job, parentSuspense);
      } else {
        invalidatePendingSetRef(rawRef);
        doSet();
      }
    }
  }
}
function invalidatePendingSetRef(rawRef) {
  const pendingSetRef = pendingSetRefMap.get(rawRef);
  if (pendingSetRef) {
    pendingSetRef.flags |= 8;
    pendingSetRefMap.delete(rawRef);
  }
}
getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
const isAsyncWrapper = (i) => !!i.type.__asyncLoader;
const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
function onActivated(hook, target) {
  registerKeepAliveHook(hook, "a", target);
}
function onDeactivated(hook, target) {
  registerKeepAliveHook(hook, "da", target);
}
function registerKeepAliveHook(hook, type, target = currentInstance) {
  const wrappedHook = hook.__wdc || (hook.__wdc = () => {
    let current = target;
    while (current) {
      if (current.isDeactivated) {
        return;
      }
      current = current.parent;
    }
    return hook();
  });
  injectHook(type, wrappedHook, target);
  if (target) {
    let current = target.parent;
    while (current && current.parent) {
      if (isKeepAlive(current.parent.vnode)) {
        injectToKeepAliveRoot(wrappedHook, type, target, current);
      }
      current = current.parent;
    }
  }
}
function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
  const injected = injectHook(
    type,
    hook,
    keepAliveRoot,
    true
    /* prepend */
  );
  onUnmounted(() => {
    remove(keepAliveRoot[type], injected);
  }, target);
}
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      pauseTracking();
      const reset = setCurrentInstance(target);
      const res = callWithAsyncErrorHandling(hook, target, type, args);
      reset();
      resetTracking();
      return res;
    });
    if (prepend) {
      hooks.unshift(wrappedHook);
    } else {
      hooks.push(wrappedHook);
    }
    return wrappedHook;
  }
}
const createHook = (lifecycle) => (hook, target = currentInstance) => {
  if (!isInSSRComponentSetup || lifecycle === "sp") {
    injectHook(lifecycle, (...args) => hook(...args), target);
  }
};
const onBeforeMount = createHook("bm");
const onMounted = createHook("m");
const onBeforeUpdate = createHook(
  "bu"
);
const onUpdated = createHook("u");
const onBeforeUnmount = createHook(
  "bum"
);
const onUnmounted = createHook("um");
const onServerPrefetch = createHook(
  "sp"
);
const onRenderTriggered = createHook("rtg");
const onRenderTracked = createHook("rtc");
function onErrorCaptured(hook, target = currentInstance) {
  injectHook("ec", hook, target);
}
const COMPONENTS = "components";
const NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
function resolveDynamicComponent(component) {
  if (isString(component)) {
    return resolveAsset(COMPONENTS, component, false) || component;
  } else {
    return component || NULL_DYNAMIC_COMPONENT;
  }
}
function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
  const instance = currentRenderingInstance || currentInstance;
  if (instance) {
    const Component = instance.type;
    {
      const selfName = getComponentName(
        Component,
        false
      );
      if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) {
        return Component;
      }
    }
    const res = (
      // local registration
      // check instance[type] first which is resolved for options API
      resolve(instance[type] || Component[type], name) || // global registration
      resolve(instance.appContext[type], name)
    );
    if (!res && maybeSelfReference) {
      return Component;
    }
    return res;
  }
}
function resolve(registry, name) {
  return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
}
function renderList(source, renderItem, cache, index) {
  let ret;
  const cached = cache;
  const sourceIsArray = isArray(source);
  if (sourceIsArray || isString(source)) {
    const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
    let needsWrap = false;
    let isReadonlySource = false;
    if (sourceIsReactiveArray) {
      needsWrap = !/* @__PURE__ */ isShallow(source);
      isReadonlySource = /* @__PURE__ */ isReadonly(source);
      source = shallowReadArray(source);
    }
    ret = new Array(source.length);
    for (let i = 0, l = source.length; i < l; i++) {
      ret[i] = renderItem(
        needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i],
        i,
        void 0,
        cached
      );
    }
  } else if (typeof source === "number") {
    {
      ret = new Array(source);
      for (let i = 0; i < source; i++) {
        ret[i] = renderItem(i + 1, i, void 0, cached);
      }
    }
  } else if (isObject(source)) {
    if (source[Symbol.iterator]) {
      ret = Array.from(
        source,
        (item, i) => renderItem(item, i, void 0, cached)
      );
    } else {
      const keys = Object.keys(source);
      ret = new Array(keys.length);
      for (let i = 0, l = keys.length; i < l; i++) {
        const key = keys[i];
        ret[i] = renderItem(source[key], key, i, cached);
      }
    }
  } else {
    ret = [];
  }
  return ret;
}
function renderSlot(slots, name, props, fallback, noSlotted, branchKey) {
  if (props == null) props = {};
  if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
    const slotProps = branchKey != null && props.key == null ? extend({}, props, { key: branchKey }) : props;
    const hasProps = Object.keys(slotProps).length > 0;
    return openBlock(), createBlock(
      Fragment,
      null,
      [createVNode("slot", slotProps, fallback)],
      hasProps ? -2 : 64
    );
  }
  let slot = slots[name];
  if (slot && slot._c) {
    slot._d = false;
  }
  const prevStackSize = blockStack.length;
  openBlock();
  let rendered;
  try {
    const validSlotContent = slot && ensureValidVNode(slot(props));
    const slotKey = props.key || branchKey || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    validSlotContent && validSlotContent.key;
    rendered = createBlock(
      Fragment,
      {
        key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + // #7256 force differentiate fallback content from actual content
        (!validSlotContent && fallback ? "_fb" : "")
      },
      validSlotContent || (fallback ? fallback() : []),
      validSlotContent && slots._ === 1 ? 64 : -2
    );
  } catch (err) {
    for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
    throw err;
  } finally {
    if (slot && slot._c) {
      slot._d = true;
    }
  }
  if (rendered.scopeId) {
    rendered.slotScopeIds = [rendered.scopeId + "-s"];
  }
  return rendered;
}
function ensureValidVNode(vnodes) {
  return vnodes.some((child) => {
    if (!isVNode(child)) return true;
    if (child.type === Comment) return false;
    if (child.type === Fragment && !ensureValidVNode(child.children))
      return false;
    return true;
  }) ? vnodes : null;
}
const getPublicInstance = (i) => {
  if (!i) return null;
  if (isStatefulComponent(i)) return getComponentPublicInstance(i);
  return getPublicInstance(i.parent);
};
const publicPropertiesMap = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
    $: (i) => i,
    $el: (i) => i.vnode.el,
    $data: (i) => i.data,
    $props: (i) => i.props,
    $attrs: (i) => i.attrs,
    $slots: (i) => i.slots,
    $refs: (i) => i.refs,
    $parent: (i) => getPublicInstance(i.parent),
    $root: (i) => getPublicInstance(i.root),
    $host: (i) => i.ce,
    $emit: (i) => i.emit,
    $options: (i) => resolveMergedOptions(i),
    $forceUpdate: (i) => i.f || (i.f = () => {
      queueJob(i.update);
    }),
    $nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
    $watch: (i) => instanceWatch.bind(i)
  })
);
const hasSetupBinding = (state2, key) => state2 !== EMPTY_OBJ && !state2.__isScriptSetup && hasOwn(state2, key);
const PublicInstanceProxyHandlers = {
  get({ _: instance }, key) {
    if (key === "__v_skip") {
      return true;
    }
    const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
    if (key[0] !== "$") {
      const n = accessCache[key];
      if (n !== void 0) {
        switch (n) {
          case 1:
            return setupState[key];
          case 2:
            return data[key];
          case 4:
            return ctx[key];
          case 3:
            return props[key];
        }
      } else if (hasSetupBinding(setupState, key)) {
        accessCache[key] = 1;
        return setupState[key];
      } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
        accessCache[key] = 2;
        return data[key];
      } else if (hasOwn(props, key)) {
        accessCache[key] = 3;
        return props[key];
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (shouldCacheAccess) {
        accessCache[key] = 0;
      }
    }
    const publicGetter = publicPropertiesMap[key];
    let cssModule, globalProperties;
    if (publicGetter) {
      if (key === "$attrs") {
        track(instance.attrs, "get", "");
      }
      return publicGetter(instance);
    } else if (
      // css module (injected by vue-loader)
      (cssModule = type.__cssModules) && (cssModule = cssModule[key])
    ) {
      return cssModule;
    } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
      accessCache[key] = 4;
      return ctx[key];
    } else if (
      // global properties
      globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
    ) {
      {
        return globalProperties[key];
      }
    } else ;
  },
  set({ _: instance }, key, value) {
    const { data, setupState, ctx } = instance;
    if (hasSetupBinding(setupState, key)) {
      setupState[key] = value;
      return true;
    } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
      data[key] = value;
      return true;
    } else if (hasOwn(instance.props, key)) {
      return false;
    }
    if (key[0] === "$" && key.slice(1) in instance) {
      return false;
    } else {
      {
        ctx[key] = value;
      }
    }
    return true;
  },
  has({
    _: { data, setupState, accessCache, ctx, appContext, props, type }
  }, key) {
    let cssModules;
    return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
  },
  defineProperty(target, key, descriptor) {
    if (descriptor.get != null) {
      target._.accessCache[key] = 0;
    } else if (hasOwn(descriptor, "value")) {
      this.set(target, key, descriptor.value, null);
    }
    return Reflect.defineProperty(target, key, descriptor);
  }
};
function normalizePropsOrEmits(props) {
  return isArray(props) ? props.reduce(
    (normalized, p2) => (normalized[p2] = null, normalized),
    {}
  ) : props;
}
let shouldCacheAccess = true;
function applyOptions(instance) {
  const options = resolveMergedOptions(instance);
  const publicThis = instance.proxy;
  const ctx = instance.ctx;
  shouldCacheAccess = false;
  if (options.beforeCreate) {
    callHook$1(options.beforeCreate, instance, "bc");
  }
  const {
    // state
    data: dataOptions,
    computed: computedOptions,
    methods,
    watch: watchOptions,
    provide: provideOptions,
    inject: injectOptions,
    // lifecycle
    created,
    beforeMount,
    mounted,
    beforeUpdate,
    updated,
    activated,
    deactivated,
    beforeDestroy,
    beforeUnmount,
    destroyed,
    unmounted,
    render,
    renderTracked,
    renderTriggered,
    errorCaptured,
    serverPrefetch,
    // public API
    expose,
    inheritAttrs,
    // assets
    components,
    directives,
    filters
  } = options;
  const checkDuplicateProperties = null;
  if (injectOptions) {
    resolveInjections(injectOptions, ctx, checkDuplicateProperties);
  }
  if (methods) {
    for (const key in methods) {
      const methodHandler = methods[key];
      if (isFunction(methodHandler)) {
        {
          ctx[key] = methodHandler.bind(publicThis);
        }
      }
    }
  }
  if (dataOptions) {
    const data = dataOptions.call(publicThis, publicThis);
    if (!isObject(data)) ;
    else {
      instance.data = /* @__PURE__ */ reactive(data);
    }
  }
  shouldCacheAccess = true;
  if (computedOptions) {
    for (const key in computedOptions) {
      const opt = computedOptions[key];
      const get = isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
      const set = !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP;
      const c = computed({
        get,
        set
      });
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => c.value,
        set: (v) => c.value = v
      });
    }
  }
  if (watchOptions) {
    for (const key in watchOptions) {
      createWatcher(watchOptions[key], ctx, publicThis, key);
    }
  }
  if (provideOptions) {
    const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
    Reflect.ownKeys(provides).forEach((key) => {
      provide(key, provides[key]);
    });
  }
  if (created) {
    callHook$1(created, instance, "c");
  }
  function registerLifecycleHook(register, hook) {
    if (isArray(hook)) {
      hook.forEach((_hook) => register(_hook.bind(publicThis)));
    } else if (hook) {
      register(hook.bind(publicThis));
    }
  }
  registerLifecycleHook(onBeforeMount, beforeMount);
  registerLifecycleHook(onMounted, mounted);
  registerLifecycleHook(onBeforeUpdate, beforeUpdate);
  registerLifecycleHook(onUpdated, updated);
  registerLifecycleHook(onActivated, activated);
  registerLifecycleHook(onDeactivated, deactivated);
  registerLifecycleHook(onErrorCaptured, errorCaptured);
  registerLifecycleHook(onRenderTracked, renderTracked);
  registerLifecycleHook(onRenderTriggered, renderTriggered);
  registerLifecycleHook(onBeforeUnmount, beforeUnmount);
  registerLifecycleHook(onUnmounted, unmounted);
  registerLifecycleHook(onServerPrefetch, serverPrefetch);
  if (isArray(expose)) {
    if (expose.length) {
      const exposed = instance.exposed || (instance.exposed = {});
      expose.forEach((key) => {
        Object.defineProperty(exposed, key, {
          get: () => publicThis[key],
          set: (val) => publicThis[key] = val,
          enumerable: true
        });
      });
    } else if (!instance.exposed) {
      instance.exposed = {};
    }
  }
  if (render && instance.render === NOOP) {
    instance.render = render;
  }
  if (inheritAttrs != null) {
    instance.inheritAttrs = inheritAttrs;
  }
  if (components) instance.components = components;
  if (directives) instance.directives = directives;
  if (serverPrefetch) {
    markAsyncBoundary(instance);
  }
}
function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
  if (isArray(injectOptions)) {
    injectOptions = normalizeInject(injectOptions);
  }
  for (const key in injectOptions) {
    const opt = injectOptions[key];
    let injected;
    if (isObject(opt)) {
      if ("default" in opt) {
        injected = inject(
          opt.from || key,
          opt.default,
          true
        );
      } else {
        injected = inject(opt.from || key);
      }
    } else {
      injected = inject(opt);
    }
    if (/* @__PURE__ */ isRef(injected)) {
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => injected.value,
        set: (v) => injected.value = v
      });
    } else {
      ctx[key] = injected;
    }
  }
}
function callHook$1(hook, instance, type) {
  callWithAsyncErrorHandling(
    isArray(hook) ? hook.map((h2) => h2.bind(instance.proxy)) : hook.bind(instance.proxy),
    instance,
    type
  );
}
function createWatcher(raw, ctx, publicThis, key) {
  let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
  if (isString(raw)) {
    const handler = ctx[raw];
    if (isFunction(handler)) {
      {
        watch(getter, handler);
      }
    }
  } else if (isFunction(raw)) {
    {
      watch(getter, raw.bind(publicThis));
    }
  } else if (isObject(raw)) {
    if (isArray(raw)) {
      raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
    } else {
      const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
      if (isFunction(handler)) {
        watch(getter, handler, raw);
      }
    }
  } else ;
}
function resolveMergedOptions(instance) {
  const base = instance.type;
  const { mixins, extends: extendsOptions } = base;
  const {
    mixins: globalMixins,
    optionsCache: cache,
    config: { optionMergeStrategies }
  } = instance.appContext;
  const cached = cache.get(base);
  let resolved;
  if (cached) {
    resolved = cached;
  } else if (!globalMixins.length && !mixins && !extendsOptions) {
    {
      resolved = base;
    }
  } else {
    resolved = {};
    if (globalMixins.length) {
      globalMixins.forEach(
        (m) => mergeOptions(resolved, m, optionMergeStrategies, true)
      );
    }
    mergeOptions(resolved, base, optionMergeStrategies);
  }
  if (isObject(base)) {
    cache.set(base, resolved);
  }
  return resolved;
}
function mergeOptions(to, from, strats, asMixin = false) {
  const { mixins, extends: extendsOptions } = from;
  if (extendsOptions) {
    mergeOptions(to, extendsOptions, strats, true);
  }
  if (mixins) {
    mixins.forEach(
      (m) => mergeOptions(to, m, strats, true)
    );
  }
  for (const key in from) {
    if (asMixin && key === "expose") ;
    else {
      const strat = internalOptionMergeStrats[key] || strats && strats[key];
      to[key] = strat ? strat(to[key], from[key]) : from[key];
    }
  }
  return to;
}
const internalOptionMergeStrats = {
  data: mergeDataFn,
  props: mergeEmitsOrPropsOptions,
  emits: mergeEmitsOrPropsOptions,
  // objects
  methods: mergeObjectOptions,
  computed: mergeObjectOptions,
  // lifecycle
  beforeCreate: mergeAsArray,
  created: mergeAsArray,
  beforeMount: mergeAsArray,
  mounted: mergeAsArray,
  beforeUpdate: mergeAsArray,
  updated: mergeAsArray,
  beforeDestroy: mergeAsArray,
  beforeUnmount: mergeAsArray,
  destroyed: mergeAsArray,
  unmounted: mergeAsArray,
  activated: mergeAsArray,
  deactivated: mergeAsArray,
  errorCaptured: mergeAsArray,
  serverPrefetch: mergeAsArray,
  // assets
  components: mergeObjectOptions,
  directives: mergeObjectOptions,
  // watch
  watch: mergeWatchOptions,
  // provide / inject
  provide: mergeDataFn,
  inject: mergeInject
};
function mergeDataFn(to, from) {
  if (!from) {
    return to;
  }
  if (!to) {
    return from;
  }
  return function mergedDataFn() {
    return extend(
      isFunction(to) ? to.call(this, this) : to,
      isFunction(from) ? from.call(this, this) : from
    );
  };
}
function mergeInject(to, from) {
  return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
}
function normalizeInject(raw) {
  if (isArray(raw)) {
    const res = {};
    for (let i = 0; i < raw.length; i++) {
      res[raw[i]] = raw[i];
    }
    return res;
  }
  return raw;
}
function mergeAsArray(to, from) {
  return to ? [...new Set([].concat(to, from))] : from;
}
function mergeObjectOptions(to, from) {
  return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
}
function mergeEmitsOrPropsOptions(to, from) {
  if (to) {
    if (isArray(to) && isArray(from)) {
      return [.../* @__PURE__ */ new Set([...to, ...from])];
    }
    return extend(
      /* @__PURE__ */ Object.create(null),
      normalizePropsOrEmits(to),
      normalizePropsOrEmits(from != null ? from : {})
    );
  } else {
    return from;
  }
}
function mergeWatchOptions(to, from) {
  if (!to) return from;
  if (!from) return to;
  const merged = extend(/* @__PURE__ */ Object.create(null), to);
  for (const key in from) {
    merged[key] = mergeAsArray(to[key], from[key]);
  }
  return merged;
}
function createAppContext() {
  return {
    app: null,
    config: {
      isNativeTag: NO,
      performance: false,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let uid$1 = 0;
function createAppAPI(render, hydrate) {
  return function createApp2(rootComponent, rootProps = null) {
    if (!isFunction(rootComponent)) {
      rootComponent = extend({}, rootComponent);
    }
    if (rootProps != null && !isObject(rootProps)) {
      rootProps = null;
    }
    const context = createAppContext();
    const installedPlugins = /* @__PURE__ */ new WeakSet();
    const pluginCleanupFns = [];
    let isMounted = false;
    const app = context.app = {
      _uid: uid$1++,
      _component: rootComponent,
      _props: rootProps,
      _container: null,
      _context: context,
      _instance: null,
      version,
      get config() {
        return context.config;
      },
      set config(v) {
      },
      use(plugin, ...options) {
        if (installedPlugins.has(plugin)) ;
        else if (plugin && isFunction(plugin.install)) {
          installedPlugins.add(plugin);
          plugin.install(app, ...options);
        } else if (isFunction(plugin)) {
          installedPlugins.add(plugin);
          plugin(app, ...options);
        } else ;
        return app;
      },
      mixin(mixin) {
        {
          if (!context.mixins.includes(mixin)) {
            context.mixins.push(mixin);
          }
        }
        return app;
      },
      component(name, component) {
        if (!component) {
          return context.components[name];
        }
        context.components[name] = component;
        return app;
      },
      directive(name, directive) {
        if (!directive) {
          return context.directives[name];
        }
        context.directives[name] = directive;
        return app;
      },
      mount(rootContainer, isHydrate, namespace) {
        if (!isMounted) {
          const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
          vnode.appContext = context;
          if (namespace === true) {
            namespace = "svg";
          } else if (namespace === false) {
            namespace = void 0;
          }
          {
            render(vnode, rootContainer, namespace);
          }
          isMounted = true;
          app._container = rootContainer;
          rootContainer.__vue_app__ = app;
          return getComponentPublicInstance(vnode.component);
        }
      },
      onUnmount(cleanupFn) {
        pluginCleanupFns.push(cleanupFn);
      },
      unmount() {
        if (isMounted) {
          callWithAsyncErrorHandling(
            pluginCleanupFns,
            app._instance,
            16
          );
          render(null, app._container);
          delete app._container.__vue_app__;
        }
      },
      provide(key, value) {
        context.provides[key] = value;
        return app;
      },
      runWithContext(fn) {
        const lastApp = currentApp;
        currentApp = app;
        try {
          return fn();
        } finally {
          currentApp = lastApp;
        }
      }
    };
    return app;
  };
}
let currentApp = null;
const getModelModifiers = (props, modelName) => {
  return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
};
function emit(instance, event, ...rawArgs) {
  if (instance.isUnmounted) return;
  const props = instance.vnode.props || EMPTY_OBJ;
  let args = rawArgs;
  const isModelListener2 = event.startsWith("update:");
  const modifiers = isModelListener2 && getModelModifiers(props, event.slice(7));
  if (modifiers) {
    if (modifiers.trim) {
      args = rawArgs.map((a) => isString(a) ? a.trim() : a);
    }
    if (modifiers.number) {
      args = args.map(looseToNumber);
    }
  }
  let handlerName;
  let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
  props[handlerName = toHandlerKey(camelize(event))];
  if (!handler && isModelListener2) {
    handler = props[handlerName = toHandlerKey(hyphenate(event))];
  }
  if (handler) {
    callWithAsyncErrorHandling(
      handler,
      instance,
      6,
      args
    );
  }
  const onceHandler = props[handlerName + `Once`];
  if (onceHandler) {
    if (!instance.emitted) {
      instance.emitted = {};
    } else if (instance.emitted[handlerName]) {
      return;
    }
    instance.emitted[handlerName] = true;
    callWithAsyncErrorHandling(
      onceHandler,
      instance,
      6,
      args
    );
  }
}
const mixinEmitsCache = /* @__PURE__ */ new WeakMap();
function normalizeEmitsOptions(comp, appContext, asMixin = false) {
  const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
  const cached = cache.get(comp);
  if (cached !== void 0) {
    return cached;
  }
  const raw = comp.emits;
  let normalized = {};
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendEmits = (raw2) => {
      const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
      if (normalizedFromExtend) {
        hasExtends = true;
        extend(normalized, normalizedFromExtend);
      }
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendEmits);
    }
    if (comp.extends) {
      extendEmits(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendEmits);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, null);
    }
    return null;
  }
  if (isArray(raw)) {
    raw.forEach((key) => normalized[key] = null);
  } else {
    extend(normalized, raw);
  }
  if (isObject(comp)) {
    cache.set(comp, normalized);
  }
  return normalized;
}
function isEmitListener(options, key) {
  if (!options || !isOn(key)) {
    return false;
  }
  key = key.slice(2);
  key = key === "Once" ? key : key.replace(/Once$/, "");
  return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
function markAttrsAccessed() {
}
function renderComponentRoot(instance) {
  const {
    type: Component,
    vnode,
    proxy,
    withProxy,
    propsOptions: [propsOptions],
    slots,
    attrs,
    emit: emit2,
    render,
    renderCache,
    props,
    data,
    setupState,
    ctx,
    inheritAttrs
  } = instance;
  const prev = setCurrentRenderingInstance(instance);
  let result;
  let fallthroughAttrs;
  try {
    if (vnode.shapeFlag & 4) {
      const proxyToUse = withProxy || proxy;
      const thisProxy = false ? new Proxy(proxyToUse, {
        get(target, key, receiver) {
          warn$1(
            `Property '${String(
              key
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          );
          return Reflect.get(target, key, receiver);
        }
      }) : proxyToUse;
      result = normalizeVNode(
        render.call(
          thisProxy,
          proxyToUse,
          renderCache,
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          setupState,
          data,
          ctx
        )
      );
      fallthroughAttrs = attrs;
    } else {
      const render2 = Component;
      if (false) ;
      result = normalizeVNode(
        render2.length > 1 ? render2(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          false ? {
            get attrs() {
              markAttrsAccessed();
              return /* @__PURE__ */ shallowReadonly(attrs);
            },
            slots,
            emit: emit2
          } : { attrs, slots, emit: emit2 }
        ) : render2(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          null
        )
      );
      fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
    }
  } catch (err) {
    blockStack.length = 0;
    handleError(err, instance, 1);
    result = createVNode(Comment);
  }
  let root = result;
  if (fallthroughAttrs && inheritAttrs !== false) {
    const keys = Object.keys(fallthroughAttrs);
    const { shapeFlag } = root;
    if (keys.length) {
      if (shapeFlag & (1 | 6)) {
        if (propsOptions && keys.some(isModelListener)) {
          fallthroughAttrs = filterModelListeners(
            fallthroughAttrs,
            propsOptions
          );
        }
        root = cloneVNode(root, fallthroughAttrs, false, true);
      }
    }
  }
  if (vnode.dirs) {
    root = cloneVNode(root, null, false, true);
    root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
  }
  if (vnode.transition) {
    const child = isTeleport(root.type) ? getInnerChild$1(root) || root : root;
    setTransitionHooks(child, vnode.transition);
  }
  {
    result = root;
  }
  setCurrentRenderingInstance(prev);
  return result;
}
const getFunctionalFallthrough = (attrs) => {
  let res;
  for (const key in attrs) {
    if (key === "class" || key === "style" || isOn(key)) {
      (res || (res = {}))[key] = attrs[key];
    }
  }
  return res;
};
const filterModelListeners = (attrs, props) => {
  const res = {};
  for (const key in attrs) {
    if (!isModelListener(key) || !(key.slice(9) in props)) {
      res[key] = attrs[key];
    }
  }
  return res;
};
function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
  const { props: prevProps, children: prevChildren, component } = prevVNode;
  const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
  const emits = component.emitsOptions;
  if (nextVNode.dirs || nextVNode.transition) {
    return true;
  }
  if (optimized && patchFlag >= 0) {
    if (patchFlag & 1024) {
      return true;
    }
    if (patchFlag & 16) {
      if (!prevProps) {
        return !!nextProps;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    } else if (patchFlag & 8) {
      const dynamicProps = nextVNode.dynamicProps;
      for (let i = 0; i < dynamicProps.length; i++) {
        const key = dynamicProps[i];
        if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) {
          return true;
        }
      }
    }
  } else {
    if (prevChildren || nextChildren) {
      if (!nextChildren || !nextChildren.$stable) {
        return true;
      }
    }
    if (prevProps === nextProps) {
      return false;
    }
    if (!prevProps) {
      return !!nextProps;
    }
    if (!nextProps) {
      return true;
    }
    return hasPropsChanged(prevProps, nextProps, emits);
  }
  return false;
}
function hasPropsChanged(prevProps, nextProps, emitsOptions) {
  const nextKeys = Object.keys(nextProps);
  if (nextKeys.length !== Object.keys(prevProps).length) {
    return true;
  }
  for (let i = 0; i < nextKeys.length; i++) {
    const key = nextKeys[i];
    if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) {
      return true;
    }
  }
  return false;
}
function hasPropValueChanged(nextProps, prevProps, key) {
  const nextProp = nextProps[key];
  const prevProp = prevProps[key];
  if (key === "style" && isObject(nextProp) && isObject(prevProp)) {
    return !looseEqual(nextProp, prevProp);
  }
  return nextProp !== prevProp;
}
function updateHOCHostEl({ vnode, parent, suspense }, el) {
  while (parent) {
    const root = parent.subTree;
    if (root.suspense && root.suspense.activeBranch === vnode) {
      root.suspense.vnode.el = root.el = el;
      vnode = root;
    }
    if (root === vnode) {
      (vnode = parent.vnode).el = el;
      parent = parent.parent;
    } else {
      break;
    }
  }
  if (suspense && suspense.activeBranch === vnode) {
    suspense.vnode.el = el;
  }
}
const internalObjectProto = {};
const createInternalObject = () => Object.create(internalObjectProto);
const isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
function initProps(instance, rawProps, isStateful, isSSR = false) {
  const props = {};
  const attrs = createInternalObject();
  instance.propsDefaults = /* @__PURE__ */ Object.create(null);
  setFullProps(instance, rawProps, props, attrs);
  for (const key in instance.propsOptions[0]) {
    if (!(key in props)) {
      props[key] = void 0;
    }
  }
  if (isStateful) {
    instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
  } else {
    if (!instance.type.props) {
      instance.props = attrs;
    } else {
      instance.props = props;
    }
  }
  instance.attrs = attrs;
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
  const {
    props,
    attrs,
    vnode: { patchFlag }
  } = instance;
  const rawCurrentProps = /* @__PURE__ */ toRaw(props);
  const [options] = instance.propsOptions;
  let hasAttrsChanged = false;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (optimized || patchFlag > 0) && !(patchFlag & 16)
  ) {
    if (patchFlag & 8) {
      const propsToUpdate = instance.vnode.dynamicProps;
      for (let i = 0; i < propsToUpdate.length; i++) {
        let key = propsToUpdate[i];
        if (isEmitListener(instance.emitsOptions, key)) {
          continue;
        }
        const value = rawProps[key];
        if (options) {
          if (hasOwn(attrs, key)) {
            if (value !== attrs[key]) {
              attrs[key] = value;
              hasAttrsChanged = true;
            }
          } else {
            const camelizedKey = camelize(key);
            props[camelizedKey] = resolvePropValue(
              options,
              rawCurrentProps,
              camelizedKey,
              value,
              instance,
              false
            );
          }
        } else {
          if (value !== attrs[key]) {
            attrs[key] = value;
            hasAttrsChanged = true;
          }
        }
      }
    }
  } else {
    if (setFullProps(instance, rawProps, props, attrs)) {
      hasAttrsChanged = true;
    }
    let kebabKey;
    for (const key in rawCurrentProps) {
      if (!rawProps || // for camelCase
      !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
        if (options) {
          if (rawPrevProps && // for camelCase
          (rawPrevProps[key] !== void 0 || // for kebab-case
          rawPrevProps[kebabKey] !== void 0)) {
            props[key] = resolvePropValue(
              options,
              rawCurrentProps,
              key,
              void 0,
              instance,
              true
            );
          }
        } else {
          delete props[key];
        }
      }
    }
    if (attrs !== rawCurrentProps) {
      for (const key in attrs) {
        if (!rawProps || !hasOwn(rawProps, key) && true) {
          delete attrs[key];
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (hasAttrsChanged) {
    trigger(instance.attrs, "set", "");
  }
}
function setFullProps(instance, rawProps, props, attrs) {
  const [options, needCastKeys] = instance.propsOptions;
  let hasAttrsChanged = false;
  let rawCastValues;
  if (rawProps) {
    for (let key in rawProps) {
      if (isReservedProp(key)) {
        continue;
      }
      const value = rawProps[key];
      let camelKey;
      if (options && hasOwn(options, camelKey = camelize(key))) {
        if (!needCastKeys || !needCastKeys.includes(camelKey)) {
          props[camelKey] = value;
        } else {
          (rawCastValues || (rawCastValues = {}))[camelKey] = value;
        }
      } else if (!isEmitListener(instance.emitsOptions, key)) {
        if (!(key in attrs) || value !== attrs[key]) {
          attrs[key] = value;
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (needCastKeys) {
    const rawCurrentProps = /* @__PURE__ */ toRaw(props);
    const castValues = rawCastValues || EMPTY_OBJ;
    for (let i = 0; i < needCastKeys.length; i++) {
      const key = needCastKeys[i];
      props[key] = resolvePropValue(
        options,
        rawCurrentProps,
        key,
        castValues[key],
        instance,
        !hasOwn(castValues, key)
      );
    }
  }
  return hasAttrsChanged;
}
function resolvePropValue(options, props, key, value, instance, isAbsent) {
  const opt = options[key];
  if (opt != null) {
    const hasDefault = hasOwn(opt, "default");
    if (hasDefault && value === void 0) {
      const defaultValue = opt.default;
      if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
        const { propsDefaults } = instance;
        if (key in propsDefaults) {
          value = propsDefaults[key];
        } else {
          const reset = setCurrentInstance(instance);
          value = propsDefaults[key] = defaultValue.call(
            null,
            props
          );
          reset();
        }
      } else {
        value = defaultValue;
      }
      if (instance.ce) {
        instance.ce._setProp(key, value);
      }
    }
    if (opt[
      0
      /* shouldCast */
    ]) {
      if (isAbsent && !hasDefault) {
        value = false;
      } else if (opt[
        1
        /* shouldCastTrue */
      ] && (value === "" || value === hyphenate(key))) {
        value = true;
      }
    }
  }
  return value;
}
const mixinPropsCache = /* @__PURE__ */ new WeakMap();
function normalizePropsOptions(comp, appContext, asMixin = false) {
  const cache = asMixin ? mixinPropsCache : appContext.propsCache;
  const cached = cache.get(comp);
  if (cached) {
    return cached;
  }
  const raw = comp.props;
  const normalized = {};
  const needCastKeys = [];
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendProps = (raw2) => {
      hasExtends = true;
      const [props, keys] = normalizePropsOptions(raw2, appContext, true);
      extend(normalized, props);
      if (keys) needCastKeys.push(...keys);
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendProps);
    }
    if (comp.extends) {
      extendProps(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendProps);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, EMPTY_ARR);
    }
    return EMPTY_ARR;
  }
  if (isArray(raw)) {
    for (let i = 0; i < raw.length; i++) {
      const normalizedKey = camelize(raw[i]);
      if (validatePropName(normalizedKey)) {
        normalized[normalizedKey] = EMPTY_OBJ;
      }
    }
  } else if (raw) {
    for (const key in raw) {
      const normalizedKey = camelize(key);
      if (validatePropName(normalizedKey)) {
        const opt = raw[key];
        const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
        const propType = prop.type;
        let shouldCast = false;
        let shouldCastTrue = true;
        if (isArray(propType)) {
          for (let index = 0; index < propType.length; ++index) {
            const type = propType[index];
            const typeName = isFunction(type) && type.name;
            if (typeName === "Boolean") {
              shouldCast = true;
              break;
            } else if (typeName === "String") {
              shouldCastTrue = false;
            }
          }
        } else {
          shouldCast = isFunction(propType) && propType.name === "Boolean";
        }
        prop[
          0
          /* shouldCast */
        ] = shouldCast;
        prop[
          1
          /* shouldCastTrue */
        ] = shouldCastTrue;
        if (shouldCast || hasOwn(prop, "default")) {
          needCastKeys.push(normalizedKey);
        }
      }
    }
  }
  const res = [normalized, needCastKeys];
  if (isObject(comp)) {
    cache.set(comp, res);
  }
  return res;
}
function validatePropName(key) {
  if (key[0] !== "$" && !isReservedProp(key)) {
    return true;
  }
  return false;
}
const isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
const normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
const normalizeSlot = (key, rawSlot, ctx) => {
  if (rawSlot._n) {
    return rawSlot;
  }
  const normalized = withCtx((...args) => {
    if (false) ;
    return normalizeSlotValue(rawSlot(...args));
  }, ctx);
  normalized._c = false;
  return normalized;
};
const normalizeObjectSlots = (rawSlots, slots, instance) => {
  const ctx = rawSlots._ctx;
  for (const key in rawSlots) {
    if (isInternalKey(key)) continue;
    const value = rawSlots[key];
    if (isFunction(value)) {
      slots[key] = normalizeSlot(key, value, ctx);
    } else if (value != null) {
      const normalized = normalizeSlotValue(value);
      slots[key] = () => normalized;
    }
  }
};
const normalizeVNodeSlots = (instance, children) => {
  const normalized = normalizeSlotValue(children);
  instance.slots.default = () => normalized;
};
const assignSlots = (slots, children, optimized) => {
  for (const key in children) {
    if (optimized || !isInternalKey(key)) {
      slots[key] = children[key];
    }
  }
};
const initSlots = (instance, children, optimized) => {
  const slots = instance.slots = createInternalObject();
  if (instance.vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      assignSlots(slots, children, optimized);
      if (optimized) {
        def(slots, "_", type, true);
      }
    } else {
      normalizeObjectSlots(children, slots);
    }
  } else if (children) {
    normalizeVNodeSlots(instance, children);
  }
};
const updateSlots = (instance, children, optimized) => {
  const { vnode, slots } = instance;
  let needDeletionCheck = true;
  let deletionComparisonTarget = EMPTY_OBJ;
  if (vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      if (optimized && type === 1) {
        needDeletionCheck = false;
      } else {
        assignSlots(slots, children, optimized);
      }
    } else {
      needDeletionCheck = !children.$stable;
      normalizeObjectSlots(children, slots);
    }
    deletionComparisonTarget = children;
  } else if (children) {
    normalizeVNodeSlots(instance, children);
    deletionComparisonTarget = { default: 1 };
  }
  if (needDeletionCheck) {
    for (const key in slots) {
      if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
        delete slots[key];
      }
    }
  }
};
const queuePostRenderEffect = queueEffectWithSuspense;
function createRenderer(options) {
  return baseCreateRenderer(options);
}
function baseCreateRenderer(options, createHydrationFns) {
  const target = getGlobalThis();
  target.__VUE__ = true;
  const {
    insert: hostInsert,
    remove: hostRemove,
    patchProp: hostPatchProp,
    createElement: hostCreateElement,
    createText: hostCreateText,
    createComment: hostCreateComment,
    setText: hostSetText,
    setElementText: hostSetElementText,
    parentNode: hostParentNode,
    nextSibling: hostNextSibling,
    setScopeId: hostSetScopeId = NOOP,
    insertStaticContent: hostInsertStaticContent
  } = options;
  const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
    if (n1 === n2) {
      return;
    }
    if (n1 && !isSameVNodeType(n1, n2)) {
      anchor = getNextHostNode(n1);
      unmount(n1, parentComponent, parentSuspense, true);
      n1 = null;
    }
    if (n2.patchFlag === -2) {
      optimized = false;
      n2.dynamicChildren = null;
    }
    if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
      if (n2.dynamicChildren === EMPTY_ARR) {
        n2.dynamicChildren = [];
      }
      n2.dynamicChildren.hasOnce = true;
    }
    const { type, ref: ref3, shapeFlag } = n2;
    switch (type) {
      case Text:
        processText(n1, n2, container, anchor);
        break;
      case Comment:
        processCommentNode(n1, n2, container, anchor);
        break;
      case Static:
        if (n1 == null) {
          mountStaticNode(n2, container, anchor, namespace);
        }
        break;
      case Fragment:
        processFragment(
          n1,
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        break;
      default:
        if (shapeFlag & 1) {
          processElement(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 6) {
          processComponent(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 64) {
          type.process(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else if (shapeFlag & 128) {
          type.process(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else ;
    }
    if (ref3 != null && parentComponent) {
      setRef(ref3, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
    } else if (ref3 == null && n1 && n1.ref != null) {
      setRef(n1.ref, null, parentSuspense, n1, true);
    }
  };
  const processText = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n2.el = hostCreateText(n2.children),
        container,
        anchor
      );
    } else {
      const el = n2.el = n1.el;
      if (n2.children !== n1.children) {
        hostSetText(el, n2.children);
      }
    }
  };
  const processCommentNode = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n2.el = hostCreateComment(n2.children || ""),
        container,
        anchor
      );
    } else {
      n2.el = n1.el;
    }
  };
  const mountStaticNode = (n2, container, anchor, namespace) => {
    [n2.el, n2.anchor] = hostInsertStaticContent(
      n2.children,
      container,
      anchor,
      namespace,
      n2.el,
      n2.anchor
    );
  };
  const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostInsert(el, container, nextSibling);
      el = next;
    }
    hostInsert(anchor, container, nextSibling);
  };
  const removeStaticNode = ({ el, anchor }) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostRemove(el);
      el = next;
    }
    hostRemove(anchor);
  };
  const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    if (n2.type === "svg") {
      namespace = "svg";
    } else if (n2.type === "math") {
      namespace = "mathml";
    }
    if (n1 == null) {
      mountElement(
        n2,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
      try {
        if (customElement) {
          customElement._beginPatch();
        }
        patchElement(
          n1,
          n2,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } finally {
        if (customElement) {
          customElement._endPatch();
        }
      }
    }
  };
  const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let el;
    let vnodeHook;
    const { props, shapeFlag, transition, dirs } = vnode;
    el = vnode.el = hostCreateElement(
      vnode.type,
      namespace,
      props && props.is,
      props
    );
    if (shapeFlag & 8) {
      hostSetElementText(el, vnode.children);
    } else if (shapeFlag & 16) {
      mountChildren(
        vnode.children,
        el,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(vnode, namespace),
        slotScopeIds,
        optimized
      );
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "created");
    }
    setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
    if (props) {
      for (const key in props) {
        if (key !== "value" && !isReservedProp(key)) {
          hostPatchProp(el, key, null, props[key], namespace, parentComponent);
        }
      }
      if ("value" in props) {
        hostPatchProp(el, "value", null, props.value, namespace);
      }
      if (vnodeHook = props.onVnodeBeforeMount) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
    }
    const needCallTransitionHooks = needTransition(parentSuspense, transition);
    if (needCallTransitionHooks) {
      transition.beforeEnter(el);
    }
    hostInsert(el, container, anchor);
    if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
      queuePostRenderEffect(() => {
        try {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          needCallTransitionHooks && transition.enter(el);
          dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
        } finally {
        }
      }, parentSuspense);
    }
  };
  const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
    if (scopeId) {
      hostSetScopeId(el, scopeId);
    }
    if (slotScopeIds) {
      for (let i = 0; i < slotScopeIds.length; i++) {
        hostSetScopeId(el, slotScopeIds[i]);
      }
    }
    if (parentComponent) {
      let subTree = parentComponent.subTree;
      if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
        const parentVNode = parentComponent.vnode;
        setScopeId(
          el,
          parentVNode,
          parentVNode.scopeId,
          parentVNode.slotScopeIds,
          parentComponent.parent
        );
      }
    }
  };
  const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start2 = 0) => {
    for (let i = start2; i < children.length; i++) {
      const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
      patch(
        null,
        child,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
  };
  const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const el = n2.el = n1.el;
    let { patchFlag, dynamicChildren, dirs } = n2;
    patchFlag |= n1.patchFlag & 16;
    const oldProps = n1.props || EMPTY_OBJ;
    const newProps = n2.props || EMPTY_OBJ;
    let vnodeHook;
    parentComponent && toggleRecurse(parentComponent, false);
    if (vnodeHook = newProps.onVnodeBeforeUpdate) {
      invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
    }
    if (dirs) {
      invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
    }
    parentComponent && toggleRecurse(parentComponent, true);
    if (
      // #6385 the old vnode may be a user-wrapped non-isomorphic block
      // Force full diff when block metadata is unstable.
      dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)
    ) {
      patchFlag = 0;
      optimized = false;
      dynamicChildren = null;
    }
    if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) {
      hostSetElementText(el, "");
    }
    if (dynamicChildren) {
      patchBlockChildren(
        n1.dynamicChildren,
        dynamicChildren,
        el,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n2, namespace),
        slotScopeIds
      );
    } else if (!optimized) {
      patchChildren(
        n1,
        n2,
        el,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n2, namespace),
        slotScopeIds,
        false
      );
    }
    if (patchFlag > 0) {
      if (patchFlag & 16) {
        patchProps(el, oldProps, newProps, parentComponent, namespace);
      } else {
        if (patchFlag & 2) {
          if (oldProps.class !== newProps.class) {
            hostPatchProp(el, "class", null, newProps.class, namespace);
          }
        }
        if (patchFlag & 4) {
          hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
        }
        if (patchFlag & 8) {
          const propsToUpdate = n2.dynamicProps;
          for (let i = 0; i < propsToUpdate.length; i++) {
            const key = propsToUpdate[i];
            const prev = oldProps[key];
            const next = newProps[key];
            if (next !== prev || key === "value") {
              hostPatchProp(el, key, prev, next, namespace, parentComponent);
            }
          }
        }
      }
      if (patchFlag & 1) {
        if (n1.children !== n2.children) {
          hostSetElementText(el, n2.children);
        }
      }
    } else if (!optimized && dynamicChildren == null) {
      patchProps(el, oldProps, newProps, parentComponent, namespace);
    }
    if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
        dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
      }, parentSuspense);
    }
  };
  const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
    for (let i = 0; i < newChildren.length; i++) {
      const oldVNode = oldChildren[i];
      const newVNode = newChildren[i];
      const container = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oldVNode.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
        oldVNode.shapeFlag & (6 | 64 | 128)) ? hostParentNode(oldVNode.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          fallbackContainer
        )
      );
      patch(
        oldVNode,
        newVNode,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        true
      );
    }
  };
  const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
    if (oldProps !== newProps) {
      if (oldProps !== EMPTY_OBJ) {
        for (const key in oldProps) {
          if (!isReservedProp(key) && !(key in newProps)) {
            hostPatchProp(
              el,
              key,
              oldProps[key],
              null,
              namespace,
              parentComponent
            );
          }
        }
      }
      for (const key in newProps) {
        if (isReservedProp(key)) continue;
        const next = newProps[key];
        const prev = oldProps[key];
        if (next !== prev && key !== "value") {
          hostPatchProp(el, key, prev, next, namespace, parentComponent);
        }
      }
      if ("value" in newProps) {
        hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
      }
    }
  };
  const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
    const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
    let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
    if (fragmentSlotScopeIds) {
      slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
    }
    if (n1 == null) {
      hostInsert(fragmentStartAnchor, container, anchor);
      hostInsert(fragmentEndAnchor, container, anchor);
      mountChildren(
        // #10007
        // such fragment like `<></>` will be compiled into
        // a fragment which doesn't have a children.
        // In this case fallback to an empty array
        n2.children || [],
        container,
        fragmentEndAnchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
      // of renderSlot() with no valid children
      n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          container,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds
        );
        if (
          // #2080 if the stable fragment has a key, it's a <template v-for> that may
          //  get moved around. Make sure all root level vnodes inherit el.
          // #2134 or if it's a component root, it may also get moved around
          // as the component is being moved.
          n2.key != null || parentComponent && n2 === parentComponent.subTree
        ) {
          traverseStaticChildren(
            n1,
            n2,
            true
            /* shallow */
          );
        }
      } else {
        patchChildren(
          n1,
          n2,
          container,
          fragmentEndAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    }
  };
  const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    n2.slotScopeIds = slotScopeIds;
    if (n1 == null) {
      if (n2.shapeFlag & 512) {
        parentComponent.ctx.activate(
          n2,
          container,
          anchor,
          namespace,
          optimized
        );
      } else {
        mountComponent(
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          optimized
        );
      }
    } else {
      updateComponent(n1, n2, optimized);
    }
  };
  const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
    const instance = initialVNode.component = createComponentInstance(
      initialVNode,
      parentComponent,
      parentSuspense
    );
    if (isKeepAlive(initialVNode)) {
      instance.ctx.renderer = internals;
    }
    {
      setupComponent(instance, false, optimized);
    }
    if (instance.asyncDep) {
      parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized);
      if (!initialVNode.el) {
        const placeholder = instance.subTree = createVNode(Comment);
        processCommentNode(null, placeholder, container, anchor);
        initialVNode.placeholder = placeholder.el;
      }
    } else {
      setupRenderEffect(
        instance,
        initialVNode,
        container,
        anchor,
        parentSuspense,
        namespace,
        optimized
      );
    }
  };
  const updateComponent = (n1, n2, optimized) => {
    const instance = n2.component = n1.component;
    if (shouldUpdateComponent(n1, n2, optimized)) {
      if (instance.asyncDep && !instance.asyncResolved) {
        n2.el = n1.el;
        updateComponentPreRender(instance, n2, optimized);
        return;
      } else {
        instance.next = n2;
        instance.update();
      }
    } else {
      n2.el = n1.el;
      instance.vnode = n2;
    }
  };
  const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
    const componentUpdateFn = () => {
      if (!instance.isMounted) {
        let vnodeHook;
        const { el, props } = initialVNode;
        const { bm, m, parent, root, type } = instance;
        const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
        toggleRecurse(instance, false);
        if (bm) {
          invokeArrayFns(bm);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
          invokeVNodeHook(vnodeHook, parent, initialVNode);
        }
        toggleRecurse(instance, true);
        {
          if (root.ce && root.ce._hasShadowRoot()) {
            root.ce._injectChildStyle(
              type,
              instance.parent ? instance.parent.type : void 0
            );
          }
          const subTree = instance.subTree = renderComponentRoot(instance);
          patch(
            null,
            subTree,
            container,
            anchor,
            instance,
            parentSuspense,
            namespace
          );
          initialVNode.el = subTree.el;
        }
        if (m) {
          queuePostRenderEffect(m, parentSuspense);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
          const scopedInitialVNode = initialVNode;
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
            parentSuspense
          );
        }
        if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
          instance.a && queuePostRenderEffect(instance.a, parentSuspense);
        }
        instance.isMounted = true;
        initialVNode = container = anchor = null;
      } else {
        let { next, bu, u, parent, vnode } = instance;
        {
          const nonHydratedAsyncRoot = locateNonHydratedAsyncRoot(instance);
          if (nonHydratedAsyncRoot) {
            if (next) {
              next.el = vnode.el;
              updateComponentPreRender(instance, next, optimized);
            }
            nonHydratedAsyncRoot.asyncDep.then(() => {
              queuePostRenderEffect(() => {
                if (!instance.isUnmounted) update();
              }, parentSuspense);
            });
            return;
          }
        }
        let originNext = next;
        let vnodeHook;
        toggleRecurse(instance, false);
        if (next) {
          next.el = vnode.el;
          updateComponentPreRender(instance, next, optimized);
        } else {
          next = vnode;
        }
        if (bu) {
          invokeArrayFns(bu);
        }
        if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
          invokeVNodeHook(vnodeHook, parent, next, vnode);
        }
        toggleRecurse(instance, true);
        const nextTree = renderComponentRoot(instance);
        const prevTree = instance.subTree;
        instance.subTree = nextTree;
        patch(
          prevTree,
          nextTree,
          // parent may have changed if it's in a teleport
          hostParentNode(prevTree.el),
          // anchor may have changed if it's in a fragment
          getNextHostNode(prevTree),
          instance,
          parentSuspense,
          namespace
        );
        next.el = nextTree.el;
        if (originNext === null) {
          updateHOCHostEl(instance, nextTree.el);
        }
        if (u) {
          queuePostRenderEffect(u, parentSuspense);
        }
        if (vnodeHook = next.props && next.props.onVnodeUpdated) {
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent, next, vnode),
            parentSuspense
          );
        }
      }
    };
    instance.scope.on();
    const effect2 = instance.effect = new ReactiveEffect(componentUpdateFn);
    instance.scope.off();
    const update = instance.update = effect2.run.bind(effect2);
    const job = instance.job = effect2.runIfDirty.bind(effect2);
    job.i = instance;
    job.id = instance.uid;
    effect2.scheduler = () => queueJob(job);
    toggleRecurse(instance, true);
    update();
  };
  const updateComponentPreRender = (instance, nextVNode, optimized) => {
    nextVNode.component = instance;
    const prevProps = instance.vnode.props;
    instance.vnode = nextVNode;
    instance.next = null;
    updateProps(instance, nextVNode.props, prevProps, optimized);
    updateSlots(instance, nextVNode.children, optimized);
    pauseTracking();
    flushPreFlushCbs(instance);
    resetTracking();
  };
  const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
    const c1 = n1 && n1.children;
    const prevShapeFlag = n1 ? n1.shapeFlag : 0;
    const c2 = n2.children;
    const { patchFlag, shapeFlag } = n2;
    if (patchFlag > 0) {
      if (patchFlag & 128) {
        patchKeyedChildren(
          c1,
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      } else if (patchFlag & 256) {
        patchUnkeyedChildren(
          c1,
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      }
    }
    if (shapeFlag & 8) {
      if (prevShapeFlag & 16) {
        unmountChildren(c1, parentComponent, parentSuspense);
      }
      if (c2 !== c1) {
        hostSetElementText(container, c2);
      }
    } else {
      if (prevShapeFlag & 16) {
        if (shapeFlag & 16) {
          patchKeyedChildren(
            c1,
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          unmountChildren(c1, parentComponent, parentSuspense, true);
        }
      } else {
        if (prevShapeFlag & 8) {
          hostSetElementText(container, "");
        }
        if (shapeFlag & 16) {
          mountChildren(
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        }
      }
    }
  };
  const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    c1 = c1 || EMPTY_ARR;
    c2 = c2 || EMPTY_ARR;
    const oldLength = c1.length;
    const newLength = c2.length;
    const commonLength = Math.min(oldLength, newLength);
    let i;
    for (i = 0; i < commonLength; i++) {
      const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      patch(
        c1[i],
        nextChild,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
    if (oldLength > newLength) {
      unmountChildren(
        c1,
        parentComponent,
        parentSuspense,
        true,
        false,
        commonLength
      );
    } else {
      mountChildren(
        c2,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized,
        commonLength
      );
    }
  };
  const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let i = 0;
    const l2 = c2.length;
    let e1 = c1.length - 1;
    let e2 = l2 - 1;
    while (i <= e1 && i <= e2) {
      const n1 = c1[i];
      const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      if (isSameVNodeType(n1, n2)) {
        patch(
          n1,
          n2,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      i++;
    }
    while (i <= e1 && i <= e2) {
      const n1 = c1[e1];
      const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
      if (isSameVNodeType(n1, n2)) {
        patch(
          n1,
          n2,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      e1--;
      e2--;
    }
    if (i > e1) {
      if (i <= e2) {
        const nextPos = e2 + 1;
        const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
        while (i <= e2) {
          patch(
            null,
            c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]),
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          i++;
        }
      }
    } else if (i > e2) {
      while (i <= e1) {
        unmount(c1[i], parentComponent, parentSuspense, true);
        i++;
      }
    } else {
      const s1 = i;
      const s2 = i;
      const keyToNewIndexMap = /* @__PURE__ */ new Map();
      for (i = s2; i <= e2; i++) {
        const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        if (nextChild.key != null) {
          keyToNewIndexMap.set(nextChild.key, i);
        }
      }
      let j;
      let patched = 0;
      const toBePatched = e2 - s2 + 1;
      let moved = false;
      let maxNewIndexSoFar = 0;
      const newIndexToOldIndexMap = new Array(toBePatched);
      for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
      for (i = s1; i <= e1; i++) {
        const prevChild = c1[i];
        if (patched >= toBePatched) {
          unmount(prevChild, parentComponent, parentSuspense, true);
          continue;
        }
        let newIndex;
        if (prevChild.key != null) {
          newIndex = keyToNewIndexMap.get(prevChild.key);
        } else {
          for (j = s2; j <= e2; j++) {
            if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
              newIndex = j;
              break;
            }
          }
        }
        if (newIndex === void 0) {
          unmount(prevChild, parentComponent, parentSuspense, true);
        } else {
          newIndexToOldIndexMap[newIndex - s2] = i + 1;
          if (newIndex >= maxNewIndexSoFar) {
            maxNewIndexSoFar = newIndex;
          } else {
            moved = true;
          }
          patch(
            prevChild,
            c2[newIndex],
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          patched++;
        }
      }
      const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
      j = increasingNewIndexSequence.length - 1;
      for (i = toBePatched - 1; i >= 0; i--) {
        const nextIndex = s2 + i;
        const nextChild = c2[nextIndex];
        const anchorVNode = c2[nextIndex + 1];
        const anchor = nextIndex + 1 < l2 ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
        ) : parentAnchor;
        if (newIndexToOldIndexMap[i] === 0) {
          patch(
            null,
            nextChild,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (moved) {
          if (j < 0 || i !== increasingNewIndexSequence[j]) {
            move(nextChild, container, anchor, 2);
          } else {
            j--;
          }
        }
      }
    }
  };
  const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
    const { el, type, transition, children, shapeFlag } = vnode;
    if (shapeFlag & 6) {
      move(vnode.component.subTree, container, anchor, moveType);
      return;
    }
    if (shapeFlag & 128) {
      vnode.suspense.move(container, anchor, moveType);
      return;
    }
    if (shapeFlag & 64) {
      type.move(vnode, container, anchor, internals);
      return;
    }
    if (type === Fragment) {
      hostInsert(el, container, anchor);
      for (let i = 0; i < children.length; i++) {
        move(children[i], container, anchor, moveType);
      }
      hostInsert(vnode.anchor, container, anchor);
      return;
    }
    if (type === Static) {
      moveStaticNode(vnode, container, anchor);
      return;
    }
    const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
    if (needTransition2) {
      if (moveType === 0) {
        if (transition.persisted && !el[leaveCbKey]) {
          hostInsert(el, container, anchor);
        } else {
          transition.beforeEnter(el);
          hostInsert(el, container, anchor);
          queuePostRenderEffect(() => transition.enter(el), parentSuspense);
        }
      } else {
        const { leave, delayLeave, afterLeave } = transition;
        const remove22 = () => {
          if (vnode.ctx.isUnmounted) {
            hostRemove(el);
          } else {
            hostInsert(el, container, anchor);
          }
        };
        const performLeave = () => {
          const wasLeaving = el._isLeaving || !!el[leaveCbKey];
          if (el._isLeaving) {
            el[leaveCbKey](
              true
              /* cancelled */
            );
          }
          if (transition.persisted && !wasLeaving) {
            remove22();
          } else {
            leave(el, () => {
              remove22();
              afterLeave && afterLeave();
            });
          }
        };
        if (delayLeave) {
          delayLeave(el, remove22, performLeave);
        } else {
          performLeave();
        }
      }
    } else {
      hostInsert(el, container, anchor);
    }
  };
  const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
    const {
      type,
      props,
      ref: ref3,
      children,
      dynamicChildren,
      shapeFlag,
      patchFlag,
      dirs,
      cacheIndex,
      memo
    } = vnode;
    if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) {
      optimized = false;
    }
    if (ref3 != null) {
      pauseTracking();
      setRef(ref3, null, parentSuspense, vnode, true);
      resetTracking();
    }
    if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) {
      parentComponent.renderCache[cacheIndex] = void 0;
    }
    if (shapeFlag & 256) {
      parentComponent.ctx.deactivate(vnode);
      return;
    }
    const shouldInvokeDirs = shapeFlag & 1 && dirs;
    const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
    let vnodeHook;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
      invokeVNodeHook(vnodeHook, parentComponent, vnode);
    }
    if (shapeFlag & 6) {
      unmountComponent(vnode.component, parentSuspense, doRemove);
    } else {
      if (shapeFlag & 128) {
        vnode.suspense.unmount(parentSuspense, doRemove);
        return;
      }
      if (shouldInvokeDirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
      }
      if (shapeFlag & 64) {
        vnode.type.remove(
          vnode,
          parentComponent,
          parentSuspense,
          internals,
          doRemove
        );
      } else if (dynamicChildren && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
        unmountChildren(
          dynamicChildren,
          parentComponent,
          parentSuspense,
          false,
          true
        );
      } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
        unmountChildren(children, parentComponent, parentSuspense);
      }
      if (doRemove) {
        remove2(vnode);
      }
    }
    const shouldInvalidateMemo = memo != null && cacheIndex == null;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
        shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
        if (shouldInvalidateMemo) {
          vnode.el = null;
        }
      }, parentSuspense);
    }
  };
  const remove2 = (vnode) => {
    const { type, el, anchor, transition } = vnode;
    if (type === Fragment) {
      {
        removeFragment(el, anchor);
      }
      return;
    }
    if (type === Static) {
      removeStaticNode(vnode);
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
      return;
    }
    const performRemove = () => {
      hostRemove(el);
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
    };
    if (vnode.shapeFlag & 1 && transition && !transition.persisted) {
      const { leave, delayLeave } = transition;
      const performLeave = () => leave(el, performRemove);
      if (delayLeave) {
        delayLeave(vnode.el, performRemove, performLeave);
      } else {
        performLeave();
      }
    } else {
      performRemove();
    }
  };
  const removeFragment = (cur, end) => {
    let next;
    while (cur !== end) {
      next = hostNextSibling(cur);
      hostRemove(cur);
      cur = next;
    }
    hostRemove(end);
  };
  const unmountComponent = (instance, parentSuspense, doRemove) => {
    const { bum, scope, job, subTree, um, m, a } = instance;
    invalidateMount(m);
    invalidateMount(a);
    if (bum) {
      invokeArrayFns(bum);
    }
    scope.stop();
    if (job) {
      job.flags |= 8;
      unmount(subTree, instance, parentSuspense, doRemove);
    } else if (instance.vnode.el && subTree) {
      subTree.transition = instance.vnode.transition;
      unmount(subTree, instance, parentSuspense, doRemove);
    }
    if (um) {
      queuePostRenderEffect(um, parentSuspense);
    }
    queuePostRenderEffect(() => {
      instance.isUnmounted = true;
    }, parentSuspense);
  };
  const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start2 = 0) => {
    for (let i = start2; i < children.length; i++) {
      unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
    }
  };
  const getNextHostNode = (vnode) => {
    if (vnode.shapeFlag & 6) {
      return getNextHostNode(vnode.component.subTree);
    }
    if (vnode.shapeFlag & 128) {
      return vnode.suspense.next();
    }
    const el = hostNextSibling(vnode.anchor || vnode.el);
    const teleportEnd = el && el[TeleportEndKey];
    return teleportEnd ? hostNextSibling(teleportEnd) : el;
  };
  let isFlushing = false;
  const render = (vnode, container, namespace) => {
    let instance;
    if (vnode == null) {
      if (container._vnode) {
        unmount(container._vnode, null, null, true);
        instance = container._vnode.component;
      }
    } else {
      patch(
        container._vnode || null,
        vnode,
        container,
        null,
        null,
        null,
        namespace
      );
    }
    container._vnode = vnode;
    if (!isFlushing) {
      isFlushing = true;
      flushPreFlushCbs(instance);
      flushPostFlushCbs();
      isFlushing = false;
    }
  };
  const internals = {
    p: patch,
    um: unmount,
    m: move,
    r: remove2,
    mt: mountComponent,
    mc: mountChildren,
    pc: patchChildren,
    pbc: patchBlockChildren,
    n: getNextHostNode,
    o: options
  };
  let hydrate;
  return {
    render,
    hydrate,
    createApp: createAppAPI(render)
  };
}
function resolveChildrenNamespace({ type, props }, currentNamespace) {
  return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
}
function toggleRecurse({ effect: effect2, job }, allowed) {
  if (allowed) {
    effect2.flags |= 32;
    job.flags |= 4;
  } else {
    effect2.flags &= -33;
    job.flags &= -5;
  }
}
function needTransition(parentSuspense, transition) {
  return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
}
function traverseStaticChildren(n1, n2, shallow = false) {
  const ch1 = n1.children;
  const ch2 = n2.children;
  if (isArray(ch1) && isArray(ch2)) {
    for (let i = 0; i < ch1.length; i++) {
      const c1 = ch1[i];
      let c2 = ch2[i];
      if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
        if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
          c2 = ch2[i] = cloneIfMounted(ch2[i]);
          c2.el = c1.el;
        }
        if (!shallow && c2.patchFlag !== -2)
          traverseStaticChildren(c1, c2);
      }
      if (c2.type === Text) {
        if (c2.patchFlag === -1) {
          c2 = ch2[i] = cloneIfMounted(c2);
        }
        c2.el = c1.el;
      }
      if (c2.type === Comment && !c2.el) {
        c2.el = c1.el;
      }
    }
  }
}
function getSequence(arr) {
  const p2 = arr.slice();
  const result = [0];
  let i, j, u, v, c;
  const len = arr.length;
  for (i = 0; i < len; i++) {
    const arrI = arr[i];
    if (arrI !== 0) {
      j = result[result.length - 1];
      if (arr[j] < arrI) {
        p2[i] = j;
        result.push(i);
        continue;
      }
      u = 0;
      v = result.length - 1;
      while (u < v) {
        c = u + v >> 1;
        if (arr[result[c]] < arrI) {
          u = c + 1;
        } else {
          v = c;
        }
      }
      if (arrI < arr[result[u]]) {
        if (u > 0) {
          p2[i] = result[u - 1];
        }
        result[u] = i;
      }
    }
  }
  u = result.length;
  v = result[u - 1];
  while (u-- > 0) {
    result[u] = v;
    v = p2[v];
  }
  return result;
}
function locateNonHydratedAsyncRoot(instance) {
  const subComponent = instance.subTree.component;
  if (subComponent) {
    if (subComponent.asyncDep && !subComponent.asyncResolved) {
      return subComponent;
    } else {
      return locateNonHydratedAsyncRoot(subComponent);
    }
  }
}
function invalidateMount(hooks) {
  if (hooks) {
    for (let i = 0; i < hooks.length; i++)
      hooks[i].flags |= 8;
  }
}
function resolveAsyncComponentPlaceholder(anchorVnode) {
  if (anchorVnode.placeholder) {
    return anchorVnode.placeholder;
  }
  const instance = anchorVnode.component;
  if (instance) {
    return resolveAsyncComponentPlaceholder(instance.subTree);
  }
  return null;
}
const isSuspense = (type) => type.__isSuspense;
function queueEffectWithSuspense(fn, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray(fn)) {
      suspense.effects.push(...fn);
    } else {
      suspense.effects.push(fn);
    }
  } else {
    queuePostFlushCb(fn);
  }
}
const Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
const Text = /* @__PURE__ */ Symbol.for("v-txt");
const Comment = /* @__PURE__ */ Symbol.for("v-cmt");
const Static = /* @__PURE__ */ Symbol.for("v-stc");
const blockStack = [];
let currentBlock = null;
function openBlock(disableTracking = false) {
  blockStack.push(currentBlock = disableTracking ? null : []);
}
function closeBlock() {
  blockStack.pop();
  currentBlock = blockStack[blockStack.length - 1] || null;
}
let isBlockTreeEnabled = 1;
function setBlockTracking(value, inVOnce = false) {
  isBlockTreeEnabled += value;
  if (value < 0 && currentBlock && inVOnce) {
    currentBlock.hasOnce = true;
  }
}
function setupBlock(vnode) {
  vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
  closeBlock();
  if (isBlockTreeEnabled > 0 && currentBlock) {
    currentBlock.push(vnode);
  }
  return vnode;
}
function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
  return setupBlock(
    createBaseVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      shapeFlag,
      true
    )
  );
}
function createBlock(type, props, children, patchFlag, dynamicProps) {
  return setupBlock(
    createVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      true
    )
  );
}
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
function isSameVNodeType(n1, n2) {
  return n1.type === n2.type && n1.key === n2.key;
}
const normalizeKey = ({ key }) => key != null ? key : null;
const normalizeRef = ({
  ref: ref3,
  ref_key,
  ref_for
}) => {
  if (typeof ref3 === "number") {
    ref3 = "" + ref3;
  }
  return ref3 != null ? isString(ref3) || /* @__PURE__ */ isRef(ref3) || isFunction(ref3) ? { i: currentRenderingInstance, r: ref3, k: ref_key, f: !!ref_for } : ref3 : null;
};
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
  const vnode = {
    __v_isVNode: true,
    __v_skip: true,
    type,
    props,
    key: props && normalizeKey(props),
    ref: props && normalizeRef(props),
    scopeId: currentScopeId,
    slotScopeIds: null,
    children,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag,
    patchFlag,
    dynamicProps,
    dynamicChildren: null,
    appContext: null,
    ctx: currentRenderingInstance
  };
  if (needFullChildrenNormalization) {
    normalizeChildren(vnode, children);
    if (shapeFlag & 128) {
      type.normalize(vnode);
    }
  } else if (children) {
    vnode.shapeFlag |= isString(children) ? 8 : 16;
  }
  if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
  !isBlockNode && // has current parent block
  currentBlock && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  vnode.patchFlag !== 32) {
    currentBlock.push(vnode);
  }
  return vnode;
}
const createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
  if (!type || type === NULL_DYNAMIC_COMPONENT) {
    type = Comment;
  }
  if (isVNode(type)) {
    const cloned = cloneVNode(
      type,
      props,
      true
      /* mergeRef: true */
    );
    if (children) {
      normalizeChildren(cloned, children);
    }
    if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
      if (cloned.shapeFlag & 6) {
        currentBlock[currentBlock.indexOf(type)] = cloned;
      } else {
        currentBlock.push(cloned);
      }
    }
    cloned.patchFlag = -2;
    return cloned;
  }
  if (isClassComponent(type)) {
    type = type.__vccOpts;
  }
  if (props) {
    props = guardReactiveProps(props);
    let { class: klass, style } = props;
    if (klass && !isString(klass)) {
      props.class = normalizeClass(klass);
    }
    if (isObject(style)) {
      if (/* @__PURE__ */ isProxy(style) && !isArray(style)) {
        style = extend({}, style);
      }
      props.style = normalizeStyle(style);
    }
  }
  const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
  return createBaseVNode(
    type,
    props,
    children,
    patchFlag,
    dynamicProps,
    shapeFlag,
    isBlockNode,
    true
  );
}
function guardReactiveProps(props) {
  if (!props) return null;
  return /* @__PURE__ */ isProxy(props) || isInternalObject(props) ? extend({}, props) : props;
}
function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
  const { props, ref: ref3, patchFlag, children, transition } = vnode;
  const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
  const cloned = {
    __v_isVNode: true,
    __v_skip: true,
    type: vnode.type,
    props: mergedProps,
    key: mergedProps && normalizeKey(mergedProps),
    ref: extraProps && extraProps.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      mergeRef && ref3 ? isArray(ref3) ? ref3.concat(normalizeRef(extraProps)) : [ref3, normalizeRef(extraProps)] : normalizeRef(extraProps)
    ) : ref3,
    scopeId: vnode.scopeId,
    slotScopeIds: vnode.slotScopeIds,
    children,
    target: vnode.target,
    targetStart: vnode.targetStart,
    targetAnchor: vnode.targetAnchor,
    staticCount: vnode.staticCount,
    shapeFlag: vnode.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
    dynamicProps: vnode.dynamicProps,
    dynamicChildren: vnode.dynamicChildren,
    appContext: vnode.appContext,
    dirs: vnode.dirs,
    transition,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: vnode.component,
    suspense: vnode.suspense,
    ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
    ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
    placeholder: vnode.placeholder,
    el: vnode.el,
    anchor: vnode.anchor,
    ctx: vnode.ctx,
    ce: vnode.ce,
    cacheIndex: vnode.cacheIndex
  };
  if (transition && cloneTransition) {
    setTransitionHooks(
      cloned,
      transition.clone(cloned)
    );
  }
  return cloned;
}
function createTextVNode(text = " ", flag = 0) {
  return createVNode(Text, null, text, flag);
}
function createStaticVNode(content, numberOfNodes) {
  const vnode = createVNode(Static, null, content);
  vnode.staticCount = numberOfNodes;
  return vnode;
}
function createCommentVNode(text = "", asBlock = false) {
  return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
}
function normalizeVNode(child) {
  if (child == null || typeof child === "boolean") {
    return createVNode(Comment);
  } else if (isArray(child)) {
    return createVNode(
      Fragment,
      null,
      // #3666, avoid reference pollution when reusing vnode
      child.slice()
    );
  } else if (isVNode(child)) {
    return cloneIfMounted(child);
  } else {
    return createVNode(Text, null, String(child));
  }
}
function cloneIfMounted(child) {
  return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
}
function normalizeChildren(vnode, children) {
  let type = 0;
  const { shapeFlag } = vnode;
  if (children == null) {
    children = null;
  } else if (isArray(children)) {
    type = 16;
  } else if (typeof children === "object") {
    if (shapeFlag & (1 | 64)) {
      const slot = children.default;
      if (slot) {
        slot._c && (slot._d = false);
        normalizeChildren(vnode, slot());
        slot._c && (slot._d = true);
      }
      return;
    } else {
      type = 32;
      const slotFlag = children._;
      if (!slotFlag && !isInternalObject(children)) {
        children._ctx = currentRenderingInstance;
      } else if (slotFlag === 3 && currentRenderingInstance) {
        if (currentRenderingInstance.slots._ === 1) {
          children._ = 1;
        } else {
          children._ = 2;
          vnode.patchFlag |= 1024;
        }
      }
    }
  } else if (isFunction(children)) {
    if (shapeFlag & (1 | 64)) {
      normalizeChildren(vnode, { default: children });
      return;
    }
    children = { default: children, _ctx: currentRenderingInstance };
    type = 32;
  } else {
    children = String(children);
    if (shapeFlag & 64) {
      type = 16;
      children = [createTextVNode(children)];
    } else {
      type = 8;
    }
  }
  vnode.children = children;
  vnode.shapeFlag |= type;
}
function mergeProps(...args) {
  const ret = {};
  for (let i = 0; i < args.length; i++) {
    const toMerge = args[i];
    for (const key in toMerge) {
      if (key === "class") {
        if (ret.class !== toMerge.class) {
          ret.class = normalizeClass([ret.class, toMerge.class]);
        }
      } else if (key === "style") {
        ret.style = normalizeStyle([ret.style, toMerge.style]);
      } else if (isOn(key)) {
        const existing = ret[key];
        const incoming = toMerge[key];
        if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) {
          ret[key] = existing ? [].concat(existing, incoming) : incoming;
        } else if (incoming == null && existing == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !isModelListener(key)) {
          ret[key] = incoming;
        }
      } else if (key !== "") {
        ret[key] = toMerge[key];
      }
    }
  }
  return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
  callWithAsyncErrorHandling(hook, instance, 7, [
    vnode,
    prevVNode
  ]);
}
const emptyAppContext = createAppContext();
let uid = 0;
function createComponentInstance(vnode, parent, suspense) {
  const type = vnode.type;
  const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
  const instance = {
    uid: uid++,
    vnode,
    type,
    parent,
    appContext,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new EffectScope(
      true
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: parent ? parent.provides : Object.create(appContext.provides),
    ids: parent ? parent.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: normalizePropsOptions(type, appContext),
    emitsOptions: normalizeEmitsOptions(type, appContext),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: EMPTY_OBJ,
    // inheritAttrs
    inheritAttrs: type.inheritAttrs,
    // state
    ctx: EMPTY_OBJ,
    data: EMPTY_OBJ,
    props: EMPTY_OBJ,
    attrs: EMPTY_OBJ,
    slots: EMPTY_OBJ,
    refs: EMPTY_OBJ,
    setupState: EMPTY_OBJ,
    setupContext: null,
    // suspense related
    suspense,
    suspenseId: suspense ? suspense.pendingId : 0,
    asyncDep: null,
    asyncResolved: false,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: false,
    isUnmounted: false,
    isDeactivated: false,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  {
    instance.ctx = { _: instance };
  }
  instance.root = parent ? parent.root : instance;
  instance.emit = emit.bind(null, instance);
  if (vnode.ce) {
    vnode.ce(instance);
  }
  return instance;
}
let currentInstance = null;
const getCurrentInstance = () => currentInstance || currentRenderingInstance;
let internalSetCurrentInstance;
let setInSSRSetupState;
{
  const g = getGlobalThis();
  const registerGlobalSetter = (key, setter) => {
    let setters;
    if (!(setters = g[key])) setters = g[key] = [];
    setters.push(setter);
    return (v) => {
      if (setters.length > 1) setters.forEach((set) => set(v));
      else setters[0](v);
    };
  };
  internalSetCurrentInstance = registerGlobalSetter(
    `__VUE_INSTANCE_SETTERS__`,
    (v) => currentInstance = v
  );
  setInSSRSetupState = registerGlobalSetter(
    `__VUE_SSR_SETTERS__`,
    (v) => isInSSRComponentSetup = v
  );
}
const setCurrentInstance = (instance) => {
  const prev = currentInstance;
  internalSetCurrentInstance(instance);
  instance.scope.on();
  return () => {
    instance.scope.off();
    internalSetCurrentInstance(prev);
  };
};
const unsetCurrentInstance = () => {
  currentInstance && currentInstance.scope.off();
  internalSetCurrentInstance(null);
};
function isStatefulComponent(instance) {
  return instance.vnode.shapeFlag & 4;
}
let isInSSRComponentSetup = false;
function setupComponent(instance, isSSR = false, optimized = false) {
  isSSR && setInSSRSetupState(isSSR);
  const { props, children } = instance.vnode;
  const isStateful = isStatefulComponent(instance);
  initProps(instance, props, isStateful, isSSR);
  initSlots(instance, children, optimized || isSSR);
  const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
  isSSR && setInSSRSetupState(false);
  return setupResult;
}
function setupStatefulComponent(instance, isSSR) {
  const Component = instance.type;
  instance.accessCache = /* @__PURE__ */ Object.create(null);
  instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
  const { setup } = Component;
  if (setup) {
    pauseTracking();
    const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
    const reset = setCurrentInstance(instance);
    const setupResult = callWithErrorHandling(
      setup,
      instance,
      0,
      [
        instance.props,
        setupContext
      ]
    );
    const isAsyncSetup = isPromise(setupResult);
    resetTracking();
    reset();
    if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
      markAsyncBoundary(instance);
    }
    if (isAsyncSetup) {
      setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
      if (isSSR) {
        return setupResult.then((resolvedResult) => {
          setInSSRSetupState(true);
          try {
            handleSetupResult(instance, resolvedResult, isSSR);
          } finally {
            setInSSRSetupState(false);
          }
        }).catch((e) => {
          handleError(e, instance, 0);
        });
      } else {
        instance.asyncDep = setupResult;
      }
    } else {
      handleSetupResult(instance, setupResult);
    }
  } else {
    finishComponentSetup(instance);
  }
}
function handleSetupResult(instance, setupResult, isSSR) {
  if (isFunction(setupResult)) {
    if (instance.type.__ssrInlineRender) {
      instance.ssrRender = setupResult;
    } else {
      instance.render = setupResult;
    }
  } else if (isObject(setupResult)) {
    instance.setupState = proxyRefs(setupResult);
  } else ;
  finishComponentSetup(instance);
}
function finishComponentSetup(instance, isSSR, skipOptions) {
  const Component = instance.type;
  if (!instance.render) {
    instance.render = Component.render || NOOP;
  }
  {
    const reset = setCurrentInstance(instance);
    pauseTracking();
    try {
      applyOptions(instance);
    } finally {
      resetTracking();
      reset();
    }
  }
}
const attrsProxyHandlers = {
  get(target, key) {
    track(target, "get", "");
    return target[key];
  }
};
function createSetupContext(instance) {
  const expose = (exposed) => {
    instance.exposed = exposed || {};
  };
  {
    return {
      attrs: new Proxy(instance.attrs, attrsProxyHandlers),
      slots: instance.slots,
      emit: instance.emit,
      expose
    };
  }
}
function getComponentPublicInstance(instance) {
  if (instance.exposed) {
    return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
      get(target, key) {
        if (key in target) {
          return target[key];
        } else if (key in publicPropertiesMap) {
          return publicPropertiesMap[key](instance);
        }
      },
      has(target, key) {
        return key in target || key in publicPropertiesMap;
      }
    }));
  } else {
    return instance.proxy;
  }
}
const classifyRE = /(?:^|[-_])\w/g;
const classify = (str) => str.replace(classifyRE, (c) => c.toUpperCase()).replace(/[-_]/g, "");
function getComponentName(Component, includeInferred = true) {
  return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function formatComponentName(instance, Component, isRoot = false) {
  let name = getComponentName(Component);
  if (!name && Component.__file) {
    const match = Component.__file.match(/([^/\\]+)\.\w+$/);
    if (match) {
      name = match[1];
    }
  }
  if (!name && instance) {
    const inferFromRegistry = (registry) => {
      for (const key in registry) {
        if (registry[key] === Component) {
          return key;
        }
      }
    };
    name = inferFromRegistry(instance.components) || instance.parent && inferFromRegistry(
      instance.parent.type.components
    ) || inferFromRegistry(instance.appContext.components);
  }
  return name ? classify(name) : isRoot ? `App` : `Anonymous`;
}
function isClassComponent(value) {
  return isFunction(value) && "__vccOpts" in value;
}
const computed = (getterOrOptions, debugOptions) => {
  const c = /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
  return c;
};
function h(type, propsOrChildren, children) {
  try {
    setBlockTracking(-1);
    const l = arguments.length;
    if (l === 2) {
      if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
        if (isVNode(propsOrChildren)) {
          return createVNode(type, null, [propsOrChildren]);
        }
        return createVNode(type, propsOrChildren);
      } else {
        return createVNode(type, null, propsOrChildren);
      }
    } else {
      if (l > 3) {
        children = Array.prototype.slice.call(arguments, 2);
      } else if (l === 3 && isVNode(children)) {
        children = [children];
      }
      return createVNode(type, propsOrChildren, children);
    }
  } finally {
    setBlockTracking(1);
  }
}
const version = "3.5.43";
let policy = void 0;
const tt = typeof window !== "undefined" && window.trustedTypes;
if (tt) {
  try {
    policy = /* @__PURE__ */ tt.createPolicy("vue", {
      createHTML: (val) => val
    });
  } catch (e) {
  }
}
const unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
const svgNS = "http://www.w3.org/2000/svg";
const mathmlNS = "http://www.w3.org/1998/Math/MathML";
const doc = typeof document !== "undefined" ? document : null;
const templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
const nodeOps = {
  insert: (child, parent, anchor) => {
    parent.insertBefore(child, anchor || null);
  },
  remove: (child) => {
    const parent = child.parentNode;
    if (parent) {
      parent.removeChild(child);
    }
  },
  createElement: (tag, namespace, is, props) => {
    const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
    if (tag === "select" && props && props.multiple != null) {
      el.setAttribute("multiple", props.multiple);
    }
    return el;
  },
  createText: (text) => doc.createTextNode(text),
  createComment: (text) => doc.createComment(text),
  setText: (node, text) => {
    node.nodeValue = text;
  },
  setElementText: (el, text) => {
    el.textContent = text;
  },
  parentNode: (node) => node.parentNode,
  nextSibling: (node) => node.nextSibling,
  querySelector: (selector) => doc.querySelector(selector),
  setScopeId(el, id) {
    el.setAttribute(id, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(content, parent, anchor, namespace, start2, end) {
    const before = anchor ? anchor.previousSibling : parent.lastChild;
    if (start2 && (start2 === end || start2.nextSibling)) {
      while (true) {
        parent.insertBefore(start2.cloneNode(true), anchor);
        if (start2 === end || !(start2 = start2.nextSibling)) break;
      }
    } else {
      templateContainer.innerHTML = unsafeToTrustedHTML(
        namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content
      );
      const template = templateContainer.content;
      if (namespace === "svg" || namespace === "mathml") {
        const wrapper = template.firstChild;
        while (wrapper.firstChild) {
          template.appendChild(wrapper.firstChild);
        }
        template.removeChild(wrapper);
      }
      parent.insertBefore(template, anchor);
    }
    return [
      // first
      before ? before.nextSibling : parent.firstChild,
      // last
      anchor ? anchor.previousSibling : parent.lastChild
    ];
  }
};
const TRANSITION = "transition";
const ANIMATION = "animation";
const vtcKey = /* @__PURE__ */ Symbol("_vtc");
const DOMTransitionPropsValidators = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: true
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
};
const TransitionPropsValidators = /* @__PURE__ */ extend(
  {},
  BaseTransitionPropsValidators,
  DOMTransitionPropsValidators
);
const decorate$1 = (t) => {
  t.displayName = "Transition";
  t.props = TransitionPropsValidators;
  return t;
};
const Transition = /* @__PURE__ */ decorate$1(
  (props, { slots }) => h(BaseTransition, resolveTransitionProps(props), slots)
);
const callHook = (hook, args = []) => {
  if (isArray(hook)) {
    hook.forEach((h2) => h2(...args));
  } else if (hook) {
    hook(...args);
  }
};
const hasExplicitCallback = (hook) => {
  return hook ? isArray(hook) ? hook.some((h2) => h2.length > 1) : hook.length > 1 : false;
};
function resolveTransitionProps(rawProps) {
  const baseProps = {};
  for (const key in rawProps) {
    if (!(key in DOMTransitionPropsValidators)) {
      baseProps[key] = rawProps[key];
    }
  }
  if (rawProps.css === false) {
    return baseProps;
  }
  const {
    name = "v",
    type,
    duration,
    enterFromClass = `${name}-enter-from`,
    enterActiveClass = `${name}-enter-active`,
    enterToClass = `${name}-enter-to`,
    appearFromClass = enterFromClass,
    appearActiveClass = enterActiveClass,
    appearToClass = enterToClass,
    leaveFromClass = `${name}-leave-from`,
    leaveActiveClass = `${name}-leave-active`,
    leaveToClass = `${name}-leave-to`
  } = rawProps;
  const durations = normalizeDuration(duration);
  const enterDuration = durations && durations[0];
  const leaveDuration = durations && durations[1];
  const {
    onBeforeEnter,
    onEnter,
    onEnterCancelled,
    onLeave,
    onLeaveCancelled,
    onBeforeAppear = onBeforeEnter,
    onAppear = onEnter,
    onAppearCancelled = onEnterCancelled
  } = baseProps;
  const finishEnter = (el, isAppear, done, isCancelled) => {
    el._enterCancelled = isCancelled;
    removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
    removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
    done && done();
  };
  const finishLeave = (el, done) => {
    el._isLeaving = false;
    removeTransitionClass(el, leaveFromClass);
    removeTransitionClass(el, leaveToClass);
    removeTransitionClass(el, leaveActiveClass);
    done && done();
  };
  const makeEnterHook = (isAppear) => {
    return (el, done) => {
      const hook = isAppear ? onAppear : onEnter;
      const resolve2 = () => finishEnter(el, isAppear, done);
      callHook(hook, [el, resolve2]);
      nextFrame(() => {
        removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
        addTransitionClass(el, isAppear ? appearToClass : enterToClass);
        if (!hasExplicitCallback(hook)) {
          whenTransitionEnds(el, type, enterDuration, resolve2);
        }
      });
    };
  };
  return extend(baseProps, {
    onBeforeEnter(el) {
      callHook(onBeforeEnter, [el]);
      addTransitionClass(el, enterFromClass);
      addTransitionClass(el, enterActiveClass);
    },
    onBeforeAppear(el) {
      callHook(onBeforeAppear, [el]);
      addTransitionClass(el, appearFromClass);
      addTransitionClass(el, appearActiveClass);
    },
    onEnter: makeEnterHook(false),
    onAppear: makeEnterHook(true),
    onLeave(el, done) {
      el._isLeaving = true;
      const resolve2 = () => finishLeave(el, done);
      addTransitionClass(el, leaveFromClass);
      if (!el._enterCancelled) {
        forceReflow(el);
        addTransitionClass(el, leaveActiveClass);
      } else {
        addTransitionClass(el, leaveActiveClass);
        forceReflow(el);
      }
      nextFrame(() => {
        if (!el._isLeaving) {
          return;
        }
        removeTransitionClass(el, leaveFromClass);
        addTransitionClass(el, leaveToClass);
        if (!hasExplicitCallback(onLeave)) {
          whenTransitionEnds(el, type, leaveDuration, resolve2);
        }
      });
      callHook(onLeave, [el, resolve2]);
    },
    onEnterCancelled(el) {
      finishEnter(el, false, void 0, true);
      callHook(onEnterCancelled, [el]);
    },
    onAppearCancelled(el) {
      finishEnter(el, true, void 0, true);
      callHook(onAppearCancelled, [el]);
    },
    onLeaveCancelled(el) {
      finishLeave(el);
      callHook(onLeaveCancelled, [el]);
    }
  });
}
function normalizeDuration(duration) {
  if (duration == null) {
    return null;
  } else if (isObject(duration)) {
    return [NumberOf(duration.enter), NumberOf(duration.leave)];
  } else {
    const n = NumberOf(duration);
    return [n, n];
  }
}
function NumberOf(val) {
  const res = toNumber(val);
  return res;
}
function addTransitionClass(el, cls) {
  cls.split(/\s+/).forEach((c) => c && el.classList.add(c));
  (el[vtcKey] || (el[vtcKey] = /* @__PURE__ */ new Set())).add(cls);
}
function removeTransitionClass(el, cls) {
  cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
  const _vtc = el[vtcKey];
  if (_vtc) {
    _vtc.delete(cls);
    if (!_vtc.size) {
      el[vtcKey] = void 0;
    }
  }
}
function nextFrame(cb) {
  requestAnimationFrame(() => {
    requestAnimationFrame(cb);
  });
}
let endId = 0;
function whenTransitionEnds(el, expectedType, explicitTimeout, resolve2) {
  const id = el._endId = ++endId;
  const resolveIfNotStale = () => {
    if (id === el._endId) {
      resolve2();
    }
  };
  if (explicitTimeout != null) {
    return setTimeout(resolveIfNotStale, explicitTimeout);
  }
  const { type, timeout, propCount } = getTransitionInfo(el, expectedType);
  if (!type) {
    return resolve2();
  }
  const endEvent = type + "end";
  let ended = 0;
  const end = () => {
    el.removeEventListener(endEvent, onEnd);
    resolveIfNotStale();
  };
  const onEnd = (e) => {
    if (e.target === el && ++ended >= propCount) {
      end();
    }
  };
  setTimeout(() => {
    if (ended < propCount) {
      end();
    }
  }, timeout + 1);
  el.addEventListener(endEvent, onEnd);
}
function getTransitionInfo(el, expectedType) {
  const styles = window.getComputedStyle(el);
  const getStyleProperties = (key) => (styles[key] || "").split(", ");
  const transitionDelays = getStyleProperties(`${TRANSITION}Delay`);
  const transitionDurations = getStyleProperties(`${TRANSITION}Duration`);
  const transitionTimeout = getTimeout(transitionDelays, transitionDurations);
  const animationDelays = getStyleProperties(`${ANIMATION}Delay`);
  const animationDurations = getStyleProperties(`${ANIMATION}Duration`);
  const animationTimeout = getTimeout(animationDelays, animationDurations);
  let type = null;
  let timeout = 0;
  let propCount = 0;
  if (expectedType === TRANSITION) {
    if (transitionTimeout > 0) {
      type = TRANSITION;
      timeout = transitionTimeout;
      propCount = transitionDurations.length;
    }
  } else if (expectedType === ANIMATION) {
    if (animationTimeout > 0) {
      type = ANIMATION;
      timeout = animationTimeout;
      propCount = animationDurations.length;
    }
  } else {
    timeout = Math.max(transitionTimeout, animationTimeout);
    type = timeout > 0 ? transitionTimeout > animationTimeout ? TRANSITION : ANIMATION : null;
    propCount = type ? type === TRANSITION ? transitionDurations.length : animationDurations.length : 0;
  }
  const hasTransform = type === TRANSITION && /\b(?:transform|all)(?:,|$)/.test(
    getStyleProperties(`${TRANSITION}Property`).toString()
  );
  return {
    type,
    timeout,
    propCount,
    hasTransform
  };
}
function getTimeout(delays, durations) {
  while (delays.length < durations.length) {
    delays = delays.concat(delays);
  }
  return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
}
function toMs(s) {
  if (s === "auto") return 0;
  return Number(s.slice(0, -1).replace(",", ".")) * 1e3;
}
function forceReflow(el) {
  const targetDocument = el ? el.ownerDocument : document;
  return targetDocument.body.offsetHeight;
}
function patchClass(el, value, isSVG) {
  const transitionClasses = el[vtcKey];
  if (transitionClasses) {
    value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
  }
  if (value == null) {
    el.removeAttribute("class");
  } else if (isSVG) {
    el.setAttribute("class", value);
  } else {
    el.className = value;
  }
}
const vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
const vShowHidden = /* @__PURE__ */ Symbol("_vsh");
const vShow = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(el, { value }, { transition }) {
    el[vShowOriginalDisplay] = el.style.display === "none" ? "" : el.style.display;
    if (transition && value) {
      transition.beforeEnter(el);
    } else {
      setDisplay(el, value);
    }
  },
  mounted(el, { value }, { transition }) {
    if (transition && value) {
      transition.enter(el);
    }
  },
  updated(el, { value, oldValue }, { transition }) {
    if (!value === !oldValue) return;
    if (transition) {
      if (value) {
        transition.beforeEnter(el);
        setDisplay(el, true);
        transition.enter(el);
      } else {
        transition.leave(el, () => {
          setDisplay(el, false);
        });
      }
    } else {
      setDisplay(el, value);
    }
  },
  beforeUnmount(el, { value }) {
    setDisplay(el, value);
  }
};
function setDisplay(el, value) {
  el.style.display = value ? el[vShowOriginalDisplay] : "none";
  el[vShowHidden] = !value;
}
const CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
const displayRE = /(?:^|;)\s*display\s*:/;
function patchStyle(el, prev, next) {
  const style = el.style;
  const isCssString = isString(next);
  let hasControlledDisplay = false;
  if (next && !isCssString) {
    if (prev) {
      if (!isString(prev)) {
        for (const key in prev) {
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      } else {
        for (const prevStyle of prev.split(";")) {
          const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      }
    }
    for (const key in next) {
      if (key === "display") {
        hasControlledDisplay = true;
      }
      const value = next[key];
      if (value != null) {
        if (!shouldPreserveTextareaResizeStyle(
          el,
          key,
          !isString(prev) && prev ? prev[key] : void 0,
          value
        )) {
          setStyle(style, key, value);
        }
      } else {
        setStyle(style, key, "");
      }
    }
  } else {
    if (isCssString) {
      if (prev !== next) {
        const cssVarText = style[CSS_VAR_TEXT];
        if (cssVarText) {
          next += ";" + cssVarText;
        }
        style.cssText = next;
        hasControlledDisplay = displayRE.test(next);
      }
    } else if (prev) {
      el.removeAttribute("style");
    }
  }
  if (vShowOriginalDisplay in el) {
    el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
    if (el[vShowHidden]) {
      style.display = "none";
    }
  }
}
const importantRE = /\s*!important$/;
function setStyle(style, name, val) {
  if (isArray(val)) {
    val.forEach((v) => setStyle(style, name, v));
  } else {
    if (val == null) val = "";
    if (name.startsWith("--")) {
      if (importantRE.test(val)) {
        style.setProperty(name, val.replace(importantRE, ""), "important");
      } else {
        style.setProperty(name, val);
      }
    } else {
      const prefixed = autoPrefix(style, name);
      if (importantRE.test(val)) {
        style.setProperty(
          hyphenate(prefixed),
          val.replace(importantRE, ""),
          "important"
        );
      } else {
        style[prefixed] = val;
      }
    }
  }
}
const prefixes = ["Webkit", "Moz", "ms"];
const prefixCache = {};
function autoPrefix(style, rawName) {
  const cached = prefixCache[rawName];
  if (cached) {
    return cached;
  }
  let name = camelize(rawName);
  if (name !== "filter" && name in style) {
    return prefixCache[rawName] = name;
  }
  name = capitalize(name);
  for (let i = 0; i < prefixes.length; i++) {
    const prefixed = prefixes[i] + name;
    if (prefixed in style) {
      return prefixCache[rawName] = prefixed;
    }
  }
  return rawName;
}
function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
  return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
}
const xlinkNS = "http://www.w3.org/1999/xlink";
function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
  if (isSVG && key.startsWith("xlink:")) {
    if (value == null) {
      el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
    } else {
      el.setAttributeNS(xlinkNS, key, value);
    }
  } else {
    if (value == null || isBoolean && !includeBooleanAttr(value)) {
      el.removeAttribute(key);
    } else {
      el.setAttribute(
        key,
        isBoolean ? "" : isSymbol(value) ? String(value) : value
      );
    }
  }
}
function patchDOMProp(el, key, value, parentComponent, attrName) {
  if (key === "innerHTML" || key === "textContent") {
    if (value != null) {
      el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
    }
    return;
  }
  const tag = el.tagName;
  if (key === "value" && tag !== "PROGRESS" && // custom elements may use _value internally
  !tag.includes("-")) {
    const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
    const newValue = value == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      el.type === "checkbox" ? "on" : ""
    ) : String(value);
    if (oldValue !== newValue || !("_value" in el)) {
      el.value = newValue;
    }
    if (value == null) {
      el.removeAttribute(key);
    }
    el._value = value;
    return;
  }
  let needRemove = false;
  if (value === "" || value == null) {
    const type = typeof el[key];
    if (type === "boolean") {
      value = includeBooleanAttr(value);
    } else if (value == null && type === "string") {
      value = "";
      needRemove = true;
    } else if (type === "number") {
      value = 0;
      needRemove = true;
    }
  }
  try {
    el[key] = value;
  } catch (e) {
  }
  needRemove && el.removeAttribute(attrName || key);
}
function addEventListener(el, event, handler, options) {
  el.addEventListener(event, handler, options);
}
function removeEventListener(el, event, handler, options) {
  el.removeEventListener(event, handler, options);
}
const veiKey = /* @__PURE__ */ Symbol("_vei");
function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
  const invokers = el[veiKey] || (el[veiKey] = {});
  const existingInvoker = invokers[rawName];
  if (nextValue && existingInvoker) {
    existingInvoker.value = nextValue;
  } else {
    const [name, options] = parseName(rawName);
    if (nextValue) {
      const invoker = invokers[rawName] = createInvoker(
        nextValue,
        instance
      );
      addEventListener(el, name, invoker, options);
    } else if (existingInvoker) {
      removeEventListener(el, name, existingInvoker, options);
      invokers[rawName] = void 0;
    }
  }
}
const optionsModifierRE = /(Once|Passive|Capture)$/;
const optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
function parseName(name) {
  let options;
  let m;
  while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
    if (!options) options = {};
    name = name.slice(0, name.length - m[1].length);
    options[m[1].toLowerCase()] = true;
  }
  const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
  return [event, options];
}
let cachedNow = 0;
const p = /* @__PURE__ */ Promise.resolve();
const getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
function createInvoker(initialValue, instance) {
  const invoker = (e) => {
    if (!e._vts) {
      e._vts = Date.now();
    } else if (e._vts <= invoker.attached) {
      return;
    }
    const value = invoker.value;
    if (isArray(value)) {
      const originalStop = e.stopImmediatePropagation;
      e.stopImmediatePropagation = () => {
        originalStop.call(e);
        e._stopped = true;
      };
      const handlers = value.slice();
      const args = [e];
      for (let i = 0; i < handlers.length; i++) {
        if (e._stopped) {
          break;
        }
        const handler = handlers[i];
        if (handler) {
          callWithAsyncErrorHandling(
            handler,
            instance,
            5,
            args
          );
        }
      }
    } else {
      callWithAsyncErrorHandling(
        value,
        instance,
        5,
        [e]
      );
    }
  };
  invoker.value = initialValue;
  invoker.attached = getNow();
  return invoker;
}
const isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // lowercase letter
key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
const patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
  const isSVG = namespace === "svg";
  if (key === "class") {
    patchClass(el, nextValue, isSVG);
  } else if (key === "style") {
    patchStyle(el, prevValue, nextValue);
  } else if (isOn(key)) {
    if (!isModelListener(key)) {
      patchEvent(el, key, prevValue, nextValue, parentComponent);
    }
  } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
    patchDOMProp(el, key, nextValue);
    if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
      patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
    }
  } else if (
    // #11081 force set props for possible async custom element
    el._isVueCE && // #12408 check if it's declared prop or it's async custom element
    (shouldSetAsPropForVueCE(el, key) || // @ts-expect-error _def is private
    el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))
  ) {
    patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
  } else {
    if (key === "true-value") {
      el._trueValue = nextValue;
    } else if (key === "false-value") {
      el._falseValue = nextValue;
    }
    patchAttr(el, key, nextValue, isSVG);
  }
};
function shouldSetAsProp(el, key, value, isSVG) {
  if (isSVG) {
    if (key === "innerHTML" || key === "textContent") {
      return true;
    }
    if (key in el && isNativeOn(key) && isFunction(value)) {
      return true;
    }
    return false;
  }
  if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") {
    return false;
  }
  if (key === "sandbox" && el.tagName === "IFRAME") {
    return false;
  }
  if (key === "form") {
    return false;
  }
  if (key === "list" && el.tagName === "INPUT") {
    return false;
  }
  if (key === "type" && el.tagName === "TEXTAREA") {
    return false;
  }
  if (key === "width" || key === "height") {
    const tag = el.tagName;
    if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
      return false;
    }
  }
  if (isNativeOn(key) && isString(value)) {
    return false;
  }
  return key in el;
}
function shouldSetAsPropForVueCE(el, key) {
  const props = (
    // @ts-expect-error _def is private
    el._def.props
  );
  if (!props) {
    return false;
  }
  const camelKey = camelize(key);
  return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
}
const positionMap = /* @__PURE__ */ new WeakMap();
const newPositionMap = /* @__PURE__ */ new WeakMap();
const moveCbKey = /* @__PURE__ */ Symbol("_moveCb");
const enterCbKey = /* @__PURE__ */ Symbol("_enterCb");
const decorate = (t) => {
  delete t.props.mode;
  return t;
};
const TransitionGroupImpl = /* @__PURE__ */ decorate({
  name: "TransitionGroup",
  props: /* @__PURE__ */ extend({}, TransitionPropsValidators, {
    tag: String,
    moveClass: String
  }),
  setup(props, { slots }) {
    const instance = getCurrentInstance();
    const state2 = useTransitionState();
    let prevChildren;
    let children;
    onUpdated(() => {
      if (!prevChildren.length) {
        return;
      }
      const moveClass = props.moveClass || `${props.name || "v"}-move`;
      if (!hasCSSTransform(
        prevChildren[0].el,
        instance.vnode.el,
        moveClass
      )) {
        prevChildren = [];
        return;
      }
      prevChildren.forEach(callPendingCbs);
      prevChildren.forEach(recordPosition);
      const movedChildren = prevChildren.filter(applyTranslation);
      forceReflow(instance.vnode.el);
      movedChildren.forEach((c) => {
        const el = c.el;
        const style = el.style;
        addTransitionClass(el, moveClass);
        style.transform = style.webkitTransform = style.transitionDuration = "";
        const cb = el[moveCbKey] = (e) => {
          if (e && e.target !== el) {
            return;
          }
          if (!e || e.propertyName.endsWith("transform")) {
            el.removeEventListener("transitionend", cb);
            el[moveCbKey] = null;
            removeTransitionClass(el, moveClass);
          }
        };
        el.addEventListener("transitionend", cb);
      });
      prevChildren = [];
    });
    return () => {
      const rawProps = /* @__PURE__ */ toRaw(props);
      const cssTransitionProps = resolveTransitionProps(rawProps);
      let tag = rawProps.tag || Fragment;
      prevChildren = [];
      if (children) {
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          if (child.el && child.el instanceof Element && // Hidden v-show nodes have no previous layout box to animate from.
          !child.el[vShowHidden]) {
            prevChildren.push(child);
            setTransitionHooks(
              child,
              resolveTransitionHooks(
                child,
                cssTransitionProps,
                state2,
                instance
              )
            );
            positionMap.set(child, getPosition(child.el));
          }
        }
      }
      children = slots.default ? getTransitionRawChildren(slots.default()) : [];
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        if (child.key != null) {
          setTransitionHooks(
            child,
            resolveTransitionHooks(child, cssTransitionProps, state2, instance)
          );
        }
      }
      return createVNode(tag, null, children);
    };
  }
});
const TransitionGroup = TransitionGroupImpl;
function callPendingCbs(c) {
  const el = c.el;
  if (el[moveCbKey]) {
    el[moveCbKey]();
  }
  if (el[enterCbKey]) {
    el[enterCbKey]();
  }
}
function recordPosition(c) {
  newPositionMap.set(c, getPosition(c.el));
}
function applyTranslation(c) {
  const oldPos = positionMap.get(c);
  const newPos = newPositionMap.get(c);
  const dx = oldPos.left - newPos.left;
  const dy = oldPos.top - newPos.top;
  if (dx || dy) {
    const el = c.el;
    const s = el.style;
    const rect = el.getBoundingClientRect();
    let scaleX = 1;
    let scaleY = 1;
    if (el.offsetWidth) scaleX = rect.width / el.offsetWidth;
    if (el.offsetHeight) scaleY = rect.height / el.offsetHeight;
    if (!Number.isFinite(scaleX) || scaleX === 0) scaleX = 1;
    if (!Number.isFinite(scaleY) || scaleY === 0) scaleY = 1;
    if (Math.abs(scaleX - 1) < 0.01) scaleX = 1;
    if (Math.abs(scaleY - 1) < 0.01) scaleY = 1;
    s.transform = s.webkitTransform = `translate(${dx / scaleX}px,${dy / scaleY}px)`;
    s.transitionDuration = "0s";
    return c;
  }
}
function getPosition(el) {
  const rect = el.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top
  };
}
function hasCSSTransform(el, root, moveClass) {
  const clone = el.cloneNode();
  const _vtc = el[vtcKey];
  if (_vtc) {
    _vtc.forEach((cls) => {
      cls.split(/\s+/).forEach((c) => c && clone.classList.remove(c));
    });
  }
  moveClass.split(/\s+/).forEach((c) => c && clone.classList.add(c));
  clone.style.display = "none";
  const container = root.nodeType === 1 ? root : root.parentNode;
  container.appendChild(clone);
  const { hasTransform } = getTransitionInfo(clone);
  container.removeChild(clone);
  return hasTransform;
}
const getModelAssigner = (vnode) => {
  const fn = vnode.props["onUpdate:modelValue"] || false;
  return isArray(fn) ? (value) => invokeArrayFns(fn, value) : fn;
};
function onCompositionStart(e) {
  e.target.composing = true;
}
function onCompositionEnd(e) {
  const target = e.target;
  if (target.composing) {
    target.composing = false;
    target.dispatchEvent(new Event("input"));
  }
}
const assignKey = /* @__PURE__ */ Symbol("_assign");
const initialValueKey = /* @__PURE__ */ Symbol("_initialValue");
function castValue(value, trim, number) {
  if (trim) value = value.trim();
  if (number) value = looseToNumber(value);
  return value;
}
const vModelText = {
  created(el, { modifiers: { lazy, trim, number } }, vnode) {
    if (el.parentNode) {
      if (el.type === "text") {
        el[initialValueKey] = el.defaultValue.replace(/[\r\n]/g, "");
      } else if (el.type === "textarea") {
        el[initialValueKey] = el.defaultValue.replace(/\r\n?/g, "\n");
      }
    }
    el[assignKey] = getModelAssigner(vnode);
    const castToNumber = number || vnode.props && vnode.props.type === "number";
    addEventListener(el, lazy ? "change" : "input", (e) => {
      if (e.target.composing) return;
      el[assignKey](castValue(el.value, trim, castToNumber));
    });
    if (trim || castToNumber) {
      addEventListener(el, "change", () => {
        el.value = castValue(el.value, trim, castToNumber);
      });
    }
    if (!lazy) {
      addEventListener(el, "compositionstart", onCompositionStart);
      addEventListener(el, "compositionend", onCompositionEnd);
      addEventListener(el, "change", onCompositionEnd);
    }
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(el, { value, modifiers: { trim, number } }) {
    const newValue = value == null ? "" : value;
    const initialValue = el[initialValueKey];
    delete el[initialValueKey];
    if (initialValue !== void 0 && (el.type === "text" || el.type === "textarea") && el.value !== initialValue) {
      el[assignKey](castValue(el.value, trim, number));
    } else {
      el.value = newValue;
    }
  },
  beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    if (el.composing) return;
    const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
    const newValue = value == null ? "" : value;
    if (elValue === newValue) {
      return;
    }
    const rootNode = el.getRootNode();
    if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
      if (lazy && value === oldValue) {
        return;
      }
      if (trim && el.value.trim() === newValue) {
        return;
      }
    }
    el.value = newValue;
  }
};
const vModelCheckbox = {
  // #4096 array checkboxes need to be deep traversed
  deep: true,
  created(el, _, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    addEventListener(el, "change", () => {
      const modelValue = el._modelValue;
      const elementValue = getValue(el);
      const checked = el.checked;
      const assign = el[assignKey];
      if (isArray(modelValue)) {
        const index = looseIndexOf(modelValue, elementValue);
        const found = index !== -1;
        if (checked && !found) {
          assign(modelValue.concat(elementValue));
        } else if (!checked && found) {
          const filtered = [...modelValue];
          filtered.splice(index, 1);
          assign(filtered);
        }
      } else if (isSet(modelValue)) {
        const cloned = new Set(modelValue);
        if (checked) {
          cloned.add(elementValue);
        } else {
          cloned.delete(elementValue);
        }
        assign(cloned);
      } else {
        assign(getCheckboxValue(el, checked));
      }
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: setChecked,
  beforeUpdate(el, binding, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    setChecked(el, binding, vnode);
  }
};
function setChecked(el, { value, oldValue }, vnode) {
  el._modelValue = value;
  let checked;
  if (isArray(value)) {
    checked = looseIndexOf(value, vnode.props.value) > -1;
  } else if (isSet(value)) {
    checked = value.has(vnode.props.value);
  } else {
    if (value === oldValue) return;
    checked = looseEqual(value, getCheckboxValue(el, true));
  }
  if (el.checked !== checked) {
    el.checked = checked;
  }
}
const vModelSelect = {
  // <select multiple> value need to be deep traversed
  deep: true,
  created(el, { value, modifiers: { number } }, vnode) {
    el._modelValue = value;
    addEventListener(el, "change", () => {
      const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map(
        (o) => number ? looseToNumber(getValue(o)) : getValue(o)
      );
      const multiple = el.multiple;
      const assignedValue = multiple ? isSet(el._modelValue) ? new Set(selectedVal) : selectedVal : selectedVal[0];
      const pending = el._pendingValue = [
        multiple,
        multiple ? isArray(assignedValue) ? selectedVal.slice() : selectedVal : assignedValue
      ];
      try {
        el[assignKey](assignedValue);
      } finally {
        nextTick(() => {
          if (el._pendingValue === pending) {
            el._pendingValue = void 0;
          }
        });
      }
    });
    el[assignKey] = getModelAssigner(vnode);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(el, { value }) {
    setSelected(el, value);
  },
  beforeUpdate(el, { value }, vnode) {
    el._modelValue = value;
    el[assignKey] = getModelAssigner(vnode);
  },
  updated(el, { value }) {
    const pending = el._pendingValue;
    el._pendingValue = void 0;
    if (!pending || pending[0] !== el.multiple || !isSameSelectValue(value, pending[1], pending[0])) {
      setSelected(el, value);
    }
  }
};
function isSameSelectValue(value, assignedValue, multiple) {
  if (!multiple) return looseEqual(value, assignedValue);
  if (isArray(value)) return looseEqual(value, assignedValue);
  if (isSet(value)) {
    if (value.size !== assignedValue.length) return false;
    for (const item of assignedValue) {
      if (!value.has(item)) return false;
    }
    return true;
  }
  return false;
}
function setSelected(el, value) {
  const isMultiple = el.multiple;
  const isArrayValue = isArray(value);
  if (isMultiple && !isArrayValue && !isSet(value)) {
    return;
  }
  for (let i = 0, l = el.options.length; i < l; i++) {
    const option = el.options[i];
    const optionValue = getValue(option);
    if (isMultiple) {
      if (isArrayValue) {
        const optionType = typeof optionValue;
        if (optionType === "string" || optionType === "number") {
          option.selected = value.some((v) => String(v) === String(optionValue));
        } else {
          option.selected = looseIndexOf(value, optionValue) > -1;
        }
      } else {
        option.selected = value.has(optionValue);
      }
    } else if (looseEqual(getValue(option), value)) {
      if (el.selectedIndex !== i) el.selectedIndex = i;
      return;
    }
  }
  if (!isMultiple && el.selectedIndex !== -1) {
    el.selectedIndex = -1;
  }
}
function getValue(el) {
  return "_value" in el ? el._value : el.value;
}
function getCheckboxValue(el, checked) {
  const key = checked ? "_trueValue" : "_falseValue";
  return key in el ? el[key] : checked;
}
const systemModifiers = ["ctrl", "shift", "alt", "meta"];
const modifierGuards = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
};
const withModifiers = (fn, modifiers) => {
  if (!fn) return fn;
  const cache = fn._withMods || (fn._withMods = {});
  const cacheKey = modifiers.join(".");
  return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
    for (let i = 0; i < modifiers.length; i++) {
      const guard = modifierGuards[modifiers[i]];
      if (guard && guard(event, modifiers)) return;
    }
    return fn(event, ...args);
  }));
};
const keyNames = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
};
const withKeys = (fn, modifiers) => {
  const cache = fn._withKeys || (fn._withKeys = {});
  const cacheKey = modifiers.join(".");
  return cache[cacheKey] || (cache[cacheKey] = ((event) => {
    if (!("key" in event)) {
      return;
    }
    const eventKey = hyphenate(event.key);
    if (modifiers.some(
      (k) => k === eventKey || keyNames[k] === eventKey
    )) {
      return fn(event);
    }
  }));
};
const rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
let renderer;
function ensureRenderer() {
  return renderer || (renderer = createRenderer(rendererOptions));
}
const createApp = ((...args) => {
  const app = ensureRenderer().createApp(...args);
  const { mount } = app;
  app.mount = (containerOrSelector) => {
    const container = normalizeContainer(containerOrSelector);
    if (!container) return;
    const component = app._component;
    if (!isFunction(component) && !component.render && !component.template) {
      component.template = container.innerHTML;
    }
    if (container.nodeType === 1) {
      container.textContent = "";
    }
    const proxy = mount(container, false, resolveRootNamespace(container));
    if (container instanceof Element) {
      container.removeAttribute("v-cloak");
      container.setAttribute("data-v-app", "");
    }
    return proxy;
  };
  return app;
});
function resolveRootNamespace(container) {
  if (container instanceof SVGElement) {
    return "svg";
  }
  if (typeof MathMLElement === "function" && container instanceof MathMLElement) {
    return "mathml";
  }
}
function normalizeContainer(container) {
  if (isString(container)) {
    const res = document.querySelector(container);
    return res;
  }
  return container;
}
const isTextTarget = (el) => {
  if (!el) return false;
  const tag = el.tagName;
  if (tag === "TEXTAREA") return true;
  if (tag === "INPUT") {
    const type = (el.type || "text").toLowerCase();
    return !["checkbox", "radio", "range", "button", "submit", "color", "file"].includes(type);
  }
  return el.isContentEditable;
};
let installed = false;
function installTypingGuard() {
  if (installed) return;
  installed = true;
  const report = () => {
    try {
      window.crackedClient.hotkeys.setTyping(document.hasFocus() && isTextTarget(document.activeElement));
    } catch {
    }
  };
  document.addEventListener("focusin", report);
  document.addEventListener("focusout", () => setTimeout(report, 0));
  window.addEventListener("blur", () => {
    try {
      window.crackedClient.hotkeys.setTyping(false);
    } catch {
    }
  });
  window.addEventListener("focus", report);
}
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
const isEmptyString = (value) => value === "";
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
const Icon = ({
  name,
  iconNode,
  absoluteStrokeWidth,
  "absolute-stroke-width": absoluteStrokeWidthKebabCase,
  strokeWidth,
  "stroke-width": strokeWidthKebabCase,
  size = defaultAttributes.width,
  color = defaultAttributes.stroke,
  ...props
}, { slots }) => {
  return h(
    "svg",
    {
      ...defaultAttributes,
      ...props,
      width: size,
      height: size,
      stroke: color,
      "stroke-width": isEmptyString(absoluteStrokeWidth) || isEmptyString(absoluteStrokeWidthKebabCase) || absoluteStrokeWidth === true || absoluteStrokeWidthKebabCase === true ? Number(strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"]) * 24 / Number(size) : strokeWidth || strokeWidthKebabCase || defaultAttributes["stroke-width"],
      class: mergeClasses(
        "lucide",
        props.class,
        ...name ? [`lucide-${toKebabCase(toPascalCase(name))}-icon`, `lucide-${toKebabCase(name)}`] : ["lucide-icon"]
      ),
      ...!slots.default && !hasA11yProp(props) && { "aria-hidden": "true" }
    },
    [...iconNode.map((child) => h(...child)), ...slots.default ? [slots.default()] : []]
  );
};
const createLucideIcon = (iconName, iconNode) => (props, { slots, attrs }) => h(
  Icon,
  {
    ...attrs,
    ...props,
    iconNode,
    name: iconName
  },
  slots
);
const ArrowLeft = createLucideIcon("arrow-left", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
const Check = createLucideIcon("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const ChevronDown = createLucideIcon("chevron-down", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
const ChevronUp = createLucideIcon("chevron-up", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
const Clock = createLucideIcon("clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
]);
const Crown = createLucideIcon("crown", [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
]);
const EyeOff = createLucideIcon("eye-off", [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
]);
const Eye = createLucideIcon("eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const Gift = createLucideIcon("gift", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  ["path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8", key: "1sqzm4" }],
  [
    "path",
    { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5", key: "kc0143" }
  ],
  ["rect", { x: "3", y: "7", width: "18", height: "4", rx: "1", key: "1hberx" }]
]);
const GripVertical = createLucideIcon("grip-vertical", [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
]);
const HeadphoneOff = createLucideIcon("headphone-off", [
  ["path", { d: "M21 14h-1.343", key: "1jdnxi" }],
  ["path", { d: "M9.128 3.47A9 9 0 0 1 21 12v3.343", key: "6kipu2" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3", key: "9x50f4" }],
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364",
      key: "1bkxnm"
    }
  ]
]);
const LoaderCircle = createLucideIcon("loader-circle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const Lock = createLucideIcon("lock", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
const Mail = createLucideIcon("mail", [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
]);
const MapPin = createLucideIcon("map-pin", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
]);
const MessageCircle = createLucideIcon("message-circle", [
  [
    "path",
    {
      d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
      key: "1sd12s"
    }
  ]
]);
const MessageSquare = createLucideIcon("message-square", [
  [
    "path",
    {
      d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
      key: "18887p"
    }
  ]
]);
const MicOff = createLucideIcon("mic-off", [
  ["path", { d: "M12 19v3", key: "npa21l" }],
  ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33", key: "1gzdoj" }],
  ["path", { d: "M16.95 16.95A7 7 0 0 1 5 12v-2", key: "cqa7eg" }],
  ["path", { d: "M18.89 13.23A7 7 0 0 0 19 12v-2", key: "16hl24" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12", key: "r2i35w" }]
]);
const Mic = createLucideIcon("mic", [
  ["path", { d: "M12 19v3", key: "npa21l" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
]);
const Palette = createLucideIcon("palette", [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
]);
const Radio = createLucideIcon("radio", [
  ["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478", key: "1fwjs5" }],
  ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134", key: "ehdyv1" }],
  ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134", key: "1q22gi" }],
  ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478", key: "r2q7qm" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
]);
const RefreshCw = createLucideIcon("refresh-cw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
const RotateCcw = createLucideIcon("rotate-ccw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
const ScrollText = createLucideIcon("scroll-text", [
  ["path", { d: "M15 12h-5", key: "r7krc0" }],
  ["path", { d: "M15 8h-5", key: "1khuty" }],
  ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
  [
    "path",
    {
      d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
      key: "1ph1d7"
    }
  ]
]);
const Search = createLucideIcon("search", [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
]);
const Send = createLucideIcon("send", [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
]);
const ShieldCheck = createLucideIcon("shield-check", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Shield = createLucideIcon("shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
]);
const Smile = createLucideIcon("smile", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
  ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
  ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
]);
const Trophy = createLucideIcon("trophy", [
  ["path", { d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978", key: "1n3hpd" }],
  ["path", { d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978", key: "rfe1zi" }],
  ["path", { d: "M18 9h1.5a1 1 0 0 0 0-5H18", key: "7xy6bh" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
  ["path", { d: "M6 9H4.5a1 1 0 0 1 0-5H6", key: "tex48p" }]
]);
const UserMinus = createLucideIcon("user-minus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
]);
const FavStar = createLucideIcon("star", [
  ["path", { d: "M12 2.5l2.94 5.95 6.56.96-4.75 4.63 1.12 6.54L12 17.49l-5.87 3.09 1.12-6.54L2.5 9.41l6.56-.96z", key: "fav" }]
]);
const QmSliders = createLucideIcon("sliders", [
  ["path", { d: "M3 6h10M19 6h2M3 12h2M11 12h10M3 18h8M17 18h4", key: "a" }],
  ["circle", { cx: "16", cy: "6", r: "2.5", key: "b" }],
  ["circle", { cx: "8", cy: "12", r: "2.5", key: "c" }],
  ["circle", { cx: "14", cy: "18", r: "2.5", key: "d" }]
]);
const UserPlus = createLucideIcon("user-plus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
]);
const Users = createLucideIcon("users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
]);
const X = createLucideIcon("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const Zap = createLucideIcon("zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]);
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const state$5 = /* @__PURE__ */ reactive({ auth: { status: "signed-out" }, loaded: false });
let started$5 = false;
function useAuthState() {
  if (!started$5) {
    started$5 = true;
    void window.crackedClient.auth.state().then((s) => {
      state$5.auth = s;
      state$5.loaded = true;
    });
    window.crackedClient.auth.onChange((s) => {
      state$5.auth = s;
    });
  }
  return state$5;
}
const state$4 = /* @__PURE__ */ reactive({
  connection: "disconnected",
  self: { online: false },
  allies: { allies: [], group: [], groupId: 0, clan: null },
  server: { online: false }
});
let started$4 = false;
function useLive() {
  if (!started$4) {
    started$4 = true;
    void window.crackedClient.live.snapshot().then((snap) => {
      state$4.connection = snap.connection;
      state$4.self = snap.self;
      state$4.allies = snap.allies;
      state$4.server = snap.server || { online: false };
    });
    window.crackedClient.live.onConnection((c) => {
      state$4.connection = c;
    });
    window.crackedClient.live.onSelf((s) => {
      state$4.self = s;
    });
    window.crackedClient.live.onServer((sv) => {
      state$4.server = sv || { online: false };
    });
    window.crackedClient.live.onAllies((a) => {
      state$4.allies = { allies: a.allies || [], group: a.group || [], groupId: a.groupId || 0, clan: a.clan ?? null };
    });
  }
  return state$4;
}
function prettyDino(cls) {
  return (cls || "").replace(/^BP_/, "").replace(/_C$/, "").replace(/([a-z])([A-Z])/g, "$1 $2") || "Unknown";
}
const DEFAULT_BACKEND_URL = "https://api.dinoden.gg";
const DEFAULT_SITE_URL = "https://dinoden.gg";
const VITAL_STEP = 34;
const DEFAULT_SETTINGS = {
  backendUrl: DEFAULT_BACKEND_URL,
  siteUrl: DEFAULT_SITE_URL,
  general: {
    launchOnStartup: false,
    startMinimized: false,
    closeToTray: true,
    rainAuto: false,
    shareGroupStats: true,
    autoPrime: false,
    questAutoClaim: false,
    autoFreeze: false,
    autoFreezeMax: null
  },
  voice: {
    autoConnect: true,
    mode: "ptt",
    pttKey: { type: "key", code: 58, label: "Caps Lock" },
    pttReleaseDelayMs: 150,
    vadThreshold: 0.12,
    micId: "default",
    outputId: "default",
    outputGain: 1,
    pttSounds: true
  },
  overlay: {
    enabled: true,
    showMinimap: true,
    showVoice: true,
    showVitals: true,
    showServer: true,
    vitals: { health: true, stamina: true, hunger: true, thirst: true, growth: true },
    vitalLabels: true,
    colors: {},
    sizes: {},
    showAllies: true,
    showGroup: true,
    showChat: true,
    showNotifications: true,
    notificationSeconds: 8,
    chatLines: 40,
    minimapSize: 230,
    minimapRangeMeters: 1200,
    minimapRotate: false,
    otherServers: true,
    showPrime: true,
    showGroupStats: true,
    showWallet: true,
    showRain: true,
    minimapShape: "round",
    minimapNames: true,
    opacity: 0.92,
    scale: 1,
    placements: {
      minimap: { corner: "top-right", x: 24, y: 24 },
      voice: { corner: "bottom-left", x: 24, y: 24 },
      // Vitals stack bottom-right by default (health on top); each one is draggable on its own.
      "vital-health": { corner: "bottom-right", x: 24, y: 24 + 4 * VITAL_STEP },
      "vital-stamina": { corner: "bottom-right", x: 24, y: 24 + 3 * VITAL_STEP },
      "vital-hunger": { corner: "bottom-right", x: 24, y: 24 + 2 * VITAL_STEP },
      "vital-thirst": { corner: "bottom-right", x: 24, y: 24 + VITAL_STEP },
      "vital-growth": { corner: "bottom-right", x: 24, y: 24 },
      server: { corner: "top-left", x: 24, y: 24 },
      wallet: { corner: "top-left", x: 392, y: 24 },
      // Below the default minimap (230 px + label bar).
      notifications: { corner: "top-right", x: 24, y: 320 },
      tracker: { corner: "top-left", x: 24, y: 64 },
      prime: { corner: "top-left", x: 24, y: 340 },
      group: { corner: "bottom-left", x: 24, y: 290 },
      chat: { corner: "bottom-left", x: 24, y: 90 }
    }
  },
  tracker: {
    enabled: true,
    questIds: [],
    trackAll: true,
    achievementIds: [],
    show: { daily: true, weekly: true, permanent: true, achievements: true },
    sort: "manual",
    showCompleted: true,
    compact: false,
    maxVisible: 5
  },
  hotkeys: {
    toggleOverlay: { type: "key", code: 3655, label: "Home" },
    toggleMinimap: { type: "key", code: 67, label: "F9" },
    toggleMap: { type: "key", code: 50, label: "M" },
    quickActions: { type: "key", code: 66, label: "F8" },
    inventory: { type: "key", code: 65, label: "F7" },
    crates: { type: "key", code: 59, label: "F1" },
    catchRain: { type: "key", code: 21, label: "Y" },
    quests: { type: "key", code: 64, label: "F6" },
    social: { type: "key", code: 63, label: "F5" },
    accept: { type: "key", code: 61, label: "F3" },
    decline: { type: "key", code: 62, label: "F4" },
    toggleMute: null,
    toggleDeafen: null,
    editOverlay: { type: "key", code: 3666, label: "Insert" }
  }
};
const state$3 = /* @__PURE__ */ reactive({ ready: false, s: structuredClone(DEFAULT_SETTINGS) });
let lastSynced = "";
let saveTimer = null;
let started$3 = false;
function applyRemote(s) {
  lastSynced = JSON.stringify(s);
  state$3.s = s;
}
function flush() {
  saveTimer = null;
  if (!state$3.ready) return;
  const json = JSON.stringify(state$3.s);
  if (json === lastSynced) return;
  lastSynced = json;
  void window.crackedClient.settings.set(JSON.parse(json));
}
function start() {
  if (started$3) return;
  started$3 = true;
  void window.crackedClient.settings.get().then((s) => {
    applyRemote(s);
    state$3.ready = true;
  });
  window.crackedClient.settings.onChange((s) => {
    if (saveTimer && JSON.stringify(state$3.s) !== lastSynced) {
      lastSynced = JSON.stringify(s);
      return;
    }
    applyRemote(s);
  });
  watch(() => state$3.s, () => {
    if (!state$3.ready) return;
    if (JSON.stringify(state$3.s) === lastSynced) return;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 120);
  }, { deep: true });
}
function useSettings() {
  start();
  return state$3;
}
const MAP_CFG = {
  min_X: -607,
  max_X: 509,
  min_Y: -505,
  max_Y: 607,
  scale: 2.5
};
const MINIMAP_IMAGE_PATH = "/images/tdd_gateway_minimap.webp";
const MINIMAP_TILES_PATH = "/images/minimap-tiles";
const MINIMAP_TILES_DEFAULT = { size: 7800, tile: 512, cols: 16 };
const REF_W = (MAP_CFG.max_Y - MAP_CFG.min_Y) * MAP_CFG.scale;
const REF_H = (MAP_CFG.max_X - MAP_CFG.min_X) * MAP_CFG.scale;
function worldToImage(posX, posY) {
  const kmX = posY / 1e3;
  const kmY = posX / 1e3;
  const natX = (kmY - MAP_CFG.min_Y) * MAP_CFG.scale;
  const natY = (kmX - MAP_CFG.min_X) * MAP_CFG.scale;
  const u = natX / REF_W;
  const v = natY / REF_H;
  return { u, v };
}
/** Own map of the user with its place in the coordinates of worldToImage: u, v, w, h. */
let mmOwn = null;
const mmOwnUsers = /* @__PURE__ */ new Set();
function mmOwnPlace(m) {
  if (!m) return null;
  const a = worldToImage(m.x, m.y), b = worldToImage(m.x + m.width, m.y + m.height);
  return { ...m, u: a.u, v: a.v, w: b.u - a.u, h: b.v - a.v };
}
window.crackedClient?.mods?.onMap?.((m) => {
  mmOwn = mmOwnPlace(m);
  for (const f of mmOwnUsers) f();
});
function pixelsPerMeter(imageSize) {
  const pxPerUnit = imageSize / REF_W * MAP_CFG.scale;
  return pxPerUnit / 10;
}
function yawToScreenAngle(yawDeg) {
  const yaw = yawDeg * Math.PI / 180;
  const east = Math.cos(yaw);
  const north = -Math.sin(yaw);
  return Math.atan2(east, north);
}
const RETRY_BASE_MS = 3e3;
const RETRY_MAX_MS = 6e4;
const RETRY_MAX_EXP = 5;
const RELEASED = /* @__PURE__ */ Symbol("ddReleased");
function imageReady(el) {
  return !!el && el.complete && el.naturalWidth > 0;
}
function loadImageWithRetry(url) {
  const el = new Image();
  let attempt = 0;
  let timer = null;
  const start2 = () => {
    if (el[RELEASED]) return;
    el.src = attempt === 0 ? url : `${url}${url.includes("?") ? "&" : "?"}r=${attempt}-${Date.now()}`;
  };
  el.addEventListener("error", () => {
    if (el[RELEASED] || el.getAttribute("src") === "") return;
    attempt++;
    const delay = Math.min(RETRY_MAX_MS, RETRY_BASE_MS * 2 ** Math.min(attempt - 1, RETRY_MAX_EXP));
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      start2();
    }, delay);
  });
  start2();
  return el;
}
async function loadTilesManifest(tilesPath) {
  try {
    const bytes = await window.crackedClient.siteFetch(`${tilesPath}/manifest.json`);
    const m = JSON.parse(new TextDecoder().decode(bytes));
    return typeof m?.size === "number" && typeof m?.tile === "number" && typeof m?.cols === "number" ? m : null;
  } catch {
    return null;
  }
}
function releaseImage(el) {
  el[RELEASED] = true;
  el.src = "";
}
function getSharedImage(url) {
  const w = window;
  const cache = w.__ddMinimapImgs || (w.__ddMinimapImgs = /* @__PURE__ */ new Map());
  let el = cache.get(url);
  if (!el) {
    el = loadImageWithRetry(url);
    cache.set(url, el);
  }
  return el;
}
const CLIENT_STATIC_PREFIX = "/uploads/static";
function staticAssetUrl(backendUrl, publicPath) {
  if (/^https?:\/\//i.test(publicPath)) return publicPath;
  const base = backendUrl.replace(/\/+$/, "");
  const p2 = publicPath.startsWith("/") ? publicPath : `/${publicPath}`;
  if (p2.startsWith("/uploads/")) return `${base}${p2}`;
  return `${base}${CLIENT_STATIC_PREFIX}${p2}`;
}
function assetUrl(publicPath) {
  return staticAssetUrl(useSettings().s.backendUrl, publicPath);
}
const GROUP_COLOR = "#7cc4f2";
/** Soft light around a member of the player's group. */
const MATE_ICONS = {
  health: ["M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"],
  stamina: ["M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"],
  growth: ["M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3", "M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4", "M5 21h14"],
  hunger: ["M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23", "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"],
  thirst: ["M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z", "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"]
};
const MATE_COLORS = { health: "#e5604f", stamina: "#84c46c", growth: "#c4b5fd", hunger: "#e6a551", thirst: "#5cb0ea" };
const matePaths = {};
function mateIcon(ctx, key, x, y, size) {
  const paths = matePaths[key] ||= MATE_ICONS[key].map((d) => new Path2D(d));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.lineWidth = 2.6;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.strokeStyle = ctx.fillStyle = MATE_COLORS[key];
  for (const p of paths) {
    if (key === "health" || key === "stamina") ctx.fill(p);
    ctx.stroke(p);
  }
  ctx.restore();
}
/** Stats of a member above the name; `bottom` is the top of the name. Small: only the two bars. Below: under the marker, from `bottom` down. */
function drawMateStats(ctx, s, bottom, small, below = false) {
  const bars = ["health", "stamina"].filter((k) => s[k] != null), nums = small ? [] : ["growth", "hunger", "thirst"].filter((k) => s[k] != null);
  if (!bars.length && !nums.length) return;
  const bh = small ? 3 : 5, step = small ? 5 : 10, cell = 37, pad = small ? 2 : 4, w = small ? 40 : Math.max(nums.length * cell, 80), h = bars.length * step + (nums.length ? 12 : 0) - (small ? 2 : 0);
  let y = below ? bottom + pad : bottom - h - pad;
  ctx.save();
  ctx.fillStyle = "rgba(11, 9, 18, 0.92)";
  ctx.beginPath();
  ctx.roundRect(-w / 2 - pad, y - pad, w + pad * 2, h + pad * 2, small ? 2 : 4);
  ctx.fill();
  for (const k of bars) {
    const x = -w / 2 + (small ? 0 : 13), len = w / 2 - x;
    if (!small) mateIcon(ctx, k, -w / 2, y - 0.5, 9);
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.fillRect(x, y + (small ? 0 : 1.5), len, bh);
    ctx.fillStyle = s[k] <= 20 ? "#ff4d4d" : MATE_COLORS[k];
    ctx.fillRect(x, y + (small ? 0 : 1.5), len * s[k] / 100, bh);
    y += step;
  }
  ctx.font = "700 10px Rajdhani, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  nums.forEach((k, i) => {
    const x = -nums.length * cell / 2 + i * cell;
    mateIcon(ctx, k, x, y + 1, 10);
    ctx.fillStyle = k !== "growth" && s[k] <= 20 ? "#ff7b7b" : "#fff";
    ctx.fillText(s[k] + "%", x + 12.5, y + 6.5);
  });
  ctx.restore();
}
function groupGlow(ctx, radius) {
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  g.addColorStop(0, "rgba(190, 228, 255, 1)");
  g.addColorStop(0.35, "rgba(120, 200, 255, 0.9)");
  g.addColorStop(0.65, "rgba(60, 150, 255, 0.5)");
  g.addColorStop(1, "rgba(40, 120, 255, 0)");
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
}
const TILE_CACHE_MAX = 64;
const MM_TELEPORT_UNITS = 3e4;
const MM_IV_MIN = 40;
const MM_IV_MAX = 4e3;
const MM_MAX_SPEED = 6;
const MM_EXTRAP = 1.6;
const MM_CORRECT_MS = 380;
const MM_TURN_MS = 110;
const MM_EPS_UNITS = 3;
const MM_PRESCALE_MAX = 4096;
function mmAngleDiff(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}
function mmTrack() {
  return { vx: 0, vy: 0, ex: 0, ey: 0, ta0: 0, stamp: void 0, sx: 0, sy: 0, ta: 0, fx: 0, fy: 0, fa: 0, px: 0, py: 0, pa: 0, t0: 0, T: 1e3, x: 0, y: 0, a: 0, lf: 0, last: 0, iv: 1e3, init: false };
}
function mmSnap(tr, x, y, a, now) {
  tr.sx = tr.fx = tr.px = tr.x = x;
  tr.sy = tr.fy = tr.py = tr.y = y;
  tr.ta = tr.fa = tr.pa = tr.a = a;
  tr.t0 = tr.ta0 = tr.last = tr.lf = now;
}
/** `stamp`: when the message came in, if known: the same place in a new message means standing still. */
function mmPush(tr, x, y, a, now, stamp) {
  if (!tr.init) {
    mmSnap(tr, x, y, a, now);
    tr.vx = tr.vy = tr.ex = tr.ey = 0;
    tr.stamp = stamp;
    tr.init = true;
    return;
  }
  const same = Math.abs(x - tr.sx) + Math.abs(y - tr.sy) < 1, news = stamp !== void 0 && stamp !== tr.stamp;
  tr.stamp = stamp;
  // Nothing new about the movement: let it go on.
  if (same && !news && Math.abs(mmAngleDiff(tr.ta, a)) < 1e-3) return;
  if (Math.hypot(x - tr.x, y - tr.y) > MM_TELEPORT_UNITS) {
    mmSnap(tr, x, y, a, now);
    tr.vx = tr.vy = tr.ex = tr.ey = 0;
    return;
  }
  mmGlide(tr, now);
  tr.fa = tr.pa;
  tr.ta = a;
  tr.ta0 = now;
  // Only the view was turned.
  if (same && !news) return;
  const dt = now - tr.last;
  tr.last = now;
  if (dt < 4 * tr.iv && dt < 6e3) tr.iv = Math.min(MM_IV_MAX, Math.max(MM_IV_MIN, tr.iv * 0.75 + dt * 0.25));
  // Messages come a little early or late: the usual pause gives a steadier speed than the last one.
  const span = Math.max(MM_IV_MIN, dt > 2 * tr.iv || dt < tr.iv / 3 ? dt : (dt + tr.iv) / 2);
  const vx = same || dt > 6e3 ? 0 : (x - tr.sx) / span, vy = same || dt > 6e3 ? 0 : (y - tr.sy) / span;
  // Same direction as before: evened out. Turned, started or stopped: at once.
  const v = Math.hypot(vx, vy), w = Math.hypot(tr.vx, tr.vy), k = v && w && (vx * tr.vx + vy * tr.vy) / (v * w) > 0.9 && v > w * 0.6 && v < w * 1.7 ? 0.6 : 1;
  tr.vx += (vx - tr.vx) * k;
  tr.vy += (vy - tr.vy) * k;
  tr.sx = x;
  tr.sy = y;
  tr.t0 = now;
  const lead = mmLead(tr, 0);
  tr.ex = tr.px - x - tr.vx * lead;
  tr.ey = tr.py - y - tr.vy * lead;
}
/** How far ahead of the last message, in ms: as long as the next one is not late. Then back to the last known place: the player has stopped. */
function mmLead(tr, age) {
  const top = Math.min(tr.iv, MM_LEAD_MAX), late = age - 1.5 * top;
  return Math.min(age + MM_SOFT_MS, top + MM_SOFT_MS) * (late > 0 ? Math.max(0, 1 - late / Math.max(300, top)) : 1);
}
function mmGlide(tr, now) {
  const age = Math.max(0, now - tr.t0), lead = mmLead(tr, age), off = Math.exp(-age / Math.min(350, Math.max(60, tr.iv * 0.35)));
  tr.px = tr.sx + tr.vx * lead + tr.ex * off;
  tr.py = tr.sy + tr.vy * lead + tr.ey * off;
  // Turns at once, then slows down until about the next message: no stop and go.
  const turn = 1 - Math.min(1, Math.max(0, now - tr.ta0) / Math.max(120, Math.min(tr.iv * 1.05, MM_TURN_MAX)));
  tr.pa = tr.fa + mmAngleDiff(tr.fa, tr.ta) * (1 - turn * turn);
}
function mmStep(tr, now) {
  if (!tr.init) return false;
  mmGlide(tr, now);
  // Rounds off the change of speed between two glides.
  const f = 1 - Math.exp(-Math.min(200, Math.max(0, now - tr.lf)) / MM_SOFT_MS);
  tr.lf = now;
  const mx = (tr.px - tr.x) * f, my = (tr.py - tr.y) * f, da = mmAngleDiff(tr.a, tr.pa) * f;
  tr.x += mx;
  tr.y += my;
  tr.a += da;
  return Math.abs(mx) + Math.abs(my) > MM_EPS_UNITS || Math.abs(da) > 1e-4;
}
const MM_TURN_MAX = 1400;
const MM_LEAD_MAX = 2500;
const MM_SOFT_MS = 70;
const MM_FRAME_MS = 25;
/** Least time between two drawings. */
const MM_SLOW_MS = 30;
/** True when the marker is visibly away from where it was drawn: `eps` in world units, about a seventh of a pixel. */
function mmShifted(tr, eps) {
  return tr.init && !(Math.abs(tr.x - tr.dx) + Math.abs(tr.y - tr.dy) < eps && !mmTurned(tr, 2e-3));
}
function mmTurned(tr, by) {
  return tr.init && !(Math.abs(mmAngleDiff(tr.da, tr.a)) < by);
}
function mmDrawn(tr) {
  tr.dx = tr.x;
  tr.dy = tr.y;
  tr.da = tr.a;
}
/** How the mouse turns the view, learned by itself: the server's direction of every message against the steps of the mouse in between. Nothing learned yet or a controller: the arrow follows the server as before. */
function mmMouse() {
  const LAGS = 21, LAG_MS = 50, KEEP = 60, CAP = 0.6, OLD_MS = 1700, wrap = (d) => mmAngleDiff(0, d % (Math.PI * 2)), cost = (v) => Math.min(CAP, Math.abs(wrap(v)));
  // The usual speed to begin with. A speed that works is kept: worked out again from every message it wanders, and the map with it.
  let k = 0.00223, lag = 5, on = true, rest = null, frozen = 0, parked = false, heard = 0, other = 0, x = null, a = 0, at = -1e9, last = null, saved = "", doubt = [], judged = null, base = null, loose = 0;
  const hist = [], pairs = [], recent = [], sure = [];
  try {
    const s = JSON.parse(localStorage.getItem("cc:mouse-turn-5") || "null");
    if (s && Math.abs(s.k) > 5e-5 && Math.abs(s.k) < 0.03 && s.lag >= 0 && s.lag < LAGS) ({ k, lag } = s), on = true;
  } catch {
  }
  /** Steps (1) or angle (2) at a time. */
  const back = (t, i) => {
    let n = hist.length - 1;
    if (n < 0) return i === 1 ? x ?? 0 : a;
    while (n > 0 && hist[n][0] > t) n--;
    const p = hist[n], q = hist[n + 1];
    return !q || t <= p[0] ? p[i] : p[i] + (q[i] - p[i]) * (t - p[0]) / (q[0] - p[0]);
  };
  const keep = () => {
    const s = JSON.stringify({ k: +k.toPrecision(4), lag });
    if (s !== saved) try {
      localStorage.setItem("cc:mouse-turn-5", saved = s);
    } catch {
    }
  };
  /** From one rest of the mouse to a later one: how late the server is does not matter there, so only this may change a speed that works. */
  const settle = (yaw) => {
    const dx = rest ? x - rest.x : 0;
    if (rest && Math.abs(dx * k) < 0.35) return;
    if (rest && Math.abs(dx * k) < 2.6 && yaw !== rest.yaw) {
      sure.push((dx * k + wrap(yaw - rest.yaw - dx * k)) / dx);
      if (sure.length > 9) sure.shift();
      const mid = [...sure].sort((p, q) => p - q)[sure.length >> 1];
      if (sure.length >= 5 && sure.filter((v) => Math.abs(v / mid - 1) < 0.025).length >= Math.max(5, sure.length * 0.7) && Math.abs(mid / k - 1) > 0.004) k = mid, keep();
    }
    rest = { x, yaw };
  };
  const learn = () => {
    // A speed that was right before needs less proof than a new one.
    const big = pairs.filter((p) => Math.abs(p.dy) > 0.14).length;
    if (big < (k ? 4 : 8)) return;
    let all = 0, best = [1e9, 0, 0];
    for (const p of pairs) all += cost(p.dy) * p.w;
    const look = (from, to, by, sign, step) => {
      for (let q = from; q < to; q *= by) for (let l = 0; l < LAGS; l += step) {
        let s = 0;
        for (const p of pairs) s += cost(p.dy - sign * q * p.dx[l]) * p.w;
        if (s < best[0]) best = [s, sign * q, l];
      }
    };
    // Known: only how late the server is. Otherwise all speeds, both ways.
    if (k) look(Math.abs(k), Math.abs(k) * 1.001, 1.01, Math.sign(k), 1);
    if (!on && (!k || best[0] > all * 0.5 && big >= 12)) {
      best = [1e9, 0, 0];
      for (const sign of [1, -1]) look(1e-4, 0.02, 1.04, sign, 2);
      if (k && best[0] > all * 0.35) return;
    }
    // The speed was changed in the options: now and then all of them are tried, and one that fits far better twice in a row is taken.
    if (on && pairs.length >= 20 && ++heard % 6 === 0) {
      const kept = best, some = pairs.splice(0, pairs.length - 20);
      let few = 0, mine = 0, q = 0;
      for (const p of pairs) few += cost(p.dy) * p.w, mine += cost(p.dy - k * p.dx[lag]) * p.w;
      let fits = false;
      if (mine > few * 0.5) {
        best = [1e9, 0, 0];
        for (const sign of [1, -1]) look(1e-4, 0.02, 1.04, sign, 2);
        q = best[1];
        fits = best[0] < few * 0.35 && best[0] < mine * 0.5;
      }
      if (fits && other && Math.abs(q / other - 1) < 0.06) {
        // Exactly: the mouse alone turns the map, a small mistake adds up.
        look(Math.abs(q) * 0.96, Math.abs(q) * 1.04, 1.002, Math.sign(q), 1);
        k = best[1];
        lag = best[2];
        other = 0;
        sure.length = recent.length = 0;
        rest = null;
        return keep();
      }
      other = fits ? q : 0;
      pairs.unshift(...some);
      best = kept;
    }
    if (best[0] > all * 0.5) return;
    const was = on;
    if (!on) k = best[1];
    lag = on ? lag + Math.sign(best[2] - lag) : best[2];
    on = true;
    keep();
    if (!was) console.log(`[Minimap] the arrow follows the mouse: ${(k * 180 / Math.PI).toFixed(3)} degrees a step, server ${lag * LAG_MS} ms behind`);
  };
  return {
    /** Batch from the main process: [time, steps that turned the view so far]. True when the arrow has something to do. */
    steps(l, now) {
      for (const [t, turn] of l) {
        if (x === null) x = turn;
        if (turn === x) continue;
        const local = t - performance.timeOrigin, when = Math.max(hist.length ? hist[hist.length - 1][0] : 0, Math.abs(local - now) < 200 ? Math.min(local, now) : now);
        if (!hist.length || when - hist[hist.length - 1][0] > 30) hist.push([when - 1, x, a]);
        if (on && !parked) a += k * (turn - x), at = now;
        x = turn;
        hist.push([when, x, a]);
      }
      while (hist.length > 2 && hist[1][0] < now - 5e3) hist.shift();
      return on && now - at < 50;
    },
    /** The mouse was not read for a while (another window, a menu, a new life): the view may be anywhere. */
    fresh(now) {
      loose = now;
    },
    busy: (now) => now - at < 120,
    /** Turned so far, a blink ago: the steps come in small heaps, their times do not. */
    angle: (now) => now === void 0 || now - at > 60 ? a : back(now - 7, 2),
    state: () => ({ on, k, lag, pairs: pairs.length }),
    /** A direction from the server: what is left of it without the turning of the mouse. */
    told(yaw, stamp, now) {
      // The same message is handed over again whenever anything else changes: it says nothing about now.
      if (base !== null && stamp !== void 0 && stamp === last?.stamp) return base;
      // The same direction to the last digit although the mouse went on: the server has stopped sending new ones. That is no news.
      if (on && base !== null && last && yaw === last.yaw && (parked || Math.abs((x ?? 0) - last.dx[0]) * Math.abs(k) > 0.05)) {
        last.stamp = stamp;
        // For long: not the server, the player looks around without turning.
        if (++frozen > 12) parked = true, base = wrap(yaw - a);
        return base;
      }
      if (parked) parked = false, base = null;
      frozen = 0;
      const dx = [];
      for (let i = 0; i < LAGS; i++) dx.push(back(now - i * LAG_MS, 1));
      const w = last, dt = w ? now - w.now : 0, calm = Math.max(...dx) - Math.min(...dx) < 25, gap = !w || loose > w.now - 1500 || dt > 6e3;
      last = { stamp, now, yaw, dx, calm };
      if (!gap && dt > 250 && dt < 3500) {
        const p = { dy: wrap(yaw - w.yaw), dx: dx.map((v, i) => v - w.dx[i]), w: calm && w.calm ? 3 : 1 };
        if (Math.abs(p.dy) > 0.06 || Math.abs(p.dx[lag]) > 40) {
          pairs.push(p);
          if (pairs.length > KEEP) pairs.shift();
          learn();
        }
      }
      const told = wrap(yaw - back(now - lag * LAG_MS, 2));
      if (base === null || gap) {
        rest = null;
        judged = { yaw, a };
        // The view did not turn while the mouse was not read (menus, another window), and a silent server says nothing: what is shown stays, unless the next messages agree on something else.
        if (base === null) return doubt = [], base = told;
      }
      // The server repeats directions of up to a second and a half ago: of all the times it can be from, the one that agrees with what is shown.
      let near = 9, low = 1e9, high = -1e9;
      for (let d = 0; d <= OLD_MS; d += 10) {
        const q = back(now - d, 2), r = mmAngleDiff(base, wrap(yaw - q));
        if (Math.abs(r) < Math.abs(near)) near = r;
        if (q < low) low = q;
        if (q > high) high = q;
      }
      const still = high - low < 0.05 && now - loose > OLD_MS, off = mmAngleDiff(base, told);
      if (on && still) settle(yaw);
      if (!gap && (still || Math.abs(near) > 0.1)) {
        // Here it can be told whether the mouse still turns the view: a controller, or looking around without turning, says no.
        const turned = a - judged.a, moved = wrap(yaw - judged.yaw);
        if (k && Math.abs(turned) > 0.12) {
          recent.push([cost(still ? off : near), Math.max(cost(moved), cost(turned))]);
          if (recent.length > 16) recent.shift();
          const sum = (i) => recent.reduce((s, r) => s + r[i], 0);
          if (on && recent.length >= 15 && sum(0) > sum(1) * 0.95) on = false, rest = null, recent.length = 0, pairs.length = 0, sure.length = 0;
        }
        judged = { yaw, a };
      }
      // Mouse at rest for long: whatever turns the view, a controller perhaps, only the server knows it.
      const quiet = now - Math.max(loose, at, hist.length ? hist[hist.length - 1][0] : -1e9) > 4e3;
      if (!on || quiet) return doubt = [], base = told;
      const wide = high - low;
      if (Math.abs(near) < 0.3) {
        // Fits: the mouse alone turns the map. Put right only while it rests, or when the difference has grown.
        if (wide < 0.6) doubt = [];
        if (still) base += near * 0.5;
        else if (Math.abs(near) > 0.05) base += (near - Math.sign(near) * 0.05) * 0.5;
      } else {
        // Does not fit: an old message, unless another one of the last ones means the same direction, or none of them fits.
        const one = { now, wide, mid: wrap(yaw - (low + high) / 2) }, apart = (p) => Math.abs(mmAngleDiff(p.mid, one.mid)) - (p.wide + wide) / 2;
        doubt = doubt.filter((p) => now - p.now < 6e4);
        const same = doubt.find((p) => now - p.now > 900 && Math.min(p.wide, wide) < 0.8 && apart(p) < 0.15);
        doubt.push(one);
        if (same || doubt.length > 2 && wide < 0.3) base = same && same.wide < wide ? same.mid : one.mid, doubt = [];
      }
      return base = wrap(base);
    }
  };
}
/** The own place carried on with what the player does: the keys and the view say where to, the server has said how fast. Its messages (a second apart, more than half a second old) only put it right. */
function mmWalk() {
  const LAG = 600, hist = [], speed = [0, 0, 0, 0], good = [0, 0, 0, 0];
  let mask = 0, vx = 0, vy = 0, ux = 0, uy = 0, X = 0, Y = 0, UX = 0, UY = 0, t = 0, on = false, trust = 0.6, tx = 0, ty = 0, ex = 0, ey = 0, last = null, blocked = false, seen = 0;
  const back = (when) => {
    let n = hist.length - 1;
    while (n > 0 && hist[n][0] > when) n--;
    return hist[n];
  };
  const gait = (m) => (m & 16 ? 1 : 0) + (m & 32 ? 2 : 0);
  return {
    keys(m) {
      mask = m;
    },
    state: () => ({ on, trust, speed }),
    /** Every look: `angle` is where the arrow points. */
    step(now, angle) {
      const dt = now - t;
      t = now;
      if (dt > 400 || dt < 0) return hist.length = 0, on = false, last = null, void (vx = vy = ux = uy = 0);
      const f = (mask & 1 ? 1 : 0) - (mask & 4 ? 1 : 0), r = (mask & 8 ? 1 : 0) - (mask & 2 ? 1 : 0), g = gait(mask), go = f || r, h = go ? angle + Math.atan2(r, f) : 0, v = go && !blocked ? speed[g] : 0;
      // A body needs a moment to start, turn and stop.
      const s = 1 - Math.exp(-dt / 220), wx = go ? Math.sin(h) : 0, wy = go ? -Math.cos(h) : 0;
      ux += (wx - ux) * s;
      uy += (wy - uy) * s;
      vx += (wx * v - vx) * s;
      vy += (wy * v - vy) * s;
      X += vx * dt;
      Y += vy * dt;
      UX += ux * dt;
      UY += uy * dt;
      if (go) seen = now;
      const e = Math.exp(-dt / 600);
      ex *= e;
      ey *= e;
      const row = [now, X, Y, UX, UY, go ? g : -1];
      if (hist.length > 1 && now - hist[hist.length - 2][0] < 25) hist[hist.length - 1] = row;
      else hist.push(row);
      while (hist.length > 2 && hist[1][0] < now - 6e3) hist.shift();
    },
    /** A place from the server. */
    told(x, y, stamp, now) {
      if (!hist.length || last && stamp === last.stamp) return;
      const p = back(now - LAG), w = last;
      last = { x, y, stamp, now, p };
      const sx = tx + X + ex, sy = ty + Y + ey;
      tx = x - p[1];
      ty = y - p[2];
      if (w && now - w.now > 300 && now - w.now < 3500) {
        const dx = x - w.x, dy = y - w.y, qx = p[3] - w.p[3], qy = p[4] - w.p[4], u = Math.hypot(qx, qy), d = Math.hypot(dx, dy), span = now - w.now, one = p[5] >= 0 && hist.every((h) => h[0] < w.now - LAG || h[0] > now - LAG || h[5] === p[5]);
        if (d > 3e4) return on = false, void (ex = ey = 0);
        if (u > span * 0.5 && d > 80) trust += ((dx * qx + dy * qy) / (u * d) - trust) * 0.2;
        else if (u < span * 0.1 && d > span * 0.15) trust += (0 - trust) * 0.2;
        if (one && u > span * 0.6) {
          const v = Math.max(0, (dx * qx + dy * qy) / (u * u)), i = p[5];
          // Against a rock, or drinking: the keys do nothing.
          blocked = good[i] > 2 && v < speed[i] * 0.12;
          if (!blocked && v > 0.02 && v < 3) speed[i] += (v - speed[i]) / Math.min(5, ++good[i]);
        } else if (d > 80) blocked = false;
      }
      const was = on;
      on = trust > 0.35 && now - seen < 2e4 && speed.some((v) => v > 0);
      if (was && on) ex = sx - tx - X, ey = sy - ty - Y;
    },
    /** Puts the drawn place there; from one way to the other without a jump. */
    place(tr) {
      tr.rawx = tr.x;
      tr.rawy = tr.y;
      if (on !== !!tr.walks) {
        tr.walks = on;
        if (on) ex = (tr.sxs ?? tr.x) - tx - X, ey = (tr.sys ?? tr.y) - ty - Y;
        else tr.jx = tr.sxs - tr.x, tr.jy = tr.sys - tr.y, tr.jt = t;
      }
      if (on) tr.x = tx + X + ex, tr.y = ty + Y + ey;
      else if (tr.jt) {
        const q = Math.exp(-(t - tr.jt) / 400);
        tr.x += tr.jx * q;
        tr.y += tr.jy * q;
        if (q < 0.01) tr.jt = 0;
      }
      tr.sxs = tr.x;
      tr.sys = tr.y;
    }
  };
}
function mmReadWaypoint() {
  try {
    const p = JSON.parse(localStorage.getItem("ccm:map-prefs") || "null");
    return p && p.waypoint && typeof p.waypoint.u === "number" && typeof p.waypoint.v === "number" ? p.waypoint : null;
  } catch {
    return null;
  }
}
function mmWaypointWorld(wp) {
  return { x: (wp.u * REF_W / MAP_CFG.scale + MAP_CFG.min_Y) * 1e3, y: (wp.v * REF_H / MAP_CFG.scale + MAP_CFG.min_X) * 1e3 };
}
function mmFmtDist(m) {
  return m >= 1e3 ? `${(m / 1e3).toFixed(m >= 1e4 ? 1 : 2)} km` : `${Math.round(m)} m`;
}
function mmBitmapCache() {
  const w = window;
  return w.__ddMinimapBmps || (w.__ddMinimapBmps = /* @__PURE__ */ new WeakMap());
}
function mmDrawable(el) {
  if (!imageReady(el)) return null;
  const cache = mmBitmapCache();
  const hit = cache.get(el);
  if (hit && hit !== "pending") return hit;
  if (!hit && typeof createImageBitmap === "function") {
    cache.set(el, "pending");
    createImageBitmap(el).then((bmp) => {
      if (el[RELEASED]) {
        bmp.close?.();
        cache.delete(el);
      } else cache.set(el, bmp);
    }).catch(() => cache.delete(el));
  }
  return el;
}
function mmDropDrawable(el) {
  const cache = mmBitmapCache();
  const hit = cache.get(el);
  if (hit && hit !== "pending") hit.close?.();
  cache.delete(el);
}
function mmPrescaled(src, srcW, srcH, k) {
  const w = window;
  const store = w.__ddMinimapScaled || (w.__ddMinimapScaled = /* @__PURE__ */ new WeakMap());
  let entry = store.get(src);
  const kr = Math.round(k * 1e3) / 1e3;
  if (entry && entry.k === kr) return entry;
  const dw = Math.max(1, Math.round(srcW * kr)), dh = Math.max(1, Math.round(srcH * kr));
  if (dw > MM_PRESCALE_MAX || dh > MM_PRESCALE_MAX) return null;
  const cv = document.createElement("canvas");
  cv.width = dw;
  cv.height = dh;
  const c2 = cv.getContext("2d");
  if (!c2) return null;
  c2.imageSmoothingEnabled = true;
  c2.imageSmoothingQuality = "high";
  let cur = src, cw = srcW, ch = srcH;
  while (cw / 2 > dw && ch / 2 > dh) {
    const step = document.createElement("canvas");
    step.width = Math.round(cw / 2);
    step.height = Math.round(ch / 2);
    const sc = step.getContext("2d");
    sc.imageSmoothingEnabled = true;
    sc.imageSmoothingQuality = "high";
    sc.drawImage(cur, 0, 0, step.width, step.height);
    cur = step;
    cw = step.width;
    ch = step.height;
  }
  c2.drawImage(cur, 0, 0, dw, dh);
  entry = { k: kr, canvas: cv };
  store.set(src, entry);
  return entry;
}
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "MinimapCanvas",
  props: {
    self: {},
    allies: { default: () => [] },
    group: { default: () => [] },
    clanColor: { default: "#4cc9e0" },
    size: { default: 240 },
    rangeMeters: { default: 1200 },
    rotate: { type: Boolean, default: true },
    shape: { default: "round" },
    showAllies: { type: Boolean, default: true },
    showGroup: { type: Boolean, default: true },
    showNames: { type: Boolean, default: true }
  },
  setup(__props) {
    const props = __props;
    const st = useSettings();
    const canvas = /* @__PURE__ */ ref(null);
    let img = null;
    let raf = null;
    let ctx = null;
    let ctxCanvas = null;
    let dirty = true;
    let lastDrawable = null;
    const selfTrack = mmTrack(), view = mmMouse(), walk = mmWalk();
    // Where the arrow points: the direction told by the server, and since then what the mouse has done.
    let shown = 0, drawnTurn = null, idle = true;
    const offKeys = window.crackedClient.overlay.onViewKeys?.((m) => walk.keys(m));
    const offMouse = window.crackedClient.overlay.onViewMouse?.((l) => {
      if (!l) return view.fresh(performance.now());
      if (!view.steps(l, performance.now()) || !idle) return;
      // The first step after a pause: not at the next look, now.
      idle = false;
      clearTimeout(nextDraw);
      raf = requestAnimationFrame(draw);
    });
    let wp = mmReadWaypoint();
    let lastFlow = 0;
    const onWaypoint = (e) => {
      wp = e.detail && typeof e.detail.u === "number" ? e.detail : null;
      dirty = true;
    };
    const onStorage = (e) => {
      if (e.key === "ccm:map-prefs") {
        wp = mmReadWaypoint();
        dirty = true;
      }
    };
    const mates = /* @__PURE__ */ new Map();
    function loadImage() {
      img = getSharedImage(mmOwn ? `${mmOwn.url}overview.webp?${mmOwn.stamp}` : assetUrl(MINIMAP_IMAGE_PATH));
      dirty = true;
    }
    let tiles = null;
    function tileBase() {
      return mmOwn ? mmOwn.url.slice(0, -1) : assetUrl(MINIMAP_TILES_PATH);
    }
    function ensureTiles() {
      const base = tileBase();
      if (tiles && tiles.base === base) return;
      if (tiles) for (const im of tiles.images.values()) {
        mmDropDrawable(im);
        releaseImage(im);
      }
      tiles = { ...MINIMAP_TILES_DEFAULT, base, images: /* @__PURE__ */ new Map(), order: [] };
      if (mmOwn) return void Object.assign(tiles, { size: mmOwn.size, tile: mmOwn.tile, cols: mmOwn.cols });
      loadTilesManifest(MINIMAP_TILES_PATH).then((m) => {
        if (m && tiles && tiles.base === base) {
          tiles.size = m.size;
          tiles.tile = m.tile;
          tiles.cols = m.cols;
          dirty = true;
        }
      });
    }
    function tileImage(x, y) {
      if (!tiles) return null;
      const key = `${x}_${y}`;
      let el = tiles.images.get(key);
      if (!el) {
        el = loadImageWithRetry(`${tiles.base}/${key}.webp`);
        el.addEventListener("load", () => {
          dirty = true;
        });
        tiles.images.set(key, el);
        tiles.order.push(key);
        if (tiles.order.length > TILE_CACHE_MAX) {
          const old = tiles.order.shift();
          const im = tiles.images.get(old);
          if (im) {
            mmDropDrawable(im);
            releaseImage(im);
          }
          tiles.images.delete(old);
        }
      } else {
        const i = tiles.order.indexOf(key);
        if (i >= 0 && i < tiles.order.length - 1) {
          tiles.order.splice(i, 1);
          tiles.order.push(key);
        }
      }
      return mmDrawable(el);
    }
    function onSelf() {
      const p2 = props.self?.position;
      if (!p2) return;
      const ext = !!props.self.external;
      const at = performance.now(), told = ext && props.self.yaw == null ? 0 : yawToScreenAngle(props.self.yaw ?? 0);
      mmPush(selfTrack, p2.x, p2.y, ext ? told : view.told(told, props.self.seenAt, at), at, props.self.seenAt);
      if (!ext) walk.told(p2.x, p2.y, props.self.seenAt, at);
      if (ext && !props.self.tracking) selfTrack.vx = selfTrack.vy = 0;
      dirty = true;
    }
    function onMates() {
      const now = performance.now();
      const seen = /* @__PURE__ */ new Set();
      const feed = (list) => {
        for (const a of list || []) {
          if (!a || !a.position) continue;
          const id = a.steamId ?? a.name;
          if (id == null || seen.has(id)) continue;
          seen.add(id);
          let tr = mates.get(id);
          if (!tr) {
            tr = mmTrack();
            mates.set(id, tr);
          }
          mmPush(tr, a.position.x, a.position.y, yawToScreenAngle(a.yaw ?? 0), now, a.seenAt);
        }
      };
      feed(props.group);
      feed(props.allies);
      for (const id of mates.keys()) if (!seen.has(id)) mates.delete(id);
      dirty = true;
    }
    watch(() => props.self, onSelf, { immediate: true });
    watch(() => [props.allies, props.group], onMates, { immediate: true });
    watch(() => [props.size, props.rangeMeters, props.rotate, props.shape, props.showAllies, props.showGroup, props.showNames, props.clanColor, props.self?.online], () => {
      dirty = true;
    });
    function drawMapLayer(c, src, srcW, srcH, cx, cy, scale, reach) {
      const sx0 = Math.max(0, cx - reach), sy0 = Math.max(0, cy - reach);
      const sx1 = Math.min(srcW, cx + reach), sy1 = Math.min(srcH, cy + reach);
      if (sx1 <= sx0 || sy1 <= sy0) return;
      if (scale < 0.999) {
        const pre = mmPrescaled(src, srcW, srcH, scale);
        if (pre) {
          const k = pre.k;
          const pw = pre.canvas.width, ph = pre.canvas.height;
          const qx0 = Math.max(0, Math.floor(sx0 * k)), qy0 = Math.max(0, Math.floor(sy0 * k));
          const qx1 = Math.min(pw, Math.ceil(sx1 * k)), qy1 = Math.min(ph, Math.ceil(sy1 * k));
          if (qx1 > qx0 && qy1 > qy0) {
            c.drawImage(pre.canvas, qx0, qy0, qx1 - qx0, qy1 - qy0, qx0 / k, qy0 / k, (qx1 - qx0) / k, (qy1 - qy0) / k);
          }
          return;
        }
      }
      const ix0 = Math.floor(sx0), iy0 = Math.floor(sy0);
      const ix1 = Math.ceil(sx1), iy1 = Math.ceil(sy1);
      c.drawImage(src, ix0, iy0, ix1 - ix0, iy1 - iy0, ix0, iy0, ix1 - ix0, iy1 - iy0);
    }
    let nextDraw = null, painted = false, lastPaint = 0;
    function draw() {
      // Not on every refresh of the monitor: each frame of this window also costs the game.
      // Standing still: only a look now and then, without asking for a frame.
      // While the mouse turns the view: every frame is looked at, so that the arrow keeps up with it.
      const turnsNow = view.busy(performance.now());
      idle = !turnsNow && !painted;
      if (turnsNow) raf = requestAnimationFrame(draw);
      else nextDraw = painted ? setTimeout(() => raf = requestAnimationFrame(draw), MM_FRAME_MS - 1) : setTimeout(draw, 33);
      painted = false;
      const c = canvas.value;
      if (!c || !c.checkVisibility()) return;
      const now = performance.now();
      const eps = props.rangeMeters * 100 / props.size / 9;
      // The place from the server alone goes its own way below the one that is shown.
      if (selfTrack.rawx !== void 0) selfTrack.x = selfTrack.rawx, selfTrack.y = selfTrack.rawy;
      if (Math.hypot(selfTrack.px - selfTrack.x, selfTrack.py - selfTrack.y) > MM_TELEPORT_UNITS) selfTrack.x = selfTrack.px, selfTrack.y = selfTrack.py;
      mmStep(selfTrack, now);
      shown = selfTrack.a + view.angle(now);
      if (selfTrack.init) walk.step(now, shown), walk.place(selfTrack);
      const animSelf = mmShifted(selfTrack, eps);
      let animMates = false;
      for (const tr of mates.values()) {
        mmStep(tr, now);
        if (mmShifted(tr, eps)) animMates = true;
      }
      const drawable = mmDrawable(img);
      if (drawable !== lastDrawable) {
        lastDrawable = drawable;
        dirty = true;
      }
      const turning = selfTrack.init && !(Math.abs(mmAngleDiff(drawnTurn ?? 9, shown)) < (props.rotate ? 4e-3 : 8e-3));
      if (now - lastPaint < (turning && (turnsNow || props.rotate) ? 5.9 : MM_SLOW_MS - 4)) return;
      const dpr = window.devicePixelRatio || 1;
      const size = props.size;
      const W = Math.round(size * dpr);
      if (c.width !== W || c.height !== W) {
        c.width = W;
        c.height = W;
        dirty = true;
      }
      const flow = !!wp && props.self.online && now - lastFlow > 95;
      if (!dirty && !turning && !animSelf && !animMates && !flow) return;
      if (wp) lastFlow = now;
      dirty = false;
      painted = turning || animSelf || animMates;
      lastPaint = now;
      mmDrawn(selfTrack);
      drawnTurn = shown;
      // For scripts of mods that draw on top: what is shown now.
      c.ccView = { rot: props.rotate ? -shown : 0, x: selfTrack.x, y: selfTrack.y };
      for (const tr of mates.values()) mmDrawn(tr);
      if (!ctx || ctxCanvas !== c) {
        ctx = c.getContext("2d");
        ctxCanvas = c;
      }
      if (!ctx) return;
      ctx.setTransform(W / size, 0, 0, W / size, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const half = size / 2;
      ctx.save();
      ctx.beginPath();
      if (props.shape === "round") ctx.arc(half, half, half - 1, 0, Math.PI * 2);
      else ctx.rect(1, 1, size - 2, size - 2);
      ctx.clip();
      ctx.fillStyle = mmOwn ? mmOwn.sea : "rgba(11, 9, 18, 0.85)";
      ctx.fillRect(0, 0, size, size);
      const rot = props.rotate ? -shown : 0;
      const online = props.self.online && !!props.self.position && selfTrack.init;
      if (drawable && online) {
        // An own map covers another part of the world: N is what the whole of the usual coordinates measures in its pixels.
        const own = mmOwn, IN = img.naturalWidth, N = own ? IN / own.w : IN;
        const NH = own ? IN : img.naturalHeight || N;
        const ppm = pixelsPerMeter(N);
        const scale = size / (props.rangeMeters * ppm);
        const { u, v } = worldToImage(selfTrack.x, selfTrack.y);
        const cx = u * N, cy = v * N;
        const reach = (props.rotate ? half * Math.SQRT2 : half) / scale + 2;
        ctx.save();
        ctx.translate(half, half);
        if (rot) ctx.rotate(rot);
        ctx.scale(scale, scale);
        ctx.translate(-cx, -cy);
        const stretch = own ? own.h / own.w : 1, mx = own ? cx - own.u * N : cx, my = own ? (cy - own.v * N) / stretch : cy;
        if (own) {
          ctx.translate(own.u * N, own.v * N);
          ctx.scale(1, stretch);
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = scale < 1 ? "medium" : "low";
        drawMapLayer(ctx, drawable, IN, NH, mx, my, scale, reach * 1.01);
        if (scale > 1 && tiles) {
          const r = IN / tiles.size;
          const t = tiles.tile;
          const x0 = Math.max(0, Math.floor((mx - reach) / r / t)), x1 = Math.min(tiles.cols - 1, Math.floor((mx + reach) / r / t));
          const y0 = Math.max(0, Math.floor((my - reach * 1.01) / r / t)), y1 = Math.min(tiles.cols - 1, Math.floor((my + reach * 1.01) / r / t));
          for (let ty = y0; ty <= y1; ty++) {
            for (let tx = x0; tx <= x1; tx++) {
              const im = tileImage(tx, ty);
              if (im) {
                const tw = im.naturalWidth || im.width, th = im.naturalHeight || im.height;
                ctx.drawImage(im, tx * t * r, ty * t * r, tw * r, th * r);
              }
            }
          }
        }
        ctx.restore();
        const cosR = Math.cos(rot), sinR = Math.sin(rot);
        const maxR = half - 10;
        ctx.font = "600 10px Rajdhani, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.lineJoin = "round";
        const drawMarker = (a, color, glow = false) => {
          if (!a.position) return;
          const id = a.steamId ?? a.name;
          const tr = mates.get(id);
          const wx = tr && tr.init ? tr.x : a.position.x;
          const wy = tr && tr.init ? tr.y : a.position.y;
          const wa = tr && tr.init ? tr.a : yawToScreenAngle(a.yaw ?? 0);
          const p2 = worldToImage(wx, wy);
          const dx = (p2.u * N - cx) * scale;
          const dy = (p2.v * N - cy) * scale;
          const rx = dx * cosR - dy * sinR;
          const ry = dx * sinR + dy * cosR;
          const dist = Math.hypot(rx, ry);
          const clamped = dist > maxR;
          const k = clamped ? maxR / dist : 1;
          const sx = half + rx * k, sy = half + ry * k;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.globalAlpha = a.isDead ? 0.4 : 1;
          if (clamped) {
            ctx.rotate(Math.atan2(ry, rx) + Math.PI / 2);
            ctx.beginPath();
            ctx.moveTo(0, -6);
            ctx.lineTo(4, 3);
            ctx.lineTo(-4, 3);
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = "rgba(0,0,0,0.7)";
            ctx.stroke();
            if (a.yaw !== null) {
              ctx.save();
              ctx.rotate(wa + rot);
              ctx.beginPath();
              ctx.moveTo(0, -9);
              ctx.lineTo(3, -4);
              ctx.lineTo(-3, -4);
              ctx.closePath();
              if (glow) ctx.stroke();
              ctx.fillStyle = color;
              ctx.fill();
              ctx.restore();
            }
            if (props.showNames && a.name && !glow) {
              const name = a.name.length > 14 ? a.name.slice(0, 13) + "…" : a.name;
              ctx.lineWidth = 3;
              ctx.strokeStyle = "rgba(0,0,0,0.75)";
              ctx.strokeText(name, 0, -10);
              ctx.fillStyle = "#fff";
              ctx.fillText(name, 0, -10);
            }
          }
          ctx.restore();
        };
        let groupIds = null;
        if (props.showGroup) {
          groupIds = /* @__PURE__ */ new Set();
          for (const a of props.group) {
            groupIds.add(a.steamId);
            drawMarker(a, a.isDead ? GROUP_COLOR : "#f0f9ff", true);
          }
        }
        if (props.showAllies) for (const a of props.allies) {
          if (!(groupIds && groupIds.has(a.steamId))) drawMarker(a, props.clanColor);
        }
        if (wp) {
          const wdx = (wp.u * N - cx) * scale;
          const wdy = (wp.v * N - cy) * scale;
          const wrx = wdx * cosR - wdy * sinR;
          const wry = wdx * sinR + wdy * cosR;
          const wdist = Math.hypot(wrx, wry);
          const wmax = half - 12;
          const wclamp = wdist > wmax;
          const wk = wclamp ? wmax / wdist : 1;
          const ex = half + wrx * wk, ey = half + wry * wk;
          const ww = mmWaypointWorld(wp);
          const meters = Math.hypot(ww.x - selfTrack.x, ww.y - selfTrack.y) / 100;
          if (wdist > 6) {
            ctx.save();
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(half, half);
            ctx.lineTo(ex, ey);
            ctx.strokeStyle = "rgba(0,0,0,0.55)";
            ctx.lineWidth = 4.5;
            ctx.stroke();
            ctx.setLineDash([7, 5]);
            ctx.lineDashOffset = -(now / 45) % 12;
            ctx.strokeStyle = "#f59e0b";
            ctx.shadowColor = "rgba(245,158,11,0.7)";
            ctx.shadowBlur = 6;
            ctx.lineWidth = 2.2;
            ctx.stroke();
            ctx.restore();
          }
          ctx.save();
          ctx.translate(ex, ey);
          if (wclamp) {
            ctx.rotate(Math.atan2(wry, wrx) + Math.PI / 2);
            ctx.beginPath();
            ctx.moveTo(0, -8);
            ctx.lineTo(6, 4);
            ctx.lineTo(-6, 4);
            ctx.closePath();
            ctx.fillStyle = "#f59e0b";
            ctx.strokeStyle = "rgba(0,0,0,0.85)";
            ctx.lineWidth = 1.5;
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, 7, 0, Math.PI * 2);
            ctx.setLineDash([3, 3]);
            ctx.lineWidth = 2;
            ctx.strokeStyle = "rgba(245,158,11,0.95)";
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = "#f59e0b";
            ctx.fill();
          }
          ctx.restore();
          const label = meters < 15 ? "Arrived" : mmFmtDist(meters);
          ctx.font = "700 11px Rajdhani, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const tw = ctx.measureText(label).width + 12;
          const lx = half, ly = size - (props.shape === "round" ? 30 : 20);
          ctx.fillStyle = "rgba(15,12,25,0.82)";
          ctx.fillRect(lx - tw / 2, ly - 8, tw, 16);
          ctx.strokeStyle = "rgba(245,158,11,0.6)";
          ctx.lineWidth = 1;
          ctx.strokeRect(lx - tw / 2 + 0.5, ly - 7.5, tw - 1, 15);
          ctx.fillStyle = "#fbbf24";
          ctx.fillText(label, lx, ly + 0.5);
        }
        ctx.save();
        ctx.translate(half, half);
        ctx.rotate(props.rotate ? 0 : shown);
        ctx.beginPath();
        if (props.self.external && props.self.yaw == null) ctx.arc(0, 0, 6, 0, Math.PI * 2);
        else {
          ctx.moveTo(0, -10);
          ctx.lineTo(7, 8);
          ctx.lineTo(0, 4);
          ctx.lineTo(-7, 8);
        }
        ctx.closePath();
        ctx.lineJoin = "round";
        ctx.lineWidth = 4;
        ctx.strokeStyle = "rgba(0,0,0,0.35)";
        ctx.stroke();
        ctx.fillStyle = "#c4b5fd";
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = "rgba(0,0,0,0.85)";
        ctx.stroke();
        ctx.restore();
        ctx.beginPath();
        ctx.arc(half, half, 200 * ppm * scale, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(196, 181, 253, 0.18)";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        if (drawable && !online) {
          ctx.globalAlpha = 0.35;
          const N = img.naturalWidth, NH = img.naturalHeight || N;
          const pre = mmPrescaled(drawable, N, NH, size / N);
          ctx.drawImage(pre ? pre.canvas : drawable, 0, 0, size, size);
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.font = `600 12px Rajdhani, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(0,0,0,0.9)";
        ctx.shadowBlur = 6;
        ctx.fillText(online ? "Loading map…" : props.self.external ? "Press Tab to find you" : "Not in game", half, half);
        ctx.shadowBlur = 0;
        if (!drawable) dirty = true;
      }
      ctx.restore();
      ctx.beginPath();
      if (props.shape === "round") ctx.arc(half, half, half - 1, 0, Math.PI * 2);
      else ctx.rect(1, 1, size - 2, size - 2);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(196, 181, 253, 0.35)";
      ctx.stroke();
      if (online) {
        const nAngle = rot;
        const r = half - 11;
        const nx = half + Math.sin(nAngle) * r, ny = half - Math.cos(nAngle) * r;
        ctx.font = `700 11px Rajdhani, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.beginPath();
        ctx.arc(nx, ny, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#a5e3ee";
        ctx.fillText("N", nx, ny + 0.5);
      }
    }
    onMounted(() => {
      window.addEventListener("ccm:waypoint", onWaypoint);
      window.addEventListener("storage", onStorage);
      mmOwnUsers.add(ownChanged);
      loadImage();
      ensureTiles();
      draw();
    });
    const ownChanged = () => {
      loadImage();
      ensureTiles();
    };
    onBeforeUnmount(() => {
      mmOwnUsers.delete(ownChanged);
      offMouse?.();
      offKeys?.();
      clearTimeout(nextDraw);
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
      window.removeEventListener("ccm:waypoint", onWaypoint);
      window.removeEventListener("storage", onStorage);
      ctx = null;
      ctxCanvas = null;
    });
    watch(() => st.s.backendUrl, () => {
      loadImage();
      ensureTiles();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("canvas", {
        ref_key: "canvas",
        ref: canvas,
        style: normalizeStyle({ width: `${__props.size}px`, height: `${__props.size}px` }),
        class: "block"
      }, null, 4);
    };
  }
});
const VITALS = [
  { key: "health", label: "Health", short: "HP", color: "#a34c42" },
  { key: "stamina", label: "Stamina", short: "STA", color: "#6f8f63" },
  { key: "hunger", label: "Hunger", short: "FOOD", color: "#bd8a4f" },
  { key: "thirst", label: "Thirst", short: "H2O", color: "#4f8fbd" },
  { key: "growth", label: "Growth", short: "GRW", color: "#c4b5fd" }
];
VITALS.map((v) => v.key);
const vitalWidgetId = (k) => `vital-${k}`;
const vitalValue = (self2, k) => Math.max(0, Math.min(1, Number(self2[k] ?? 0)));
const _hoisted_1$7 = { class: "w-14 shrink-0 text-right text-[10px] uppercase tracking-[0.18em] text-white/45" };
const _hoisted_2$7 = { class: "w-8 shrink-0 text-right font-display text-sm leading-none text-white/80" };
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "VitalsBars",
  props: {
    self: {},
    compact: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const rows = computed(() => VITALS.map((v) => ({ key: v.key, label: v.label, value: vitalValue(props.self, v.key), color: v.color })));
    const pct = (v) => Math.round(Math.max(0, Math.min(1, v)) * 100);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["flex flex-col", __props.compact ? "gap-1" : "gap-2"])
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (r) => {
          return openBlock(), createElementBlock("div", {
            key: r.key,
            class: "flex items-center gap-2"
          }, [
            createBaseVNode("span", _hoisted_1$7, toDisplayString(r.label), 1),
            createBaseVNode("div", {
              class: normalizeClass(["relative flex-1 overflow-hidden bg-black/45", __props.compact ? "h-1.5" : "h-2.5"]),
              style: { "border": "1px solid rgba(255,255,255,0.06)" }
            }, [
              createBaseVNode("div", {
                class: "absolute inset-y-0 left-0 ",
                style: normalizeStyle({ width: `${pct(r.value)}%`, background: r.color, boxShadow: `0 0 8px ${r.color}66` })
              }, null, 4)
            ], 2),
            createBaseVNode("span", _hoisted_2$7, toDisplayString(pct(r.value)), 1)
          ]);
        }), 128))
      ], 2);
    };
  }
});
const _hoisted_1$6 = {
  key: 0,
  class: "min-w-0"
};
const _hoisted_2$6 = {
  key: 0,
  class: "block text-sm font-semibold text-white/85"
};
const _hoisted_3$6 = {
  key: 1,
  class: "block text-xs text-white/35"
};
const _hoisted_4$6 = ["aria-checked", "disabled"];
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "Toggle",
  props: {
    modelValue: { type: Boolean },
    label: {},
    hint: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const emit2 = __emit;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("label", {
        class: normalizeClass(["flex cursor-pointer items-center justify-between gap-4 py-2", { "opacity-50 cursor-not-allowed": __props.disabled }])
      }, [
        __props.label || __props.hint ? (openBlock(), createElementBlock("span", _hoisted_1$6, [
          __props.label ? (openBlock(), createElementBlock("span", _hoisted_2$6, toDisplayString(__props.label), 1)) : createCommentVNode("", true),
          __props.hint ? (openBlock(), createElementBlock("span", _hoisted_3$6, toDisplayString(__props.hint), 1)) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        createBaseVNode("button", {
          type: "button",
          role: "switch",
          "aria-checked": __props.modelValue,
          disabled: __props.disabled,
          class: normalizeClass(["relative h-6 w-11 shrink-0 border transition", __props.modelValue ? "border-emerald-500/50 bg-emerald-500/30" : "border-white/10 bg-black/30"]),
          onClick: _cache[0] || (_cache[0] = ($event) => emit2("update:modelValue", !__props.modelValue))
        }, [
          createBaseVNode("span", {
            class: normalizeClass(["absolute top-0.5 h-4.5 w-4.5 transition-all", __props.modelValue ? "left-[22px] bg-emerald-300" : "left-0.5 bg-white/40"])
          }, null, 2)
        ], 10, _hoisted_4$6)
      ], 2);
    };
  }
});
const state$2 = /* @__PURE__ */ reactive({ p: { loaded: false, patreon: { active: false, tierKey: null, tierName: null, tierColor: null } } });
let started$2 = false;
function useProfile() {
  if (!started$2) {
    started$2 = true;
    void window.crackedClient.profile.get().then((p2) => {
      state$2.p = p2;
    });
    window.crackedClient.profile.onChange((p2) => {
      state$2.p = p2;
    });
  }
  return state$2;
}
const PRESET_COLORS = [
  { hex: "#c4b5fd", name: "Cracked violet" },
  { hex: "#7cc4f2", name: "Sky" },
  { hex: "#22d3ee", name: "Cyan" },
  { hex: "#a78bfa", name: "Violet" },
  { hex: "#f472b6", name: "Pink" },
  { hex: "#e0776b", name: "Rust" },
  { hex: "#ef4444", name: "Red" },
  { hex: "#fb923c", name: "Orange" },
  { hex: "#e2b06b", name: "Amber" },
  { hex: "#facc15", name: "Gold" },
  { hex: "#a3e635", name: "Lime" },
  { hex: "#e5e7eb", name: "White" }
];
const COLORABLE_WIDGETS = [
  { id: "minimap", label: "Minimap" },
  { id: "voice", label: "Voice HUD" },
  { id: "vital-health", label: "Health" },
  { id: "vital-stamina", label: "Stamina" },
  { id: "vital-hunger", label: "Hunger" },
  { id: "vital-thirst", label: "Thirst" },
  { id: "vital-growth", label: "Growth" },
  { id: "server", label: "Server info" },
  { id: "wallet", label: "Clawcoins" },
  { id: "rain", label: "Clawcoin rain" },
  { id: "tracker", label: "Quest tracker" },
  { id: "prime", label: "Prime Elder" },
  { id: "chat", label: "Clan chat" },
  { id: "notifications", label: "Popups" }
];
const isHexColor = (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
function accentVars(hex) {
  if (!isHexColor(hex)) return {};
  const h2 = hex.toLowerCase();
  return {
    "--accent": h2,
    "--accent-border": `${h2}4d`,
    // 30 %
    "--accent-glow": `${h2}66`,
    // 40 %
    "--accent-soft": `${h2}1f`
    // 12 %
  };
}
const state$1 = /* @__PURE__ */ reactive({
  chat: { connected: false, room: "global", allowedChannels: ["global"], items: [], slowSeconds: 0, locked: false, muted: null, lastError: null, online: 0 },
  unreadChat: 0,
  threads: [],
  conversations: {},
  friends: [],
  requests: { received: [], sent: [] },
  friendsLoadedAt: 0,
  teleport: { incoming: null, status: null },
  toasts: [],
  notifications: [],
  teleportInfo: { enabled: true, cost: 0, currency: "CLAWCOINS" },
  unlockedEmotes: [],
  clan: { info: null, messages: [], hasMore: false, unread: 0, loaded: false },
  activeFeed: "site"
});
let started$1 = false;
let toastSeq = 0;
let chatFocused = false;
function toast(text) {
  const id = ++toastSeq;
  state$1.toasts.push({ id, text, at: Date.now() });
  setTimeout(() => {
    state$1.toasts = state$1.toasts.filter((t) => t.id !== id);
  }, 6e3);
}
let notifSeq = 0;
function notify(n, ttl) {
  const id = ++notifSeq;
  state$1.notifications.push({ id, at: Date.now(), ...n });
  const secs = Number(useSettings().s.overlay.notificationSeconds) || 8;
  setTimeout(() => dismiss(id), ttl ?? Math.max(2, Math.min(30, secs)) * 1e3);
}
function dismiss(id) {
  state$1.notifications = state$1.notifications.filter((n) => n.id !== id);
}
function dropAsked() {
  state$1.notifications = state$1.notifications.filter((n) => !(n.kind === "teleport" && n.action));
}
let clanFocused = false;
async function loadClanChat(before) {
  try {
    const r = await window.crackedClient.social.clanChat(before);
    state$1.clan.info = r.clan;
    state$1.clan.messages = before ? [...r.messages, ...state$1.clan.messages] : r.messages;
    state$1.clan.hasMore = r.hasMore;
    state$1.clan.loaded = true;
  } catch {
  }
}
async function loadThreads() {
  try {
    state$1.threads = (await window.crackedClient.social.dmThreads()).threads;
  } catch {
  }
}
async function loadFriends() {
  try {
    const [f, r] = await Promise.all([window.crackedClient.social.friends(), window.crackedClient.social.friendRequests()]);
    state$1.friends = f.friends;
    state$1.requests = { received: r.received || [], sent: r.sent || [] };
    state$1.friendsLoadedAt = Date.now();
  } catch {
  }
}
async function loadConversation(userId, before) {
  const conv = state$1.conversations[userId] || (state$1.conversations[userId] = { messages: [], hasMore: false, loading: false });
  if (conv.loading) return;
  conv.loading = true;
  try {
    const r = await window.crackedClient.social.dmMessages(userId, before);
    conv.messages = before ? [...r.messages, ...conv.messages] : r.messages;
    conv.hasMore = r.hasMore;
    const t = state$1.threads.find((x) => x.partner.id === userId);
    if (t) t.unread = 0;
  } finally {
    conv.loading = false;
  }
}
function useSocial() {
  const authState = useAuthState();
  if (!started$1) {
    started$1 = true;
    void window.crackedClient.social.chatState().then((s) => {
      state$1.chat = s;
    });
    void loadThreads();
    void loadFriends();
    void loadClanChat();
    void window.crackedClient.social.teleportInfo().then((i) => {
      if (i && typeof i.enabled === "boolean") state$1.teleportInfo = i;
    }).catch(() => {
    });
    void window.crackedClient.social.emotes().then((e) => {
      state$1.unlockedEmotes = e.unlockedEmotes || [];
    });
    setInterval(() => {
      void loadFriends();
    }, 45e3);
    setInterval(() => {
      void loadClanChat();
    }, 6e4);
    window.crackedClient.live.onAllies((a) => {
      const tag = a.clan?.tag ?? null;
      if (tag !== (state$1.clan.info?.tag ?? null)) void loadClanChat();
    });
    window.crackedClient.social.onEvent((ev) => {
      switch (ev.type) {
        case "chat:state":
          state$1.chat = ev.state;
          break;
        case "chat:message":
          state$1.chat.items = [...state$1.chat.items, ev.item].slice(-200);
          if (!chatFocused && ev.item.kind === "chat") state$1.unreadChat++;
          break;
        case "chat:deleted":
          for (const it of state$1.chat.items) if (it.kind === "chat" && it.data.id === ev.id) it.data.text = "** REMOVED BY MODERATOR **";
          break;
        case "chat:error":
          state$1.chat.lastError = ev.message;
          toast(ev.message);
          break;
        case "dm:message": {
          const me = authState.auth.status === "signed-in" ? authState.auth.user.id : -1;
          const partnerId = ev.message.senderId === me ? ev.message.recipientId : ev.message.senderId;
          const conv = state$1.conversations[partnerId];
          if (conv && !conv.messages.some((m) => m.id === ev.message.id)) conv.messages.push(ev.message);
          const t = state$1.threads.find((x) => x.partner.id === partnerId);
          if (t) {
            t.lastMessage = ev.message;
            if (ev.message.senderId !== me) t.unread++;
          } else void loadThreads();
          if (ev.message.senderId !== me) notify({ kind: "dm", title: ev.message.sender?.username || "Friend", body: ev.message.text.slice(0, 140), avatar: ev.message.sender?.avatar, action: "open Messages to reply" });
          break;
        }
        case "dm:read": {
          if (ev.partnerId) {
            const t = state$1.threads.find((x) => x.partner.id === ev.partnerId);
            if (t) t.unread = 0;
          }
          for (const conv of Object.values(state$1.conversations)) for (const m of conv.messages) if (!m.readAt && (!ev.ids || ev.ids.includes(m.id))) m.readAt = (/* @__PURE__ */ new Date()).toISOString();
          break;
        }
        case "clan:message": {
          if (!state$1.clan.messages.some((m) => m.id === ev.message.id)) state$1.clan.messages = [...state$1.clan.messages, ev.message].slice(-200);
          const me = authState.auth.status === "signed-in" ? authState.auth.user.id : -1;
          if (!clanFocused && ev.message.userId !== me) {
            state$1.clan.unread++;
            notify({ kind: "clan", title: `[${ev.message.clanTag || state$1.clan.info?.tag || "Clan"}] ${ev.message.user.username}`, body: ev.message.text.slice(0, 140), avatar: ev.message.user.avatar, action: "open Clan to reply" }, 6e3);
          }
          break;
        }
        case "client:notice":
          notify({ kind: "info", title: ev.title, body: ev.body }, 12e3);
          break;
        case "friend:changed":
          if (ev.reason.startsWith("hotkey:")) {
            const [, what, ...rest] = ev.reason.split(":");
            notify({ kind: what === "error" ? "info" : "teleport", title: rest.join(":") || (what === "accepted" ? "Accepted" : "Declined") }, 4e3);
            if (what !== "error") {
              state$1.teleport.incoming = null;
              dropAsked();
            }
            void loadFriends();
            break;
          }
          void loadFriends();
          if (ev.reason === "friend:request:new") notify({ kind: "friend", title: "New friend request", body: "Someone wants to be your friend.", action: "accept / decline" });
          else if (ev.reason === "friend:request:accepted") notify({ kind: "friend", title: "Friend request accepted" });
          break;
        case "teleport:request":
          state$1.teleport.incoming = ev.request;
          notify({ kind: "teleport", title: `${ev.request.from.username} wants to teleport to you`, body: ev.request.cost ? `Costs them ${ev.request.cost.toLocaleString()} ${ev.request.currency === "AMBERSHARDS" ? "AS" : "CC"}` : void 0, avatar: ev.request.from.avatar, action: "accept or decline" }, 25e3);
          break;
        case "teleport:update": {
          dropAsked();
          if (state$1.teleport.incoming?.requestId === ev.requestId && ev.status !== "channeling") state$1.teleport.incoming = null;
          const sender = ev.role === "sender";
          const reason = ev.reason ? ev.reason.replace(/_/g, " ") : "";
          let title = "Teleport", body;
          if (ev.status === "channeling") {
            title = "Teleport accepted";
            body = "Stand still, teleporting in a moment…";
          } else if (ev.status === "accepted") {
            title = sender ? "Teleported to your friend" : "Your friend arrived";
            body = void 0;
          } else if (ev.status === "declined") {
            title = reason === "declined" || !reason ? "Teleport declined" : "Teleport cancelled";
            body = reason && reason !== "declined" ? reason.charAt(0).toUpperCase() + reason.slice(1) : void 0;
          } else if (ev.status === "expired") {
            title = "Teleport request expired";
          }
          state$1.teleport.status = body ? `${title} · ${body}` : title;
          notify({ kind: "teleport", title, body }, ev.status === "channeling" ? 12e3 : 6e3);
          setTimeout(() => {
            state$1.teleport.status = null;
          }, 8e3);
          break;
        }
      }
    });
  }
  const unreadDm = computed(() => state$1.threads.reduce((n, t) => n + t.unread, 0));
  const pendingRequests = computed(() => state$1.requests.received.length);
  return {
    state: state$1,
    unreadDm,
    pendingRequests,
    toast,
    notify,
    dismiss,
    loadThreads,
    loadFriends,
    loadConversation,
    loadClanChat,
    setChatFocused(v) {
      chatFocused = v;
      if (v) state$1.unreadChat = 0;
    },
    joinRoom: (room) => {
      state$1.activeFeed = "site";
      return window.crackedClient.social.chatJoin(room);
    },
    showClan() {
      state$1.activeFeed = "clan";
      clanFocused = true;
      state$1.clan.unread = 0;
    },
    hideClan() {
      clanFocused = false;
    },
    async sendClan(text) {
      const r = await window.crackedClient.social.clanSend(text);
      if (!r.ok) toast(r.message);
      return r;
    },
    sendChat: (text) => window.crackedClient.social.chatSend(text),
    async sendDm(userId, text) {
      const r = await window.crackedClient.social.dmSend(userId, text);
      if (!r.ok) toast(r.message);
      return r;
    }
  };
}
const _hoisted_1$5 = ["onClick"];
const _hoisted_2$5 = { class: "min-w-0 flex-1" };
const _hoisted_3$5 = { class: "truncate text-[12px] font-bold text-white" };
const _hoisted_4$5 = {
  key: 0,
  class: "line-clamp-2 text-[11px] text-white/70"
};
const _hoisted_5$5 = {
  key: 1,
  class: "mt-1 flex gap-2 text-[10px]"
};
const _hoisted_6$5 = { class: "keycap-mini" };
const _hoisted_7$5 = { class: "keycap-mini" };
const _hoisted_8$5 = {
  key: 2,
  class: "mt-0.5 text-[10px] text-white/40"
};
const _hoisted_9$5 = ["src"];
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "NotificationStack",
  props: {
    overlay: { type: Boolean, default: false },
    upwards: { type: Boolean, default: false },
    preview: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const { state: state2, dismiss: dismiss2 } = useSocial();
    const st = useSettings();
    const key = computed(() => st.s.hotkeys.social?.label ?? "");
    const acceptKey = computed(() => st.s.hotkeys.accept?.label ?? "");
    const declineKey = computed(() => st.s.hotkeys.decline?.label ?? "");
    const icons = { dm: Mail, friend: UserPlus, teleport: MapPin, clan: Shield, info: MessageCircle };
    const SAMPLE = [
      { id: -1, kind: "dm", title: "Rexy", body: "hey, where are you? come to the lake", avatar: null, action: "open Messages to reply", at: 0 },
      { id: -2, kind: "teleport", title: "Teleport request", body: "Rexy wants to teleport to you", avatar: null, action: "accept / decline", at: 0 }
    ];
    const visible = computed(() => {
      const list = props.preview && !state2.notifications.length ? SAMPLE : state2.notifications.slice(-4);
      return props.upwards ? [...list].reverse() : list;
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(TransitionGroup, {
        name: "notif",
        tag: "div",
        class: normalizeClass(["pointer-events-none flex w-full flex-col gap-2", { "justify-end": __props.upwards }])
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(visible.value, (n) => {
            return openBlock(), createElementBlock("div", {
              key: n.id,
              class: normalizeClass(["notif", [`notif-${n.kind}`, { "pointer-events-auto cursor-pointer": !__props.overlay }]]),
              onClick: ($event) => !__props.overlay && unref(dismiss2)(n.id)
            }, [
              (openBlock(), createBlock(resolveDynamicComponent(icons[n.kind]), { class: "mt-0.5 h-4 w-4 shrink-0" })),
              createBaseVNode("div", _hoisted_2$5, [
                createBaseVNode("div", _hoisted_3$5, toDisplayString(n.title), 1),
                n.body ? (openBlock(), createElementBlock("div", _hoisted_4$5, toDisplayString(n.body), 1)) : createCommentVNode("", true),
                n.action && (n.kind === "teleport" || n.kind === "friend") && acceptKey.value ? (openBlock(), createElementBlock("div", _hoisted_5$5, [
                  createBaseVNode("span", _hoisted_6$5, toDisplayString(acceptKey.value), 1),
                  _cache[0] || (_cache[0] = createBaseVNode("span", { class: "text-white/60" }, "accept", -1)),
                  createBaseVNode("span", _hoisted_7$5, toDisplayString(declineKey.value), 1),
                  _cache[1] || (_cache[1] = createBaseVNode("span", { class: "text-white/60" }, "decline", -1))
                ])) : __props.overlay && n.action ? (openBlock(), createElementBlock("div", _hoisted_8$5, toDisplayString(key.value ? `${key.value}: ${n.action}` : n.action), 1)) : createCommentVNode("", true)
              ]),
              n.avatar ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: n.avatar,
                class: "h-8 w-8 shrink-0 object-cover",
                alt: ""
              }, null, 8, _hoisted_9$5)) : createCommentVNode("", true)
            ], 10, _hoisted_1$5);
          }), 128))
        ]),
        _: 1
      }, 8, ["class"]);
    };
  }
});
const NotificationStack = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-42b87640"]]);
function questCategory(q) {
  return q.cycleType === "daily" || q.cycleType === "weekly" ? q.cycleType : "permanent";
}
function objectiveKey(o) {
  switch (o.type) {
    case "kill":
      return `kill:${o.target || "any"}`;
    case "death":
      return `death:${o.target || "any"}`;
    case "win_game":
      return `win_game:${o.game || "any"}`;
    case "spend_currency":
      return `spend_currency:${o.currency || "any"}`;
    case "visit_zone":
      return `visit_zone:${o.zone || "any"}`;
    case "reach_growth":
      return `reach_growth:${o.dinoClass || "any"}`;
    case "survive":
      return `survive:${o.dinoClass || "any"}`;
    default:
      return o.type;
  }
}
function objectiveTarget(o) {
  return o.count || o.amount || o.minutes || o.level || 1;
}
const isMinutes = (o) => o.type === "play_time" || o.type === "survive";
function objectiveLabel(o) {
  const target = objectiveTarget(o);
  const hours = isMinutes(o) && target >= 120;
  const t = hours ? `${Math.round(target / 60 * 10) / 10} hours` : `${target} ${isMinutes(o) ? "min" : ""}`.trim();
  switch (o.type) {
    case "kill":
      return `Kill ${o.count || 1}x ${!o.target || o.target === "any" ? "any dinosaur" : o.target}`;
    case "death":
      return `Die ${o.count || 1}x to ${!o.target || o.target === "any" ? "any dinosaur" : o.target}`;
    case "play_time":
      return `Play for ${t}`;
    case "win_game":
      return `Win ${o.count || 1}x ${o.game === "any" || !o.game ? "any game" : o.game}`;
    case "open_crate":
      return `Open ${o.count || 1} crate${(o.count || 1) > 1 ? "s" : ""}`;
    case "spend_currency":
      return `Spend ${((o.amount || 0) / 100).toLocaleString()} ${o.currency === "AMBERSHARDS" ? "AS" : o.currency === "PUMPKINS" ? "PK" : "CC"}`;
    case "shred_skin":
      return `Shred ${o.count || 1} skin${(o.count || 1) > 1 ? "s" : ""}`;
    case "reach_level":
      return `Reach level ${o.level}`;
    case "reach_growth":
      return `Grow ${!o.dinoClass || o.dinoClass === "any" ? "any dino" : o.dinoClass} to ${o.count || 100}%`;
    case "visit_zone":
      return `Visit ${o.zoneName || o.zone}`;
    case "survive":
      return `Survive ${t} as ${!o.dinoClass || o.dinoClass === "any" ? "any dino" : o.dinoClass}`;
    default:
      return o.type;
  }
}
function objectiveProgress(o, progress) {
  const target = objectiveTarget(o);
  const raw = Math.max(0, Number(progress?.[objectiveKey(o)] ?? 0));
  const current = Math.min(raw, target);
  const hours = isMinutes(o) && target >= 120;
  const fmt = (n) => o.type === "spend_currency" ? Math.floor(n / 100).toLocaleString(void 0, { useGrouping: "always" }) : hours ? `${Math.round(n / 60 * 10) / 10}h` : `${Math.round(n * 100) / 100}`;
  return {
    label: objectiveLabel(o),
    current,
    target,
    pct: Math.min(100, current / target * 100),
    done: raw >= target,
    text: `${fmt(current)}/${fmt(target)}`
  };
}
function questCompletion(q) {
  const objs = q.template.objectives || [];
  if (!objs.length) return q.status === "active" ? 0 : 1;
  return objs.reduce((acc, o) => acc + objectiveProgress(o, q.progress).pct / 100, 0) / objs.length;
}
function achievementCompletion(a) {
  if (a.unlocked) return 1;
  const objs = a.objectives || [];
  if (!objs.length) return 0;
  return objs.reduce((acc, o) => acc + objectiveProgress(o, a.progress).pct / 100, 0) / objs.length;
}
function isTrackableAchievement(a) {
  return !a.unlocked && !(a.isHidden && a.name === "???") && Array.isArray(a.objectives) && a.objectives.length > 0;
}
const RARITY_COLOR = {
  common: "rgba(255,255,255,0.55)",
  uncommon: "#34d399",
  rare: "#38bdf8",
  epic: "#c084fc",
  legendary: "#fbbf24"
};
const rarityColor = (r) => RARITY_COLOR[r || "common"] || RARITY_COLOR.common;
function formatCountdown(iso, now = Date.now()) {
  if (!iso) return "";
  const ms = new Date(iso).getTime() - now;
  if (ms <= 0) return "resetting";
  const h2 = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4);
  if (h2 >= 48) return `${Math.floor(h2 / 24)}d ${h2 % 24}h`;
  if (h2 >= 1) return `${h2}h ${m}m`;
  return `${m}m`;
}
const state = /* @__PURE__ */ reactive({
  quests: [],
  achievements: [],
  dailyResetsAt: null,
  weeklyResetsAt: null,
  loading: false,
  error: "",
  loadedAt: 0,
  autoError: "",
  lastEvent: null
});
let started = false;
let refreshTimer = null;
async function refresh() {
  if (state.loading) return;
  state.loading = true;
  try {
    const [res, ach] = await Promise.all([
      window.crackedClient.quests.list(),
      // Achievements are secondary: a failure there must not blank the quest list.
      window.crackedClient.quests.achievements().catch(() => null)
    ]);
    state.quests = res.quests;
    state.autoError = res.auto?.error || "";
    state.dailyResetsAt = res.dailyResetsAt;
    state.weeklyResetsAt = res.weeklyResetsAt;
    if (ach) state.achievements = ach.achievements;
    state.error = "";
    state.loadedAt = Date.now();
  } catch (e) {
    state.error = e.message;
  } finally {
    state.loading = false;
  }
}
function scheduleRefresh(ms) {
  if (refreshTimer) clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => void refresh(), ms);
}
const RARITY_ORDER = { legendary: 0, epic: 1, rare: 2, uncommon: 3, common: 4 };
function useQuests() {
  if (!started) {
    started = true;
    void refresh();
    setInterval(() => void refresh(), 6e4);
    window.crackedClient.quests.onEvent((ev) => {
      if (ev.kind === "auto") return scheduleRefresh(200);
      state.lastEvent = { kind: ev.kind, questName: ev.questName ?? ev.name, questId: ev.questId ?? ev.achievementId, at: Date.now() };
      if (ev.kind === "progress" && typeof ev.questId === "number" && typeof ev.objective === "string") {
        const q = state.quests.find((x) => x.id === ev.questId);
        if (q && typeof ev.current === "number") q.progress = { ...q.progress || {}, [ev.objective]: ev.current };
      }
      if (ev.kind === "completed" && typeof ev.questId === "number") {
        const q = state.quests.find((x) => x.id === ev.questId);
        if (q) q.status = "completed";
      }
      if (ev.kind === "achievement" && typeof ev.achievementId === "number") {
        const a = state.achievements.find((x) => x.id === ev.achievementId);
        if (a) {
          a.unlocked = true;
          a.unlockedAt = (/* @__PURE__ */ new Date()).toISOString();
        }
      }
      scheduleRefresh(1500);
    });
    window.crackedClient.auth.onChange((a) => {
      if (a.status === "signed-in") void refresh();
    });
  }
  const st = useSettings();
  const trackedQuests = computed(() => {
    const t = st.s.tracker;
    const byId = new Map(state.quests.map((q) => [q.id, q]));
    let list = t.questIds.map((id) => byId.get(id)).filter((q) => !!q);
    if (t.trackAll) list = [...state.quests];
    list = list.filter((q) => t.show[questCategory(q)] && q.status !== "claimed" && (t.showCompleted || q.status !== "completed"));
    if (t.sort === "progress") list.sort((a, b) => questCompletion(b) - questCompletion(a));
    else if (t.sort === "expiry") list.sort((a, b) => (a.cycleEndsAt ? new Date(a.cycleEndsAt).getTime() : Infinity) - (b.cycleEndsAt ? new Date(b.cycleEndsAt).getTime() : Infinity));
    else if (t.sort === "rarity") list.sort((a, b) => (RARITY_ORDER[a.template.rarity] ?? 9) - (RARITY_ORDER[b.template.rarity] ?? 9));
    return list;
  });
  const trackedAchievements = computed(() => {
    const t = st.s.tracker;
    if (!t.show.achievements) return [];
    const trackable = state.achievements.filter(isTrackableAchievement);
    const byId = new Map(trackable.map((a) => [a.id, a]));
    let list = t.trackAll ? trackable : t.achievementIds.map((id) => byId.get(id)).filter((a) => !!a);
    if (t.sort === "progress") list = [...list].sort((a, b) => achievementCompletion(b) - achievementCompletion(a));
    else if (t.sort === "rarity") list = [...list].sort((a, b) => (RARITY_ORDER[a.rarity] ?? 9) - (RARITY_ORDER[b.rarity] ?? 9));
    return list;
  });
  const tracked = computed(() => {
    const items = [
      ...trackedQuests.value.map((quest) => ({ kind: "quest", key: `q${quest.id}`, quest })),
      ...trackedAchievements.value.map((achievement) => ({ kind: "achievement", key: `a${achievement.id}`, achievement }))
    ];
    return items.slice(0, Math.max(1, st.s.tracker.maxVisible));
  });
  return { state, refresh, tracked, trackedQuests, trackedAchievements };
}
const _hoisted_1$4 = { class: "flex min-h-0 flex-1 flex-col" };
const _hoisted_2$4 = { class: "qset mb-3 border border-white/[0.06] bg-black/25 px-4 py-2" };
const _hoisted_3$4 = { class: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2" };
const _hoisted_4$4 = { class: "flex flex-wrap gap-1.5" };
const _hoisted_5$4 = ["title", "onClick"];
const _hoisted_6$4 = { class: "chip-count" };
const _hoisted_7$4 = { class: "grid gap-x-6 gap-y-0 sm:grid-cols-2" };
const _hoisted_8$4 = { class: "flex items-center justify-between gap-4 py-2" };
const _hoisted_9$4 = { class: "flex items-center justify-between gap-4 py-2" };
const _hoisted_10$4 = { class: "flex items-center gap-2" };
const _hoisted_11$3 = { class: "w-5 text-right text-sm text-white/70" };
const _hoisted_12$3 = { class: "mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-white/40" };
const _hoisted_13$3 = { class: "flex items-center gap-2" };
const _hoisted_14$3 = { class: "flex gap-0.5" };
const _hoisted_15$2 = ["onClick"];
const _hoisted_16$2 = {
  key: 0,
  class: "text-emerald-300"
};
const _hoisted_17$2 = { class: "flex items-center gap-3" };
const _hoisted_18$2 = { key: 0 };
const _hoisted_19$2 = { key: 1 };
const _hoisted_20$2 = {
  key: 0,
  class: "mb-2 border border-red-500/20 bg-red-500/5 px-3 py-2 text-sm text-red-300"
};
const _hoisted_21$2 = { class: "min-h-0 flex-1 overflow-y-auto pr-1" };
const _hoisted_22$2 = {
  key: 0,
  class: "py-6 text-center text-sm text-white/40"
};
const _hoisted_23$2 = ["draggable", "onDragstart", "onDrop"];
const _hoisted_24$2 = { class: "flex items-start gap-2" };
const _hoisted_25$2 = ["title", "disabled", "onClick"];
const _hoisted_26$2 = { class: "min-w-0 flex-1" };
const _hoisted_27$2 = { class: "flex items-center gap-2" };
const _hoisted_28$2 = { class: "truncate text-sm font-bold text-white" };
const _hoisted_29$1 = { class: "text-[9px] uppercase tracking-wider text-white/30" };
const _hoisted_30$1 = {
  key: 0,
  class: "text-[9px] uppercase tracking-wider text-amber-300/70",
  title: "This category is hidden in the tracker"
};
const _hoisted_31$1 = {
  key: 1,
  class: "ml-auto shrink-0 text-[10px] text-white/30"
};
const _hoisted_32$1 = {
  key: 2,
  class: "ml-auto shrink-0 text-[10px] text-white/30"
};
const _hoisted_33$1 = { class: "mt-0.5 line-clamp-1 text-[11px] text-white/40" };
const _hoisted_34$1 = { class: "mt-1.5 grid gap-1 sm:grid-cols-2" };
const _hoisted_35$1 = { class: "flex items-center justify-between gap-2" };
const _hoisted_36$1 = { class: "mt-0.5 h-[3px] overflow-hidden bg-white/[0.06]" };
const _hoisted_37$1 = { class: "mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px] text-white/40" };
const _hoisted_38$1 = { class: "flex shrink-0 flex-col items-end gap-1" };
const _hoisted_39$1 = ["disabled", "onClick"];
const _hoisted_40 = {
  key: 1,
  class: "text-[10px] uppercase tracking-wider text-white/30"
};
const _hoisted_41 = {
  key: 2,
  class: "flex gap-0.5"
};
const _hoisted_42 = ["onClick"];
const _hoisted_43 = ["onClick"];
const _hoisted_44 = {
  key: 0,
  class: "mb-1.5 mt-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300/70"
};
const _hoisted_45 = { class: "font-normal normal-case tracking-normal text-white/35" };
const _hoisted_46 = {
  key: 1,
  class: "py-6 text-center text-sm text-white/40"
};
const _hoisted_47 = { class: "flex items-start gap-2" };
const _hoisted_48 = ["title", "disabled", "onClick"];
const _hoisted_49 = { class: "min-w-0 flex-1" };
const _hoisted_50 = { class: "flex items-center gap-2" };
const _hoisted_51 = { class: "truncate text-sm font-bold text-white" };
const _hoisted_52 = {
  key: 0,
  class: "inline-flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300"
};
const _hoisted_53 = {
  key: 1,
  class: "inline-flex items-center gap-0.5 text-[9px] uppercase tracking-wider text-white/30"
};
const _hoisted_54 = {
  key: 2,
  class: "text-[9px] uppercase tracking-wider text-amber-300/70",
  title: "Achievements are hidden in the tracker"
};
const _hoisted_55 = {
  key: 3,
  class: "ml-auto shrink-0 text-[10px] text-white/30"
};
const _hoisted_56 = { class: "mt-0.5 line-clamp-1 text-[11px] text-white/40" };
const _hoisted_57 = {
  key: 0,
  class: "mt-1.5 grid gap-1 sm:grid-cols-2"
};
const _hoisted_58 = { class: "flex items-center justify-between gap-2" };
const _hoisted_59 = { class: "mt-0.5 h-[3px] overflow-hidden bg-white/[0.06]" };
const _hoisted_60 = { class: "mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px] text-white/40" };
const _hoisted_61 = {
  key: 0,
  class: "text-white/30"
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "QuestManager",
  setup(__props) {
    const st = useSettings();
    const { state: state2, refresh: refresh2, tracked } = useQuests();
    const now = /* @__PURE__ */ ref(Date.now());
    const claiming = /* @__PURE__ */ ref(null);
    const message = /* @__PURE__ */ ref(null);
    let timer = null;
    onMounted(() => {
      void refresh2();
      timer = setInterval(() => {
        now.value = Date.now();
      }, 3e4);
    });
    onBeforeUnmount(() => {
      if (timer) clearInterval(timer);
    });
    const t = computed(() => st.s.tracker);
    const CATEGORIES = [
      { key: "daily", label: "Daily" },
      { key: "weekly", label: "Weekly" },
      { key: "permanent", label: "Permanent" },
      { key: "achievements", label: "Achievements" }
    ];
    const view = /* @__PURE__ */ ref("all");
    const countFor = (c) => c === "achievements" ? state2.achievements.filter((a) => !a.unlocked).length : state2.quests.filter((q) => q.status !== "claimed" && questCategory(q) === c).length;
    const isTracked = (q) => t.value.trackAll || t.value.questIds.includes(q.id);
    function ensureManual() {
      if (!t.value.trackAll) return;
      t.value.trackAll = false;
      t.value.questIds = state2.quests.filter((x) => x.status !== "claimed").map((x) => x.id);
      t.value.achievementIds = state2.achievements.filter(isTrackableAchievement).map((a) => a.id);
    }
    function toggleTrack(q) {
      ensureManual();
      const idx = t.value.questIds.indexOf(q.id);
      if (idx >= 0) t.value.questIds.splice(idx, 1);
      else t.value.questIds.push(q.id);
    }
    function move(q, dir) {
      ensureManual();
      const ids = t.value.questIds, seen = active.value.filter(isTracked).map((x) => x.id), to = seen[seen.indexOf(q.id) + dir];
      if (to === void 0 || !ids.includes(q.id)) return;
      ids.splice(ids.indexOf(q.id), 1);
      ids.splice(ids.indexOf(to) + (dir > 0 ? 1 : 0), 0, q.id);
      t.value.sort = "manual";
    }
    const dragId = /* @__PURE__ */ ref(null);
    function onDragStart(q) {
      ensureManual();
      dragId.value = q.id;
    }
    function onDrop(target) {
      if (dragId.value === null || dragId.value === target.id) return;
      const ids = t.value.questIds;
      const from = ids.indexOf(dragId.value), to = ids.indexOf(target.id);
      if (from < 0 || to < 0) return;
      ids.splice(to, 0, ids.splice(from, 1)[0]);
      t.value.sort = "manual";
      dragId.value = null;
    }
    const ordered = computed(() => {
      const byId = new Map(state2.quests.map((q) => [q.id, q]));
      const inList = t.value.trackAll ? state2.quests.map((q) => q.id) : t.value.questIds;
      const first = inList.map((id) => byId.get(id)).filter((q) => !!q);
      const rest = state2.quests.filter((q) => !inList.includes(q.id));
      const all = [...first, ...rest];
      return view.value === "all" || view.value === "achievements" ? all : all.filter((q) => questCategory(q) === view.value);
    });
    const showQuests = computed(() => view.value !== "achievements");
    const showAchievements = computed(() => view.value === "all" || view.value === "achievements");
    async function claim(q) {
      if (claiming.value) return;
      claiming.value = q.id;
      message.value = null;
      try {
        const res = await window.crackedClient.quests.claim(q.id);
        message.value = { ok: res.ok, text: res.message };
        if (res.ok) await refresh2();
      } finally {
        claiming.value = null;
      }
    }
    const claimable = computed(() => state2.quests.filter((q) => q.status === "completed").length);
    const claimAllAt = /* @__PURE__ */ ref(null);
    /** Claims every finished quest, one after the other. */
    async function claimAll() {
      if (claiming.value) return;
      const list = state2.quests.filter((q) => q.status === "completed").map((q) => q.id);
      if (!list.length) return;
      message.value = null;
      const sums = /* @__PURE__ */ new Map();
      let done = 0, error = "";
      try {
        for (const [i, id] of list.entries()) {
          claiming.value = id;
          claimAllAt.value = `${i + 1}/${list.length}`;
          if (i) await new Promise((r) => setTimeout(r, 300));
          let res;
          try {
            res = await window.crackedClient.quests.claim(id);
          } catch (e) {
            res = { ok: false, status: 0, message: e.message };
          }
          if (res.ok) {
            done++;
            for (const r of res.rewards || []) sums.set(r.type, (sums.get(r.type) || 0) + (Number(r.amount) || 0));
            continue;
          }
          error ||= res.message;
          // Signed out, too many requests or server not reachable: the others would fail too.
          if (!res.status || res.status === 401 || res.status === 429 || res.status >= 500) break;
        }
        const got = [...sums].map(([type, amount]) => rewardText({ type, amount })).join(", ");
        message.value = { ok: done === list.length, text: `${done} of ${list.length} quests claimed${got ? `: ${got}` : ""}${error ? `. ${error}` : ""}` };
        await refresh2();
      } finally {
        claiming.value = null;
        claimAllAt.value = null;
      }
    }
    const isAchTracked = (a) => isTrackableAchievement(a) && (t.value.trackAll || t.value.achievementIds.includes(a.id));
    function toggleAchTrack(a) {
      if (!isTrackableAchievement(a)) return;
      ensureManual();
      const idx = t.value.achievementIds.indexOf(a.id);
      if (idx >= 0) t.value.achievementIds.splice(idx, 1);
      else t.value.achievementIds.push(a.id);
    }
    const isHiddenAch = (a) => a.isHidden && !a.unlocked;
    const orderedAchievements = computed(() => {
      const rank = (a) => isHiddenAch(a) ? 2 : a.unlocked ? 1 : 0;
      return [...state2.achievements].sort((a, b) => rank(a) - rank(b) || achievementCompletion(b) - achievementCompletion(a));
    });
    const unlockedCount = computed(() => state2.achievements.filter((a) => a.unlocked).length);
    const rewardText = (r) => r.type === "xp" ? r.amount.toLocaleString(void 0, { useGrouping: "always" }) + " XP" : (r.amount / 100).toLocaleString(void 0, { useGrouping: "always" }) + (r.type === "ambershards" ? " AS" : r.type === "pumpkins" ? " PK" : " CC");
    const ready = computed(() => ordered.value.filter((q) => q.status === "completed")), past = computed(() => ordered.value.filter((q) => q.status === "claimed"));
    const active = computed(() => ordered.value.filter((q) => q.status !== "completed" && q.status !== "claimed"));
    const setOpen = /* @__PURE__ */ ref(false), over = /* @__PURE__ */ ref(null);
    const sumText = (list) => {
      const sums = /* @__PURE__ */ new Map();
      for (const q of list) for (const r of q.template.rewards || []) sums.set(r.type, (sums.get(r.type) || 0) + (Number(r.amount) || 0));
      return [...sums].map(([type, amount]) => rewardText({ type, amount })).join(", ");
    };
    const e = createBaseVNode, icon = (i, size = 15) => createVNode(i, { size, "aria-hidden": "true" });
    const eye = (on, can, title, run) => e("button", { type: "button", class: "qm-eye", "aria-pressed": on, disabled: !can, title, "aria-label": title, onClick: run }, [icon(on ? Eye : EyeOff, 17)]);
    const pay = (list) => e("div", { class: "qm-pay" }, (list || []).map((r, i) => e("span", { key: i }, rewardText(r))));
    const goals = (list, progress) => e("div", { class: "qm-goals" }, (list || []).map((o, i) => {
      const p = objectiveProgress(o, progress);
      return e("div", { key: i, class: "qm-goal" + (p.done ? " is-done" : "") }, [e("span", { title: p.label }, p.label), e("span", null, p.text), e("div", { class: "qm-track" }, [e("i", { style: { width: p.pct + "%" } })])]);
    }));
    const meta = (rarity, parts) => e("div", { class: "qm-meta" }, [rarity ? e("b", { key: "r", style: { color: rarityColor(rarity) } }, rarity) : null, ...parts.filter(Boolean).map((p, i) => typeof p === "string" ? e("span", { key: i }, p) : p)]);
    const name = (n) => e("div", { class: "qm-name", title: n }, n);
    const CATEGORY = { daily: "Daily", weekly: "Weekly", permanent: "Permanent" };
    const left = (q) => {
      if (!q.cycleEndsAt || q.status === "claimed") return null;
      const text = formatCountdown(q.cycleEndsAt, now.value), soon = new Date(q.cycleEndsAt).getTime() - now.value < 36e5;
      return e("span", { key: "left", class: soon ? "soon" : "" }, text === "resetting" ? text : text + " left");
    };
    const questRow = (q) => {
      const on = isTracked(q), done = q.status === "completed", old = q.status === "claimed", c = questCategory(q), drag = on && !done && !old;
      const about = meta(q.template.rarity, [CATEGORY[c], left(q), on && !old && !t.value.show[c] ? "Hidden in the tracker" : null]);
      return e("div", {
        key: q.id,
        class: "qm-row" + (done ? " is-ready" : old ? " is-past" : "") + (over.value === q.id && dragId.value !== null && dragId.value !== q.id ? " is-over" : "") + (dragId.value === q.id ? " is-drag" : ""),
        draggable: drag,
        onDragstart: () => onDragStart(q),
        onDragend: () => { dragId.value = over.value = null; },
        onDragover: (ev) => { if (drag) { ev.preventDefault(); over.value = q.id; } },
        onDrop: () => { onDrop(q); over.value = null; }
      }, [
        old ? e("span", { key: "eye" }) : eye(on, true, on ? "Remove from the tracker" : "Show in the tracker", () => toggleTrack(q)),
        e("div", { key: "about", style: { minWidth: 0 } }, old ? [name(q.template.name)] : [name(q.template.name), e("p", { class: "qm-text", title: q.template.description }, q.template.description || ""), about]),
        old ? null : goals(q.template.objectives, q.progress),
        pay(q.template.rewards),
        e("div", { key: "end", class: "qm-end" }, done ? [e("button", { type: "button", class: "qm-go", disabled: claiming.value !== null, onClick: () => claim(q) }, claiming.value === q.id ? "Claiming" : "Claim")] : old ? "Claimed" : [
          drag ? e("div", { key: "move", class: "qm-move" }, [
            e("button", { type: "button", title: "Move up", "aria-label": "Move up", onClick: () => move(q, -1) }, [icon(ChevronUp, 17)]),
            e("button", { type: "button", title: "Move down", "aria-label": "Move down", onClick: () => move(q, 1) }, [icon(ChevronDown, 17)])
          ]) : null,
          e("span", { key: "pct", class: "qm-pct" }, Math.floor(questCompletion(q) * 100) + "%")
        ])
      ]);
    };
    const achRow = (x) => {
      const can = isTrackableAchievement(x), on = isAchTracked(x), old = x.unlocked || isHiddenAch(x);
      return e("div", { key: "a" + x.id, class: "qm-row" + (old ? " is-past" : "") }, [
        old ? e("span", { key: "eye" }) : eye(on, can, !can ? "No live progress for this achievement" : on ? "Remove from the tracker" : "Show in the tracker", () => toggleAchTrack(x)),
        e("div", { key: "about", style: { minWidth: 0 } }, [
          name(isHiddenAch(x) && x.name === "???" ? "Hidden achievement" : x.name),
          old ? null : e("p", { key: "text", class: "qm-text", title: x.description }, x.description || ""),
          old ? null : meta(x.rarity, [on && !t.value.show.achievements ? "Hidden in the tracker" : null])
        ]),
        old ? null : goals(x.objectives, x.progress),
        pay(x.rewards),
        e("div", { key: "end", class: "qm-end" }, x.unlocked ? x.unlockedAt ? new Date(x.unlockedAt).toLocaleDateString() : "Unlocked" : isHiddenAch(x) ? "Locked" : [e("span", { key: "pct", class: "qm-pct" }, Math.floor(achievementCompletion(x) * 100) + "%")])
      ]);
    };
    const head = (key, title, note, more) => e("div", { key: "head-" + key, class: "qm-head" }, [e("span", null, title), note ? e("small", { key: "note" }, note) : null, more || null]);
    const toggle = (key, label, hint) => createVNode(_sfc_main$6, { key, modelValue: t.value[key], "onUpdate:modelValue": (v) => t.value[key] = v, label, hint });
    const trackerSettings = () => e("div", { key: "set", class: "qm-set" }, [
      e("div", { key: "show", class: "qm-line wide" }, [e("span", null, "Show in the tracker"), e("div", { class: "qm-pick" }, CATEGORIES.map((c) => e("button", { key: c.key, type: "button", class: "qm-chip", "aria-pressed": !!t.value.show[c.key], onClick: () => t.value.show[c.key] = !t.value.show[c.key] }, [icon(t.value.show[c.key] ? Check : EyeOff, 13), e("span", null, c.label)])))]),
      toggle("enabled", "Show tracker in game"),
      toggle("trackAll", "Track everything", "Off: only the quests with an open eye."),
      toggle("showCompleted", "Keep finished quests until claimed"),
      toggle("compact", "Compact rows", "Without progress bars."),
      e("label", { key: "sort", class: "qm-line" }, [e("span", null, "Order"), e("select", { class: "field", value: t.value.sort, onChange: (ev) => t.value.sort = ev.target.value }, [["manual", "My order"], ["progress", "Most progress first"], ["expiry", "Expiring soonest"], ["rarity", "Rarity"]].map(([v, l]) => e("option", { key: v, value: v, selected: t.value.sort === v }, l)))]),
      e("label", { key: "max", class: "qm-line" }, [e("span", null, "Quests on screen"), e("span", { style: { display: "flex", alignItems: "center" } }, [e("input", { type: "range", min: 1, max: 12, value: t.value.maxVisible, style: { "--fill": (t.value.maxVisible - 1) / 11 * 100 + "%" }, onInput: (ev) => t.value.maxVisible = Number(ev.target.value) }), e("output", null, String(t.value.maxVisible))])]),
      e("p", { key: "hint", class: "qm-hint wide" }, "To change the size of the tracker, drag its violet corner while you arrange the overlay.")
    ]);
    const tabs = [{ key: "all", label: "All" }, ...CATEGORIES];
    return () => {
      const s = state2, first = s.loading && !s.loadedAt, list = [];
      if (showQuests.value) {
        if (ready.value.length) list.push(head("ready", "Ready to claim", sumText(ready.value), e("button", { key: "all", type: "button", class: "qm-go", disabled: claiming.value !== null, onClick: claimAll }, claimAllAt.value ? "Claiming " + claimAllAt.value : "Claim all")), ...ready.value.map(questRow));
        if (active.value.length) list.push(head("active", "In progress", view.value === "all" ? "" : { daily: s.dailyResetsAt, weekly: s.weeklyResetsAt }[view.value] ? "New quests in " + formatCountdown(view.value === "daily" ? s.dailyResetsAt : s.weeklyResetsAt, now.value) : ""), ...active.value.map(questRow));
      }
      if (showAchievements.value && s.achievements.length) list.push(head("ach", "Achievements", unlockedCount.value + " of " + s.achievements.length + " unlocked"), ...orderedAchievements.value.map(achRow));
      if (showQuests.value && past.value.length) list.push(head("past", "Claimed", String(past.value.length)), ...past.value.map(questRow));
      if (!list.length && !s.error) list.push(e("div", { key: "empty", class: "qm-empty" }, first ? "Loading quests…" : view.value === "all" ? "No quests right now." : view.value === "achievements" ? "No achievements right now." : "No " + view.value + " quests right now."));
      return e("div", { class: "qm" }, [
        e("div", { key: "bar", class: "qm-bar" }, [
          e("div", { class: "qm-tabs", role: "tablist" }, tabs.map((c) => e("button", { key: c.key, type: "button", role: "tab", class: "qm-tab", "aria-selected": view.value === c.key, onClick: () => view.value = c.key }, [c.label, e("span", { key: "n" }, String(c.key === "all" ? s.quests.filter((q) => q.status !== "claimed").length : countFor(c.key)))]))),
          e("div", { class: "qm-tools" }, [
            e("button", { type: "button", class: "qm-tool qm-auto", "aria-pressed": !!st.s.general.questAutoClaim, title: "Claims the rewards of finished quests by itself", onClick: () => {
              if (st.ready) st.s.general.questAutoClaim = !st.s.general.questAutoClaim;
            } }, [e("span", null, "Auto claim"), e("i")]),
            e("button", { type: "button", class: "qm-tool", "aria-expanded": setOpen.value, onClick: () => setOpen.value = !setOpen.value }, [icon(QmSliders), e("span", null, "Tracker")]),
            e("button", { type: "button", class: "qm-tool", title: "Refresh", "aria-label": "Refresh", disabled: s.loading, onClick: () => void refresh2() }, [createVNode(RefreshCw, { size: 15, class: s.loading ? "animate-spin" : "" })])
          ])
        ]),
        setOpen.value ? trackerSettings() : null,
        s.error ? e("div", { key: "error", class: "qm-note bad", role: "alert" }, "The quests could not be loaded: " + s.error) : null,
        st.s.general.questAutoClaim && s.autoError ? e("div", { key: "auto", class: "qm-note bad", role: "status" }, "Auto claim tries again. " + s.autoError) : null,
        message.value ? e("div", { key: "message", class: "qm-note" + (message.value.ok ? "" : " bad"), role: "status" }, message.value.text) : null,
        e("div", { key: "list", class: "qm-list" }, list)
      ]);
    };
  }
});
const QuestManager = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-0e1d3289"]]);
const allEmotes = [
  { name: "KEKW", emoji: "😂", category: "reaction", free: true },
  { name: "PogChamp", emoji: "😮", category: "reaction", free: true },
  { name: "Sadge", emoji: "😢", category: "reaction", free: true },
  { name: "OMEGALUL", emoji: "🤣", category: "reaction", free: true },
  { name: "monkaS", emoji: "😰", category: "reaction", free: true },
  { name: "PepeHands", emoji: "😭", category: "reaction", free: true },
  { name: "EZ", emoji: "😎", category: "reaction", free: true },
  { name: "Clap", emoji: "👏", category: "reaction", free: true },
  { name: "Hmm", emoji: "🤔", category: "reaction", free: true },
  { name: "Love", emoji: "🥰", category: "reaction", free: true },
  { name: "Fire", emoji: "🔥", category: "vibe", free: true },
  { name: "GG", emoji: "🤝", category: "vibe", free: true },
  { name: "Pray", emoji: "🙏", category: "vibe", free: true },
  { name: "Eyes", emoji: "👀", category: "vibe", free: true },
  { name: "Heart", emoji: "❤️", category: "vibe", free: true },
  { name: "ThumbsUp", emoji: "👍", category: "vibe", free: true },
  { name: "ThumbsDown", emoji: "👎", category: "vibe", free: true },
  { name: "Yes", emoji: "✅", category: "vibe", free: true },
  { name: "Nope", emoji: "❌", category: "vibe", free: true },
  { name: "Pepega", emoji: "🤪", category: "reaction", free: false },
  { name: "catJAM", emoji: "🐱", category: "reaction", free: false },
  { name: "COPIUM", emoji: "🫠", category: "reaction", free: false },
  { name: "BASED", emoji: "💪", category: "reaction", free: false },
  { name: "Rage", emoji: "🤬", category: "reaction", free: false },
  { name: "Shock", emoji: "😱", category: "reaction", free: false },
  { name: "Blush", emoji: "😊", category: "reaction", free: false },
  { name: "Smirk", emoji: "😏", category: "reaction", free: false },
  { name: "Wink", emoji: "😉", category: "reaction", free: false },
  { name: "Drool", emoji: "🤤", category: "reaction", free: false },
  { name: "Sleepy", emoji: "😴", category: "reaction", free: false },
  { name: "Dizzy", emoji: "😵", category: "reaction", free: false },
  { name: "Nerd", emoji: "🤓", category: "reaction", free: false },
  { name: "Cringe", emoji: "😬", category: "reaction", free: false },
  { name: "Pensive", emoji: "😔", category: "reaction", free: false },
  { name: "Sneezy", emoji: "🤧", category: "reaction", free: false },
  { name: "Shush", emoji: "🤫", category: "reaction", free: false },
  { name: "Yawn", emoji: "🥱", category: "reaction", free: false },
  { name: "Melt", emoji: "🫠", category: "reaction", free: false },
  { name: "Pleading", emoji: "🥺", category: "reaction", free: false },
  { name: "Sobbing", emoji: "😩", category: "reaction", free: false },
  { name: "Screaming", emoji: "😫", category: "reaction", free: false },
  { name: "StarEyes", emoji: "🤩", category: "reaction", free: false },
  { name: "Monocle", emoji: "🧐", category: "reaction", free: false },
  { name: "Zipped", emoji: "🤐", category: "reaction", free: false },
  { name: "Nauseated", emoji: "🤢", category: "reaction", free: false },
  { name: "Ghost", emoji: "👻", category: "reaction", free: false },
  { name: "Mindblown", emoji: "🤯", category: "reaction", free: false },
  { name: "Flushed", emoji: "😳", category: "reaction", free: false },
  { name: "Angelic", emoji: "😇", category: "reaction", free: false },
  { name: "Cursed", emoji: "👹", category: "reaction", free: false },
  { name: "Ogre", emoji: "👺", category: "reaction", free: false },
  { name: "Alien", emoji: "👽", category: "reaction", free: false },
  { name: "Robot", emoji: "🤖", category: "reaction", free: false },
  { name: "CatFace", emoji: "😺", category: "reaction", free: false },
  { name: "CatJoy", emoji: "😹", category: "reaction", free: false },
  { name: "CatLove", emoji: "😻", category: "reaction", free: false },
  { name: "CatSmirk", emoji: "😼", category: "reaction", free: false },
  { name: "CatCry", emoji: "😿", category: "reaction", free: false },
  { name: "CatScream", emoji: "🙀", category: "reaction", free: false },
  { name: "SeeNoEvil", emoji: "🙈", category: "reaction", free: false },
  { name: "HearNoEvil", emoji: "🙉", category: "reaction", free: false },
  { name: "SpeakNoEvil", emoji: "🙊", category: "reaction", free: false },
  { name: "WavingHi", emoji: "👋", category: "reaction", free: false },
  { name: "Facepalm", emoji: "🤦", category: "reaction", free: false },
  { name: "Shrug", emoji: "🤷", category: "reaction", free: false },
  { name: "Flex", emoji: "💪", category: "reaction", free: false },
  { name: "Clown", emoji: "🤡", category: "reaction", free: false },
  { name: "Skull", emoji: "💀", category: "reaction", free: false },
  { name: "BrainBig", emoji: "🧠", category: "reaction", free: false },
  { name: "Heartbreak", emoji: "💔", category: "reaction", free: false },
  { name: "Sparkle", emoji: "✨", category: "reaction", free: false },
  { name: "Sweat", emoji: "😓", category: "reaction", free: false },
  { name: "Sassy", emoji: "💅", category: "reaction", free: false },
  { name: "Relieved", emoji: "😌", category: "reaction", free: false },
  { name: "Innocent", emoji: "🥹", category: "reaction", free: false },
  { name: "TongueOut", emoji: "😛", category: "reaction", free: false },
  { name: "Crazy", emoji: "🤪", category: "reaction", free: false },
  { name: "Upside", emoji: "🙃", category: "reaction", free: false },
  { name: "Invisible", emoji: "🫥", category: "reaction", free: false },
  { name: "DottedFace", emoji: "🫠", category: "reaction", free: false },
  { name: "PeekLeft", emoji: "🫣", category: "reaction", free: false },
  { name: "PeekRight", emoji: "🫢", category: "reaction", free: false },
  { name: "BiteLip", emoji: "🫦", category: "reaction", free: false },
  { name: "Exhale", emoji: "😮‍💨", category: "reaction", free: false },
  { name: "CloudHead", emoji: "😶‍🌫️", category: "reaction", free: false },
  { name: "HeartEyes", emoji: "😍", category: "reaction", free: false },
  { name: "KissFace", emoji: "😘", category: "reaction", free: false },
  { name: "Giggle", emoji: "🤭", category: "reaction", free: false },
  { name: "Teary", emoji: "🥲", category: "reaction", free: false },
  { name: "Worried", emoji: "😟", category: "reaction", free: false },
  { name: "GigaChad", emoji: "🗿", category: "meme", free: false },
  { name: "Bruh", emoji: "😐", category: "meme", free: false },
  { name: "SUS", emoji: "🤨", category: "meme", free: false },
  { name: "RIP", emoji: "⚰️", category: "meme", free: false },
  { name: "Stonks", emoji: "📈", category: "meme", free: false },
  { name: "NotStonks", emoji: "📉", category: "meme", free: false },
  { name: "Cap", emoji: "🧢", category: "meme", free: false },
  { name: "NoCap", emoji: "🚫🧢", category: "meme", free: false },
  { name: "W", emoji: "🏆", category: "meme", free: false },
  { name: "L", emoji: "💩", category: "meme", free: false },
  { name: "Ratio", emoji: "📊", category: "meme", free: false },
  { name: "Cope", emoji: "🧴", category: "meme", free: false },
  { name: "Touch", emoji: "🌱", category: "meme", free: false },
  { name: "Slay", emoji: "💅✨", category: "meme", free: false },
  { name: "Bussin", emoji: "🔥🍽️", category: "meme", free: false },
  { name: "Oof", emoji: "💀💨", category: "meme", free: false },
  { name: "Yeet", emoji: "🫳💨", category: "meme", free: false },
  { name: "Sheesh", emoji: "🥶💎", category: "meme", free: false },
  { name: "Vibe", emoji: "🎵😎", category: "meme", free: false },
  { name: "NoU", emoji: "🔄", category: "meme", free: false },
  { name: "SendIt", emoji: "📤", category: "meme", free: false },
  { name: "Bet", emoji: "🎰", category: "meme", free: false },
  { name: "Chad", emoji: "👑🗿", category: "meme", free: false },
  { name: "Sigma", emoji: "🐺", category: "meme", free: false },
  { name: "Alpha", emoji: "🦁", category: "meme", free: false },
  { name: "Beta", emoji: "🐑", category: "meme", free: false },
  { name: "NPC", emoji: "🤖💬", category: "meme", free: false },
  { name: "MainChar", emoji: "🌟👤", category: "meme", free: false },
  { name: "Caught", emoji: "📸🤨", category: "meme", free: false },
  { name: "AFK", emoji: "💤🖥️", category: "meme", free: false },
  { name: "IRL", emoji: "🌍👤", category: "meme", free: false },
  { name: "GG2EZ", emoji: "😎✌️", category: "meme", free: false },
  { name: "Tilted", emoji: "😤📐", category: "meme", free: false },
  { name: "Clutch", emoji: "🫴🏆", category: "meme", free: false },
  { name: "Diff", emoji: "📏", category: "meme", free: false },
  { name: "Trolled", emoji: "🧌", category: "meme", free: false },
  { name: "Baited", emoji: "🎣", category: "meme", free: false },
  { name: "Ded", emoji: "☠️", category: "meme", free: false },
  { name: "Pog", emoji: "😲", category: "meme", free: false },
  { name: "Pepe", emoji: "🐸", category: "meme", free: false },
  { name: "Banger", emoji: "💥🎵", category: "meme", free: false },
  { name: "Flop", emoji: "🐟", category: "meme", free: false },
  { name: "Dank", emoji: "🌿😎", category: "meme", free: false },
  { name: "Boomer", emoji: "👴📰", category: "meme", free: false },
  { name: "Zoomer", emoji: "🧒📱", category: "meme", free: false },
  { name: "Based2", emoji: "🗿💪", category: "meme", free: false },
  { name: "Cracked", emoji: "💎⚡", category: "meme", free: false },
  { name: "Goated", emoji: "🐐👑", category: "meme", free: false },
  { name: "Mid", emoji: "😑", category: "meme", free: false },
  { name: "Peak", emoji: "⛰️✨", category: "meme", free: false },
  { name: "Lowkey", emoji: "🤫🔑", category: "meme", free: false },
  { name: "Highkey", emoji: "📢🔑", category: "meme", free: false },
  { name: "Rent", emoji: "🏠💸", category: "meme", free: false },
  { name: "Touch2", emoji: "🌱🫵", category: "meme", free: false },
  { name: "IceCold", emoji: "🥶🧊", category: "meme", free: false },
  { name: "Cooked", emoji: "🍳😵", category: "meme", free: false },
  { name: "Unhinged", emoji: "🚪🤪", category: "meme", free: false },
  { name: "Phantom", emoji: "👻💨", category: "meme", free: false },
  { name: "Cursed2", emoji: "🫠🌀", category: "meme", free: false },
  { name: "Blessed", emoji: "🙏✨", category: "meme", free: false },
  { name: "Delulu", emoji: "🦄💭", category: "meme", free: false },
  { name: "Salty", emoji: "🧂😤", category: "meme", free: false },
  { name: "Toxic", emoji: "☢️", category: "meme", free: false },
  { name: "Clean", emoji: "🧹✨", category: "meme", free: false },
  { name: "Pressed", emoji: "🫸😤", category: "meme", free: false },
  { name: "Valid", emoji: "✅💯", category: "meme", free: false },
  { name: "Invalid", emoji: "❌🚫", category: "meme", free: false },
  { name: "Devious", emoji: "😈🫦", category: "meme", free: false },
  { name: "Menace", emoji: "😈💀", category: "meme", free: false },
  { name: "Legend", emoji: "🏆🌟", category: "meme", free: false },
  { name: "DinoRage", emoji: "🦖💢", category: "dino", free: false },
  { name: "DinoLove", emoji: "🦕💚", category: "dino", free: false },
  { name: "DinoSleep", emoji: "🦕💤", category: "dino", free: false },
  { name: "DinoRun", emoji: "🦖💨", category: "dino", free: false },
  { name: "DinoEgg", emoji: "🥚✨", category: "dino", free: false },
  { name: "DinoChomp", emoji: "🦖🍖", category: "dino", free: false },
  { name: "DinoKing", emoji: "🦖👑", category: "dino", free: false },
  { name: "DinoHide", emoji: "🦕🌿", category: "dino", free: false },
  { name: "DinoFight", emoji: "🦖⚔️", category: "dino", free: false },
  { name: "DinoRIP", emoji: "🦴☠️", category: "dino", free: false },
  { name: "DinoHatch", emoji: "🥚🐣", category: "dino", free: false },
  { name: "DinoHunt", emoji: "🦖🎯", category: "dino", free: false },
  { name: "DinoSneak", emoji: "🦕👁️", category: "dino", free: false },
  { name: "DinoRoar", emoji: "🦖📢", category: "dino", free: false },
  { name: "DinoSwim", emoji: "🦕🌊", category: "dino", free: false },
  { name: "DinoFly", emoji: "🦅🦴", category: "dino", free: false },
  { name: "DinoNest", emoji: "🪹🥚", category: "dino", free: false },
  { name: "DinoBaby", emoji: "🐣🦖", category: "dino", free: false },
  { name: "DinoAlpha", emoji: "🦖🔱", category: "dino", free: false },
  { name: "DinoPack", emoji: "🦖🦖🦖", category: "dino", free: false },
  { name: "DinoStar", emoji: "🦖⭐", category: "dino", free: false },
  { name: "DinoChill", emoji: "🦕😎", category: "dino", free: false },
  { name: "DinoScared", emoji: "🦕😱", category: "dino", free: false },
  { name: "DinoHungry", emoji: "🦖🤤", category: "dino", free: false },
  { name: "DinoFull", emoji: "🦖😋", category: "dino", free: false },
  { name: "DinoMad", emoji: "🦖😡", category: "dino", free: false },
  { name: "DinoSad", emoji: "🦕😢", category: "dino", free: false },
  { name: "DinoHappy", emoji: "🦕😄", category: "dino", free: false },
  { name: "DinoDance", emoji: "🦖💃", category: "dino", free: false },
  { name: "DinoFlex", emoji: "🦖💪", category: "dino", free: false },
  { name: "DinoThink", emoji: "🦕🤔", category: "dino", free: false },
  { name: "DinoDrink", emoji: "🦖🍵", category: "dino", free: false },
  { name: "DinoMeteor", emoji: "🦖☄️", category: "dino", free: false },
  { name: "DinoFossil", emoji: "🦴🪨", category: "dino", free: false },
  { name: "DinoVolcano", emoji: "🦖🌋", category: "dino", free: false },
  { name: "DinoJungle", emoji: "🦕🌴", category: "dino", free: false },
  { name: "DinoNight", emoji: "🦖🌙", category: "dino", free: false },
  { name: "DinoRain", emoji: "🦕🌧️", category: "dino", free: false },
  { name: "DinoSun", emoji: "🦖☀️", category: "dino", free: false },
  { name: "DinoBone", emoji: "🦴✨", category: "dino", free: false },
  { name: "DinoTRex", emoji: "🦖🔥", category: "dino", free: false },
  { name: "DinoRaptor", emoji: "🦖⚡", category: "dino", free: false },
  { name: "DinoTricer", emoji: "🦕🛡️", category: "dino", free: false },
  { name: "DinoPtero", emoji: "🦅💨", category: "dino", free: false },
  { name: "DinoStego", emoji: "🦕🌿", category: "dino", free: false },
  { name: "DinoBronto", emoji: "🦕🌳", category: "dino", free: false },
  { name: "DinoSpino", emoji: "🦖🌊", category: "dino", free: false },
  { name: "DinoAnkyl", emoji: "🦕🔨", category: "dino", free: false },
  { name: "DinoPara", emoji: "🦕📯", category: "dino", free: false },
  { name: "DinoVelo", emoji: "🦖🏃", category: "dino", free: false },
  { name: "DinoCarno", emoji: "🦖😈", category: "dino", free: false },
  { name: "DinoDilo", emoji: "🦖💦", category: "dino", free: false },
  { name: "DinoGalli", emoji: "🦖🏃‍♂️", category: "dino", free: false },
  { name: "DinoCompy", emoji: "🐣🦴", category: "dino", free: false },
  { name: "DinoHerbi", emoji: "🦕🥬", category: "dino", free: false },
  { name: "DinoCarni", emoji: "🦖🥩", category: "dino", free: false },
  { name: "DinoApex", emoji: "🦖👑🔥", category: "dino", free: false },
  { name: "DinoJuv", emoji: "🐣🌱", category: "dino", free: false },
  { name: "DinoAdult", emoji: "🦖🌟", category: "dino", free: false },
  { name: "DinoElder", emoji: "🦕👴", category: "dino", free: false },
  { name: "Ice", emoji: "🥶", category: "vibe", free: false },
  { name: "Salute", emoji: "🫡", category: "vibe", free: false },
  { name: "Party", emoji: "🎉", category: "vibe", free: false },
  { name: "Zap", emoji: "⚡", category: "vibe", free: false },
  { name: "Evil", emoji: "😈", category: "vibe", free: false },
  { name: "Chill", emoji: "😌🎵", category: "vibe", free: false },
  { name: "Hype", emoji: "🔥🎊", category: "vibe", free: false },
  { name: "Zen", emoji: "🧘✨", category: "vibe", free: false },
  { name: "Grind", emoji: "⚙️💪", category: "vibe", free: false },
  { name: "Lazy", emoji: "🦥💤", category: "vibe", free: false },
  { name: "Energy", emoji: "⚡🔋", category: "vibe", free: false },
  { name: "Chaos", emoji: "🌪️💥", category: "vibe", free: false },
  { name: "Peace", emoji: "☮️🕊️", category: "vibe", free: false },
  { name: "Comfy", emoji: "🛋️☕", category: "vibe", free: false },
  { name: "Cozy", emoji: "🧣🍵", category: "vibe", free: false },
  { name: "Spooky", emoji: "👻🎃", category: "vibe", free: false },
  { name: "Festive", emoji: "🎄🎁", category: "vibe", free: false },
  { name: "Summer", emoji: "☀️🏖️", category: "vibe", free: false },
  { name: "Rainy", emoji: "🌧️☔", category: "vibe", free: false },
  { name: "Stormy", emoji: "⛈️⚡", category: "vibe", free: false },
  { name: "Sunny", emoji: "☀️😊", category: "vibe", free: false },
  { name: "Snowy", emoji: "❄️⛄", category: "vibe", free: false },
  { name: "Windy", emoji: "🌬️🍃", category: "vibe", free: false },
  { name: "Golden", emoji: "✨🌟", category: "vibe", free: false },
  { name: "Dark", emoji: "🌑🖤", category: "vibe", free: false },
  { name: "Bright", emoji: "💡🌞", category: "vibe", free: false },
  { name: "Magic", emoji: "🪄✨", category: "vibe", free: false },
  { name: "Lucky", emoji: "🍀🎲", category: "vibe", free: false },
  { name: "Cursed3", emoji: "🌀👁️", category: "vibe", free: false },
  { name: "Blessed2", emoji: "👼✨", category: "vibe", free: false },
  { name: "Royal", emoji: "👑💎", category: "vibe", free: false },
  { name: "Pirate", emoji: "🏴‍☠️🗡️", category: "vibe", free: false },
  { name: "Ninja", emoji: "🥷🌑", category: "vibe", free: false },
  { name: "Viking", emoji: "⚔️🛡️", category: "vibe", free: false },
  { name: "Wizard", emoji: "🧙‍♂️🔮", category: "vibe", free: false },
  { name: "Knight", emoji: "🗡️🛡️", category: "vibe", free: false },
  { name: "Dragon", emoji: "🐉🔥", category: "vibe", free: false },
  { name: "Phoenix", emoji: "🦅🔥", category: "vibe", free: false },
  { name: "Toxic2", emoji: "☢️💚", category: "vibe", free: false },
  { name: "Atomic", emoji: "⚛️💥", category: "vibe", free: false },
  { name: "Stealth", emoji: "🫥🌫️", category: "vibe", free: false },
  { name: "Speed", emoji: "💨🏎️", category: "vibe", free: false },
  { name: "Power", emoji: "⚡💥", category: "vibe", free: false },
  { name: "Tank", emoji: "🛡️🪨", category: "vibe", free: false },
  { name: "Snipe", emoji: "🎯🔫", category: "vibe", free: false },
  { name: "Medic", emoji: "💉❤️", category: "vibe", free: false },
  { name: "Scout", emoji: "🔭👁️", category: "vibe", free: false },
  { name: "Builder", emoji: "🔨🧱", category: "vibe", free: false },
  { name: "Farmer", emoji: "🌾🧑‍🌾", category: "vibe", free: false },
  { name: "Chef", emoji: "👨‍🍳🍳", category: "vibe", free: false },
  { name: "Doge", emoji: "🐕", category: "animals", free: false },
  { name: "Catto", emoji: "🐈", category: "animals", free: false },
  { name: "Monke", emoji: "🐒", category: "animals", free: false },
  { name: "Birb", emoji: "🐦", category: "animals", free: false },
  { name: "Snek", emoji: "🐍", category: "animals", free: false },
  { name: "Froggy", emoji: "🐸", category: "animals", free: false },
  { name: "Bunny", emoji: "🐰", category: "animals", free: false },
  { name: "Fox", emoji: "🦊", category: "animals", free: false },
  { name: "Wolf", emoji: "🐺", category: "animals", free: false },
  { name: "Bear", emoji: "🐻", category: "animals", free: false },
  { name: "Panda", emoji: "🐼", category: "animals", free: false },
  { name: "Penguin", emoji: "🐧", category: "animals", free: false },
  { name: "Owl", emoji: "🦉", category: "animals", free: false },
  { name: "Eagle", emoji: "🦅", category: "animals", free: false },
  { name: "Shark", emoji: "🦈", category: "animals", free: false },
  { name: "Whale", emoji: "🐋", category: "animals", free: false },
  { name: "Octopus", emoji: "🐙", category: "animals", free: false },
  { name: "Crab", emoji: "🦀", category: "animals", free: false },
  { name: "Butterfly", emoji: "🦋", category: "animals", free: false },
  { name: "Bee", emoji: "🐝", category: "animals", free: false },
  { name: "Spider", emoji: "🕷️", category: "animals", free: false },
  { name: "Scorpion", emoji: "🦂", category: "animals", free: false },
  { name: "Turtle", emoji: "🐢", category: "animals", free: false },
  { name: "Lizard", emoji: "🦎", category: "animals", free: false },
  { name: "Croc", emoji: "🐊", category: "animals", free: false },
  { name: "Unicorn", emoji: "🦄", category: "animals", free: false },
  { name: "Lion", emoji: "🦁", category: "animals", free: false },
  { name: "Tiger", emoji: "🐯", category: "animals", free: false },
  { name: "Elephant", emoji: "🐘", category: "animals", free: false },
  { name: "Giraffe", emoji: "🦒", category: "animals", free: false },
  { name: "Hippo", emoji: "🦛", category: "animals", free: false },
  { name: "Rhino", emoji: "🦏", category: "animals", free: false },
  { name: "Gorilla", emoji: "🦍", category: "animals", free: false },
  { name: "Sloth", emoji: "🦥", category: "animals", free: false },
  { name: "Koala", emoji: "🐨", category: "animals", free: false },
  { name: "Bat", emoji: "🦇", category: "animals", free: false },
  { name: "Parrot", emoji: "🦜", category: "animals", free: false },
  { name: "Flamingo", emoji: "🦩", category: "animals", free: false },
  { name: "Peacock", emoji: "🦚", category: "animals", free: false },
  { name: "Duck", emoji: "🦆", category: "animals", free: false },
  { name: "Hedgehog", emoji: "🦔", category: "animals", free: false },
  { name: "Hamster", emoji: "🐹", category: "animals", free: false },
  { name: "Mouse", emoji: "🐭", category: "animals", free: false },
  { name: "Pig", emoji: "🐷", category: "animals", free: false },
  { name: "Cow", emoji: "🐄", category: "animals", free: false },
  { name: "Horse", emoji: "🐴", category: "animals", free: false },
  { name: "Sheep", emoji: "🐑", category: "animals", free: false },
  { name: "Goat", emoji: "🐐", category: "animals", free: false },
  { name: "Chicken", emoji: "🐔", category: "animals", free: false },
  { name: "Dolphin", emoji: "🐬", category: "animals", free: false },
  { name: "Fish", emoji: "🐟", category: "animals", free: false },
  { name: "Blowfish", emoji: "🐡", category: "animals", free: false },
  { name: "Jellyfish", emoji: "🪼", category: "animals", free: false },
  { name: "Snail", emoji: "🐌", category: "animals", free: false },
  { name: "Ant", emoji: "🐜", category: "animals", free: false },
  { name: "Ladybug", emoji: "🐞", category: "animals", free: false },
  { name: "Caterpillar", emoji: "🐛", category: "animals", free: false },
  { name: "Worm", emoji: "🪱", category: "animals", free: false },
  { name: "Lobster", emoji: "🦞", category: "animals", free: false },
  { name: "Shrimp", emoji: "🦐", category: "animals", free: false },
  { name: "Pizza", emoji: "🍕", category: "food", free: false },
  { name: "Burger", emoji: "🍔", category: "food", free: false },
  { name: "Taco", emoji: "🌮", category: "food", free: false },
  { name: "Sushi", emoji: "🍣", category: "food", free: false },
  { name: "Ramen", emoji: "🍜", category: "food", free: false },
  { name: "Steak", emoji: "🥩", category: "food", free: false },
  { name: "Fries", emoji: "🍟", category: "food", free: false },
  { name: "HotDog", emoji: "🌭", category: "food", free: false },
  { name: "Donut", emoji: "🍩", category: "food", free: false },
  { name: "Cookie", emoji: "🍪", category: "food", free: false },
  { name: "Cake", emoji: "🎂", category: "food", free: false },
  { name: "IceCream", emoji: "🍦", category: "food", free: false },
  { name: "Chocolate", emoji: "🍫", category: "food", free: false },
  { name: "Coffee", emoji: "☕", category: "food", free: false },
  { name: "Tea", emoji: "🍵", category: "food", free: false },
  { name: "Boba", emoji: "🧋", category: "food", free: false },
  { name: "Beer", emoji: "🍺", category: "food", free: false },
  { name: "Wine", emoji: "🍷", category: "food", free: false },
  { name: "Cocktail", emoji: "🍹", category: "food", free: false },
  { name: "Juice", emoji: "🧃", category: "food", free: false },
  { name: "Apple", emoji: "🍎", category: "food", free: false },
  { name: "Banana", emoji: "🍌", category: "food", free: false },
  { name: "Watermelon", emoji: "🍉", category: "food", free: false },
  { name: "Grapes", emoji: "🍇", category: "food", free: false },
  { name: "Strawberry", emoji: "🍓", category: "food", free: false },
  { name: "Cherry", emoji: "🍒", category: "food", free: false },
  { name: "Peach", emoji: "🍑", category: "food", free: false },
  { name: "Avocado", emoji: "🥑", category: "food", free: false },
  { name: "Pepper", emoji: "🌶️", category: "food", free: false },
  { name: "Corn", emoji: "🌽", category: "food", free: false },
  { name: "Carrot", emoji: "🥕", category: "food", free: false },
  { name: "Broccoli", emoji: "🥦", category: "food", free: false },
  { name: "Mushroom", emoji: "🍄", category: "food", free: false },
  { name: "Peanut", emoji: "🥜", category: "food", free: false },
  { name: "Egg", emoji: "🥚", category: "food", free: false },
  { name: "Bacon", emoji: "🥓", category: "food", free: false },
  { name: "Popcorn", emoji: "🍿", category: "food", free: false },
  { name: "Pretzel", emoji: "🥨", category: "food", free: false },
  { name: "Bread", emoji: "🍞", category: "food", free: false },
  { name: "Croissant", emoji: "🥐", category: "food", free: false },
  { name: "Pancake", emoji: "🥞", category: "food", free: false },
  { name: "Waffle", emoji: "🧇", category: "food", free: false },
  { name: "Candy", emoji: "🍬", category: "food", free: false },
  { name: "Lollipop", emoji: "🍭", category: "food", free: false },
  { name: "Pie", emoji: "🥧", category: "food", free: false },
  { name: "Burrito", emoji: "🌯", category: "food", free: false },
  { name: "Dumpling", emoji: "🥟", category: "food", free: false },
  { name: "Curry", emoji: "🍛", category: "food", free: false },
  { name: "Pasta", emoji: "🍝", category: "food", free: false },
  { name: "Lobster2", emoji: "🦞🍽️", category: "food", free: false },
  { name: "GG2", emoji: "🎮🤝", category: "gaming", free: false },
  { name: "Respawn", emoji: "💫🔄", category: "gaming", free: false },
  { name: "Headshot", emoji: "🎯💀", category: "gaming", free: false },
  { name: "Victory", emoji: "🏆🎊", category: "gaming", free: false },
  { name: "Defeat", emoji: "💀📉", category: "gaming", free: false },
  { name: "LevelUp", emoji: "⬆️✨", category: "gaming", free: false },
  { name: "BossKill", emoji: "👑💀", category: "gaming", free: false },
  { name: "Loot", emoji: "📦✨", category: "gaming", free: false },
  { name: "Rare", emoji: "💎🔵", category: "gaming", free: false },
  { name: "Epic", emoji: "💜⚡", category: "gaming", free: false },
  { name: "Legendary2", emoji: "🟡🌟", category: "gaming", free: false },
  { name: "Noob", emoji: "🐣🎮", category: "gaming", free: false },
  { name: "Pro", emoji: "💎🎮", category: "gaming", free: false },
  { name: "Hacker", emoji: "💻🕵️", category: "gaming", free: false },
  { name: "Lag", emoji: "📶❌", category: "gaming", free: false },
  { name: "DC", emoji: "🔌❌", category: "gaming", free: false },
  { name: "Queue", emoji: "⏳🎮", category: "gaming", free: false },
  { name: "Rage2", emoji: "🎮🤬", category: "gaming", free: false },
  { name: "Carry", emoji: "🏋️🎮", category: "gaming", free: false },
  { name: "Feed", emoji: "💀💀💀", category: "gaming", free: false },
  { name: "Clutch2", emoji: "🎮🫴", category: "gaming", free: false },
  { name: "Camp", emoji: "⛺🎯", category: "gaming", free: false },
  { name: "Rush", emoji: "🏃💨", category: "gaming", free: false },
  { name: "Flank", emoji: "↩️🗡️", category: "gaming", free: false },
  { name: "Revive", emoji: "💚🔄", category: "gaming", free: false },
  { name: "Heal", emoji: "💚✨", category: "gaming", free: false },
  { name: "Shield", emoji: "🛡️✨", category: "gaming", free: false },
  { name: "Sword", emoji: "⚔️", category: "gaming", free: false },
  { name: "Bow", emoji: "🏹", category: "gaming", free: false },
  { name: "Bomb", emoji: "💣", category: "gaming", free: false },
  { name: "Potion", emoji: "🧪", category: "gaming", free: false },
  { name: "Scroll", emoji: "📜✨", category: "gaming", free: false },
  { name: "Gem", emoji: "💎", category: "gaming", free: false },
  { name: "Gold", emoji: "🪙", category: "gaming", free: false },
  { name: "Key", emoji: "🗝️", category: "gaming", free: false },
  { name: "Chest", emoji: "🗃️✨", category: "gaming", free: false },
  { name: "Map", emoji: "🗺️", category: "gaming", free: false },
  { name: "Compass", emoji: "🧭", category: "gaming", free: false },
  { name: "Dice", emoji: "🎲", category: "gaming", free: false },
  { name: "Controller", emoji: "🎮", category: "gaming", free: false },
  { name: "Keyboard", emoji: "⌨️", category: "gaming", free: false },
  { name: "Mouse2", emoji: "🖱️", category: "gaming", free: false },
  { name: "Monitor", emoji: "🖥️", category: "gaming", free: false },
  { name: "VR", emoji: "🥽", category: "gaming", free: false },
  { name: "Joystick", emoji: "🕹️", category: "gaming", free: false },
  { name: "Trophy", emoji: "🏆", category: "gaming", free: false },
  { name: "Medal", emoji: "🏅", category: "gaming", free: false },
  { name: "Crown", emoji: "👑", category: "gaming", free: false },
  { name: "Star", emoji: "⭐", category: "gaming", free: false },
  { name: "XP", emoji: "✨📊", category: "gaming", free: false },
  { name: "Rocket", emoji: "🚀", category: "space", free: false },
  { name: "Moon", emoji: "🌙", category: "space", free: false },
  { name: "Sun2", emoji: "☀️", category: "space", free: false },
  { name: "StarShoot", emoji: "🌠", category: "space", free: false },
  { name: "Galaxy", emoji: "🌌", category: "space", free: false },
  { name: "Planet", emoji: "🪐", category: "space", free: false },
  { name: "Comet", emoji: "☄️", category: "space", free: false },
  { name: "UFO", emoji: "🛸", category: "space", free: false },
  { name: "Satellite", emoji: "🛰️", category: "space", free: false },
  { name: "Astronaut", emoji: "👨‍🚀", category: "space", free: false },
  { name: "Eclipse", emoji: "🌑☀️", category: "space", free: false },
  { name: "Nebula", emoji: "🌌✨", category: "space", free: false },
  { name: "BlackHole", emoji: "🕳️🌀", category: "space", free: false },
  { name: "Orbit", emoji: "🔄🪐", category: "space", free: false },
  { name: "Lunar", emoji: "🌕🌑", category: "space", free: false },
  { name: "Solar", emoji: "☀️💫", category: "space", free: false },
  { name: "Mars", emoji: "🔴🪐", category: "space", free: false },
  { name: "Venus", emoji: "🟡✨", category: "space", free: false },
  { name: "Jupiter", emoji: "🟤🪐", category: "space", free: false },
  { name: "Saturn", emoji: "🪐💍", category: "space", free: false },
  { name: "Mercury", emoji: "⚪🌡️", category: "space", free: false },
  { name: "Neptune", emoji: "🔵🌊", category: "space", free: false },
  { name: "Pluto", emoji: "🤍❄️", category: "space", free: false },
  { name: "Asteroid", emoji: "🪨💫", category: "space", free: false },
  { name: "Telescope", emoji: "🔭🌟", category: "space", free: false },
  { name: "Constellation", emoji: "⭐🔗", category: "space", free: false },
  { name: "Aurora", emoji: "🌌💚", category: "space", free: false },
  { name: "Supernova", emoji: "💥⭐", category: "space", free: false },
  { name: "Wormhole", emoji: "🌀🕳️", category: "space", free: false },
  { name: "LaunchPad", emoji: "🚀🔥", category: "space", free: false },
  { name: "SpaceWalk", emoji: "👨‍🚀🌌", category: "space", free: false },
  { name: "MoonBase", emoji: "🌑🏠", category: "space", free: false },
  { name: "AlienFace", emoji: "👽💚", category: "space", free: false },
  { name: "Warp", emoji: "💫🌀", category: "space", free: false },
  { name: "Gravity", emoji: "🍎⬇️", category: "space", free: false },
  { name: "ZeroG", emoji: "🧑‍🚀💫", category: "space", free: false },
  { name: "StarMap", emoji: "🗺️⭐", category: "space", free: false },
  { name: "LightSpeed", emoji: "💡💨", category: "space", free: false },
  { name: "DarkMatter", emoji: "🟣🌑", category: "space", free: false },
  { name: "BigBang", emoji: "💥🌌", category: "space", free: false },
  { name: "Goal", emoji: "⚽🥅", category: "sports", free: false },
  { name: "Dunk", emoji: "🏀🔥", category: "sports", free: false },
  { name: "HomeRun", emoji: "⚾💥", category: "sports", free: false },
  { name: "Touchdown", emoji: "🏈🎉", category: "sports", free: false },
  { name: "KO", emoji: "🥊💥", category: "sports", free: false },
  { name: "Swim", emoji: "🏊💦", category: "sports", free: false },
  { name: "Ski", emoji: "⛷️❄️", category: "sports", free: false },
  { name: "Surf", emoji: "🏄🌊", category: "sports", free: false },
  { name: "Skate", emoji: "🛹💨", category: "sports", free: false },
  { name: "Bike", emoji: "🚴💨", category: "sports", free: false },
  { name: "Run", emoji: "🏃💨", category: "sports", free: false },
  { name: "Lift", emoji: "🏋️💪", category: "sports", free: false },
  { name: "Yoga", emoji: "🧘‍♀️✨", category: "sports", free: false },
  { name: "Boxing", emoji: "🥊🔥", category: "sports", free: false },
  { name: "Tennis", emoji: "🎾", category: "sports", free: false },
  { name: "Golf", emoji: "⛳🏌️", category: "sports", free: false },
  { name: "Hockey", emoji: "🏒🥅", category: "sports", free: false },
  { name: "Rugby", emoji: "🏉💪", category: "sports", free: false },
  { name: "Cricket", emoji: "🏏", category: "sports", free: false },
  { name: "Archery", emoji: "🏹🎯", category: "sports", free: false },
  { name: "Fencing", emoji: "🤺⚔️", category: "sports", free: false },
  { name: "Climbing", emoji: "🧗⛰️", category: "sports", free: false },
  { name: "Diving", emoji: "🤿🌊", category: "sports", free: false },
  { name: "Sailing", emoji: "⛵🌊", category: "sports", free: false },
  { name: "Fishing2", emoji: "🎣🐟", category: "sports", free: false },
  { name: "Camping", emoji: "⛺🌲", category: "sports", free: false },
  { name: "Hiking", emoji: "🥾⛰️", category: "sports", free: false },
  { name: "Racing", emoji: "🏎️💨", category: "sports", free: false },
  { name: "Podium", emoji: "🥇🏆", category: "sports", free: false },
  { name: "Whistle", emoji: "📣🏃", category: "sports", free: false },
  { name: "Ping", emoji: "🏓", category: "sports", free: false },
  { name: "Bowling", emoji: "🎳", category: "sports", free: false },
  { name: "Dart", emoji: "🎯", category: "sports", free: false },
  { name: "Pool", emoji: "🎱", category: "sports", free: false },
  { name: "Chess", emoji: "♟️", category: "sports", free: false },
  { name: "MartialArts", emoji: "🥋", category: "sports", free: false },
  { name: "Wrestling", emoji: "🤼", category: "sports", free: false },
  { name: "Gymnastics", emoji: "🤸", category: "sports", free: false },
  { name: "Snowboard", emoji: "🏂❄️", category: "sports", free: false },
  { name: "Karate", emoji: "🥋🔥", category: "sports", free: false }
];
const emoteMap = new Map(allEmotes.map((e) => [e.name.toLowerCase(), e]));
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function renderChatText(text, escaped = false) {
  const base = escaped ? text : escapeHtml(text);
  return base.replace(/:([a-zA-Z0-9_]+):/g, (match, name) => {
    const e = emoteMap.get(String(name).toLowerCase());
    return e ? `<span class="chat-emote" title=":${e.name}:">${e.emoji}</span>` : match;
  });
}
function emotesByCategory(unlocked) {
  const cats = /* @__PURE__ */ new Map();
  for (const e of allEmotes) {
    if (!e.free && !unlocked.has(e.name)) continue;
    if (!cats.has(e.category)) cats.set(e.category, []);
    cats.get(e.category).push(e);
  }
  return [...cats.entries()].map(([category, emotes]) => ({ category, emotes }));
}
const _hoisted_1$3 = { class: "flex h-full min-h-0 flex-col" };
const _hoisted_2$3 = {
  key: 0,
  class: "flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center text-sm text-white/40"
};
const _hoisted_3$3 = {
  key: 0,
  class: "flex items-center justify-between border-b border-white/5 px-2 py-1.5 text-[11px]"
};
const _hoisted_4$3 = {
  key: 1,
  class: "py-4 text-center text-white/30"
};
const _hoisted_5$3 = { class: "text-white/25" };
const _hoisted_6$3 = ["innerHTML"];
const _hoisted_7$3 = {
  key: 1,
  class: "relative border-t border-white/5 p-2"
};
const _hoisted_8$3 = { class: "flex items-center gap-1.5" };
const _hoisted_9$3 = ["onKeydown"];
const _hoisted_10$3 = ["disabled"];
const _hoisted_11$2 = {
  key: 0,
  class: "absolute bottom-full left-2 right-2 mb-1 max-h-48 overflow-y-auto border border-white/10 bg-steel-900/95 p-2 text-lg shadow-panel"
};
const _hoisted_12$2 = { class: "eyebrow mb-0.5" };
const _hoisted_13$2 = { class: "flex flex-wrap gap-0.5" };
const _hoisted_14$2 = ["title", "onClick"];
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "ClanChatPane",
  props: {
    compact: { type: Boolean, default: false },
    interactive: { type: Boolean, default: true },
    maxItems: { default: 200 }
  },
  setup(__props) {
    const props = __props;
    const { state: state2, showClan, hideClan, sendClan, loadClanChat: loadClanChat2 } = useSocial();
    const text = /* @__PURE__ */ ref("");
    const showEmotes = /* @__PURE__ */ ref(false);
    const list = /* @__PURE__ */ ref(null);
    const input = /* @__PURE__ */ ref(null);
    const items = computed(() => state2.clan.messages.slice(-props.maxItems));
    const emoteGroups = computed(() => emotesByCategory(new Set(state2.unlockedEmotes)));
    function scrollBottom() {
      nextTick(() => {
        if (list.value) list.value.scrollTop = list.value.scrollHeight;
      });
    }
    watch(() => items.value.length, scrollBottom);
    onMounted(() => {
      scrollBottom();
      if (props.interactive) showClan();
    });
    onBeforeUnmount(() => {
      if (props.interactive) hideClan();
    });
    async function send() {
      const t = text.value.trim();
      if (!t) return;
      text.value = "";
      showEmotes.value = false;
      await sendClan(t);
      nextTick(() => input.value?.focus());
    }
    function addEmote(name) {
      text.value += (text.value && !text.value.endsWith(" ") ? " " : "") + `:${name}: `;
    }
    const time = (iso) => new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        !unref(state2).clan.info ? (openBlock(), createElementBlock("div", _hoisted_2$3, [
          createVNode(unref(Shield), { class: "h-8 w-8 text-white/15" }),
          _cache[3] || (_cache[3] = createBaseVNode("span", null, "Clan chat is for clan members. Join or create a clan on dinoden.gg.", -1))
        ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          !__props.compact ? (openBlock(), createElementBlock("div", _hoisted_3$3, [
            createBaseVNode("span", {
              class: "font-bold uppercase tracking-[0.15em]",
              style: normalizeStyle({ color: unref(state2).clan.info.color })
            }, "[" + toDisplayString(unref(state2).clan.info.tag) + "] " + toDisplayString(unref(state2).clan.info.name), 5),
            _cache[4] || (_cache[4] = createBaseVNode("span", { class: "text-white/30" }, "Members only", -1))
          ])) : createCommentVNode("", true),
          createBaseVNode("div", {
            ref_key: "list",
            ref: list,
            class: normalizeClass(["min-h-0 flex-1 overflow-y-auto px-2 py-1", __props.compact ? "text-[11px]" : "text-[12.5px]"])
          }, [
            unref(state2).clan.hasMore && __props.interactive ? (openBlock(), createElementBlock("button", {
              key: 0,
              type: "button",
              class: "mb-1 w-full text-center text-[10px] text-white/30 hover:text-white/60",
              onClick: _cache[0] || (_cache[0] = ($event) => unref(loadClanChat2)(items.value[0]?.id))
            }, "Load older")) : createCommentVNode("", true),
            !items.value.length ? (openBlock(), createElementBlock("div", _hoisted_4$3, "Clan chat is quiet. Say hi to your clan.")) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (m) => {
              return openBlock(), createElementBlock("div", {
                key: m.id,
                class: "chat-line"
              }, [
                createBaseVNode("span", _hoisted_5$3, toDisplayString(time(m.createdAt)), 1),
                createBaseVNode("span", {
                  class: "font-bold",
                  style: normalizeStyle({ color: unref(state2).clan.info.color || "#4cc9e0" })
                }, toDisplayString(m.user.username), 5),
                _cache[5] || (_cache[5] = createBaseVNode("span", { class: "text-white/30" }, ":", -1)),
                createBaseVNode("span", {
                  class: "chat-text text-white/70",
                  innerHTML: unref(renderChatText)(m.text)
                }, null, 8, _hoisted_6$3)
              ]);
            }), 128))
          ], 2),
          __props.interactive ? (openBlock(), createElementBlock("div", _hoisted_7$3, [
            createBaseVNode("div", _hoisted_8$3, [
              withDirectives(createBaseVNode("input", {
                ref_key: "input",
                ref: input,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => text.value = $event),
                class: "field !py-1.5 text-sm",
                placeholder: "Message your clan…",
                maxlength: "500",
                onKeydown: withKeys(withModifiers(send, ["prevent"]), ["enter"])
              }, null, 40, _hoisted_9$3), [
                [vModelText, text.value]
              ]),
              createBaseVNode("button", {
                type: "button",
                class: "btn btn-ghost !px-2 !py-1.5",
                title: "Emotes",
                onClick: _cache[2] || (_cache[2] = ($event) => showEmotes.value = !showEmotes.value)
              }, [
                createVNode(unref(Smile), { class: "h-4 w-4" })
              ]),
              createBaseVNode("button", {
                type: "button",
                class: "btn !px-2.5 !py-1.5",
                disabled: !text.value.trim(),
                onClick: send
              }, [
                createVNode(unref(Send), { class: "h-4 w-4" })
              ], 8, _hoisted_10$3)
            ]),
            showEmotes.value ? (openBlock(), createElementBlock("div", _hoisted_11$2, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(emoteGroups.value, (g) => {
                return openBlock(), createElementBlock("div", {
                  key: g.category,
                  class: "mb-1"
                }, [
                  createBaseVNode("div", _hoisted_12$2, toDisplayString(g.category), 1),
                  createBaseVNode("div", _hoisted_13$2, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(g.emotes, (e) => {
                      return openBlock(), createElementBlock("button", {
                        key: e.name,
                        type: "button",
                        class: "h-7 w-7 hover:bg-white/10",
                        title: `:${e.name}:`,
                        onClick: ($event) => addEmote(e.name)
                      }, toDisplayString(e.emoji), 9, _hoisted_14$2);
                    }), 128))
                  ])
                ]);
              }), 128))
            ])) : createCommentVNode("", true)
          ])) : createCommentVNode("", true)
        ], 64))
      ]);
    };
  }
});
const ClanChatPane = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-acee9723"]]);
const _hoisted_1$2 = { class: "flex h-full min-h-0 flex-col" };
const _hoisted_2$2 = { class: "flex items-center justify-between gap-2 border-b border-white/5 px-2 py-1.5 text-[11px] text-white/40" };
const _hoisted_3$2 = { class: "flex items-center gap-1" };
const _hoisted_4$2 = {
  key: 0,
  class: "border-b border-white/5 bg-black/20"
};
const _hoisted_5$2 = { class: "flex items-center gap-1.5 p-2" };
const _hoisted_6$2 = ["onKeydown"];
const _hoisted_7$2 = {
  key: 0,
  class: "max-h-56 overflow-y-auto border-t border-white/5"
};
const _hoisted_8$2 = ["onMouseenter", "onClick"];
const _hoisted_9$2 = {
  class: "h-7 w-7 shrink-0 overflow-hidden bg-black/40",
  style: { "border": "1px solid rgba(255,255,255,0.08)" }
};
const _hoisted_10$2 = ["src"];
const _hoisted_11$1 = { class: "min-w-0 flex-1" };
const _hoisted_12$1 = { class: "truncate text-sm font-semibold text-white" };
const _hoisted_13$1 = { class: "text-[10px] text-white/30" };
const _hoisted_14$1 = { class: "truncate font-mono text-[10px] text-white/35" };
const _hoisted_15$1 = ["title", "disabled", "onClick"];
const _hoisted_16$1 = {
  key: 1,
  class: "px-3 pb-2 text-[11px] text-white/35"
};
const _hoisted_17$1 = {
  key: 2,
  class: "px-3 pb-2 text-[11px] text-white/30"
};
const _hoisted_18$1 = { class: "min-h-0 flex-1 overflow-y-auto" };
const _hoisted_19$1 = {
  key: 0,
  class: "border-b border-amber-500/20 bg-amber-500/5 px-2 py-1.5"
};
const _hoisted_20$1 = ["src"];
const _hoisted_21$1 = { class: "min-w-0 flex-1 truncate text-white" };
const _hoisted_22$1 = ["disabled", "onClick"];
const _hoisted_23$1 = ["disabled", "onClick"];
const _hoisted_24$1 = {
  key: 0,
  class: "eyebrow px-2 pt-2 pb-0.5"
};
const _hoisted_25$1 = {
  class: "relative h-8 w-8 shrink-0 overflow-hidden bg-black/40",
  style: { "border": "1px solid rgba(255,255,255,0.08)" }
};
const _hoisted_26$1 = ["src"];
const _hoisted_27$1 = { class: "min-w-0 flex-1" };
const _hoisted_28$1 = { class: "truncate text-sm font-semibold text-white" };
const _hoisted_29 = { class: "text-[10px] text-white/30" };
const _hoisted_30 = { class: "truncate text-[11px] text-white/40" };
const _hoisted_31 = {
  key: 0,
  class: "mt-1 flex flex-wrap gap-1"
};
const _hoisted_32 = ["title"];
const _hoisted_33 = {
  key: 0,
  class: "req req-cost"
};
const _hoisted_34 = { class: "flex shrink-0 items-center gap-0.5" };
const _hoisted_35 = ["onClick"];
const _hoisted_36 = ["title", "disabled", "onClick"];
const _hoisted_37 = ["title", "disabled", "onClick"];
const _hoisted_38 = {
  key: 0,
  class: "ml-1 text-[10px]"
};
const _hoisted_39 = {
  key: 1,
  class: "py-6 text-center text-sm text-white/30"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "FriendsPane",
  emits: ["dm"],
  setup(__props, { emit: __emit }) {
    const emit2 = __emit;
    const { state: state2, pendingRequests, loadFriends: loadFriends2, toast: toast2 } = useSocial();
    const live = useLive();
    const busy = /* @__PURE__ */ ref(null);
    const confirmKey = /* @__PURE__ */ ref(null);
    const showAdd = /* @__PURE__ */ ref(false);
    onMounted(() => {
      if (Date.now() - state2.friendsLoadedAt > 15e3) void loadFriends2();
    });
    const requestUser = (r) => r.user || r.sender || r.receiver || null;
    const searchInput = /* @__PURE__ */ ref(null);
    const query = /* @__PURE__ */ ref("");
    const results = /* @__PURE__ */ ref([]);
    const searching = /* @__PURE__ */ ref(false);
    const searched = /* @__PURE__ */ ref(false);
    const highlighted = /* @__PURE__ */ ref(-1);
    let searchTimer = null;
    let searchSeq = 0;
    const isSteamId = (s) => /^7656\d{13}$/.test(s);
    function openAdd() {
      showAdd.value = !showAdd.value;
      if (showAdd.value) void nextTick(() => searchInput.value?.focus());
      else resetSearch();
    }
    function resetSearch() {
      query.value = "";
      results.value = [];
      searched.value = false;
      highlighted.value = -1;
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
    }
    watch(query, (q) => {
      if (searchTimer) clearTimeout(searchTimer);
      highlighted.value = -1;
      const t = q.trim();
      if (t.length < 2) {
        results.value = [];
        searched.value = false;
        searching.value = false;
        return;
      }
      searchTimer = setTimeout(() => void runSearch(t), 250);
    });
    async function runSearch(t) {
      const seq = ++searchSeq;
      searching.value = true;
      try {
        const r = await window.crackedClient.social.search(t);
        if (seq !== searchSeq) return;
        results.value = (r.users || []).map((u) => ({ ...u, relation: u.relation || "none", allowFriendRequests: u.allowFriendRequests !== false, friendshipId: u.friendshipId ?? null, requestId: u.requestId ?? null }));
        searched.value = true;
        highlighted.value = results.value.length ? 0 : -1;
      } catch (e) {
        if (seq === searchSeq) {
          results.value = [];
          searched.value = true;
          toast2(e.message || "Search failed");
        }
      } finally {
        if (seq === searchSeq) searching.value = false;
      }
    }
    const refreshSearch = () => {
      const t = query.value.trim();
      if (t.length >= 2) void runSearch(t);
    };
    async function addUser(u) {
      if (u.relation === "friend" || u.relation === "pending_sent" || !u.allowFriendRequests) return;
      if (u.relation === "pending_received" && u.requestId) {
        await run(`acc${u.requestId}`, window.crackedClient.social.acceptRequest(u.requestId));
        refreshSearch();
        return;
      }
      await run(`add${u.id}`, window.crackedClient.social.sendRequest(u.steamId));
      refreshSearch();
    }
    async function submitSearch() {
      const t = query.value.trim();
      if (highlighted.value >= 0 && results.value[highlighted.value]) {
        await addUser(results.value[highlighted.value]);
        return;
      }
      if (isSteamId(t) && !results.value.length && !searching.value) {
        await run("add", window.crackedClient.social.sendRequest(t));
        refreshSearch();
      }
    }
    function moveHighlight(delta) {
      if (!results.value.length) return;
      highlighted.value = (highlighted.value + delta + results.value.length) % results.value.length;
    }
    function relationLabel(u) {
      if (u.relation === "friend") return "Friends";
      if (u.relation === "pending_sent") return "Pending";
      if (u.relation === "pending_received") return "Accept";
      if (!u.allowFriendRequests) return "Closed";
      return "Add";
    }
    const relationTitle = (u) => u.relation === "friend" ? "Already friends" : u.relation === "pending_sent" ? "Friend request pending" : u.relation === "pending_received" ? `${u.username} sent you a request. Click to accept` : !u.allowFriendRequests ? "This user is not accepting friend requests" : `Send ${u.username} a friend request`;
    onBeforeUnmount(() => {
      if (searchTimer) clearTimeout(searchTimer);
    });
    const favSettings = useSettings();
    const favIds = computed(() => new Set(favSettings.s.general.favFriends || []));
    const isFav = (f) => favIds.value.has(f.id);
    function setFav(f, on) {
      // Before the settings are read nothing can be saved.
      if (!favSettings.ready) return;
      const rest = (favSettings.s.general.favFriends || []).filter((id) => id !== f.id);
      favSettings.s.general.favFriends = on ? [...rest, f.id] : rest;
    }
    const FAV_ORDER = { in_game: 0, online: 1 };
    const groups = computed(() => {
      const others = state2.friends.filter((f) => !isFav(f));
      return {
        favourites: state2.friends.filter(isFav).sort((a, b) => (FAV_ORDER[a.status] ?? 2) - (FAV_ORDER[b.status] ?? 2) || (a.username || "").localeCompare(b.username || "")),
        inGame: others.filter((f) => f.status === "in_game"),
        online: others.filter((f) => f.status === "online"),
        offline: others.filter((f) => f.status === "offline")
      };
    });
    async function run(key, p2, reload = true) {
      busy.value = key;
      try {
        const r = await p2;
        toast2(r.message);
        if (r.ok && reload) await loadFriends2();
      } finally {
        busy.value = null;
      }
    }
    const currencyLabel = (c) => c === "AMBERSHARDS" ? "AS" : "CC";
    function teleport(f) {
      const info = state2.teleportInfo;
      if (!info.enabled) {
        toast2("Teleport is currently disabled");
        return;
      }
      if (info.cost > 0 && confirmKey.value !== `tp${f.id}`) {
        confirmKey.value = `tp${f.id}`;
        return;
      }
      confirmKey.value = null;
      void run(`tp${f.id}`, window.crackedClient.social.teleportTo(f.id), false).then(async () => {
        const rt = await window.crackedClient.overlay.runtime().catch(() => null);
        if (rt?.mode === "social") void window.crackedClient.overlay.setMode("none");
      });
    }
    function remove2(f) {
      if (confirmKey.value !== `rm${f.id}`) {
        confirmKey.value = `rm${f.id}`;
        return;
      }
      confirmKey.value = null;
      void run(`rm${f.id}`, window.crackedClient.social.removeFriend(f.friendshipId)).then(() => {
        if (isFav(f) && !state2.friends.some((x) => x.id === f.id)) setFav(f, false);
      });
    }
    const accept = (id) => run(`acc${id}`, window.crackedClient.social.acceptRequest(id));
    const decline = (id) => run(`dec${id}`, window.crackedClient.social.declineRequest(id));
    const norm = (s) => (s || "").replace(/^BP_/, "").replace(/_C$/, "").toLowerCase();
    function teleportChecks(f) {
      const me = live.self;
      return [
        { key: "ingame", label: "You in game", ok: !!me.online && !me.isDead },
        { key: "server", label: "Same server", ok: !!f.serverName && !!me.serverName && f.serverName === me.serverName, hint: f.serverName || "" },
        { key: "species", label: "Same species", ok: !!f.dinoClass && !!me.dinoClass && norm(f.dinoClass) === norm(me.dinoClass), hint: `${prettyDino(f.dinoClass)} vs ${prettyDino(me.dinoClass)}` },
        { key: "health", label: "Health 99%+", ok: (me.health ?? 0) > 0.99, hint: `${Math.round((me.health ?? 0) * 100)}%` },
        { key: "stamina", label: "Stamina 50%+", ok: (me.stamina ?? 0) > 0.5, hint: `${Math.round((me.stamina ?? 0) * 100)}%` }
      ];
    }
    const teleportHint = (f) => teleportChecks(f).filter((c) => !c.ok).map((c) => c.label + (c.hint ? ` (${c.hint})` : "")).join(", ");
    const since = (iso) => iso ? new Date(iso).toLocaleDateString() : "";
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("span", null, toDisplayString(unref(state2).friends.length) + " friends · " + toDisplayString(groups.value.inGame.length) + " in game", 1),
          createBaseVNode("span", _hoisted_3$2, [
            createBaseVNode("button", {
              type: "button",
              class: normalizeClass(["btn btn-ghost !px-1.5 !py-1", { "!border-white/20 !bg-white/10 text-white": showAdd.value }]),
              title: "Add friend (search by name or Steam ID)",
              onClick: openAdd
            }, [
              createVNode(unref(UserPlus), { class: "h-3.5 w-3.5" })
            ], 2),
            createBaseVNode("button", {
              type: "button",
              class: "btn btn-ghost !px-1.5 !py-1",
              title: "Refresh",
              onClick: _cache[0] || (_cache[0] = //@ts-ignore
              (...args) => unref(loadFriends2) && unref(loadFriends2)(...args))
            }, [
              createVNode(unref(RefreshCw), { class: "h-3.5 w-3.5" })
            ])
          ])
        ]),
        showAdd.value ? (openBlock(), createElementBlock("div", _hoisted_4$2, [
          createBaseVNode("div", _hoisted_5$2, [
            searching.value ? (openBlock(), createBlock(unref(LoaderCircle), {
              key: 0,
              class: "h-3.5 w-3.5 shrink-0 animate-spin text-white/40"
            })) : (openBlock(), createBlock(unref(Search), {
              key: 1,
              class: "h-3.5 w-3.5 shrink-0 text-white/30"
            })),
            withDirectives(createBaseVNode("input", {
              ref_key: "searchInput",
              ref: searchInput,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => query.value = $event),
              class: "field !py-1 text-sm",
              placeholder: "Username or Steam ID 7656…",
              autocomplete: "off",
              spellcheck: "false",
              onKeydown: [
                withKeys(withModifiers(submitSearch, ["prevent"]), ["enter"]),
                _cache[2] || (_cache[2] = withKeys(withModifiers(($event) => moveHighlight(1), ["prevent"]), ["down"])),
                _cache[3] || (_cache[3] = withKeys(withModifiers(($event) => moveHighlight(-1), ["prevent"]), ["up"])),
                withKeys(withModifiers(openAdd, ["prevent"]), ["esc"])
              ]
            }, null, 40, _hoisted_6$2), [
              [vModelText, query.value]
            ]),
            query.value ? (openBlock(), createElementBlock("button", {
              key: 2,
              type: "button",
              class: "btn btn-ghost !px-1.5 !py-1",
              title: "Clear",
              onClick: _cache[4] || (_cache[4] = ($event) => {
                resetSearch();
                searchInput.value?.focus();
              })
            }, [
              createVNode(unref(X), { class: "h-3.5 w-3.5" })
            ])) : createCommentVNode("", true)
          ]),
          results.value.length ? (openBlock(), createElementBlock("div", _hoisted_7$2, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(results.value, (u, i) => {
              return openBlock(), createElementBlock("div", {
                key: u.id,
                class: normalizeClass(["result", { "result-hi": i === highlighted.value }]),
                onMouseenter: ($event) => highlighted.value = i,
                onClick: ($event) => addUser(u)
              }, [
                createBaseVNode("div", _hoisted_9$2, [
                  u.avatar ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: u.avatar,
                    class: "h-full w-full object-cover",
                    alt: ""
                  }, null, 8, _hoisted_10$2)) : createCommentVNode("", true)
                ]),
                createBaseVNode("div", _hoisted_11$1, [
                  createBaseVNode("div", _hoisted_12$1, [
                    createTextVNode(toDisplayString(u.username) + " ", 1),
                    createBaseVNode("span", _hoisted_13$1, "Lv " + toDisplayString(u.level), 1)
                  ]),
                  createBaseVNode("div", _hoisted_14$1, toDisplayString(u.steamId), 1)
                ]),
                createBaseVNode("button", {
                  type: "button",
                  class: normalizeClass(["btn !px-2 !py-1 text-[11px]", { "btn-ghost": u.relation !== "none" && u.relation !== "pending_received", "!border-emerald-400/40 !bg-emerald-500/15 text-emerald-200": u.relation === "pending_received" }]),
                  title: relationTitle(u),
                  disabled: !!busy.value || u.relation === "friend" || u.relation === "pending_sent" || !u.allowFriendRequests && u.relation === "none",
                  onClick: withModifiers(($event) => addUser(u), ["stop"])
                }, [
                  u.relation === "friend" || u.relation === "pending_received" ? (openBlock(), createBlock(unref(Check), {
                    key: 0,
                    class: "h-3 w-3"
                  })) : u.relation === "pending_sent" ? (openBlock(), createBlock(unref(Clock), {
                    key: 1,
                    class: "h-3 w-3"
                  })) : (openBlock(), createBlock(unref(UserPlus), {
                    key: 2,
                    class: "h-3 w-3"
                  })),
                  createTextVNode(" " + toDisplayString(relationLabel(u)), 1)
                ], 10, _hoisted_15$1)
              ], 42, _hoisted_8$2);
            }), 128))
          ])) : searched.value && !searching.value ? (openBlock(), createElementBlock("div", _hoisted_16$1, [
            isSteamId(query.value.trim()) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createTextVNode("No account with this Steam ID yet. Press Enter to try sending a request anyway.")
            ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode("No players found. Try the exact name or a Steam ID.")
            ], 64))
          ])) : query.value.trim().length < 2 ? (openBlock(), createElementBlock("div", _hoisted_17$1, "Type at least 2 characters. ↑↓ to pick, Enter to add.")) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_18$1, [
          unref(pendingRequests) ? (openBlock(), createElementBlock("div", _hoisted_19$1, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "eyebrow mb-1 !text-amber-300/70" }, "Friend requests", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(state2).requests.received, (r) => {
              return openBlock(), createElementBlock("div", {
                key: r.id,
                class: "flex items-center gap-2 py-1 text-sm"
              }, [
                requestUser(r)?.avatar ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: requestUser(r).avatar,
                  class: "h-6 w-6 object-cover",
                  alt: ""
                }, null, 8, _hoisted_20$1)) : createCommentVNode("", true),
                createBaseVNode("span", _hoisted_21$1, toDisplayString(requestUser(r)?.username || "Unknown player"), 1),
                createBaseVNode("button", {
                  type: "button",
                  class: "btn !px-2 !py-1 text-xs",
                  disabled: !!busy.value,
                  onClick: ($event) => accept(r.id)
                }, [
                  createVNode(unref(Check), { class: "h-3.5 w-3.5" })
                ], 8, _hoisted_22$1),
                createBaseVNode("button", {
                  type: "button",
                  class: "btn btn-ghost !px-2 !py-1 text-xs",
                  disabled: !!busy.value,
                  onClick: ($event) => decline(r.id)
                }, [
                  createVNode(unref(X), { class: "h-3.5 w-3.5" })
                ], 8, _hoisted_23$1)
              ]);
            }), 128))
          ])) : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (list, key) => {
            return openBlock(), createElementBlock(Fragment, { key }, [
              list.length ? (openBlock(), createElementBlock("div", _hoisted_24$1, toDisplayString(key === "favourites" ? "★ Favourites" : key === "inGame" ? "In game" : key === "online" ? "On the website" : "Offline"), 1)) : createCommentVNode("", true),
              (openBlock(true), createElementBlock(Fragment, null, renderList(list, (f) => {
                return openBlock(), createElementBlock("div", {
                  key: f.id,
                  class: normalizeClass(["friend", { "opacity-60": f.status === "offline" && !isFav(f) }])
                }, [
                  createBaseVNode("div", _hoisted_25$1, [
                    f.avatar ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: f.avatar,
                      class: "h-full w-full object-cover",
                      alt: ""
                    }, null, 8, _hoisted_26$1)) : createCommentVNode("", true),
                    createBaseVNode("span", {
                      class: normalizeClass(["absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-steel-900", f.status === "in_game" ? "bg-emerald-400" : f.status === "online" ? "bg-sky-400" : "bg-white/25"])
                    }, null, 2)
                  ]),
                  createBaseVNode("div", _hoisted_27$1, [
                    createBaseVNode("div", _hoisted_28$1, [
                      createTextVNode(toDisplayString(f.username) + " ", 1),
                      createBaseVNode("span", _hoisted_29, "Lv " + toDisplayString(f.level), 1)
                    ]),
                    createBaseVNode("div", _hoisted_30, [
                      f.status === "in_game" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createTextVNode(toDisplayString(unref(prettyDino)(f.dinoClass)) + " · " + toDisplayString(f.serverName), 1)
                      ], 64)) : f.status === "online" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createTextVNode("Online")
                      ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                        createTextVNode("Last seen " + toDisplayString(since(f.lastOnlineAt)), 1)
                      ], 64))
                    ]),
                    f.status === "in_game" && unref(state2).teleportInfo.enabled ? (openBlock(), createElementBlock("div", _hoisted_31, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(teleportChecks(f), (c) => {
                        return openBlock(), createElementBlock("span", {
                          key: c.key,
                          class: normalizeClass(["req", c.ok ? "req-ok" : "req-bad"]),
                          title: c.hint || c.label
                        }, toDisplayString(c.ok ? "✓" : "✗") + " " + toDisplayString(c.label), 11, _hoisted_32);
                      }), 128)),
                      unref(state2).teleportInfo.cost > 0 ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(unref(state2).teleportInfo.cost.toLocaleString()) + " " + toDisplayString(currencyLabel(unref(state2).teleportInfo.currency)), 1)) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true)
                  ]),
                  createBaseVNode("div", _hoisted_34, [
                    createBaseVNode("button", {
                      type: "button",
                      class: "btn btn-ghost !px-1.5 !py-1",
                      title: isFav(f) ? "Remove from favourites" : "Add to favourites",
                      "aria-pressed": isFav(f),
                      onClick: ($event) => setFav(f, !isFav(f))
                    }, [
                      createVNode(unref(FavStar), { class: "h-3.5 w-3.5", style: normalizeStyle(isFav(f) ? { color: "#fbbf24", fill: "#fbbf24" } : {}) }, null, 8, ["style"])
                    ], 8, ["title", "aria-pressed", "onClick"]),
                    createBaseVNode("button", {
                      type: "button",
                      class: "btn btn-ghost !px-1.5 !py-1",
                      title: "Message",
                      onClick: ($event) => emit2("dm", f)
                    }, [
                      createVNode(unref(MessageSquare), { class: "h-3.5 w-3.5" })
                    ], 8, _hoisted_35),
                    f.status === "in_game" && unref(state2).teleportInfo.enabled ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      type: "button",
                      class: normalizeClass(["btn !px-2 !py-1 text-[11px]", { "btn-ghost": !!teleportHint(f), "btn-rust": confirmKey.value === `tp${f.id}` }]),
                      title: teleportHint(f) || (unref(state2).teleportInfo.cost > 0 ? `Teleport to ${f.username} (${unref(state2).teleportInfo.cost.toLocaleString()} ${currencyLabel(unref(state2).teleportInfo.currency)})` : `Teleport to ${f.username}`),
                      disabled: !!busy.value || !!teleportHint(f),
                      onClick: ($event) => teleport(f)
                    }, [
                      createVNode(unref(Zap), { class: "h-3.5 w-3.5" }),
                      createTextVNode(" " + toDisplayString(confirmKey.value === `tp${f.id}` ? `Pay ${unref(state2).teleportInfo.cost.toLocaleString()} ${currencyLabel(unref(state2).teleportInfo.currency)}?` : "Teleport"), 1)
                    ], 10, _hoisted_36)) : createCommentVNode("", true),
                    createBaseVNode("button", {
                      type: "button",
                      class: normalizeClass(["btn btn-ghost !px-1.5 !py-1 hover:text-red-300", { "!border-red-400/50 !bg-red-500/15 text-red-200": confirmKey.value === `rm${f.id}` }]),
                      title: confirmKey.value === `rm${f.id}` ? "Click again to remove" : "Remove friend",
                      disabled: !!busy.value,
                      onClick: ($event) => remove2(f)
                    }, [
                      createVNode(unref(UserMinus), { class: "h-3.5 w-3.5" }),
                      confirmKey.value === `rm${f.id}` ? (openBlock(), createElementBlock("span", _hoisted_38, "Sure?")) : createCommentVNode("", true)
                    ], 10, _hoisted_37)
                  ])
                ], 2);
              }), 128))
            ], 64);
          }), 128)),
          !unref(state2).friends.length ? (openBlock(), createElementBlock("div", _hoisted_39, "No friends yet. Use the + button to search players by name or Steam ID.")) : createCommentVNode("", true)
        ])
      ]);
    };
  }
});
const FriendsPane = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-844c591f"]]);
const _hoisted_1$1 = { class: "flex h-full min-h-0 flex-col" };
const _hoisted_2$1 = { class: "border-b border-white/5 px-2 py-1.5 text-[11px] text-white/40" };
const _hoisted_3$1 = { class: "min-h-0 flex-1 overflow-y-auto" };
const _hoisted_4$1 = {
  key: 0,
  class: "py-6 text-center text-sm text-white/30"
};
const _hoisted_5$1 = ["onClick"];
const _hoisted_6$1 = {
  class: "relative h-9 w-9 shrink-0 overflow-hidden bg-black/40",
  style: { "border": "1px solid rgba(255,255,255,0.08)" }
};
const _hoisted_7$1 = ["src"];
const _hoisted_8$1 = { class: "min-w-0 flex-1 text-left" };
const _hoisted_9$1 = { class: "flex items-center justify-between gap-2" };
const _hoisted_10$1 = { class: "truncate text-sm font-semibold text-white" };
const _hoisted_11 = { class: "shrink-0 text-[10px] text-white/30" };
const _hoisted_12 = {
  key: 0,
  class: "text-white/30"
};
const _hoisted_13 = {
  key: 0,
  class: "shrink-0 rounded-full bg-emerald-500 px-1.5 text-[10px] font-bold text-black"
};
const _hoisted_14 = { class: "flex items-center gap-2 border-b border-white/5 px-2 py-1.5" };
const _hoisted_15 = ["src"];
const _hoisted_16 = { class: "text-sm font-semibold text-white" };
const _hoisted_17 = {
  key: 1,
  class: "py-6 text-center text-white/30"
};
const _hoisted_18 = ["innerHTML"];
const _hoisted_19 = { class: "mt-0.5 text-right text-[9px] text-white/30" };
const _hoisted_20 = {
  key: 0,
  class: "ml-1 text-emerald-300/70"
};
const _hoisted_21 = { class: "relative border-t border-white/5 p-2" };
const _hoisted_22 = { class: "flex items-center gap-1.5" };
const _hoisted_23 = ["placeholder", "onKeydown"];
const _hoisted_24 = ["disabled"];
const _hoisted_25 = {
  key: 0,
  class: "absolute bottom-full left-2 right-2 mb-1 max-h-48 overflow-y-auto border border-white/10 bg-steel-900/95 p-2 text-lg shadow-panel"
};
const _hoisted_26 = { class: "eyebrow mb-0.5" };
const _hoisted_27 = { class: "flex flex-wrap gap-0.5" };
const _hoisted_28 = ["title", "onClick"];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "DmPane",
  props: {
    open: {}
  },
  setup(__props) {
    const props = __props;
    const { state: state2, loadThreads: loadThreads2, loadConversation: loadConversation2, sendDm } = useSocial();
    const authState = useAuthState();
    const me = computed(() => authState.auth.status === "signed-in" ? authState.auth.user.id : -1);
    const active = /* @__PURE__ */ ref(props.open ?? null);
    const text = /* @__PURE__ */ ref("");
    const showEmotes = /* @__PURE__ */ ref(false);
    const list = /* @__PURE__ */ ref(null);
    const input = /* @__PURE__ */ ref(null);
    function focusInput() {
      nextTick(() => input.value?.focus());
    }
    const conv = computed(() => active.value ? state2.conversations[active.value.id] : null);
    const emoteGroups = computed(() => emotesByCategory(new Set(state2.unlockedEmotes)));
    async function openThread(u) {
      active.value = u;
      focusInput();
      try {
        await loadConversation2(u.id);
      } catch {
      }
      void window.crackedClient.social.dmRead(u.id);
      scrollBottom();
      focusInput();
    }
    function scrollBottom() {
      nextTick(() => {
        if (list.value) list.value.scrollTop = list.value.scrollHeight;
      });
    }
    watch(() => conv.value?.messages.length, scrollBottom);
    watch(() => props.open, (u) => {
      if (u) void openThread(u);
    });
    onMounted(() => {
      void loadThreads2();
      if (props.open) void openThread(props.open);
    });
    async function send() {
      const t = text.value.trim();
      if (!t || !active.value) return;
      text.value = "";
      showEmotes.value = false;
      await sendDm(active.value.id, t);
      focusInput();
    }
    function addEmote(name) {
      text.value += (text.value && !text.value.endsWith(" ") ? " " : "") + `:${name}: `;
    }
    const time = (iso) => new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const day = (iso) => new Date(iso).toLocaleDateString();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        !active.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createBaseVNode("div", _hoisted_2$1, toDisplayString(unref(state2).threads.length) + " conversations", 1),
          createBaseVNode("div", _hoisted_3$1, [
            !unref(state2).threads.length ? (openBlock(), createElementBlock("div", _hoisted_4$1, "No messages yet. Open a friend and press the message icon.")) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(state2).threads, (t) => {
              return openBlock(), createElementBlock("button", {
                key: t.partner.id,
                type: "button",
                class: "thread",
                onClick: ($event) => openThread(t.partner)
              }, [
                createBaseVNode("div", _hoisted_6$1, [
                  t.partner.avatar ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: t.partner.avatar,
                    class: "h-full w-full object-cover",
                    alt: ""
                  }, null, 8, _hoisted_7$1)) : createCommentVNode("", true)
                ]),
                createBaseVNode("div", _hoisted_8$1, [
                  createBaseVNode("div", _hoisted_9$1, [
                    createBaseVNode("span", _hoisted_10$1, toDisplayString(t.partner.username), 1),
                    createBaseVNode("span", _hoisted_11, toDisplayString(day(t.lastMessage.createdAt)) + " " + toDisplayString(time(t.lastMessage.createdAt)), 1)
                  ]),
                  createBaseVNode("div", {
                    class: normalizeClass(["truncate text-[11px]", t.unread ? "text-white/80" : "text-white/40"])
                  }, [
                    t.lastMessage.senderId === me.value ? (openBlock(), createElementBlock("span", _hoisted_12, "You: ")) : createCommentVNode("", true),
                    createTextVNode(toDisplayString(t.lastMessage.text), 1)
                  ], 2)
                ]),
                t.unread ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(t.unread), 1)) : createCommentVNode("", true)
              ], 8, _hoisted_5$1);
            }), 128))
          ])
        ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createBaseVNode("div", _hoisted_14, [
            createBaseVNode("button", {
              type: "button",
              class: "btn btn-ghost !px-1.5 !py-1",
              onClick: _cache[0] || (_cache[0] = ($event) => active.value = null)
            }, [
              createVNode(unref(ArrowLeft), { class: "h-3.5 w-3.5" })
            ]),
            active.value.avatar ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: active.value.avatar,
              class: "h-6 w-6 object-cover",
              alt: ""
            }, null, 8, _hoisted_15)) : createCommentVNode("", true),
            createBaseVNode("span", _hoisted_16, toDisplayString(active.value.username), 1)
          ]),
          createBaseVNode("div", {
            ref_key: "list",
            ref: list,
            class: "min-h-0 flex-1 overflow-y-auto px-2 py-2 text-[12.5px]"
          }, [
            conv.value?.hasMore ? (openBlock(), createElementBlock("button", {
              key: 0,
              type: "button",
              class: "mb-2 w-full text-center text-[11px] text-white/30 hover:text-white/60",
              onClick: _cache[1] || (_cache[1] = ($event) => unref(loadConversation2)(active.value.id, conv.value.messages[0]?.id))
            }, "Load older")) : createCommentVNode("", true),
            conv.value && !conv.value.messages.length && !conv.value.loading ? (openBlock(), createElementBlock("div", _hoisted_17, "Say hi.")) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(conv.value?.messages || [], (m) => {
              return openBlock(), createElementBlock("div", {
                key: m.id,
                class: normalizeClass(["mb-1 flex", m.senderId === me.value ? "justify-end" : "justify-start"])
              }, [
                createBaseVNode("div", {
                  class: normalizeClass(["max-w-[78%] px-2.5 py-1.5", m.senderId === me.value ? "bg-emerald-500/20 border border-emerald-500/25" : "bg-white/[0.05] border border-white/10"])
                }, [
                  createBaseVNode("div", {
                    class: "break-words text-white/85",
                    innerHTML: unref(renderChatText)(m.text)
                  }, null, 8, _hoisted_18),
                  createBaseVNode("div", _hoisted_19, [
                    createTextVNode(toDisplayString(time(m.createdAt)), 1),
                    m.senderId === me.value && m.readAt ? (openBlock(), createElementBlock("span", _hoisted_20, "read")) : createCommentVNode("", true)
                  ])
                ], 2)
              ], 2);
            }), 128))
          ], 512),
          createBaseVNode("div", _hoisted_21, [
            createBaseVNode("div", _hoisted_22, [
              withDirectives(createBaseVNode("input", {
                ref_key: "input",
                ref: input,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => text.value = $event),
                class: "field !py-1.5 text-sm",
                placeholder: `Message ${active.value.username}…`,
                maxlength: "1000",
                autofocus: "",
                onKeydown: withKeys(withModifiers(send, ["prevent"]), ["enter"])
              }, null, 40, _hoisted_23), [
                [vModelText, text.value]
              ]),
              createBaseVNode("button", {
                type: "button",
                class: "btn btn-ghost !px-2 !py-1.5",
                onClick: _cache[3] || (_cache[3] = ($event) => showEmotes.value = !showEmotes.value)
              }, [
                createVNode(unref(Smile), { class: "h-4 w-4" })
              ]),
              createBaseVNode("button", {
                type: "button",
                class: "btn !px-2.5 !py-1.5",
                disabled: !text.value.trim(),
                onClick: send
              }, [
                createVNode(unref(Send), { class: "h-4 w-4" })
              ], 8, _hoisted_24)
            ]),
            showEmotes.value ? (openBlock(), createElementBlock("div", _hoisted_25, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(emoteGroups.value, (g) => {
                return openBlock(), createElementBlock("div", {
                  key: g.category,
                  class: "mb-1"
                }, [
                  createBaseVNode("div", _hoisted_26, toDisplayString(g.category), 1),
                  createBaseVNode("div", _hoisted_27, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(g.emotes, (e) => {
                      return openBlock(), createElementBlock("button", {
                        key: e.name,
                        type: "button",
                        class: "h-7 w-7 hover:bg-white/10",
                        title: `:${e.name}:`,
                        onClick: ($event) => addEmote(e.name)
                      }, toDisplayString(e.emoji), 9, _hoisted_28);
                    }), 128))
                  ])
                ]);
              }), 128))
            ])) : createCommentVNode("", true)
          ])
        ], 64))
      ]);
    };
  }
});
const DmPane = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-8d9e4187"]]);
const _hoisted_1 = { class: "flex h-full min-h-0 flex-col" };
const _hoisted_2 = { class: "flex items-center gap-1 border-b border-white/10 px-2 pt-1" };
const _hoisted_3 = {
  key: 0,
  class: "badge"
};
const _hoisted_4 = {
  key: 0,
  class: "badge"
};
const _hoisted_5 = {
  key: 0,
  class: "badge"
};
const _hoisted_6 = {
  key: 0,
  class: "flex items-center gap-2 border-b border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm"
};
const _hoisted_7 = { class: "min-w-0 flex-1 truncate text-white/85" };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = {
  key: 1,
  class: "border-b border-white/5 px-3 py-1.5 text-[11px] text-emerald-300/80"
};
const _hoisted_10 = { class: "min-h-0 flex-1" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SocialHub",
  props: {
    initialTab: { default: "friends" }
  },
  setup(__props) {
    const dd = window.crackedClient;
    const props = __props;
    const { state: state2, unreadDm, pendingRequests, loadClanChat: loadClanChat2, loadFriends: loadFriends2 } = useSocial();
    onMounted(() => {
      void loadClanChat2();
      void loadFriends2();
    });
    const tab = /* @__PURE__ */ ref(props.initialTab);
    const dmOpen = /* @__PURE__ */ ref(null);
    async function acceptTeleport() {
      const req = state2.teleport.incoming;
      if (!req) return;
      const r = await dd.social.teleportAccept(req.requestId);
      if (r.ok) {
        state2.teleport.incoming = null;
        void dd.overlay.setMode("none");
      } else state2.toasts.push({ id: Date.now(), text: r.message, at: Date.now() });
    }
    function openDm(f) {
      dmOpen.value = { id: f.id, steamId: f.steamId, username: f.username, avatar: f.avatar };
      tab.value = "dm";
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("button", {
            type: "button",
            class: normalizeClass(["stab", { "stab-active": tab.value === "friends" }]),
            onClick: _cache[0] || (_cache[0] = ($event) => tab.value = "friends")
          }, [
            createVNode(unref(Users), { class: "h-3.5 w-3.5" }),
            _cache[5] || (_cache[5] = createTextVNode(" Friends", -1)),
            unref(pendingRequests) ? (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString(unref(pendingRequests)), 1)) : createCommentVNode("", true)
          ], 2),
          createBaseVNode("button", {
            type: "button",
            class: normalizeClass(["stab", { "stab-active": tab.value === "dm" }]),
            onClick: _cache[1] || (_cache[1] = ($event) => {
              tab.value = "dm";
              dmOpen.value = null;
            })
          }, [
            createVNode(unref(Mail), { class: "h-3.5 w-3.5" }),
            _cache[6] || (_cache[6] = createTextVNode(" Messages", -1)),
            unref(unreadDm) ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(unref(unreadDm)), 1)) : createCommentVNode("", true)
          ], 2),
          createBaseVNode("button", {
            type: "button",
            class: normalizeClass(["stab", { "stab-active": tab.value === "clan" }]),
            style: normalizeStyle(tab.value === "clan" && unref(state2).clan.info ? { color: unref(state2).clan.info.color, borderBottomColor: unref(state2).clan.info.color } : {}),
            onClick: _cache[2] || (_cache[2] = ($event) => {
              tab.value = "clan";
              unref(loadClanChat2)();
            })
          }, [
            createVNode(unref(MessageCircle), { class: "h-3.5 w-3.5" }),
            createTextVNode(" " + toDisplayString(unref(state2).clan.info ? `[${unref(state2).clan.info.tag}] Clan` : "Clan"), 1),
            unref(state2).clan.unread && tab.value !== "clan" ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(unref(state2).clan.unread), 1)) : createCommentVNode("", true)
          ], 6)
        ]),
        unref(state2).teleport.incoming ? (openBlock(), createElementBlock("div", _hoisted_6, [
          createVNode(unref(MapPin), { class: "h-4 w-4 shrink-0 text-emerald-300" }),
          createBaseVNode("span", _hoisted_7, [
            createBaseVNode("b", null, toDisplayString(unref(state2).teleport.incoming.from.username), 1),
            _cache[7] || (_cache[7] = createTextVNode(" wants to teleport to you", -1)),
            unref(state2).teleport.incoming.cost ? (openBlock(), createElementBlock("span", _hoisted_8, " · costs them " + toDisplayString(unref(state2).teleport.incoming.cost.toLocaleString()) + " " + toDisplayString(unref(state2).teleport.incoming.currency === "AMBERSHARDS" ? "AS" : "CC"), 1)) : createCommentVNode("", true)
          ]),
          createBaseVNode("button", {
            type: "button",
            class: "btn !px-2 !py-1 text-xs",
            onClick: _cache[3] || (_cache[3] = ($event) => acceptTeleport())
          }, [
            createVNode(unref(Check), { class: "h-3.5 w-3.5" }),
            _cache[8] || (_cache[8] = createTextVNode(" Accept", -1))
          ]),
          createBaseVNode("button", {
            type: "button",
            class: "btn btn-ghost !px-2 !py-1 text-xs",
            onClick: _cache[4] || (_cache[4] = ($event) => unref(dd).social.teleportDecline(unref(state2).teleport.incoming.requestId))
          }, [
            createVNode(unref(X), { class: "h-3.5 w-3.5" })
          ])
        ])) : unref(state2).teleport.status ? (openBlock(), createElementBlock("div", _hoisted_9, toDisplayString(unref(state2).teleport.status), 1)) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_10, [
          tab.value === "friends" ? (openBlock(), createBlock(FriendsPane, {
            key: 0,
            onDm: openDm
          })) : tab.value === "dm" ? (openBlock(), createBlock(DmPane, {
            key: 1,
            open: dmOpen.value
          }, null, 8, ["open"])) : (openBlock(), createBlock(ClanChatPane, { key: 2 }))
        ])
      ]);
    };
  }
});
const SocialHub = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2b833a11"]]);
export {
  mmTrack as ccmmTrack,
  mmPush as ccmmPush,
  mmStep as ccmmStep,
  COLORABLE_WIDGETS as $,
  withDirectives as A,
  vModelText as B,
  Crown as C,
  watch as D,
  readonly as E,
  Fragment as F,
  prettyDino as G,
  _sfc_main$7 as H,
  Radio as I,
  MicOff as J,
  HeadphoneOff as K,
  _sfc_main$8 as L,
  MessageCircle as M,
  _sfc_main$6 as N,
  vModelSelect as O,
  vModelCheckbox as P,
  useProfile as Q,
  RefreshCw as R,
  ScrollText as S,
  Lock as T,
  Users as U,
  VITALS as V,
  Palette as W,
  X,
  RotateCcw as Y,
  PRESET_COLORS as Z,
  _export_sfc as _,
  openBlock as a,
  isHexColor as a0,
  ArrowLeft as a1,
  Clock as a2,
  assetUrl as a3,
  QuestManager as a4,
  SocialHub as a5,
  NotificationStack as a6,
  createApp as a7,
  installTypingGuard as a8,
  withModifiers as a9,
  objectiveProgress as aA,
  Trophy as aB,
  achievementCompletion as aC,
  withCtx as aD,
  Transition as aE,
  useSocial as aF,
  Mail as aG,
  ClanChatPane as aH,
  mergeProps as aI,
  vitalValue as aJ,
  vitalWidgetId as aK,
  EyeOff as aa,
  renderSlot as ab,
  accentVars as ac,
  Zap as ad,
  getSharedImage as ae,
  loadTilesManifest as af,
  MINIMAP_TILES_PATH as ag,
  worldToImage as ah,
  imageReady as ai,
  yawToScreenAngle as aj,
  loadImageWithRetry as ak,
  releaseImage as al,
  MINIMAP_TILES_DEFAULT as am,
  pixelsPerMeter as an,
  MINIMAP_IMAGE_PATH as ao,
  Check as ap,
  Eye as aq,
  DEFAULT_SETTINGS as ar,
  LoaderCircle as as,
  vShow as at,
  nextTick as au,
  Search as av,
  useQuests as aw,
  formatCountdown as ax,
  rarityColor as ay,
  questCompletion as az,
  createElementBlock as b,
  createLucideIcon as c,
  defineComponent as d,
  createBaseVNode as e,
  createStaticVNode as f,
  createVNode as g,
  createBlock as h,
  ref as i,
  useAuthState as j,
  useLive as k,
  createTextVNode as l,
  renderList as m,
  normalizeClass as n,
  onMounted as o,
  normalizeStyle as p,
  createCommentVNode as q,
  reactive as r,
  computed as s,
  toDisplayString as t,
  unref as u,
  resolveDynamicComponent as v,
  Mic as w,
  useSettings as x,
  onBeforeUnmount as y,
  ShieldCheck as z
};
