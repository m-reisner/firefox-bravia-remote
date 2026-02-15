/* global browser */

async function toggleSidebar() {
  try {
    await browser.sidebarAction.toggle();
  } catch (e) {
    // Fallback falls toggle() nicht existiert
    try {
      const isOpen = await browser.sidebarAction.isOpen({});
      if (isOpen) {
        await browser.sidebarAction.close();
      } else {
        await browser.sidebarAction.open();
      }
    } catch (e2) {
      await browser.sidebarAction.open();
    }
  }
}

browser.browserAction.onClicked.addListener(() => {
  toggleSidebar();
});