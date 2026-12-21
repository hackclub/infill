---
title: Submission requirements
description: What your repository needs before you submit your design
---

This is everything your repository needs before you submit your design. Designs are due **January 21st, 2027**.

This page is based on the [shipping guide in the Hardware Codex](https://codex.hackclub.com/shipping/101/), plus a few things specific to Infill.

Someone else should be able to find your repository and build your printer from it.

## 1. All of your project files

Your repository needs to have:

- A CAD model of your **entire printer**, as a full assembly in `.STEP` format. This includes a toolhead you designed yourself
- The source files for your PCB(s), if you designed any
- Your firmware
- A planning document covering what your printer will do and how everything fits together
- Your [`JOURNAL.md`](/overview/journaling/), with your total hours up to date

## 2. Organized folders

Don't dump everything in the root of your repository! Something like this is good:

```
your-printer/
├── CAD/
├── PCB/
├── firmware/
├── BOM.csv
├── JOURNAL.md
└── README.md
```

## 3. A bill of materials (BOM)

This is a list of every part and material needed to make your printer, including components and modules. It must be:

- In CSV format. You can make your own, or start from [this template](https://docs.google.com/spreadsheets/d/1maI6o3gMH7iFf2YkcOIJNg3B32JRLoNRscTOKz6hCpg/edit?usp=sharing)
- Complete with links to everything you need to buy

## 4. A README.md

Your README should have:

- What your printer is, how it works, and why you made it
- Screenshots of your printer's design
- A screenshot of your PCB(s) and wiring diagram, if you have them

If you designed a PCB, you can also add a button that opens it in the browser. Swap in your own details, and make sure the end of the link matches your PCB folder:

```markdown
[![View PCB on KiCanvas](https://hack.club/pcb-badge)](https://kicanvas.org/?repo=https://github.com/<OWNER>/<REPOSITORY>/tree/main/PCB)
```

## 5. Submit it!

Once everything above is done, open the [submission canvas](https://hackclub.enterprise.slack.com/docs/T0266FRGM/F0CUKRRMQJJ) in the Hack Club Slack. Copy the template, paste it at the bottom, and fill it in:

- Your Slack username and your printer's name
- The link to your GitHub repository
- The link to your CAD in Onshape or Fusion 360. Make sure anyone with the link can view it!
- Pictures of your printer

---

The codex has [examples of shipped projects](https://codex.hackclub.com/shipping/#examples), including a couple of 3D printers.
