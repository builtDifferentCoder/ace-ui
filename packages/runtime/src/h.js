import { mapTextNode, withoutNulls } from "./utils/arrays.js";
export const DOM_TYPES = {
  TEXT: "text",
  ELEMENT: "element",
  FRAGMENT: "fragment",
};

export function h(tag, props = {}, children = []) {
  return {
    tag,
    type: DOM_TYPES.ELEMENT,
    ...props,
    children: mapTextNode(withoutNulls(children)),
  };
}

export function hFragment(vNodes) {
  return {
    type: DOM_TYPES.FRAGMENT,
    children: mapTextNode(withoutNulls(vNodes)),
  };
}
