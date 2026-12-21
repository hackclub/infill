---
title: Journaling
description: How to keep a journal for your printer
---

Your journal is where you write down everything you do on your printer. That's how your hours get counted, and other people can see how your printer is going.

This page is based on the [journaling guide in the Hardware Codex](https://codex.hackclub.com/journaling/).

## Setting it up

Your journal is a file called `JOURNAL.md` in the root of your printer's repository. The [setup steps](/overview/getting-started/#1-set-up) cover what goes at the top of the file and how to add your journal to this website.

After that, the site checks for updates every 30 minutes, so all you have to do is push to your repo.

:::note
The codex has you start your journal with a block of info between two `---` lines. Skip that for Infill! The website adds its own, so yours would show up as text on your page.
:::

## Writing an entry

Write an entry every time you work on your printer. Try to do it the same day, before you forget. Something like this:

```markdown
## January 8th: Redesigned the X gantry

What you did, what went wrong, and what you figured out along the way.

![The new X gantry in CAD](images/x-gantry.png)

**Time spent: 3h**
```

Then update the total hours at the top of the file.

Every entry needs:

- The date
- What you worked on
- At least one picture. More is better!
- How long you spent

For a full one, check out the codex's [example journal entry](https://codex.hackclub.com/journaling/example-journal/).

## What counts

**You can journal time spent on:**

- Designing your printer in CAD
- Designing PCBs
- Research, like reading datasheets or picking parts
- Building, wiring, writing firmware, and tuning
- Art for your printer

**You can't journal:**

- Watching YouTube videos about 3D printers. Yes, it's technically research, but it doesn't count!

## Making it good

- Don't just write "I did X and Y". Say why you did it, and what weird problems you ran into
- Include the stuff that didn't work, like failed prints and designs you scrapped
- Add lots of pictures: CAD screenshots, sketches, wiring, whatever you have
- If you hate writing, record a quick vlog and summarize it. You still need pictures and a decent amount of detail

## Adding pictures

Put your pictures in a folder in your repo and link to them with a relative path, like `images/x-gantry.png` in the example above. They'll show up on the website too.

If you use VS Code, the [Image Paste CDN](https://marketplace.visualstudio.com/items?itemName=dari.paste-cdn) extension lets you paste images straight from your clipboard. It uploads them to Hack Club's storage for you.

## Journals worth reading

- [Anicept Vex](/printers_v1/anicept_vex/): day by day, including everything that broke
- [Billig](/printers_v1/billig/): lots of pictures, all the way to the first benchy
- [Studprint](/printers_v2/studprint/): organized into sections, with hour totals
