---
title: Shadowrocket
description: "How to set up Foehn in Shadowrocket on iPhone and iPad, and what to do about the TLS fingerprint."
order: 4
---

Shadowrocket is a paid app for iPhone and iPad. Not every version works with our servers, so don't buy it just for Foehn: Karing and sing-box are free.

## 1. Install the app

Install it from the [App Store](https://apps.apple.com/app/id932747118). If you already have it, update to version **2.2.94 or newer**.

## 2. Copy your subscription link

This is the personal link from your invite; it starts with `https://`. Copy all of it. Don't share it, and don't post screenshots of it or its QR code: anyone who has it can connect as you.

## 3. Add the subscription

1. Tap **“+”** in the top right corner.
2. Choose the **Subscribe** type.
3. Paste the link into the **URL** field and save. To scan a QR code, use the scanner icon on the home screen.

## 4. Choose a server and connect

Choose a server from the Foehn subscription and turn on the switch at the top of the home screen.

On first launch the system asks for permission to add a VPN configuration. Allow it, otherwise the app can't connect.

## 5. Check that it works

Open a site that shows your IP address, for example [ifconfig.co](https://ifconfig.co). The country should match the server you chose. If the site doesn't open or the country hasn't changed, see below.

## If it doesn't work

### Connected, but sites don't open

Most likely the app isn't sending an X25519MLKEM768 key, so the server rejects the connection. Users of version 2.2.92 have reported this. A newer TLS fingerprint helps:

1. Open the app's settings and find **Fingerprint** in the TLS settings. In some versions it's under TCP.
2. Turn on **Force Fingerprint** if it's there.
3. Choose a fingerprint marked **X25519MLKEM768**, or the newest Chrome one.
4. Connect again.

We haven't tested this in every version. If it doesn't help, install [Karing](../karing/) or [sing-box](../singbox/); the subscription link is the same.

### A server is missing or not responding

Update the subscription and choose a server again.

Other errors, and what to send to support: [Troubleshooting](../troubleshooting/).

Button names may differ slightly between app versions.
