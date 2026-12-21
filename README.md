# Infill

[uk.infill.hackclub.com](https://uk.infill.hackclub.com)

Infill is a Hack Club YSWS: design your own 3D printer from scratch, get a grant for the parts, build and tune it until it prints, then bring it to the expo. This branch is the 2027 UK edition (v3).

## Adding your printer

Add your printer's journal to [`doc_update_script/config_v3.yaml`](doc_update_script/config_v3.yaml) and open a PR:

```yaml
Your Printer Name:
    title: "Your Printer Name"
    description: "Your Printer Description"
    repository: "https://raw.githubusercontent.com/user/repository_name/refs/heads/main/JOURNAL.md"
    file_name: your_printer_name.md
```

Use the **raw** GitHub URL of your `JOURNAL.md`. A GitHub Action re-syncs journals every 30 minutes into `src/content/docs/printers_v3/`.

## Development

The site is [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), built with the Node adapter so it runs anywhere Node does.

```sh
pnpm install
pnpm dev          # local dev
pnpm build        # static pages + server into dist/
pnpm start        # serves dist/ (set HOST=0.0.0.0 and PORT in production)
```

- `src/pages/index.astro`: landing page
- `src/content/docs/`: docs and synced printer journals (v1 and v2 are archived)
- `src/pages/api/signup.ts`: email signup, stored in Airtable (needs `AIRTABLE_API_KEY` in `.env`)

## License

MIT
