import { DOM_TYPES } from "../h";

export function withoutNulls(arr) {
  return arr.filter((item) => item != null);
}

export function mapTextNode(children) {
  return children.map((child) =>
    typeof child === "string" ? hString(child) : child
  );
}

export function hString(str) {
  return {
    type: DOM_TYPES.TEXT,
    value: str,
  };
}
