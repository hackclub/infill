---
title: Building your printer
description: How to go from a pile of parts to your first benchy
---

This is a rough order for building a pretty normal printer: square frame, rails, belts, hotend. Treat it as a starting point. If you're making something weirder (polar, belt, resin, etc) a lot of this won't apply, so skip whatever doesn't fit and ask in #infill.

Try to get one bad benchy out before you mess with speed or extra features.

## Before your parts arrive

<figure>

![A pile of orange printed parts next to a box of hardware](../../../assets/docs/printed-parts.jpg)

<figcaption>

Printed parts for [Billig](/printers_v1/billig/)

</figcaption>

</figure>

- Print all your printed parts, plus spares of the small ones
- Get hex keys, wire strippers, a multimeter (a cheap one is fine), and a crimping tool that matches your connectors
- Practice crimping on some spare wire. Your first few are going to suck
- Start on your firmware config. You can write most of it without the printer

## 1. Build the frame

<figure>

![A rectangular frame made of black aluminum extrusion with orange printed corners](../../../assets/docs/frame.jpg)

<figcaption>

The frame for [Billig](/printers_v1/billig/)

</figcaption>

</figure>

Take your time on this one, because a crooked frame messes up everything you bolt to it.

- Build it on something flat, like a kitchen counter
- Measure both diagonals. They should be within 2mm of each other
- Only tighten everything fully once the diagonals match

The [Voron mechanical assembly tips](https://docs.vorondesign.com/build/mechanical/) are good even if you're not building a Voron.

## 2. Add the motion system

<figure>

![Linear rails, rods and extrusions on a workbench](../../../assets/docs/axes.jpg)

<figcaption>

The axes for [Ducc-it](/printers_v1/ducc-it/), before they went on the frame

</figcaption>

</figure>

Put in your rails, belts, and motors, then move each axis by hand before you wire anything. If something binds or feels rough, fix that first.

Make sure your pulleys are tight on the motor shafts, or your layers will shift. Leave some extra belt at the ends too, so you can redo it if you need to.

## 3. Wire it up

<figure>

![Two control boards in orange printed mounts with wires plugged in](../../../assets/docs/wiring.jpg)

<figcaption>

Wiring on [Billig](/printers_v1/billig/)

</figcaption>

</figure>

Label both ends of every wire, and leave slack for anything that moves.

For crimping:

- [How to make custom cables](https://wiki.cci.arts.ac.uk/books/how-to-guides/page/crimping-how-to-make-custom-cables) covers JST and Dupont connectors
- [Ellis' crimping page](https://ellis3dp.com/Print-Tuning-Guide/articles/troubleshooting/crimps.html) shows what good and bad Microfit crimps look like
- Tug on every wire when you're done. If it comes out, redo it

For motors and electronics:

- Don't plug in or unplug anything while the printer is on. You can fry your motor drivers
- Wire colors are different between motors. The [Voron wiring guide](https://docs.vorondesign.com/build/electrical/) shows how to find the right pairs with a multimeter
- Look up the pinout for your exact board and version

### Mains power

<figure>

![A power socket and switch in a purple printed mount on a printer frame](../../../assets/docs/power-inlet.jpg)

<figcaption>

The power socket and switch on [Ender X4](/printers_v1/ender_x4/)

</figcaption>

</figure>

The easiest option is a sealed power supply, like a laptop charger, since you don't have to do any mains wiring.

If you're wiring up your own:

- Get someone who's done it before to look at it before you plug it in
- Unplug the printer before you touch any wiring, and give the power supply a few minutes to discharge
- Ground the power supply, and the frame if yours is metal. If your bed runs on mains power, ground that too. (UK guides call this "earth")
- Use a fused inlet, and cover the mains connections
- Some power supplies have a voltage switch. Set it to match your country (230V in the UK)

The [RepRap safety page](https://reprap.org/wiki/Safety) goes into more detail.

## 4. Install your firmware

<figure>

![A Raspberry Pi with heatsinks on a printed mount](../../../assets/docs/raspberry-pi.jpg)

<figcaption>

The Raspberry Pi for [Ender X4](/printers_v1/ender_x4/)

</figcaption>

</figure>

[Klipper](https://www.klipper3d.org/Installation.html) is really popular for custom printers, but you'll need a Raspberry Pi or something similar to run it. If you don't have one, [Marlin](https://marlinfw.org/) runs on just the board.

Klipper has [example configs](https://github.com/Klipper3d/klipper/tree/master/config) for a ton of boards. Find yours and edit it to match your printer.

## 5. Turn it on for the first time

Check your wiring one more time first, especially that plus and minus aren't swapped going into your board. Stay next to the printer when you turn it on, and unplug it if anything smokes or smells weird.

Then go through Klipper's [configuration checks](https://www.klipper3d.org/Config_checks.html) in order. They take you through temperatures, the emergency stop, heaters, endstops, and motors.

Do all of them before you try homing. If an endstop isn't working, the printer will just ram into itself.

## 6. Print a benchy

<figure>

![A green benchy on the bed of a homemade printer](../../../assets/docs/benchy.jpg)

<figcaption>

A benchy printed on [Ducc-it](/printers_v1/ducc-it/)

</figcaption>

</figure>

Use PLA and go slow. Get your [first layer](https://ellis3dp.com/Print-Tuning-Guide/articles/first_layer_squish.html) looking good first, then go through the rest of [Ellis' Print Tuning Guide](https://ellis3dp.com/Print-Tuning-Guide/).

Don't leave it running overnight or while you're out until you trust it.

You should have a decent benchy by **March 1st**. [Journal](/overview/journaling/) the failed ones too!

## Stuck?

Ask in #infill! Post a photo or video, what board and firmware you're using, any error messages, and what you've already tried.

Please don't wait until the week before SMRRF to ask.
