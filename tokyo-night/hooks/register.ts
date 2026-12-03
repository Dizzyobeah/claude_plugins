import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Palette from enkia.tokyo-night: Night / Storm (dark) and Day (light).
const DARK = {
  night: { 'surface-0': '#16161e', 'surface-1': '#1a1b26', 'surface-2': '#1f2335', 'surface-3': '#24283b' },
  storm: { 'surface-0': '#1f2335', 'surface-1': '#24283b', 'surface-2': '#292e42', 'surface-3': '#2a2f45' },
}

// [dark, light] per accent choice.
const ACCENTS = {
  blue: ['#6eaaff', '#34548a'],
  purple: ['#c896ff', '#5a4a78'],
  cyan: ['#60d7ff', '#166775'],
  green: ['#a0e65c', '#485e30'],
} as const

type Variant = keyof typeof DARK
type Accent = keyof typeof ACCENTS

const pick = <T extends string>(value: unknown, known: Record<T, unknown>, fallback: T): T =>
  typeof value === 'string' && Object.hasOwn(known, value) ? (value as T) : fallback

const build = (variant: Variant, accent: Accent, contrast: boolean) =>
  makeColors({
    label: `Tokyo Night ${variant}`,
    roles: { accent: ACCENTS[accent][0], danger: '#ff6e96', success: '#a0e65c', warning: '#ffc864', pro: '#c896ff' },
    ...(contrast ? { contrast: 'more' as const } : {}),
    light: {
      roles: { accent: ACCENTS[accent][1], danger: '#8c4351', success: '#485e30', warning: '#8f5e15', pro: '#5a4a78' },
      git: {
        added: '#485e30',
        removed: '#8c4351',
        modified: '#8f5e15',
        merged: '#5a4a78',
        closed: '#8c4351',
        conflicting: '#8f5e15',
        draft: '#565a6e',
      },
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
      git: {
        added: '#a0e65c',
        removed: '#ff6e96',
        modified: '#ffc864',
        merged: '#c896ff',
        closed: '#ff6e96',
        conflicting: '#ff9650',
        draft: '#9099c0',
      },
      gray: {
        anchors: { ...DARK[variant], 'text-primary': '#c0caf5', 'text-secondary': '#a9b1d6', 'text-muted': '#9099c0' },
      },
    },
  })

// Palette names follow light and dark, so one style serves both modes.
const STYLE: NonNullable<ThemeSetArgs['style']> = {
  UserMessage: { backgroundColor: 'surface-2', borderColor: 'border-accent', borderWidth: 1, radius: 10, paddingX: 14, paddingY: 10 },
  AssistantMessage: { radius: 10, paddingX: 4 },
  ToolUse: { fontFamily: ['mono'], radius: 6, paddingX: 8 },
}

// Quiet and sparse: it plays for hours beside someone's work.
const SOUND: NonNullable<ThemeSetArgs['sound']> = {
  ambience: {
    layers: [{ wave: 'sine', notes: ['D2', 'A2'], drone: true, gain: 0.08, filter: { type: 'lowpass', hz: 400 } }],
    reverb: 0.4,
  },
  cues: {
    send: { layers: [{ wave: 'sine', notes: ['A4'], gain: 0.15, release: 0.15 }] },
    done: { layers: [{ wave: 'sine', notes: ['D5', 'A5'], step: 0.09, gain: 0.15, release: 0.5 }], reverb: 0.3 },
    error: { layers: [{ wave: 'triangle', notes: ['E3'], gain: 0.2, release: 0.4 }] },
  },
}

export const register: Register = (on, options) => {
  on('session.start', async ($, e, next) => {
    const { theme, problems } = build(
      pick(options.variant, DARK, 'night'),
      pick(options.accent, ACCENTS, 'blue'),
      options.contrast === true,
    )
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)
    const look: ThemeSetArgs = {
      colors: theme,
      ...(options.style === true ? { style: STYLE } : {}),
      ...(options.sound === true ? { sound: SOUND } : {}),
      ...(options.backdrop === 'gradient'
        ? { backdrop: { gradient: { stops: ['surface-0', 'surface-1'], angle: 180 } } }
        : {}),
    }
    // An older build refuses a field it doesn't know; fall back to colours alone.
    const set = await $.theme.set(look).catch(async (error: unknown) => {
      $.ui.log(String(error))
      return $.theme.set({ colors: theme })
    })
    // A requestId means the theme waits for a desktop or mobile client and draws when one attaches.
    if (!set.isDrawn && set.requestId === undefined) $.ui.status(set.reason)
    return next(e)
  })
}
