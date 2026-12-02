# tokyo-night

Tokyo Night colours (after [enkia.tokyo-night](https://marketplace.visualstudio.com/items?itemName=enkia.tokyo-night)) for Claude Code. It has two parts:

- **Terminal:** `Tokyo Night`, `Tokyo Night Storm` and `Tokyo Night Day` in the `/theme` picker (`themes/*.json`).
- **Desktop and mobile apps:** a look set at session start (`hooks/register.ts`).

- **Dark:** Night (`#1a1b26`) or Storm (`#24283b`), chosen with the `variant` row in the config menu.
- **Light:** Tokyo Night Day, always.

Git colours are always set. The other rows in the config menu are optional and off by default (desktop and mobile only):

| Row | Values | Effect |
| --- | --- | --- |
| `variant` | `night`, `storm` | Dark palette |
| `accent` | `blue`, `purple`, `cyan`, `green` | Accent role in both modes |
| `contrast` | on/off | Stronger borders and focus rings |
| `style` | on/off | Rounded, accent-bordered message bubbles and a mono tool row |
| `sound` | on/off | Quiet ambience and soft cues, once you press the speaker in the title bar |
| `backdrop` | `none`, `gradient` | Soft gradient of the surface colours behind the chat |

## Install

```
/plugin marketplace add Dizzyobeah/claude_plugins
/plugin install tokyo-night@dizzyobeah-plugins
```

Then pick a theme with `/theme` (run `/reload-plugins` first if it isn't listed). Install from a terminal at the **user** scope so desktop Code sessions load it too.

## Tweak it

Terminal colours live in `themes/*.json`; desktop colours in `hooks/register.ts`. `make-colors.js` and `make-colors.d.ts` are copied from the plugin-authoring skill; leave them as they are. Run `claude plugin validate tokyo-night` after changes.
