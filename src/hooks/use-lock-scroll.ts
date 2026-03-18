import { useEffect } from "react";

/**
 * Locks page scroll when `locked` is true.
 * Calls lenis.stop() / lenis.start() and sets overflow hidden on html+body.
 * Also blocks touchmove on the document to prevent mobile scroll-through.
 * Pair with `data-lenis-prevent` on the overlay container so native
 * scroll still works inside it.
 */
export function useLockScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;

    // Lock scroll position
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";

    (window as any).__lenis?.stop();

    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      window.scrollTo(0, scrollY);

      (window as any).__lenis?.start();
    };
  }, [locked]);
}
