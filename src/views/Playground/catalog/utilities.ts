import type { PlaygroundEntry } from '../types'
import { QNX, QNX_INTEGRATIONS, text } from './shared'

const CATEGORY = 'Setup & localization'

const localeControls = [
    text('submit', 'submit', 'Save'),
    text('loadMore', 'loadMore', 'Show more'),
    text('confirmTitle', 'confirmTitle'),
    text('confirmDeleteDescription', 'confirmDeleteDescription'),
    text('confirm', 'confirm'),
    text('cancel', 'cancel'),
    text('deleteTooltip', 'deleteTooltip'),
    text('submitErrorMessage', 'submitErrorMessage'),
    text('requestErrorMessage', 'requestErrorMessage'),
    text('retry', 'retry'),
    text('close', 'close'),
    text('next', 'next')
].map((control) => ({ ...control, scope: 'scenario' as const }))

const localeLines = (config: Record<string, unknown>) =>
    localeControls
        .filter(({ key }) => config[key])
        .map(({ key }) => `    ${key}: '${config[key]}'`)
        .join(',\n')

const LOCALE_NOTE = 'This page takes its strings back when you leave, so the demo can\'t change labels elsewhere in the app.'

const setLocale: PlaygroundEntry = {
    name: 'setVqLocale',
    exportName: 'setVqLocale',
    importPath: QNX,
    kind: 'utility',
    category: CATEGORY,
    description: 'Overrides the strings the library renders. Omitted keys keep their current value, and mounted components update at once.',
    demo: 'locale',
    signature: 'setVqLocale(overrides: Partial<VqLocale>): void',
    params: [{ name: 'overrides', type: 'Partial<VqLocale>', description: 'Strings to replace. `VqLocale` is exported as a type.' }],
    returns: [{ name: 'void', description: 'Changes a shared reactive store.' }],
    events: [],
    slots: [],
    controls: localeControls,
    presets: [
        { label: 'Friendly', config: { submit: 'Save', loadMore: 'Show more' } },
        { label: 'Spanish', config: { submit: 'Enviar', loadMore: 'Cargar más' } },
        { label: 'Hindi', config: { submit: 'जमा करें', loadMore: 'और दिखाएं' } }
    ],
    notes: [
        LOCALE_NOTE,
        'Press the row action to see `confirmTitle` and the other strings of its dialog. The last list always fails, to show `requestErrorMessage` and `retry`.'
    ],
    code: ({ config }) => ({
        imports: { [QNX]: ['setVqLocale'] },
        script: `setVqLocale({\n${localeLines(config)}\n})`,
        template: '<VqSubmitBtn />'
    }),
    examples: [{ title: 'At app startup', description: 'Call it once before mounting.', code: `import { setVqLocale } from '@qnx/vuetify'\n\nsetVqLocale({ submit: 'Enviar' })` }]
}

const resetLocale: PlaygroundEntry = {
    ...setLocale,
    name: 'resetVqLocale',
    exportName: 'resetVqLocale',
    description: 'Takes back every string set with `setVqLocale`. The plugin\'s `locale` option and Vuetify\'s translations apply again.',
    signature: 'resetVqLocale(): void',
    params: [],
    notes: [LOCALE_NOTE],
    code: () => ({
        imports: { [QNX]: ['resetVqLocale'] },
        script: 'resetVqLocale()',
        template: '<VqSubmitBtn />'
    }),
    examples: [{ title: 'When switching language', description: 'Start from the defaults, then apply the next language.', code: `resetVqLocale()\nsetVqLocale(locales[language])` }]
}

const plugin = (name: string, importPath: PlaygroundEntry['importPath'], local: string, description: string): PlaygroundEntry => ({
    name,
    exportName: 'default',
    importPath,
    kind: 'plugin',
    category: CATEGORY,
    description,
    demo: 'plugin',
    signature: `app.use(${local})`,
    returns: [{ name: 'void', description: 'Registers each `Vq*` component globally.' }],
    params: [
        { name: 'app', type: 'App', description: 'The Vue app, passed by `app.use`.' },
        ...(importPath === QNX
            ? [{ name: 'options', type: 'VqPluginOptions', description: '`{ locale }`: strings to override, as `setVqLocale` takes them.' }]
            : [])
    ],
    events: [],
    slots: [],
    controls: [],
    presets: [],
    code: () => ({
        imports: { vue: ['createApp'], [importPath]: [`default:${local}`] },
        script: `createApp(App).use(${local})`,
        template: '<VqTextField name="email" label="No import needed" />'
    }),
    examples: [{ title: 'Registered by this app', description: 'See `src/plugins/index.ts`.', code: `app.use(${local})` }]
})

export const utilityEntries = [
    plugin('vqVuetify (default)', QNX, 'vqVuetify', 'Vue plugin that registers the components of the main entry globally, and installs Pinia when the app has none. Takes `{ locale }`. Composables and helpers still need an import.'),
    plugin('VqVuetifyIntegrations (default)', QNX_INTEGRATIONS, 'VqVuetifyIntegrations', 'Vue plugin that registers VqTextEditor globally.'),
    setLocale,
    resetLocale
]
