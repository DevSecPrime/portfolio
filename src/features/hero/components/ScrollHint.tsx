/** A drop of ink that runs down a thread and points to the rest of the page. Large screens only. */
export function ScrollHint() {
  return (
    <a
      href="#about"
      className="absolute bottom-0 left-1/2 hidden h-12 w-11 -translate-x-1/2 enter-fade justify-center lg:flex"
      style={{ "--delay": "1.5s" }}
    >
      <span className="sr-only">Scroll to About</span>
      <span aria-hidden="true" className="relative h-full w-px overflow-hidden bg-paper/30">
        <span className="absolute inset-x-0 top-0 h-1/2 scroll-drop bg-paper" />
      </span>
    </a>
  );
}
