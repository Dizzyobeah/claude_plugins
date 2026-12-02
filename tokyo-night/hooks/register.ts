import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Palette from enkia.tokyo-night: Night / Storm (dark) and Day (light).
const DARK = {
  night: { 'surface-0': '#16161e', 'surface-1': '#1a1b26', 'surface-2': '#1f2335', 'surface-3': '#24283b' },
  storm: { 'surface-0': '#1f2335', 'surface-1': '#24283b', 'surface-2': '#292e42', 'surface-3': '#2a2f45' },
}

const build = (variant: keyof typeof DARK) =>
  makeColors({
    label: `Tokyo Night ${variant}`,
    roles: { accent: '#7aa2f7', danger: '#f7768e', success: '#9ece6a', warning: '#e0af68', pro: '#bb9af7' },
    light: {
      roles: { accent: '#34548a', danger: '#8c4351', success: '#485e30', warning: '#8f5e15', pro: '#5a4a78' },
      gray: {
        anchors: {
          'surface-0': '#d5d6db',
          'surface-1': '#e1e2e7',
          'surface-2': '#e9e9ed',
          'text-primary': '#343b58',
          'text-secondary': '#4c505e',
          'text-muted': '#565a6e',
        },
      },
    },
    dark: {
      gray: {
        anchors: { ...DARK[variant], 'text-primary': '#c0caf5', 'text-secondary': '#a9b1d6', 'text-muted': '#9099c0' },
      },
    },
  })

export const register: Register = (on, options) => {
  on('session.start', async ($, e, next) => {
    const { theme, problems } = build(options.variant === 'storm' ? 'storm' : 'night')
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)
    const look: ThemeSetArgs = { colors: theme }
    const set = await $.theme.set(look)
    if (!set.isDrawn) $.ui.status(set.reason)
    return next(e)
  })
}
