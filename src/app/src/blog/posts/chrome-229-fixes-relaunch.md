---
title: "Chrome fixed 229 flaws. The fix starts when you relaunch."
slug: "chrome-229-fixes-relaunch"
date: "2026-12-04"
excerpt: "Google's December 1 Chrome update fixes 229 security flaws. The practical part is smaller: check the build, relaunch the browser, and read the passkey headline with care."
image: "/blog/chrome-229-fixes-relaunch.jpg"
status: "Published"
sources:
  - label: "Google Chrome Releases, Stable Channel Update for Desktop, December 1, 2026"
    url: "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop.html"
  - label: "SecurityWeek, Chrome 158 Update Patches 229 Vulnerabilities"
    url: "https://www.securityweek.com/chrome-158-update-patches-229-vulnerabilities/"
  - label: "Google Chrome, How to update Chrome"
    url: "https://www.google.com/chrome/update/"
  - label: "Tenable, CVE-2026-141857"
    url: "https://www.tenable.com/cve/CVE-2026-141857"
  - label: "ThaiCERT, Google Releases Chrome 158 Update Fixing 229 Vulnerabilities"
    url: "https://www.thaicert.or.th/en/2026/12/03/google-releases-chrome-158-update-fixing-229-vulnerabilities-users-urged-to-update/"
---

Chrome is where a lot of my day happens: email, banking, docs, code reviews, and the odd tab I swear I will close later. So when Google ships a security update with 229 fixes, I pay attention. I also check one boring detail first: did the browser actually restart into the new version?

## What Google fixed

Google rolled out the Chrome 158 security update on December 1. SecurityWeek reported 229 vulnerabilities in the release: 21 critical, 182 high, 21 medium, and 5 low.

| Severity | Fixes |
|---|---|
| Critical | 21 |
| High | 182 |
| Medium | 21 |
| Low | 5 |

The largest group was use-after-free bugs: 101 of them, including 14 rated critical. In plain language, a use-after-free flaw happens when software tries to use memory after it has already been released. That kind of memory mistake is dangerous because web content is untrusted by design. A browser has to parse pages, scripts, graphics, fonts, and media from strangers all day.

SecurityWeek says the most affected components included V8, the JavaScript engine, ANGLE, the graphics translation layer, and Skia, the 2D graphics library. Google did not say any of these flaws were being exploited in the wild.

## The passkey line needs care

One critical fix, `CVE-2026-141857`, was a use-after-free flaw in Web Authentication, the component tied to passkeys and security keys. That line can sound scarier than the evidence supports.

> A flaw in the browser component that handles passkeys is not the same as a broken passkey. The fix is still the same: update Chrome.

I would not change how I sign in because of this listing. I would update the browser that does the signing in. Those are different responses, and the second one matches the problem.

## Check the build, then relaunch

Chrome normally updates in the background, but Google says the update applies when you close and reopen the browser. If Chrome has been open for days, the fix can be downloaded and still not be the code you are running.

These are the builds to look for, or later:

| Platform | Chrome build |
|---|---|
| Windows and macOS | `158.0.8127.107` or `158.0.8127.108` |
| Linux | `158.0.8127.107` |
| Android | `158.0.8127.107` |

### On a computer

1. Open Chrome.
2. Click the three dots in the top right.
3. Choose Help, then About Chrome.
4. If Chrome offers Relaunch or Relaunch to Update, click it.
5. Open About Chrome again and confirm the version.

### On Android

1. Open the Play Store.
2. Tap your profile icon.
3. Tap Manage apps & device.
4. Under Updates available, find Chrome and tap Update.

On iPhone and iPad, Google points to the App Store: open it, tap your profile icon, and look under Available Updates for Chrome.

## What I take from it

Browser updates feel invisible until they do not. That is the point of them, and also the trap. A downloaded patch does not protect the tabs you already have open.

My habit is simple: when a browser security release is this large, I do not wait for the next accidental restart. I check the version, relaunch on purpose, and move on. Two minutes of boring maintenance beats wondering which build has been running all week.
