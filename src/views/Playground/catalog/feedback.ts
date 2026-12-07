import { VqMessageQueue } from '@qnx/vuetify'
import { VSnackbarQueue } from 'vuetify/components'
import type { PlaygroundEntry, Preset } from '../types'
import { attrsFromConfig, tag } from '../utils/codegen'
import { COLORS, QNX, num, scenario, select, text } from './shared'

const CATEGORY = 'Feedback'

const controls = () => [
    scenario(text('text', 'Message text', 'Member saved'), false),
    select('location', 'location', ['', 'top', 'bottom', 'top end', 'bottom end', 'bottom start']),
    num('timeout', 'timeout', 5000),
    select('variant', 'variant', ['', 'flat', 'tonal', 'outlined', 'text']),
    select('color', 'color (overrides the message colour)', COLORS)
]

const presets: Preset[] = [
    { label: 'Default' },
    { label: 'Bottom end, tonal', config: { location: 'bottom end', variant: 'tonal' } },
    { label: 'Short timeout', config: { timeout: 2500 } }
]

const queue: PlaygroundEntry = {
    name: 'VqMessageQueue',
    exportName: 'VqMessageQueue',
    importPath: QNX,
    kind: 'component',
    category: CATEGORY,
    description: 'Shows the messages of `useMessageInstance()` and of VqDataTableItemAction one at a time, with Vuetify\'s VSnackbarQueue. Mount it once near the app root.',
    demo: 'message',
    component: VqMessageQueue,
    wraps: { name: 'VSnackbarQueue', component: VSnackbarQueue },
    events: [],
    slots: [{ name: 'actions', scope: '{ props }', description: 'Replaces the Close / Next (n) action.' }],
    controls: controls(),
    presets,
    notes: [
        'A message keeps showing for Vuetify\'s default 5 seconds, paused on hover and focus. The action reads Close on the last message, and Next (n) while n more wait.',
        'The snackbar is fixed to the window, so it shows at the edge of the page rather than inside the preview. Defaults can be set app-wide with `createVuetify({ defaults: { VqMessageQueue: { ... } } })`.'
    ],
    code: ({ config, controls: defs }) => ({
        imports: { [QNX]: ['VqMessageQueue', 'useMessageInstance'] },
        script: `const message = useMessageInstance()\n\nconst onSaved = () => message.success('${config.text}')`,
        template: `${tag('VqMessageQueue', attrsFromConfig(config, defs))}\n<v-btn @click="onSaved">Save</v-btn>`
    }),
    examples: [
        {
            title: 'Once, in App.vue',
            description: 'Every message in the app shows through this one queue.',
            code: `<v-app>\n  <router-view />\n  <VqMessageQueue location="bottom end" />\n</v-app>`
        }
    ]
}

const messageInstance: PlaygroundEntry = {
    ...queue,
    name: 'useMessageInstance',
    exportName: 'useMessageInstance',
    kind: 'composable',
    component: undefined,
    wraps: undefined,
    description: 'Returns `success`, `info`, `warning` and `error`, which each queue a message in that colour for VqMessageQueue.',
    signature: 'useMessageInstance(): { success, info, warning, error }',
    params: [],
    returns: [
        { name: 'success', type: '(message: string) => void', description: 'Queues a success message.' },
        { name: 'info', type: '(message: string) => void', description: 'Queues an info message.' },
        { name: 'warning', type: '(message: string) => void', description: 'Queues a warning message.' },
        { name: 'error', type: '(message: string) => void', description: 'Queues an error message.' }
    ],
    slots: [],
    notes: ['Call it where Pinia is active, such as in `setup` or a store action. A VqMessageQueue must be mounted somewhere for the messages to show.'],
    examples: [
        {
            title: 'After a request',
            description: 'For a form, the `success` event gives the server\'s message.',
            code: `const message = useMessageInstance()\nconst onSaved = (response) => message.success(response.getMessage())`
        }
    ]
}

export const feedbackEntries = [queue, messageInstance]
