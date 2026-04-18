import 'server-only'

import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import type { ThemeRegistrationRaw } from 'shiki'

const editorialCodeLightTokenColors = [
  {
    scope: [
      'comment',
      'punctuation.definition.comment',
      'string.comment',
    ],
    settings: {
      foreground: '#8a7d6e',
      fontStyle: 'italic',
    },
  },
  {
    scope: ['keyword', 'storage', 'storage.type'],
    settings: {
      foreground: '#5c4d8a',
    },
  },
  {
    scope: [
      'entity.name.function',
      'support.function',
      'meta.function-call',
      'variable.function',
      'entity.name',
    ],
    settings: {
      foreground: '#6e4a6e',
    },
  },
  {
    scope: [
      'meta.property-name',
      'variable.other.property',
      'support.type.property-name',
      'entity.other.attribute-name',
      'support',
    ],
    settings: {
      foreground: '#6f503f',
    },
  },
  {
    scope: [
      'string',
      'punctuation.definition.string',
      'entity.name.tag',
      'support.class.component',
    ],
    settings: {
      foreground: '#657548',
    },
  },
  {
    scope: [
      'constant.numeric',
      'constant.language',
      'constant.character',
      'constant.other.placeholder',
      'constant',
    ],
    settings: {
      foreground: '#b86b4a',
    },
  },
  {
    scope: [
      'variable',
      'variable.other.readwrite',
      'variable.parameter.function',
      'variable.language',
    ],
    settings: {
      foreground: '#3d2d23',
    },
  },
  {
    scope: [
      'punctuation',
      'meta.brace',
      'meta.delimiter',
      'punctuation.section.embedded',
    ],
    settings: {
      foreground: '#8f7d6c',
    },
  },
]

const editorialCodeLightTheme = {
  name: 'editorial-code-light',
  type: 'light',
  colors: {
    'editor.background': '#f5f4ed',
    'editor.foreground': '#3d2d23',
  },
  settings: [
    {
      settings: {
        foreground: '#3d2d23',
        background: '#f5f4ed',
      },
    },
    ...editorialCodeLightTokenColors,
  ],
  tokenColors: [
    {
      settings: {
        foreground: '#3d2d23',
        background: '#f5f4ed',
      },
    },
    ...editorialCodeLightTokenColors,
  ],
} satisfies ThemeRegistrationRaw

const editorialCodeDarkTokenColors = [
  {
    scope: [
      'comment',
      'punctuation.definition.comment',
      'string.comment',
    ],
    settings: {
      foreground: '#6e6478',
      fontStyle: 'italic',
    },
  },
  {
    scope: ['keyword', 'storage', 'storage.type'],
    settings: {
      foreground: '#a68dcf',
    },
  },
  {
    scope: [
      'entity.name.function',
      'support.function',
      'meta.function-call',
      'variable.function',
      'entity.name',
    ],
    settings: {
      foreground: '#d4926e',
    },
  },
  {
    scope: [
      'meta.property-name',
      'variable.other.property',
      'support.type.property-name',
      'entity.other.attribute-name',
      'support',
    ],
    settings: {
      foreground: '#c4b8a8',
    },
  },
  {
    scope: [
      'string',
      'punctuation.definition.string',
      'entity.name.tag',
      'support.class.component',
    ],
    settings: {
      foreground: '#a3be8c',
    },
  },
  {
    scope: [
      'constant.numeric',
      'constant.language',
      'constant.character',
      'constant.other.placeholder',
      'constant',
    ],
    settings: {
      foreground: '#ebcb8b',
    },
  },
  {
    scope: [
      'variable',
      'variable.other.readwrite',
      'variable.parameter.function',
      'variable.language',
    ],
    settings: {
      foreground: '#d4cdc2',
    },
  },
  {
    scope: [
      'punctuation',
      'meta.brace',
      'meta.delimiter',
      'punctuation.section.embedded',
    ],
    settings: {
      foreground: '#8a7d90',
    },
  },
]

const editorialCodeDarkTheme = {
  name: 'editorial-code-dark',
  type: 'dark',
  colors: {
    'editor.background': '#221c2a',
    'editor.foreground': '#e8e2d8',
  },
  settings: [
    {
      settings: {
        foreground: '#e8e2d8',
        background: '#221c2a',
      },
    },
    ...editorialCodeDarkTokenColors,
  ],
  tokenColors: [
    {
      settings: {
        foreground: '#e8e2d8',
        background: '#221c2a',
      },
    },
    ...editorialCodeDarkTokenColors,
  ],
} satisfies ThemeRegistrationRaw

export const notePrettyCodeOptions = {
  keepBackground: false,
  theme: {
    light: editorialCodeLightTheme,
    dark: editorialCodeDarkTheme,
  },
} as const

export const noteMdxOptions = {
  mdxOptions: {
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        notePrettyCodeOptions,
      ],
    ],
  },
} as const
