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

## Day 6:
Hours: 9

Today I did a lot of work on Paperclip.

I designed the carriage plate, in a triangle shape to keep it strong. I added mounts for 2 linear rail carriages on the left and right side (Z axis), and a lead screw nut

Found and added a belt levelling kit to my cad

Compared MGN9H and MGN9C carriages, ended up picking MGN9H because they are longer and more stable. Might go back and change this as it would allow me to reduce my overall volume but we will see.

Experimented with using a belted Z axis instead of a lead screw.

This idea appealed to me because I wouldn't need any electronics under the bed.

Compared extrusion pricing on aliexpress, JLCMC, and 123-3d.com. Will probably go with JLC since they are very cheap and i can bundle screws etc in the same order, however 123-3d is a close runner up

Placed the gantry parts including the motors, rails, extrusionss.

Designed a joint which joins the X and Y axes.

Found a better extrusion on JLCMC which has a 2.5mm center hole instead of 3.3mm.

Locked both Y rails to their extrusions and made the necessary joints that allowed the toolhead to move in both dimensions without moving the Y rails.

Still need to adjust the gearing of the z axis belt.

Here's some photos:
<table>
  <tr>
    <td><img width="300" alt="image" src="https://github.com/user-attachments/assets/7e42a827-cff9-4648-a2d0-859f0d0b04e6" /></td>
    <td><img width="300" alt="image" src="https://github.com/user-attachments/assets/1292de70-b3c3-49e2-bf2d-a9e615e70704" /></td>
    <td rowspan="2"><img width="280" alt="image" src="https://github.com/user-attachments/assets/a92a104f-58fd-417e-bf0c-3477619602c3" /></td>
  </tr>
  <tr>
    <td><img width="300" alt="image" src="https://github.com/user-attachments/assets/d743f906-65d7-4d1a-ba3c-15764dcf40c2" /></td>
    <td><img width="300" alt="image" src="https://github.com/user-attachments/assets/eb11f780-dcd1-4358-994e-bb591a435238" /></td>
  </tr>
</table>

## Day 5:
Hours: 5

Today I realised a pretty big issue with my gantry. The X rail was in line with the top extrusions of my frame, which meant that there wasnt an easy way of getting a belt to the toolhead. I looked at some other CoreXY printers to see what they did, and decided to move my rail 15mm upwards so there would be a space for the belt. This maent however that I had to redesign the XY mount which attaches the X axis to the Y axis rails.


| | |
|---|---|
| <img width="450" src="https://github.com/user-attachments/assets/e2c43ec9-6810-4835-ad7e-3b809c39543e" /> | <img width="450" src="https://github.com/user-attachments/assets/e876ef9b-9ffb-4d7c-9a34-f01bc0a614a2" /> |
| <img width="450" src="https://github.com/user-attachments/assets/044143a4-6280-460a-a0b7-49b91d7e6eed" /> | <img width="450" src="https://github.com/user-attachments/assets/200b619b-f452-48aa-9b39-d37a403e49d2" /> |

## Day 6:
Hours: 5

Started work on the belt path. Made some brackets which hold idlers for the belts. Also finished up some work on the XY joints and mirrored it to the other side. It wasn't an exact mirror since the 2 idlers had to swap their positions but i fixed that.

Pics:
| | | |
|---|---|---|
| <img width="1060" height="827" alt="image" src="https://github.com/user-attachments/assets/47fd0964-8d41-4d6d-9c87-260fa4bdd8c1" /> | <img width="1030" height="948" alt="image" src="https://github.com/user-attachments/assets/ee4b04d3-e3ea-4071-81d2-92a1f4ce255f" /> | <img width="913" height="1139" alt="image" src="https://github.com/user-attachments/assets/b75d920e-dea9-4be3-8dd4-8f3e2ca0f4e8" /> |

## Day 7:
Hours: 8

Today I designed a lot of the parts which needed to be printed for the gantry:

| What I did | Image |
| :--- | :---: |
| Redesigned the belt path so that the belts would be stacked and in line at the toolhead, they were next to each other before. | <img width="350" alt="1_belt_path" src="https://github.com/user-attachments/assets/c480ed8d-8696-43fd-90c1-6a4e86d9f599" /> |
| Re-made the idler mount at the end of the Y axis to allow for tensioning the belt. Took some inspiration from the Tulip v0 gantry for this. | <img width="350" alt="2b_idler_tensioner_lid_off" src="https://github.com/user-attachments/assets/92511df1-8bd6-4f3f-a0ff-298f67a1a01e" /><br><img width="350" alt="2a_idler_mount" src="https://github.com/user-attachments/assets/6f68d381-7ec4-4676-b6d4-83fa045b5a1b" /> |
| Created a mount for the CoreXY motors, and its idlers. Added some screw holes so that it could attach to the frame in different spots. | <img width="350" alt="3a_motor_mount" src="https://github.com/user-attachments/assets/0124a9ad-53bf-4ef3-8f87-c9af5a919b9e" /> |
| Moved the Z axis inside the frame, since before the bed could not reach the hotend tip. | - |
| Redesigned the belted Z drive to use a pancake motor and a 3:1 reduction using pulleys. | <img width="350" alt="6b_z_drive_gears" src="https://github.com/user-attachments/assets/d4cae254-c3b1-4325-bad8-deb60cc0489a" /> |
| Added belt clamps to the toolhead, this took some time to come up with the design for but I think this should work. | <img width="350" alt="7a_belt_clamp_from_below" src="https://github.com/user-attachments/assets/aa3d5ac3-59b6-43b3-95fa-bcba29ab840c" /> |
| Continued work on my BOM. | <img width="350" alt="BOM progress" src="https://github.com/user-attachments/assets/dff78988-38c4-4349-8eeb-3cec1cb9dae8" /> |
