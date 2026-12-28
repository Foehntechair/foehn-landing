---
title: Clash Mi
description: "How to set up Foehn in Clash Mi on iOS, macOS, Android, Windows and Linux."
order: 2
---

Clash Mi is a free, open-source app for every platform.

## 1. Install the app

- **iPhone and iPad** — App Store, linked from the [developer's site](https://clashmi.app/download).
- **Android, macOS, Windows and Linux** — from the [developer's site](https://clashmi.app/download).

Install the latest version.

## 2. Copy your subscription link

This is the personal link from your invite; it starts with `https://`. Copy all of it. Don't share it, and don't post screenshots of it or its QR code: anyone who has it can connect as you.

## 3. Add the subscription

1. On the home screen, tap **“+”** in the **“My Profiles”** row.
2. Choose **“Import from Clipboard”**, or **“Add Profile Link”** to paste the link by hand. For a QR code, use **“Scan QR Code”**.
3. Save, and make sure the Foehn profile is the current one.

## 4. Choose a server and connect

On the home screen, choose the **“Rule”** mode. Turn the connection on, then open **“Proxy”** and choose a server.

On first launch the system asks for permission to add a VPN configuration. Allow it, otherwise the app can't connect.

## 5. Check that it works

Open a site that shows your IP address, for example [ifconfig.co](https://ifconfig.co). The country should match the server you chose. If the site doesn't open or the country hasn't changed, see below.

## If it doesn't work

### Connected, but the country hasn't changed

Check the mode on the home screen: it should be **“Rule”**. In **“Global”** and “Direct” modes traffic may bypass the VPN.

### “REALITY authentication failed” in the core log

The app didn't pass the server's check. Update Clash Mi, then the subscription: **“My Profiles”** → the cloud icon. The app has no separate X25519MLKEM768 switch. If the error remains, connect with another app and write to us.

### The server list is empty

Update the subscription in the same place. If that doesn't help, delete the profile and add it again.

Other errors, and what to send to support: [Troubleshooting](../troubleshooting/).

Button names may differ slightly between app versions.
