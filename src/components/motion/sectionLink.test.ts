import { beforeEach, expect, it } from "vitest";
import { getSectionLink } from "./sectionLink";

/** Clicks a link and returns what the page would do with it. */
function click(href: string, init: MouseEventInit = {}) {
  document.body.innerHTML = `<a href="${href}">Link</a><section id="about"></section>`;
  let result: ReturnType<typeof getSectionLink> = null;
  const onClick = (event: MouseEvent) => {
    result = getSectionLink(event);
    event.preventDefault();
  };
  window.addEventListener("click", onClick, { capture: true, once: true });
  document
    .querySelector("a")!
    .dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ...init }));
  return result as { target: HTMLElement; hash: string } | null;
}

beforeEach(() => history.replaceState(null, "", "/"));

it("finds the section of the current page", () => {
  expect(click("/#about")).toMatchObject({ hash: "#about", target: { id: "about" } });
});

it("goes to the top for the address of the page itself", () => {
  expect(click("/")?.target).toBe(document.body);
});

it("leaves other pages, unknown sections, the skip link and new tabs to the browser", () => {
  expect(click("/projects/simo")).toBeNull();
  expect(click("/#missing")).toBeNull();
  expect(click("/#main")).toBeNull();
  expect(click("/#about", { metaKey: true })).toBeNull();
});
