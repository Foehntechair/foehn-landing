---
title: Karing
description: "How to set up Foehn in Karing on iOS, macOS, Android, Windows and Linux, and turn on X25519MLKEM768."
order: 1
---

Karing is a free, open-source app for every platform. It needs one switch turned on, and won't connect without it. That's in step 3.

## 1. Install the app

- **iPhone and iPad** — App Store, linked from the [developer's site](https://karing.app/download).
- **Android, macOS, Windows and Linux** — from the [developer's site](https://karing.app/download).

You need version **1.2.27.3006 or newer**: older ones don't have this switch for a single subscription.

## 2. Copy your subscription link

This is the personal link from your invite; it starts with `https://`. Copy all of it. Don't share it, and don't post screenshots of it or its QR code: anyone who has it can connect as you.

## 3. Add the subscription

1. On the home screen, tap **“+”**.
2. Choose **“Import From Clipboard”**. If you have a QR code, choose **“Scan QR Code”**.
3. On the **“Add Profile Link”** screen, scroll down the settings and turn on **“Support [Reality-X25519MLKEM768]”**.
4. Save with the checkmark in the top right corner.

## 4. Choose a server and connect

Open the server list and choose a server from the Foehn subscription, or **“Auto Select”** to let the app take the one with the lowest latency. Turn the connection on from the home screen.

On first launch the system asks for permission to add a VPN configuration. Allow it, otherwise the app can't connect.

## 5. Check that it works

Open a site that shows your IP address, for example [ifconfig.co](https://ifconfig.co). The country should match the server you chose. If the site doesn't open or the country hasn't changed, see below.

## If it doesn't work

### “reality verification failed”

X25519MLKEM768 support is off for the subscription. If you've already added it:

1. Open **“My Profiles”** and find the Foehn subscription.
2. Tap the pencil icon in its row. **“Profile Edit”** opens.
3. Scroll down and turn on **“Support [Reality-X25519MLKEM768]”**.
4. Save with the checkmark in the top right corner.
5. Disconnect and connect again: the setting only applies to new connections.

No such switch? Update Karing. If it's on and the error remains, delete the subscription and add it again with the switch on from the start.

### No servers available

In **“My Profiles”**, tap the cloud icon in the subscription's row to update it, then choose a server again.

Other errors, and what to send to support: [Troubleshooting](../troubleshooting/).

Button names may differ slightly between app versions.
