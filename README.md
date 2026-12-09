# SkillRack Multiline Paste Fix

A lightweight Tampermonkey userscript designed to improve multiline code pasting in SkillRack's Ace Editor.

The script provides an alternative way to insert multiline code by processing it line by line, helping maintain line breaks during insertion.

## Features

- **Multiline Support:** Insert code containing multiple lines.
- **Quick Paste Button:** Adds a floating Paste Code button to SkillRack pages.
- **Keyboard Shortcut:** Supports `Ctrl + V` and `Cmd + V`.
- **Line-by-Line Insertion:** Inserts code incrementally with a short delay.
- **Line Ending Normalization:** Handles Windows and Unix line endings.
- **Dynamic Page Support:** Automatically restores the paste button if the page interface changes.

---

## Installation

### 1. Install Tampermonkey

Tampermonkey is a browser extension that allows users to run custom JavaScript userscripts on websites.

1. Open Google Chrome.
2. Visit the [Tampermonkey Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo).
3. Select **Add to Chrome**.
4. Confirm the installation by selecting **Add Extension**.

### 2. Enable Developer Mode

1. Open a new Chrome tab.
2. Navigate to:

   `chrome://extensions/`

3. Locate the **Developer mode** toggle in the upper-right corner.
4. Switch it **ON**.

### 3. Enable Allow User Scripts

1. Locate Tampermonkey in the installed extensions.
2. Select **Details**.
3. Find the **Allow user scripts** option, if available.
4. Enable it.

*Note: This option may vary depending on your Chrome version and extension configuration.*

### 4. Add the Userscript

1. Click the Tampermonkey extension icon.
2. Open **Dashboard**.
3. Select **Create a new script (+)**.
4. Remove the default template code.
5. Open `skillrack-multiline-paste-fix.user.js` from this repository.
6. Copy the complete source code.
7. Paste it into the Tampermonkey editor.
8. Press `Ctrl + S` to save.

The userscript is now installed.

---

## Usage

1. Open [SkillRack](https://www.skillrack.com/).
2. Navigate to a coding question containing the Ace Editor.
3. Refresh the page if necessary.
4. Locate the **Paste Code** button in the bottom-left corner.
5. Copy your multiline code.
6. Focus the intended code editor.

You can now insert your code using either method:

| Method | Action |
|---|---|
| Paste button | Click **Paste Code** |
| Keyboard | Press `Ctrl + V` |
| macOS | Press `Cmd + V` |

When using the Paste Code button, allow clipboard access if requested by your browser.

---

## Troubleshooting

| Issue | Suggested solution |
|---|---|
| Paste button not visible | Check whether Tampermonkey and the userscript are enabled. Refresh SkillRack. |
| Clipboard access failed | Review clipboard permissions in Chrome site settings. |
| Code is not inserted | Ensure the intended Ace Editor is focused. |
| Script is not running | Verify the userscript is enabled and the page matches its URL rules. |

For additional diagnostics, open Chrome Developer Tools and check the Console for messages beginning with `[SkillRack Paste Fix]`.

---

## Technical Information

| Property | Value |
|---|---|
| Project | SkillRack Multiline Paste Fix |
| Version | 10.0 |
| Platform | SkillRack |
| Editor | Ace Editor |
| Browser | Google Chrome |
| Userscript Manager | Tampermonkey |
| Language | JavaScript |

## Important Notice

- This project is an independent browser userscript and is not affiliated with or endorsed by SkillRack.
- Clipboard access is required for the Paste Code button.
- Use the script only where external userscripts and clipboard pasting are permitted by the applicable assessment and institutional rules.
- The script does not solve questions or bypass assessment restrictions.
- Compatibility may change if SkillRack updates its editor implementation.

## Contributing

Suggestions, bug reports, and improvements are welcome. Please ensure proposed changes preserve user privacy and comply with applicable platform rules.

---

**Project Version:** 10.0

**Developed for a smoother multiline coding workflow.**
