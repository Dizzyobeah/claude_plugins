# tokyo-night

Tokyo Night colours (after [enkia.tokyo-night](https://marketplace.visualstudio.com/items?itemName=enkia.tokyo-night)) for Claude Code. It has two parts:

- **Terminal:** `Tokyo Night`, `Tokyo Night Storm` and `Tokyo Night Day` in the `/theme` picker (`themes/*.json`).
- **Desktop and mobile apps:** a look set at session start (`hooks/register.ts`).

- **Dark:** Night (`#1a1b26`) or Storm (`#24283b`), chosen with the `variant` row in the config menu.
- **Light:** Tokyo Night Day, always.

## Install

```
/plugin marketplace add Dizzyobeah/claude_plugins
/plugin install tokyo-night@dizzyobeah-plugins
```

Then pick a theme with `/theme` (run `/reload-plugins` first if it isn't listed). Install from a terminal at the **user** scope so desktop Code sessions load it too.

## Tweak it

Terminal colours live in `themes/*.json`; desktop colours in `hooks/register.ts`. `make-colors.js` and `make-colors.d.ts` are copied from the plugin-authoring skill; leave them as they are. Run `claude plugin validate tokyo-night` after changes.
