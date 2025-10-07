// MV3 service worker

chrome.omnibox.onInputEntered.addListener(async (text, disposition) => {
  const encoded = encodeURIComponent(text.trim());

  // Pick your preferred Grok surface:
  // A) grok.com
  let url = `https://grok.com/#q=${encoded}`;

  // B) or X's Grok UI (uncomment if you prefer it)
  // let url = `https://x.com/i/grok#q=${encoded}`;

  // Open according to the user's chosen disposition from omnibox
  // (current tab / new foreground tab / new background tab)
  switch (disposition) {
    case "currentTab":
      chrome.tabs.update({ url });
      break;
    case "newBackgroundTab":
      chrome.tabs.create({ url, active: false });
      break;
    case "newForegroundTab":
    default:
      chrome.tabs.create({ url, active: true });
      break;
  }
});

