import { modifier } from "ember-modifier";
import { hasClippedText } from "./rail-hadith-utils";

// Scope observation to this card; dispose every listener when it is removed.
export default modifier((body, [onOverflow, isExpanded]) => {
  if (isExpanded) {
    return;
  }
  let frame;
  let disposed = false;
  const measure = () => {
    if (disposed) {
      return;
    }
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (!disposed && body.isConnected && body.getBoundingClientRect().width) {
        onOverflow(hasClippedText(body));
      }
    });
  };
  const observer = typeof ResizeObserver === "function"
    ? new ResizeObserver(measure)
    : null;
  observer?.observe(body);
  body.querySelectorAll("[data-rail-hadith-text]").forEach((text) => {
    observer?.observe(text);
  });
  // A font swap can alter scrollHeight without changing a clamped box's size.
  const fonts = body.ownerDocument.fonts;
  fonts?.addEventListener("loadingdone", measure);
  fonts?.ready.then(measure);
  window.addEventListener("resize", measure);
  measure();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer?.disconnect();
    fonts?.removeEventListener("loadingdone", measure);
    window.removeEventListener("resize", measure);
  };
});
