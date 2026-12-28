// React keys and plain object keys coerce IDs to strings. Preserve the type
// everywhere an ID crosses that boundary, including on the UI thread.
export type ToastKey = `n:${number}` | `s:${string}`;

export function toastKey(id: string | number): ToastKey {
  'worklet';
  return typeof id === 'number' ? `n:${id}` : `s:${id}`;
}
