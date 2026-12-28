---
title: Troubleshooting
description: "Connection errors and what to do about them: reality verification failed, no internet, an empty server list."
order: 100
---

Three things first. They're usually enough:

1. Update the app to the latest version.
2. Update the subscription in it.
3. Disconnect and connect again, preferably to another server if there is one.

## “reality verification failed”

The same error can also read “REALITY authentication failed” or “received real certificate”.

Our servers only accept connections with a post-quantum **X25519MLKEM768** key. The app didn't send one: it's outdated, or support for it is turned off. Your subscription and your internet are fine.

What this key is: when connecting, the app and the server agree on a shared secret. X25519MLKEM768 adds a second method to the usual one, designed to withstand future quantum computers. Recent versions of Xray, which our servers run on, don't accept connections without such a key.

| App | What to do |
|---|---|
| Karing | [Turn on the switch](../karing/) in the subscription's settings |
| sing-box | Update to 1.14.5 or newer |
| Hiddify | Update to 5.9 or newer |
| Happ | Update to the latest version |
| Streisand | Update to 1.7.1 or newer |
| Shadowrocket | Update and [change the TLS fingerprint](../shadowrocket/) |
| Clash Mi | Update the app and the subscription |

## Connected, but sites don't open

- Look at the app's log. If it shows the error above, start there.
- Turn off other VPNs, ad blockers and apps that change DNS. On iPhone, turn off iCloud Private Relay.
- Try another network: mobile data instead of Wi-Fi, or the other way round.

## “timeout”, “context deadline exceeded”, or a server shows no latency

The app couldn't reach the server. Check that the internet works without the VPN, then update the subscription: the server may have been replaced. If it works on one network and not on another, write to us and say which.

## The server list is empty

Update the subscription. If that doesn't help, delete it from the app and add it again using the link from your invite.

## The subscription can't be added or updated

- Copy the whole link, with no spaces. It starts with `https://`.
- Turn off the VPN and try again.
- Open the link in a browser. If the subscription page doesn't open there either, the problem is the network or our side.

## The app doesn't turn the VPN on

- Check that you allowed it to add a VPN configuration. If you declined, the system asks again on the next connection.
- Only one VPN can run at a time: turn off the others.
- Restart the device.

## One site doesn't open

Some sites block visitors from other countries or from VPN addresses. Try another server, or turn the VPN off while you use that site.

## Write to us

Support address: [breeze@getfoehn.com](mailto:breeze@getfoehn.com). Include:

- the app and its version;
- your device and system version;
- the exact error text or a screenshot;
- the network: Wi-Fi or mobile, and the carrier;
- when it started.

**Don't send your subscription link or its QR code**, and check that they aren't in the screenshot.
