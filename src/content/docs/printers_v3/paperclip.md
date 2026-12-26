---
title: "paperclip"
description: "A USB-C powered, dual supply, mini 3D printer!"
project_name: "paperclip"
repository: "https://raw.githubusercontent.com/M0HID/paperclip/refs/heads/main/journal.md"
---
Made by: @m0hid
Repository link: https://github.com/M0HID/paperclip
Total hours so far: 7

- [x] I have a 3D printer or will be getting one before March 21st

### Day 1:
Hours: 3

Planned out how this printer is going to get put together

Want to make it powered by USB-C, so i'll use a [CH224a](https://www.lcsc.com/datasheet/C42459160.pdf) IC to handle 100w pd negotiation. 100w might not be enough for a heated bed so i'll add in another way of powering the printer using a separate power supply. The Meanwell LOP-300 series seems nice for my use case.

Going to make a PCB that has 2 inputs:
  100w (20V, 5A) from the USB-C input
  300w (24V, 12.5A) from the PSU.
It then outputs either 20 or 24V to the mainboard (probably an SKR pico since its cheap)
The PCB also needs an STM32 on board, which connects to the raspberry pi running Klipper via USB-C. This is so the pi knows which power source is connected, and whether to power up the heated bed or not.
The STM32 is perfect for this since it has an onboard ADC and is really cheap.

Here's a diagram of the data/power flow through the printer:
<img width="1538" height="859" alt="image" src="https://github.com/user-attachments/assets/a811a80b-94cd-45ae-8db3-c4035d895e25" />


### Day 2:
Hours: 4

Today I started work on the power board. I setup both inputs of the board, the 24V from the PSU, and the 20V from USB-C. I also added MOSFETs which block reverse flow of the current and stop the power supplies from being damaged if one sends power into the other.

PCB so far:
<img width="1862" height="966" alt="image" src="https://github.com/user-attachments/assets/f9ccd2d9-338e-468b-8e63-7521ee9ec581" />

### Day 3:
Hours: 2

Added in the STM32 and the voltage divider it uses to sense which power supply is being used. Also selected footprints to use for each component. Some of the capacitors I wanted were out of stock on LCSC at a 0603 size so I had to get the next size up. The price of the components used in this board aren't looking very cheap atm so I might need to go back and change some stuff, but this should be it for the schematic. 

<img width="1631" height="1457" alt="image" src="https://github.com/user-attachments/assets/978dc3ef-2fc6-41f8-83b3-1a20a036652d" />
<img width="1422" height="1282" alt="image" src="https://github.com/user-attachments/assets/58d3c66f-6c11-4401-8460-883a35c80562" />

## Day 4:
Hours: 4

Started work on the CAD for the hotend. I designed the hotend mount which has space for the part cooling fans and the hotend fan, and also 2 ducts for each side.
I'm actually modelling in screws since I didn't last time and ended up getting very confused about which screws to use...
| <img width="1004" height="892" alt="image" src="https://github.com/user-attachments/assets/760647cc-0552-44b8-b8b2-bfa003458160" /> | <img width="777" height="1118" alt="image" src="https://github.com/user-attachments/assets/16f73ead-ed36-42bf-8605-e4da1f09b02e" /> |
|-------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------:|
| <img width="1050" height="451" alt="image" src="https://github.com/user-attachments/assets/3946a925-2bb9-4131-b437-cad3e75ad4bd" /> |                                                                                                                                     |

## Day 5:
Hours: 2

Didnt have much time to work on the printer today,
I looked at the CADs of different printers to see how they mount the hotend assembly to the X axis, since I had no idea. I started work on mounting it to the carriage, leaving space between the extrusion and the hotend assembly for a belt clamp.

<img width="1242" height="1249" alt="image" src="https://github.com/user-attachments/assets/160840c9-e217-4512-9ce4-7c17feec77ae" />

