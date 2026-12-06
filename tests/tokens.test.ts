// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const tokens = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8')
const darkTheme = tokens.match(/:root\[data-theme=['"]dark['"]\]\s*\{([^}]+)\}/)?.[1]

function color(name: string, theme: 'light' | 'dark' = 'light'): string {
  const source = theme === 'dark' ? darkTheme : tokens
  if (!source) throw new Error('Missing dark theme token block')
  const match = source.match(new RegExp(`--${name}:\\s*(#[\\da-f]{6})\\s*;`, 'i'))
  if (!match) throw new Error(`Missing hexadecimal color token: ${name}`)
  return match[1]
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((index) => {
    const channel = parseInt(hex.slice(index, index + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

function contrast(foreground: string, background: string): number {
  const values = [luminance(color(foreground)), luminance(color(background))]
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05)
}

function darkContrast(foreground: string, background: string): number {
  const values = [luminance(color(foreground, 'dark')), luminance(color(background, 'dark'))]
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05)
}

describe('accessible color tokens', () => {
  it.each([
    ['color-text', 'color-surface'],
    ['color-text-secondary', 'color-surface'],
    ['color-text-secondary', 'color-page'],
    ['color-text-muted', 'color-surface'],
    ['color-text-completed', 'color-surface'],
    ['color-surface', 'color-primary'],
    ['color-primary-text', 'color-primary-surface'],
    ['color-danger', 'color-danger-surface'],
    ['color-surface', 'color-danger'],
  ])('%s against %s meets AAA text contrast', (foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(7)
  })

  it.each([
    ['color-focus-ring', 'color-surface'],
    ['color-focus-ring', 'color-page'],
    ['color-border-input', 'color-surface'],
  ])('%s against %s has at least 3:1 contrast', (foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(3)
  })

  it.each([
    ['color-text', 'color-surface'],
    ['color-text-secondary', 'color-surface'],
    ['color-text-secondary', 'color-page'],
    ['color-text-muted', 'color-surface'],
    ['color-text-completed', 'color-surface'],
    ['color-surface', 'color-primary'],
    ['color-primary-text', 'color-primary-surface'],
    ['color-danger', 'color-danger-surface'],
    ['color-surface', 'color-danger'],
  ])('dark %s against %s meets AAA text contrast', (foreground, background) => {
    expect(darkContrast(foreground, background)).toBeGreaterThanOrEqual(7)
  })

  it.each([
    ['color-focus-ring', 'color-surface'],
    ['color-focus-ring', 'color-page'],
    ['color-border-input', 'color-surface'],
  ])('dark %s against %s has at least 3:1 contrast', (foreground, background) => {
    expect(darkContrast(foreground, background)).toBeGreaterThanOrEqual(3)
  })
})
