---
title: sing-box
description: "How to set up Foehn in sing-box on iOS, macOS and Android."
order: 3
---

sing-box is a free, open-source app. Recent versions turn on the encryption we need by themselves, so there's nothing to configure.

## 1. Install the app

- **iPhone and iPad** — App Store, the app is called **sing-box MT**.
- **macOS and Android** — from the [developer's site](https://sing-box.sagernet.org/clients/).

You need version **1.14.5 or newer**: older ones can't connect to our servers.

## 2. Copy your subscription link

This is the personal link from your invite; it starts with `https://`. Copy all of it. Don't share it, and don't post screenshots of it or its QR code: anyone who has it can connect as you.

## 3. Add the subscription

1. Open **“Profiles”** and create a new one: **“New Profile”**.
2. Choose to create it manually, with the **“Remote”** type.
3. Enter any name, paste the link into the **URL** field and tap **“Create”**.
4. Leave auto update on.

## 4. Choose a server and connect

On the **“Dashboard”**, choose the profile you created and start it. You can change the server under **“Groups”**.

On first launch the system asks for permission to add a VPN configuration. Allow it, otherwise the app can't connect.

## 5. Check that it works

Open a site that shows your IP address, for example [ifconfig.co](https://ifconfig.co). The country should match the server you chose. If the site doesn't open or the country hasn't changed, see below.

## If it doesn't work

### “reality verification failed”

The app is older than 1.14.5. Update it. sing-box has no switch for this.

### The profile can't be created

Check that the type is **“Remote”** and that the link is complete, with no spaces.

### A server stopped responding

Open the profile, tap **“Update”** and start the connection again.

Other errors, and what to send to support: [Troubleshooting](../troubleshooting/).

Button names may differ slightly between app versions.
