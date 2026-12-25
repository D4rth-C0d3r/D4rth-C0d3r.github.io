---
title: sārathi
summary: An open-source motorcycle navigation dash. The phone does the thinking, and a round display on the handlebar shows the next turn, calls and music. It has three themes and works entirely from one knob, so you can use it with gloves on.
order: 1
featured: true
repo: https://github.com/D4rth-C0d3r/sarathi
system:
  from: { name: Android app, detail: "Routing, calls and music, in Kotlin" }
  link: { name: Bluetooth LE, detail: bonded and encrypted }
  to: { name: ESP32-S3 dash, detail: "Display and rotary knob, in C++17" }
facts:
  - label: Protocol
    text: Custom and versioned. Firmware and app are tested against the same vectors.
  - label: Updates
    text: Signed releases over Wi-Fi, with rollback if one fails.
  - label: Status
    text: Working on the desk, not yet tested on a ride. Built with Claude Code.
---

In Sanskrit, a sārathi is a charioteer. This one is a 480×480 round display with a rotary knob, built on an ESP32-S3 board, and an Android app that feeds it.

## The phone is the brain

The ESP32-S3 has Bluetooth LE but no Classic Bluetooth, so it can't carry call or music audio. Riders already have a helmet intercom for that. The dash is therefore a display and a remote: the phone has the GPS, the data connection and the accounts, and the dash shows what matters and sends knob presses back.

Most of the firmware's logic is plain C++ with no hardware dependencies, so it is unit-tested on a computer. A desktop simulator runs the same UI code, which is where the screenshots on this site come from.

## One protocol, two implementations

The app is in Kotlin and the firmware is in C++, so they could easily drift apart. The protocol is written down first, with a set of test vectors that both sides run against. If either one disagrees with the vectors, the build fails.

Control messages are JSON, which is easy to read in a log. Map geometry is binary, because size matters there: the roads around central Bengaluru take 64.4 KB as JSON and 14.5 KB in the compact format. The dash also tells the phone how many frames it has room for, so a burst of map data can't overflow it.

## A map drawn on the dash

The phone sends roads as simplified vector lines, not pictures, and the dash draws them itself, turned to face the way you're heading. The look comes from the theme: Classic, Racing or a fighter-jet HUD.

## Updates that can't strand you

The dash downloads signed releases from GitHub and checks them before installing. New firmware only becomes permanent once the UI and Bluetooth have started properly. If they don't, the dash goes back to the previous version.

After three crashes in a row it starts in a safe mode that keeps Bluetooth and diagnostics running and leaves out the map.

## Designed for a glance

Each screen has one main thing to read, in large type. Settings lock while the bike is moving, unless the rider turns that lock off in the app.

## Where it stands

Navigation, calls and music work on the desk with a real phone and the real dash. The next steps are updates over Bluetooth, power handling and a public release of the app. It hasn't been on a ride yet, and it is hobby software, not a certified safety device.

I'm building it with Claude Code. The design decisions are recorded in the repository.
