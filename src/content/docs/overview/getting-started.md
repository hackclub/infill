---
title: Getting started
description: How Infill works, from your first idea to showing off your printer at SMRRF
---

Welcome to Infill! In-_fill_ the gaps you see in 3D printing with your own printer design.

You design a 3D printer from scratch, Hack Club gives you **$300 USD** to build it, and you bring it to [SMRRF 2027](https://sanjaymortimerfoundation.org/smrrf2027) in Manchester. Anyone aged 13 to 18 can join, from anywhere in the world!

| Step | When |
| --- | --- |
| [1. Set up](#1-set-up) | Today! |
| [2. Design your printer](#2-design-your-printer) | Now until January 21st |
| [3. Submit your design](#3-submit-your-design) | By **January 21st** |
| [4. Build and tune it](#4-build-and-tune-it) | Working by **March 1st** |
| [5. Go to SMRRF](#5-go-to-smrrf) | **March 6th-7th** |

---

## 1. Set up

First, join #infill on the Slack. If you're not in the Slack already, enter your email on the [front page](/) and you'll get an invite.

Then make a repository for your printer. You can use any git provider, but most people use GitHub. Add a file called `JOURNAL.md` to it, with this at the top:

```markdown
Made by: @alexren
Repository link: https://github.com/qcoral/infinite-benchy-theorem
Total hours so far: 7

- [x] I have a 3D printer or will be getting one before January 21st
```

Every time you work on your printer, write down what you did and how long it took. There's more about that on the [journaling page](/overview/journaling/).

Last, add your printer to this website. Edit [config_v3.yaml](https://github.com/hackclub/infill/blob/v3-uk/doc_update_script/config_v3.yaml) on GitHub, add your printer to the bottom, and open a pull request:

```yaml
Your Printer Name:
    title: "Your Printer Name"
    description: "Your Printer Description"
    repository: "https://raw.githubusercontent.com/user/repository_name/refs/heads/main/JOURNAL.md"
    file_name: your_printer_name.md
```

For `repository`, open your `JOURNAL.md` on GitHub, click **Raw**, and copy that link. Once your pull request is merged, your journal will show up in the sidebar and update by itself. You can start designing before that!

## 2. Design your printer

If you already have an idea, great! If you don't, here are a couple prompts:

- Solve one thing you've always hated in 90% of the 3D printers you've seen
- Print a new material
- Add a feature you've always wanted (4-axis printing, a conveyor belt, etc)
- Make something that works a little better than what you already have. Nothing wrong with a small improvement!

Ender 3 clones and generic CoreXYs or bedslingers aren't allowed. There are more ideas, and a bunch of printers from past Infills, on the [printer ideas page](/overview/prompts/).

<figure>

![CAD model of a printer gantry above a round bed](../../../assets/docs/cad-gantry.jpg)

<figcaption>

The gantry and bed for [Moron](/printers_v2/moron/), which has a round bed that spins

</figcaption>

</figure>

Then pick a few goals for your design. For example, [Neutrino](https://github.com/the-openary/neutrino), the printer that inspired Infill, had three:

1. Fit inside a filament box
2. Use ENTIRELY off-the-shelf parts, no CNC or laser cutting
3. Be cheap enough that lots of people can build one

Once you have that sorted, go sketch, plan, and model it! Check out the [design tips](/overview/designingtips/) and [resources](/overview/resources/), and post in #infill often.

## 3. Submit your design

By **January 21st**, your repository needs:

- A CAD model of your entire printer
- A bill of materials in CSV format, with links to everything you need to buy
- A planning document covering what your printer will do and how it fits together

The full list is on the [submission requirements page](/overview/submission-requirements/), along with how to submit.

If you're approved, you'll get an HCB card grant of **$300 USD** to buy your parts. Order them right away, since they can take 2-3 weeks to arrive!

## 4. Build and tune it

<figure>

![A desk covered in printer parts, tools and electronics](../../../assets/docs/workbench.jpg)

<figcaption>

Putting together the parts for [Billig](/printers_v1/billig/)

</figcaption>

</figure>

Once your parts arrive, build it! There's a rough guide on the [building page](/overview/building/).

It won't work the first try. It's going to suck. Keep tuning and changing your design until a decent benchy pops out, hopefully by **March 1st**. [Ellis' Print Tuning Guide](https://ellis3dp.com/Print-Tuning-Guide/) will help a lot.

## 5. Go to SMRRF

<figure>

![Studprint, a 3D printer built out of LEGO, on a table at RMRRF with a sign about it](../../../assets/docs/studprint-rmrrf.jpg)

<figcaption>

[Studprint](/printers_v2/studprint/) at the Hack Club table at RMRRF 2026 in Colorado

</figcaption>

</figure>

Submit your finished printer, then hop on a quick call to show that it works. After that, pack up! You're going to Manchester.

Your lodging is covered, and you'll get a **$100 travel stipend** to help you get there. There's [need-based funding](/overview/faq/#is-travel-to-smrrf-covered) if you need more than that. SMRRF is on **March 6th-7th**, and you'll be showing off your printer at the Hack Club table.

---

Got a question? Check the [FAQ](/overview/faq/) or ask in #infill.
