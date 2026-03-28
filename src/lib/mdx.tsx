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
      foreground: '#7f6b5b',
      fontStyle: 'italic',
    },
  },
  {
    scope: ['keyword', 'storage', 'storage.type'],
    settings: {
      foreground: '#9a452f',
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
      foreground: '#674856',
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
      foreground: '#986127',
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
      foreground: '#40332a',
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
] as const

const editorialCodeLightTheme = {
  name: 'editorial-code-light',
  type: 'light',
  colors: {
    'editor.background': '#f3ebe2',
    'editor.foreground': '#3f3128',
  },
  settings: [
    {
      settings: {
        foreground: '#3f3128',
        background: '#f3ebe2',
      },
    },
    ...editorialCodeLightTokenColors,
  ],
  tokenColors: [
    {
      settings: {
        foreground: '#3f3128',
        background: '#f3ebe2',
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
      foreground: '#66748f',
      fontStyle: 'italic',
    },
  },
  {
    scope: ['keyword', 'storage', 'storage.type'],
    settings: {
      foreground: '#88c0d0',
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
      foreground: '#81a1c1',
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
      foreground: '#d8dee9',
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
      foreground: '#eceff4',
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
      foreground: '#93a4c3',
    },
  },
] as const

const editorialCodeDarkTheme = {
  name: 'editorial-code-dark',
  type: 'dark',
  colors: {
    'editor.background': '#161d29',
    'editor.foreground': '#eceff4',
  },
  settings: [
    {
      settings: {
        foreground: '#eceff4',
        background: '#161d29',
      },
    },
    ...editorialCodeDarkTokenColors,
  ],
  tokenColors: [
    {
      settings: {
        foreground: '#eceff4',
        background: '#161d29',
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
