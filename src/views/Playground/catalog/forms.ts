import { VqForm, VqSubmitBtn } from '@qnx/vuetify'
import { VBtn } from 'vuetify/components'
import type { PlaygroundEntry } from '../types'
import { attrsFromConfig, tag } from '../utils/codegen'
import { BTN_VARIANTS, COLORS, QNX, bool, marker, mockLatency, mockMode, scenario, select, text } from './shared'

const CATEGORY = 'Forms'
const MODES = ['success', 'validation', 'server']
const SUBMIT_EVENTS = [
    { name: 'success', type: 'ApiResponse', description: 'The server accepted the form. Listen with `@success`.' },
    { name: 'error', type: 'ApiResponse', description: 'The server answered with an error body: a 400 or 422, or one with an `errorCode` at any status. Field errors are shown first.' },
    { name: 'invalid', type: 'InvalidSubmissionContext', description: 'Client-side validation failed, so nothing was sent.' },
    { name: 'requestError', type: 'Error', description: 'The request failed without a usable error body, such as a network error or a 5xx without an `errorCode`. Listen with `@request-error`.' }
]
const BUSY_NOTE = 'A failure without an error body, such as a 500 or a network error, emits `request-error` with the error. `errorResponseHandler` replaces the default handling of every failure.'

const form: PlaygroundEntry = {
    name: 'VqForm',
    exportName: 'VqForm',
    importPath: QNX,
    kind: 'component',
    category: CATEGORY,
    description: 'Form wrapper that validates with vee-validate, submits through axios, applies server field errors and tracks the busy state for its submit button.',
    demo: 'form',
    component: VqForm,
    propDocs: {
        id: 'Form id, needed only for a VqSubmitBtn outside the form (`form="id"`). Generated when not set.',
        action: 'Endpoint the form submits to.',
        method: 'HTTP method.',
        initialValues: 'Starting values. New values reset the form; an equal object, such as an inline one on each render, keeps what the user typed.',
        valuesSchema: 'Maps nested paths of `initialValues` to flat field names, such as `{ city: "address.city" }`.',
        formData: 'Sends multipart/form-data instead of JSON.',
        successResponseHandler: '`(response, actions)`. Replaces the `success` event.',
        errorResponseHandler: '`(error, actions)`. Replaces the default error handling and event.',
        validationSchema: 'Yup or other vee-validate schema. A schema first set after the form is created is ignored by vee-validate; change the form\'s `key` to recreate it.',
        validateOn: 'When fields validate: `submit` (default), `input` or `blur`. A field\'s own `validate-on` wins.',
        disabled: 'Disables every field and the VqSubmitBtn, and blocks submitting.',
        readonly: 'Makes every field read-only.'
    },
    controls: [
        text('id', 'id', 'member-form'),
        { ...text('action', 'action', 'members'), scope: 'scenario' },
        { ...select('method', 'method', ['POST', 'PUT', 'PATCH', 'DELETE'], 'POST'), scope: 'scenario' },
        { ...bool('formData', 'form-data'), scope: 'scenario' },
        scenario(bool('withInitial', 'Use initial-values')),
        scenario(bool('withSchema', 'Use validation-schema', true)),
        scenario(bool('withHandlers', 'Use response handlers')),
        mockMode(MODES),
        mockLatency()
    ],
    presets: [
        { label: 'Success' },
        { label: 'Client validation', config: { withSchema: true } },
        { label: 'Server validation', config: { mockMode: 'validation', withInitial: true } },
        { label: 'Server failure', config: { mockMode: 'server', withInitial: true, withHandlers: true } },
        { label: 'Slow request', config: { mockLatency: 3000, withInitial: true } },
        { label: 'Multipart', config: { formData: true, withInitial: true } }
    ],
    events: [
        ...SUBMIT_EVENTS
    ],
    slots: [{ name: 'default', scope: '{ values, errors, meta, loading }', description: 'The fields and submit button. The slot props follow the form state.' }],
    notes: [BUSY_NOTE, 'It renders Vuetify\'s VForm. A template ref has `submit()`, `validate()`, `reset()`, `resetValidation()`, `setValues`, `setFieldValue`, `setErrors`, `values`, `errors`, `meta` and `loading` (typed as `VqFormExposed`).'],
    code: ({ config }) => {
        const schema = config.withSchema
        const imports: Record<string, string[]> = { [QNX]: ['VqForm', 'VqSubmitBtn', 'VqTextField'] }
        if (schema) imports.yup = ['object', 'string']
        const script = [
            schema ? `const validationSchema = object({\n    name: string().required(),\n    email: string().required().email()\n})` : '',
            config.withInitial ? `const initialValues = { name: 'Asha Rao', email: 'asha@example.com' }` : '',
            config.withHandlers
                ? `const onSuccess = (response, actions) => actions.resetForm()\nconst onError = (error, actions) => console.error(error)`
                : `const onSaved = (response) => console.log(response.getMessage())\nconst onRejected = (response) => console.log(response.getErrors())`
        ]
        return {
            imports,
            script: script.filter(Boolean).join('\n\n'),
            template: tag(
                'VqForm',
                [
                    `id="${config.id}"`,
                    `action="${config.action}"`,
                    ...(config.method !== 'POST' ? [`method="${config.method}"`] : []),
                    ...(config.formData ? ['form-data'] : []),
                    ...(schema ? [':validation-schema="validationSchema"'] : []),
                    ...(config.withInitial ? [':initial-values="initialValues"'] : []),
                    ...(config.withHandlers
                        ? [':success-response-handler="onSuccess"', ':error-response-handler="onError"']
                        : ['@success="onSaved"', '@error="onRejected"'])
                ],
                ['<VqTextField name="name" label="Name" />', '<VqTextField name="email" label="Email" />', '<VqSubmitBtn text="Save" />']
            )
        }
    },
    examples: [
        {
            title: 'Edit form with nested data',
            description: '`values-schema` flattens an API response into field names.',
            code: `<VqForm
  id="member-edit"
  :action="\`members/\${id}\`"
  method="PUT"
  :initial-values="member"
  :values-schema="{ city: 'address.city' }"
>
  <VqTextField name="city" label="City" />
  <VqSubmitBtn text="Update" />
</VqForm>`
        }
    ]
}

const submitBtn: PlaygroundEntry = {
    name: 'VqSubmitBtn',
    exportName: 'VqSubmitBtn',
    importPath: QNX,
    kind: 'component',
    category: CATEGORY,
    description: 'Submit button that shows a loading state while its surrounding form is busy.',
    demo: 'form',
    component: VqSubmitBtn,
    wraps: { name: 'VBtn', component: VBtn },
    gallery: true,
    propDocs: {
        form: 'Id of the form to submit when the button sits outside it.',
        text: 'Label. Falls back to the `submit` locale string.'
    },
    controls: [
        text('text', 'text', 'Save member'),
        select('variant', 'variant', BTN_VARIANTS),
        select('color', 'color', COLORS),
        select('size', 'size', ['', 'x-small', 'small', 'default', 'large', 'x-large']),
        bool('block', 'block'),
        bool('disabled', 'disabled'),
        scenario(bool('outside', 'Place outside the form')),
        mockMode(MODES),
        mockLatency()
    ],
    presets: [
        { label: 'Default' },
        { label: 'Locale label', config: { text: '' } },
        { label: 'Disabled', config: { disabled: true } },
        { label: 'Busy for 3s', config: { mockLatency: 3000 } },
        { label: 'Tonal block', config: { variant: 'tonal', block: true } },
        { label: 'Outside form', config: { outside: true } }
    ],
    events: [{ name: 'click', type: 'MouseEvent', description: 'Native click, forwarded by VBtn.' }],
    slots: [{ name: 'default', description: 'Replaces the label. Every other VBtn slot is forwarded too.' }],
    slotExamples: [marker('default', 'Custom label')],
    notes: ['Outside the form, `form` links it by the form\'s id: it submits the form and shows its loading and disabled state. Pressing Enter in a field while a request runs doesn\'t submit again.'],
    code: ({ config, controls, slots }) => {
        const attrs = attrsFromConfig(config, controls)
        const children = slots.length ? [slots[0].content] : []
        const button = tag('VqSubmitBtn', config.outside ? ['form="member-form"', ...attrs] : attrs, children)
        const field = '<VqTextField name="name" label="Name" />'
        const formTag = tag('VqForm', ['id="member-form"', 'action="members"'], config.outside ? [field] : [field, button])
        return {
            imports: { [QNX]: ['VqForm', 'VqSubmitBtn', 'VqTextField'] },
            template: config.outside ? `${formTag}\n${button}` : formTag
        }
    },
    examples: [
        {
            title: 'Submit from a dialog footer',
            description: 'Point `form` at the form id when the button is outside it.',
            code: `<VqForm id="member-form" action="members">...</VqForm>
<v-card-actions>
  <VqSubmitBtn form="member-form" text="Save" />
</v-card-actions>`
        }
    ]
}

const useVqForm: PlaygroundEntry = {
    name: 'useVqForm',
    exportName: 'useVqForm',
    importPath: QNX,
    kind: 'composable',
    category: CATEGORY,
    description: 'Creates a form in setup() and returns its component (`wrapper`) with the form\'s state and methods, so the parent can read and change it.',
    demo: 'useForm',
    signature: 'useVqForm<TValues>(options: VqFormOption<TValues>): UseVqFormReturn<TValues>',
    params: [
        { name: 'formId', type: 'string', description: 'Form id, needed only for a VqSubmitBtn outside the form. Generated when not set.' },
        { name: 'validationSchema', type: 'object', description: 'Validation schema.' },
        { name: 'initialValues', type: 'object | Ref<object> | () => object', description: 'Starting values. A ref or getter also resets the form when its values change.' },
        { name: 'valuesSchema', type: 'Record<string, string>', description: 'Maps nested paths to flat field names.' }
    ],
    returns: [
        { name: 'wrapper', type: 'VqFormWrapper<TValues>', description: 'Form component. Takes VqForm\'s props except `id`, its events, and a typed default slot.' },
        { name: 'resetForm', type: '(state?, opts?) => void', description: 'vee-validate reset for this form.' },
        { name: 'values, errors, meta', type: 'reactive', description: 'The form state.' },
        { name: 'setFieldValue, setValues, setErrors, validate', type: 'function', description: 'vee-validate\'s methods for this form.' }
    ],
    events: [
        { name: 'success', type: 'ApiResponse', description: 'Emitted by `wrapper` on success.' },
        { name: 'error', type: 'ApiResponse', description: 'Emitted by `wrapper` for an error body.' },
        { name: 'invalid', type: 'InvalidSubmissionContext', description: 'Emitted by `wrapper` when client validation fails.' },
        { name: 'requestError', type: 'Error', description: 'Emitted by `wrapper` for a failure without an error body.' }
    ],
    slots: [{ name: 'default', scope: '{ values, errors, meta, loading }', description: 'Slot of `wrapper`: the fields and submit button. Typed by `TValues`.' }],
    controls: [
        text('formId', 'formId', 'member-profile'),
        { ...select('method', 'method', ['POST', 'PUT', 'PATCH'], 'POST'), scope: 'scenario' },
        mockMode(MODES),
        mockLatency()
    ],
    presets: [
        { label: 'Success' },
        { label: 'Server validation', config: { mockMode: 'validation' } },
        { label: 'Slow request', config: { mockLatency: 3000 } }
    ],
    notes: [
        '`initialValues` are applied when the form is created. A plain object is fine; pass a ref or getter to reset the form when they change, such as after loading a record.'
    ],
    code: ({ config }) => ({
        imports: { [QNX]: ['VqSubmitBtn', 'VqTextField', 'useVqForm'] },
        script: `const { wrapper: MemberForm, resetForm } = useVqForm<{ name: string }>({
    formId: '${config.formId}',
    initialValues: { name: 'Asha Rao' }
})`,
        template: tag('MemberForm', ['action="members"', ...(config.method !== 'POST' ? [`method="${config.method}"`] : [])], [
            '<VqTextField name="name" label="Name" />',
            '<VqSubmitBtn text="Save" />'
        ])
    }),
    examples: [
        {
            title: 'Reset after saving',
            description: 'The parent owns `resetForm`, so it can clear the form from the success event.',
            code: `const { wrapper: MemberForm, resetForm } = useVqForm()
const onSaved = () => resetForm()`
        }
    ]
}

export const formEntries = [form, useVqForm, submitBtn]
