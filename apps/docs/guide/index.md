---
title: Guide
---

# Guide

Build a reading list, one button at a time. Try it in your project, then choose how it looks and responds.

## Start

<ChapterCards :items="[
  { title: 'Install', text: 'Mark your first chapter as read.', link: '/guide/install' },
  { title: 'Expressions', text: 'Change how a chapter responds while keeping your place.', link: '/guide/expressions' },
  { title: 'Bundle size', text: 'What each part costs, gzipped.', link: '/guide/sizes' },
]" />

## Theming

<ChapterCards :items="[
  { title: 'Tokens', text: 'Every value is a --bless-* custom property.', link: '/guide/tokens' },
  { title: 'Palettes', text: 'Six palettes, one attribute.', link: '/guide/palettes' },
  { title: 'Theme maker', text: 'One petal color in, a palette out.', link: '/guide/theme-maker' },
  { title: 'Dark mode', text: 'Follow the system or choose one of three moods.', link: '/guide/dark-mode' },
  { title: 'Motion', text: 'Three layers like the show, calm motion, and reduced motion.', link: '/guide/motion' },
]" />

## Type and language

<ChapterCards :items="[
  { title: 'Fonts', text: 'The type stack and how to change it.', link: '/guide/fonts' },
  { title: 'Right-to-left', text: 'Layouts that mirror for Arabic and Hebrew.', link: '/guide/rtl' },
  { title: 'Translating', text: 'Label packs for the words inside the parts.', link: '/guide/translating' },
]" />

## Building

<ChapterCards :items="[
  { title: 'Conventions', text: 'The rules for props, snippets, callbacks, and names.', link: '/guide/conventions' },
]" />

## Reactive helpers

<ChapterCards :items="[
  { title: 'Scroll spy', text: 'Mark the section that is in view.', link: '/guide/scroll-spy' },
  { title: 'Animate on scroll', text: 'Start a motion when an element comes into view.', link: '/guide/animate-on-scroll' },
  { title: 'Gestures', text: 'Pan, swipe, long press, and touch repeat.', link: '/guide/gestures' },
  { title: 'Browser', text: 'Resize, fullscreen, visibility, and scroll.', link: '/guide/browser' },
]" />
