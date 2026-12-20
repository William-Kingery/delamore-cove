# Responsive layout and keyboard access

1. Check all four routes at small-phone, tablet, and desktop widths. Look for overflow, clipped actions, covered content, and hard-to-use controls.
2. Open the mobile menu on a short viewport. Tab through its links, reach the booking action, and close it with Escape. Check that focus returns to the menu button.
3. Open a suite dialog. Verify initial focus, Tab and Shift+Tab wrap, arrow-key photo navigation, Escape, and focus return.
4. Exercise the carousel controls and check that the OS reduced-motion preference stops autoplay. Record the browser and viewport coverage.

Complete when the tested layouts and interactions pass. Record any accessibility checks that require additional coverage.

## Results

- Chromium preview at 320, 768, and 1440 px showed one main heading and no horizontal overflow on each of the four routes.
- The mobile menu can scroll at a 320 × 440 px viewport. Keyboard checks confirmed that the menu moves focus to its first link, wraps through the close button, and returns focus on Escape.
- Added a keyboard skip link and shared header, main, and footer landmarks. Verified that activating the skip link focuses the main content.
- All four suite dialogs received initial focus, wrapped focus in both directions, changed photos by arrow key, closed on Escape, and restored focus to their triggers. Browser Back also closes a gallery opened from the Suites page.
- The carousel stayed still with reduced motion emulated and still responded to Previous and Next. Mobile Lighthouse gave the homepage 100 for accessibility in the automated audit. The browser checks used Chromium emulation. Physical-device, screen-reader, and other-browser coverage remain outside these results.
