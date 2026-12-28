---
title: "idk sla"
description: "Just a cute (not so) lil SLA/MSLA 3d printer that only uses 1 non 3d printed frame part."
project_name: "idk sla"
repository: "https://raw.githubusercontent.com/bobert3d/idk-sla/refs/heads/main/JOURNAL.md"
---

Made by: @bobert3d
Repository link: https://github.com/bobert3d/idk-sla
<br></br>
Total hours so far: 32.95

- [x] I have a 3D printer or will be getting one before January 21st
___

## December 22th: Started the FDM frame


First started the CAD in Fusion(360) by Autodesk and got the 2020 extrusions out for frame along with params and the first few linear rails! YAY! ![img01](https://raw.githubusercontent.com/bobert3d/idk-sla/refs/heads/main/image01.png)

Oki so today I just finished the rough frame and gantry of the idk printer and it looks AMAZING!! ![image02](https://raw.githubusercontent.com/bobert3d/idk-sla/refs/heads/main/image02.png) So then I did a lil colors and now i'm adding the Nema 17 steppers and Z-axis screws! YAY! I also just added the first 2020 extrusion and it looks good!!! YAY! Already moving fast! ![image03](https://raw.githubusercontent.com/bobert3d/idk-sla/refs/heads/main/image03.png)

**Time spent: 4.25h in 2 sessions over the day**
___

## December 22th: Started the SLA frame

So....I forgot to journal lol so here ya go... I changed from a FDM core-xy to an SLS and now finally an sla! So that's all for now bad stuff but here is a lil catch up on my goals for this printer! First: I can only use 1 non 3D-printed part for the frame (as in like only 1 extrusion!). Second: It cannot be slow as heck or need constant support/human intervention. Third: it does not need a third-party filtration/filter system(s). So those are my 3 goals and time to work! Along with that the frame will be printed using PETG and structural components like the z-pole with most likely be printed using a GF or CF fibre filament.


**Time spent: 6.5h in 2-ish sessions over the day**
___

## December 22/24th: Started the SLA vat

1. CAD
   - So I started on a new project design in fusion and started with the base and vat/LCD area! (img here). Then I made a non crazy angled slit for the LCD cable to go through! As the cable can leak light through the corners I had to do this weird thing and make a dual or tri angle slope to keep light from leaking inside! (img here of light thingi!) So that's that and then I started on the vat cover, which holds the resin vat lol and is the main cover and source of light leakage! (img here too!)
   - Once that was done I moved on to the cover area/Z-pole. (img here too.) I started with this rectangle shape and then extruded it a lil bit, and started a new sketch on the new surface. I make 2 or 3 rectangles on the new surface for the resin vat brim/spill lip and the 2 inlays for the LCD screen and resin vat. (img here lol.)
   - Then I started yet **ANOTHER** sketch with a largish square-ish shape (img lol.) and extruded it up around 250mm. After that another sketch, I made spaced drill holes for the structural beam extrusion and cut those out.![vat cover](https://cdn.hackclub.com/01a2bdc9-e79e-71d4-8066-733757a4509a/Screenshot%202026-12-28%2010.52.50%20AM.png)
![vat cover bottom view](https://user-cdn.hackclub-assets.com/01a2bdc9-e6e5-7c61-8c55-c752daba3b6a/Screenshot%202026-12-28%2010.52.53%20AM.png)
2. Electronics
Okay switching over to the other side of **CAD** lol (**ECAD**!) I started with a new ***[Kicad](kicad.org)***  sketch and placed the norm capacitors, resistors, an inductor, along with some specialty parts like the Ti voltage regulator/LDO and a StepStick symbol. Then I decided to use the***Kicad*** Raspberry Pi Uhat template (img below) and just copied that inside of the new project. ![Uhat template base with my labels](https://cdn.hackclub.com/01a2bdce-4fd6-7e9a-ae49-52436340ec13/Screenshot%202026-12-28%2010.58.51%20AM.png)
Now that all my parts are placed the wiring started with the terminal block for the PSU power in Then I moved over to the 5V LDO I read the datasheet for the necessary values for inductors and capacitors among other parts; and then wired the all the parts, then I finally was done with all the things. Well so I thought...then sooner or later I realized that the StepStick was wired wrong and I fixed it to the correct state as pictured. ![fixed stepstick](https://cdn.hackclub.com/01a2bdd1-4538-7871-85ab-a87690e1d395/image.png)

![LDO/power setup](https://cdn.hackclub.com/01a2bdcf-b851-7e25-835a-c154c68fbf13/image.png)


**Time spent: 9h in 7-8 sessions over the days**

## December 25/26th: Upgraded the Z-pole

Okay so first I wanted to make sure that the z axis has no wobble or turn as it is the only axis on a SLA printer (img here!!) Now that that was done I added mounting holes on the front for no reason idk why I did as the support extrusion has to go on the back?...well idk it may be for the linear rail but my brain is fried to I'm gonna go to bed and here are some images for this! ty! (various images.)
![z-pole setup](https://cdn.hackclub.com/01a2bdc9-e97a-7843-b9ee-045064240448/Screenshot%202026-12-28%2010.52.36%20AM.png)

![z-pole front view](https://cdn.hackclub.com/01a2bdc9-ea2f-7f93-b176-7362b6fc4466/Screenshot%202026-12-28%2010.52.30%20AM.png)

**Time spent: 8.5h over 5-ish sessions over 2 days.**

## December 27th: Added the build plate

Yeah yeah I know all these start with okay or smth like that but here's a change lol, so the build plate is my custom design lol and I wanted it to look cool and be functional so I went with a revised dovetail design with a dual side cut at pictured below. ![cool dual dovetail mount](https://cdn.hackclub.com/01a2bdc9-e8ec-7bee-8a78-47d4e80542aa/Screenshot%202026-12-28%2010.52.42%20AM.png)
Along with that I took inspiration from the Anycubic Photon P1/S quick release design and started my weird design that uses only a pogo pin and a round lever release! ![quick release system](https://cdn.hackclub.com/01a2bdd9-12fb-7e5a-9fc6-24614eb6058a/image.png)
So that's all for this and ty! I'm almost ready to ship!!!! yayayay!

**Time spent: 4.25h over 1-ish sessions over the day**
