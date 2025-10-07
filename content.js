// Runs on https://grok.com/* and https://x.com/i/grok*

(function () {
  // Read #q=... from location.hash
  const hash = location.hash || "";
  const m = hash.match(/[#&]q=([^&]+)/);
  if (!m) return;

  const query = decodeURIComponent(m[1] || "").trim();
  if (!query) return;

  // Utility: try to find a reasonable input/editor on the page.
  function findEditor() {
    // 1) Common <textarea>
    let el = document.querySelector("textarea");
    if (el) return { el, type: "textarea" };

    // 2) Contenteditable regions used by many chat UIs
    el = document.querySelector('[contenteditable="true"]');
    if (el) return { el, type: "contenteditable" };

    // 3) Plain text input as a fallback
    el = document.querySelector('input[type="text"], input[type="search"]');
    if (el) return { el, type: "input" };

    return null;
  }

  // Fill and submit once the UI settles a bit
  const tryInject = () => {
    const found = findEditor();
    if (!found) return false;

    const { el, type } = found;

    // Focus
    el.focus();

    // Insert text
    if (type === "contenteditable") {
      // Wipe existing and insert
      const range = document.createRange();
      range.selectNodeContents(el);
      range.deleteContents();
      el.textContent = query;

      // Fire input event to notify frameworks
      el.dispatchEvent(new InputEvent("input", { bubbles: true }));
    } else {
      el.value = query;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }

    // Try to submit: press Enter
    const pressEnter = () => {
      const e = new KeyboardEvent("keydown", {
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        which: 13,
        bubbles: true
      });
      el.dispatchEvent(e);
    };

    // Some UIs need a slight delay before Enter
    setTimeout(pressEnter, 100);

    return true;
  };

  // Retry a few times in case SPA UI loads slowly
  let attempts = 0;
  const maxAttempts = 20;
  const interval = setInterval(() => {
    attempts++;
    if (tryInject() || attempts >= maxAttempts) {
      clearInterval(interval);
    }
  }, 150);
})();

