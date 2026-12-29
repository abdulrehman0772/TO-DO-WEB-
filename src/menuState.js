let open = false;
const refreshers = new Set();

function notify() {
  refreshers.forEach((refresh) => refresh((n) => n + 1));
}

export function watchMenu(setTick) {
  refreshers.add(setTick);
}

export function isMenuOpen() {
  return open;
}

export function toggleMenu() {
  open = !open;
  notify();
}

export function closeMenu() {
  if (!open) return;
  open = false;
  notify();
}