# tokyo-night

Tokyo Night colours (after [enkia.tokyo-night](https://marketplace.visualstudio.com/items?itemName=enkia.tokyo-night)) for the Claude desktop and mobile apps. The terminal draws no theme, so it shows nothing there.

- **Dark:** Night (`#1a1b26`) or Storm (`#24283b`), chosen with the `variant` row in the config menu.
- **Light:** Tokyo Night Day, always.

## Install

```
/plugin marketplace add Dizzyobeah/claude_plugins
/plugin install tokyo-night@dizzyobeah-plugins
```

## Tweak it

Colours live in `hooks/register.ts`. `make-colors.js` and `make-colors.d.ts` are copied from the plugin-authoring skill; leave them as they are. Run `claude plugin validate tokyo-night` after changes.
