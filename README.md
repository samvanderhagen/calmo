# Calmo

Use Instagram and YouTube in Safari on iPhone, or in Chrome on a computer, **without Reels and Shorts**, while still opening reels friends send you by DM. Free, no Mac, no developer account.

> **Status: early.** The blocking rules have automated tests, and the hiding rules were checked on YouTube's mobile site. Calmo has not yet been confirmed on an iPhone or on a logged-in Instagram account. Please [report what works or breaks](https://github.com/samvanderhagen/calmo/issues), without posting private information.

## What it does

| | Blocked | Still works |
|---|---|---|
| **Instagram** | Reels tab, profile reels, reel posts in the feed and search, direct reel links | Posts, stories, DMs |
| **Reels sent by DM** | Moving on to the next reel | The reel you were sent |
| **YouTube** | Shorts tab, shelves, search results, direct links | Regular videos |

| Browser | Can run Calmo? |
|---|---|
| Safari on iPhone | Yes, with Userscripts ([steps](#block-reels-in-safari)) |
| Chrome or Chromium on a computer | Yes, with Tampermonkey ([steps](#block-reels-in-chrome-on-a-computer)) |
| Chrome on iPhone or Android | No, it does not support extensions |
| Instagram and YouTube apps | No, a script cannot change other apps |

## Block Reels in Safari

You need iOS 15.4 or later.

### 1. Install Userscripts

Install [Userscripts](https://apps.apple.com/us/app/userscripts/id1463298887), a free and [open-source](https://github.com/quoid/userscripts) Safari extension. Open the app once. It sets a scripts folder automatically. If it asks for one, pick any folder.

### 2. Turn it on

1. Open **Settings → Apps → Safari → Extensions → Userscripts**. On iOS 17 and earlier: **Settings → Safari → Extensions → Userscripts**.
2. Turn the extension on.
3. Allow it on `instagram.com`, `youtube.com` and `raw.githubusercontent.com`. The last one is only for installing. If a site is not listed yet, open it in Safari, tap Userscripts in the page menu and allow it there.

### 3. Install Calmo

1. Open this link **in Safari**: **[calmo.user.js](https://raw.githubusercontent.com/samvanderhagen/calmo/main/calmo.user.js)**. You will see a page of code.
2. Open the page menu in the address bar and tap **Userscripts**.
3. Tap the install prompt and confirm.

No prompt? Save the file to your Userscripts folder with the Files app. Its name must end in `.user.js`.

### 4. Log in and test

1. Open [instagram.com](https://www.instagram.com/) in Safari and log in. If the link opens the Instagram app, type the address in Safari instead.
2. The Reels tab should be gone.
3. Go to `instagram.com/reels/`. You should be sent home.
4. Open a reel from a DM. It should play.
5. Swipe up. You should return to your inbox.

### 5. Close the loopholes

- Once the tests pass, delete the Instagram app. Otherwise Reels stay one tap away. You will lose DM notifications.
- For an icon, use **Share → Add to Home Screen** in Safari. If you see **Open as Web App**, turn it off, because extensions may not run in that mode.

## Block Reels in Chrome on a computer

> Not yet tested with Tampermonkey or on the sites' desktop layouts. Some Reels or Shorts buttons may stay visible, but opening them should send you back.

1. Install [Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo). It is free, but not open source.
2. Go to `chrome://extensions`, open Tampermonkey's **Details** and turn on **Allow User Scripts**. On older versions of Chrome, turn on **Developer mode** instead.
3. Open **[calmo.user.js](https://raw.githubusercontent.com/samvanderhagen/calmo/main/calmo.user.js)** and click **Install**.
4. Reload Instagram and YouTube. Go to `instagram.com/reels/` and `youtube.com/shorts`. Both should send you home.
5. Open a reel from a DM. It should play. Moving to the next one should return you to your inbox.

**Chrome on iPhone** cannot run Calmo. Use Safari for Instagram and YouTube, and log out of both in Chrome. Blocking the sites with Screen Time would block them in Safari too.

## Not working?

- **Nothing is blocked:** check that your userscript extension (Userscripts or Tampermonkey) is on and allowed for the site, that Calmo is enabled in its popup, then reload.
- **It stopped working:** if your scripts folder is in iCloud, set it to **Keep Downloaded** in Files.
- **Still broken:** the site probably changed. [Open an issue](https://github.com/samvanderhagen/calmo/issues) with your browser, its version (or your iOS version) and the path with usernames and IDs removed, such as `/reels/ID/`.

## Known limits

- A reel with no reel link in its post can slip through the feed.
- If Instagram opens a DM reel without changing the address, the next reel may not be blocked.
- You can turn the extension off at any time. Calmo helps with habits. It is not a lock.

## Privacy

The script makes no requests of its own, collects nothing and has no dependencies. It stores only the last path and the allowed reel's ID in the tab's session storage. The extension that runs it (Userscripts or Tampermonkey) needs access to the sites you allow.

## Optional: iPhone app

The repo also contains a small web-view app using the same script. GitHub Actions builds an **unsigned** IPA, which you must sign and sideload yourself. With a free Apple ID it expires after 7 days. It is untested on a device.

## Contributing

Run the tests with Node:

```bash
node test.js
```

## License

[MIT](LICENSE). Not affiliated with or endorsed by Instagram, Meta, YouTube, Google Tampermonkey or the Userscripts project.
