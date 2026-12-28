---
title: Hiddify
description: "How to set up Foehn in Hiddify on iOS, macOS, Android, Windows and Linux."
order: 5
---

Hiddify is a free, open-source app for every platform. Recent versions turn on the encryption we need by themselves.

## 1. Install the app

- **iPhone and iPad** — App Store, not available in every region.
- **Android, macOS, Windows and Linux** — from the [developer's site](https://hiddify.com/) or the [releases page](https://github.com/hiddify/hiddify-app/releases).

You need version **5.9 or newer**. The old 4.1.1 won't connect.

## 2. Copy your subscription link

This is the personal link from your invite; it starts with `https://`. Copy all of it. Don't share it, and don't post screenshots of it or its QR code: anyone who has it can connect as you.

## 3. Add the subscription

1. On the home screen, tap **“+”**.
2. Choose **“Clipboard”**. Or choose **“Manually”**, paste the link into the **URL** field and tap **“Add”**. For a QR code, use **“QR code”**.

## 4. Choose a server and connect

Tap the big connect button. You choose the server under **“Proxies”**. On a computer, choose the **VPN** mode so that every program goes through Foehn, not just the browser.

On first launch the system asks for permission to add a VPN configuration. Allow it, otherwise the app can't connect.

## 5. Check that it works

Open a site that shows your IP address, for example [ifconfig.co](https://ifconfig.co). The country should match the server you chose. If the site doesn't open or the country hasn't changed, see below.

## If it doesn't work

### The link can't be added

Copy it again, all of it. It should start with `https://`.

### Connected, but sites don't open

Update the app, then the subscription (**“Update profile”**). If you've set the Reality key to **classical**, go back to the default: our servers reject classical connections.

### On a computer, only the browser uses the VPN

The app is in **“System proxy”** mode. Switch **“Service mode”** to **VPN**: “Settings” → “Inbound”.

Other errors, and what to send to support: [Troubleshooting](../troubleshooting/).

Button names may differ slightly between app versions.
