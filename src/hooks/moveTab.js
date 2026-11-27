export function moveTab(event, index, keys, refs, select) {
  let next;
  if (["ArrowRight", "ArrowDown"].includes(event.key))
    next = (index + 1) % keys.length;
  else if (["ArrowLeft", "ArrowUp"].includes(event.key))
    next = (index - 1 + keys.length) % keys.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = keys.length - 1;
  else return;
  event.preventDefault();
  select(keys[next]);
  refs.current[next]?.focus();
}
