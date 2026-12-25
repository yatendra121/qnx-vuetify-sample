import { h } from 'vue'
import {
    VqAutocomplete,
    VqCheckbox,
    VqColorPicker,
    VqCombobox,
    VqDatePicker,
    VqFileInput,
    VqFileUpload,
    VqNumberInput,
    VqOtpInput,
    VqRadioGroup,
    VqRangeSlider,
    VqSelect,
    VqSlider,
    VqSwitch,
    VqTextField,
    VqTextarea,
    VqTimePicker
} from '@qnx/vuetify'
import { VqTextEditor } from '@qnx/vuetify/integrations'
import {
    VAutocomplete,
    VCheckbox,
    VColorInput,
    VCombobox,
    VDateInput,
    VFileInput,
    VFileUpload,
    VListItem,
    VNumberInput,
    VOtpInput,
    VRadio,
    VRadioGroup,
    VRangeSlider,
    VSelect,
    VSlider,
    VSwitch,
    VTextField,
    VTextarea,
    VTimeInput
} from 'vuetify/components'
import type { Component } from 'vue'
import type { CodeContext, ControlDef, Preset, PlaygroundEntry, SlotDoc, SlotExample } from '../types'
import { attrsFromConfig, slotTemplates, tag, yupSchema } from '../utils/codegen'
import {
    COLORS,
    DENSITIES,
    FIELD_EXAMPLES,
    FIELD_SLOTS,
    INPUT_SLOTS,
    QNX,
    QNX_INTEGRATIONS,
    VARIANTS,
    bool,
    insideForm,
    marker,
    num,
    scenario,
    select,
    text
} from './shared'

const CATEGORY = 'Form fields'

// The props every field takes.
const FIELD_DOCS = {
    name: 'Form state key. The field registers itself with vee-validate under this path.',
    rules: 'Vuetify rules, such as `(value) => !!value || "Required"`. Ignored, with a warning, in a form with a `validation-schema`.',
    validateOn: 'When the field validates: `input`, `blur` or `submit`. Defaults to the form\'s.',
    modelValue: 'The field\'s value, for `v-model`. Optional, since the form already holds it.'
}

const fieldCode =
    (
        tagName: string,
        importPath: string,
        fieldPath = (name: string) => name,
        extraScript?: (c: CodeContext) => string,
        extraAttrs?: (c: CodeContext) => string[],
        children: string[] = []
    ) =>
    (context: CodeContext) => {
        const { config, controls, slots } = context
        const schema = yupSchema(fieldPath(String(config.name)), config.rule)
        const imports: Record<string, string[]> = {
            [QNX]: ['VqForm', 'VqSubmitBtn']
        }
        if (importPath === QNX) imports[QNX].splice(1, 0, tagName)
        else imports[importPath] = [tagName]
        if (schema) imports.yup = schema.includes('string()') ? ['object', 'string'] : ['mixed', 'object']
        const field = tag(
            tagName,
            [...attrsFromConfig(config, controls), ...(extraAttrs?.(context) ?? [])],
            [...children, ...slotTemplates(slots)]
        )
        return {
            imports,
            script: [extraScript?.(context), schema, `const onSaved = (response) => console.log(response)`]
                .filter(Boolean)
                .join('\n\n'),
            template: tag(
                'VqForm',
                [
                    'id="member-form"',
                    'action="members"',
                    ...(schema ? [':validation-schema="validationSchema"'] : []),
                    '@success="onSaved"'
                ],
                [field, '<VqSubmitBtn />']
            )
        }
    }

// `clearable` is what the input starts with, from Vuetify or from `src/plugins/vuetify.ts`.
const inputControls = (name: string, label: string, clearable = true): ControlDef[] => [
    text('name', 'name', name),
    text('label', 'label', label),
    text('placeholder', 'placeholder'),
    text('hint', 'hint'),
    bool('persistentHint', 'persistent-hint'),
    bool('disabled', 'disabled'),
    bool('readonly', 'readonly'),
    bool('loading', 'loading'),
    bool('clearable', 'clearable', clearable),
    select('variant', 'variant', VARIANTS),
    select('density', 'density', DENSITIES),
    select('color', 'color', COLORS)
]

const ruleControl = (rules: string[]) => scenario(select('rule', 'Validation rule', ['none', ...rules], 'none'))

const statePresets = (extra: Preset[] = []): Preset[] => [
    { label: 'Default' },
    { label: 'Disabled', config: { disabled: true } },
    { label: 'Read-only', config: { readonly: true } },
    { label: 'Loading', config: { loading: true } },
    { label: 'Error', fieldError: 'This value is not valid.' },
    { label: 'With hint', config: { hint: 'Shown under the field', persistentHint: true } },
    ...extra
]

const textSlots: SlotDoc[] = [
    ...INPUT_SLOTS,
    ...FIELD_SLOTS,
    { name: 'counter', scope: 'VCounterSlot', description: 'Replaces the character counter.' },
    { name: 'default', scope: '{ id }', description: 'Rendered inside the field, next to the native input.' }
]

const modelEvents = [
    { name: 'update:modelValue', type: 'value', description: 'Value changed. The form state is updated too.' },
    { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' }
]

const clearEvent = { name: 'click:clear', type: 'MouseEvent', description: 'Clear icon pressed.' }

const define = (
    component: Component,
    name: string,
    wrapsName: string,
    wraps: Component,
    entry: Pick<PlaygroundEntry, 'description' | 'controls' | 'presets' | 'events' | 'slots' | 'examples'> & Partial<PlaygroundEntry>
): PlaygroundEntry => ({
    name,
    exportName: name,
    importPath: QNX,
    kind: 'component',
    category: CATEGORY,
    demo: 'field',
    component,
    wraps: { name: wrapsName, component: wraps },
    gallery: true,
    code: fieldCode(name, QNX, entry.fieldPath),
    ...entry,
    propDocs: { ...FIELD_DOCS, ...entry.propDocs }
})

const autocompleteItemSlot: SlotExample = {
    name: 'item',
    content: 'Custom row',
    template: '<v-list-item v-bind="props" :subtitle="`Plan: ${item}`" />',
    render: ({ props, item }: any) =>
        h(VListItem, { ...props, subtitle: `Plan: ${item}` })
}

const textField = define(VqTextField, 'VqTextField', 'VTextField', VTextField, {
    description: 'Text input bound to form state by name. Shows validation errors from the surrounding form and forwards everything else to VTextField.',
    controls: [
        ...inputControls('email', 'Email'),
        select('type', 'type', ['', 'text', 'email', 'password', 'number', 'tel', 'url']),
        text('prefix', 'prefix'),
        text('suffix', 'suffix'),
        ruleControl(['required', 'email', 'min'])
    ],
    presets: statePresets([
        { label: 'Password', config: { name: 'password', label: 'Password', type: 'password', rule: 'min' } },
        { label: 'Amount', config: { name: 'amount', label: 'Amount', type: 'number', prefix: '₹', suffix: '.00' } }
    ]),
    events: [...modelEvents, clearEvent, { name: 'click:control', type: 'MouseEvent', description: 'Field pressed.' }],
    slots: textSlots,
    slotExamples: FIELD_EXAMPLES,
    sample: () => 'member@example.com',
    examples: [
        insideForm('VqTextField', 'name="email" label="Email"'),
        {
            title: 'As a table filter',
            description: 'Inside VqTableFilter every keystroke reloads the paired table.',
            code: `<VqTableFilter id="members">
  <VqTextField name="search" label="Search members" />
</VqTableFilter>
<VqDataTable id="members" action="members" :headers="headers" />`
        }
    ]
})

const textarea = define(VqTextarea, 'VqTextarea', 'VTextarea', VTextarea, {
    description: 'Multi-line input bound to form state by name, built on VTextarea.',
    controls: [
        ...inputControls('notes', 'Notes'),
        num('rows', 'rows', 3),
        bool('autoGrow', 'auto-grow'),
        bool('noResize', 'no-resize'),
        select('counter', 'counter', ['', '120', '500']),
        ruleControl(['required', 'min'])
    ],
    presets: statePresets([
        { label: 'Auto-grow', config: { autoGrow: true, rows: 2 } },
        { label: 'With counter', config: { counter: '120' } }
    ]),
    events: [...modelEvents, clearEvent],
    slots: textSlots,
    slotExamples: FIELD_EXAMPLES,
    sample: () => 'Prefers morning sessions.\nCheck the locker renewal.',
    examples: [insideForm('VqTextarea', 'name="notes" label="Notes" auto-grow')]
})

const autocomplete = define(VqAutocomplete, 'VqAutocomplete', 'VAutocomplete', VAutocomplete, {
    description: 'Searchable select bound to form state. Takes `items`, or fetches them from `action`.',
    propDocs: {
        action: 'Endpoint that returns `{ data: items }` (or `{ data: { data: items } }`). Fetched again when it changes, dropping the old options; shows the loading state meanwhile.',
        items: 'Options when there is no `action`. Follows changes to the array.',
        params: 'Extra query values for `action`, such as `{ active: 1 }`. A change loads the options again.',
        serverSearch: 'Sends the typed text to `action` as `search`, for an endpoint that returns only some of the options.',
        filterDebounce: 'With `server-search`, delay in ms before the typed text is sent.'
    },
    controls: [
        ...inputControls('plan', 'Plan'),
        bool('multiple', 'multiple'),
        bool('chips', 'chips'),
        bool('closableChips', 'closable-chips'),
        text('noDataText', 'no-data-text'),
        scenario(select('source', 'Items source', ['static', 'action', 'action (slow)', 'empty'], 'static')),
        ruleControl(['required'])
    ],
    presets: statePresets([
        { label: 'Fetching', config: { source: 'action (slow)' } },
        { label: 'Empty', config: { source: 'empty', noDataText: 'No plans available' } },
        { label: 'Multiple', config: { multiple: true, chips: true, closableChips: true } }
    ]),
    events: [
        ...modelEvents,
        clearEvent,
        { name: 'update:search', type: 'string', description: 'Search text changed.' },
        { name: 'update:menu', type: 'boolean', description: 'Options menu opened or closed.' },
        { name: 'error', type: 'unknown', description: 'Loading the options failed. The menu shows a message and a Retry button.' }
    ],
    slots: [
        ...INPUT_SLOTS,
        ...FIELD_SLOTS,
        { name: 'item', scope: '{ item, internalItem, index, props }', description: 'Renders one option. `item` is the raw value. Bind `props` so selecting still works.' },
        { name: 'chip', scope: '{ item, internalItem, index, props }', description: 'Renders a selected value when `chips` is on.' },
        { name: 'selection', scope: '{ item, internalItem, index }', description: 'Renders a selected value.' },
        { name: 'no-data', description: 'Shown when nothing matches.' },
        { name: 'prepend-item', description: 'Above the options.' },
        { name: 'append-item', description: 'Below the options.' }
    ],
    slotExamples: [
        autocompleteItemSlot,
        marker('prepend-item', 'Pick a membership plan'),
        marker('no-data', 'Nothing here'),
        marker('prepend-inner', '#'),
        marker('details', 'Custom details row')
    ],
    sample: () => 'Standard',
    code: fieldCode('VqAutocomplete', QNX, undefined, undefined, ({ config }) =>
        String(config.source).startsWith('action')
            ? ['action="plans"']
            : [`:items="${config.source === 'empty' ? '[]' : `['Basic', 'Standard', 'Premium']`}"`]
    ),
    examples: [
        insideForm('VqAutocomplete', 'name="plan" label="Plan" :items="plans"'),
        {
            title: 'Options from an API',
            description: 'The endpoint answers `{ data: [...] }`.',
            code: `<VqAutocomplete
  name="category_id"
  label="Category"
  action="category/options"
  item-title="name"
  item-value="id"
/>`
        }
    ]
})

const checkbox = define(VqCheckbox, 'VqCheckbox', 'VCheckbox', VCheckbox, {
    description: 'Checkbox bound to form state by name, built on VCheckbox.',
    controls: [
        text('name', 'name', 'terms'),
        text('label', 'label', 'Accept the membership terms'),
        text('hint', 'hint'),
        bool('persistentHint', 'persistent-hint'),
        bool('disabled', 'disabled'),
        bool('readonly', 'readonly'),
        bool('indeterminate', 'indeterminate'),
        select('color', 'color', COLORS),
        select('density', 'density', DENSITIES),
        ruleControl(['required'])
    ],
    presets: [
        { label: 'Default' },
        { label: 'Disabled', config: { disabled: true } },
        { label: 'Read-only', config: { readonly: true } },
        { label: 'Indeterminate', config: { indeterminate: true } },
        { label: 'Error', fieldError: 'You have to accept the terms.' },
        { label: 'Required', config: { rule: 'required' } }
    ],
    events: [
        { name: 'update:modelValue', type: 'boolean', description: 'Toggled.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' },
        { name: 'update:indeterminate', type: 'boolean', description: 'Indeterminate state cleared.' }
    ],
    slots: [
        ...INPUT_SLOTS,
        { name: 'label', scope: '{ label, props }', description: 'Replaces the label.' },
        { name: 'input', scope: 'SelectionControlSlot', description: 'Replaces the checkbox icon.' }
    ],
    slotExamples: [marker('label', 'I agree to the custom terms'), marker('prepend', 'Before'), marker('append', 'After'), marker('details', 'Custom details row')],
    sample: () => true,
    examples: [insideForm('VqCheckbox', 'name="terms" label="Accept the terms"')]
})

// Options of the select and combobox previews, set in the code sample as in the preview.
const ROLES = ['Member', 'Trainer', 'Admin']
const CLASSES = ['Cardio', 'Strength', 'Yoga']
const itemsAttr = (items: string[]) => `:items="[${items.map((item) => `'${item}'`).join(', ')}]"`

const listSlots: SlotDoc[] = [
    ...INPUT_SLOTS,
    ...FIELD_SLOTS,
    { name: 'item', scope: '{ item, internalItem, index, props }', description: 'Renders one option. Bind `props` so selecting still works.' },
    { name: 'chip', scope: '{ item, internalItem, index, props }', description: 'Renders a selected value when `chips` is on.' },
    { name: 'selection', scope: '{ item, internalItem, index }', description: 'Renders a selected value.' },
    { name: 'no-data', description: 'Shown when there are no options.' },
    { name: 'prepend-item', description: 'Above the options.' },
    { name: 'append-item', description: 'Below the options.' }
]

const listEvents = [...modelEvents, clearEvent, { name: 'update:menu', type: 'boolean', description: 'Options menu opened or closed.' }]

const select_ = define(VqSelect, 'VqSelect', 'VSelect', VSelect, {
    description: 'Select bound to form state by name, built on VSelect. Takes its `items` from the app; for options from an API, use VqAutocomplete with `action`.',
    controls: [
        ...inputControls('role', 'Role', false),
        bool('multiple', 'multiple'),
        bool('chips', 'chips'),
        bool('closableChips', 'closable-chips'),
        ruleControl(['required'])
    ],
    presets: statePresets([{ label: 'Multiple', config: { multiple: true, chips: true, closableChips: true } }]),
    events: listEvents,
    slots: listSlots,
    slotExamples: [marker('prepend-item', 'Pick a role'), marker('prepend-inner', '@'), marker('details', 'Custom details row')],
    sample: () => 'Trainer',
    extraProps: () => ({ items: ROLES }),
    code: fieldCode('VqSelect', QNX, undefined, undefined, () => [itemsAttr(ROLES)]),
    examples: [
        insideForm('VqSelect', 'name="role" label="Role" :items="roles"'),
        {
            title: 'Objects as options',
            description: '`item-value` is what the form stores; `item-title` is what the user sees.',
            code: `<VqSelect
  name="status"
  label="Status"
  :items="[{ id: 1, name: 'Active' }, { id: 0, name: 'Paused' }]"
  item-title="name"
  item-value="id"
/>`
        }
    ]
})

const combobox = define(VqCombobox, 'VqCombobox', 'VCombobox', VCombobox, {
    description: 'Combobox bound to form state by name, built on VCombobox: the user picks from `items` or types a value of their own.',
    controls: [
        ...inputControls('classes', 'Classes', false),
        bool('multiple', 'multiple'),
        bool('chips', 'chips'),
        bool('closableChips', 'closable-chips'),
        ruleControl(['required'])
    ],
    presets: statePresets([{ label: 'Tags', config: { multiple: true, chips: true, closableChips: true } }]),
    events: [...listEvents, { name: 'update:search', type: 'string', description: 'Typed text changed.' }],
    slots: listSlots,
    slotExamples: [marker('prepend-item', 'Pick or type a class'), marker('details', 'Custom details row')],
    notes: ['Without `multiple`, the typed text is stored as the user types. With `multiple`, Enter or leaving the field adds the typed text as a value.'],
    sample: () => 'Pilates',
    extraProps: () => ({ items: CLASSES }),
    code: fieldCode('VqCombobox', QNX, undefined, undefined, () => [itemsAttr(CLASSES)]),
    examples: [insideForm('VqCombobox', 'name="tags" label="Tags" :items="tags" multiple chips')]
})

const switch_ = define(VqSwitch, 'VqSwitch', 'VSwitch', VSwitch, {
    description: 'Switch bound to form state by name, built on VSwitch. Starts as `false` (or its `false-value`), so an untouched switch is submitted too.',
    controls: [
        text('name', 'name', 'active'),
        text('label', 'label', 'Active member'),
        text('hint', 'hint'),
        bool('persistentHint', 'persistent-hint'),
        bool('disabled', 'disabled'),
        bool('readonly', 'readonly'),
        bool('loading', 'loading'),
        bool('inset', 'inset'),
        select('color', 'color', COLORS),
        select('density', 'density', DENSITIES),
        ruleControl(['required'])
    ],
    presets: [
        { label: 'Default' },
        { label: 'Disabled', config: { disabled: true } },
        { label: 'Read-only', config: { readonly: true } },
        { label: 'Inset', config: { inset: true, color: 'primary' } },
        { label: 'Error', fieldError: 'This setting is required.' }
    ],
    events: [
        { name: 'update:modelValue', type: 'boolean', description: 'Toggled.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' }
    ],
    slots: [
        ...INPUT_SLOTS,
        { name: 'label', scope: '{ label, props }', description: 'Replaces the label.' },
        { name: 'thumb', scope: '{ model, icon }', description: 'Replaces the thumb.' }
    ],
    slotExamples: [marker('label', 'Custom label'), marker('prepend', 'Before'), marker('details', 'Custom details row')],
    sample: () => true,
    examples: [insideForm('VqSwitch', 'name="active" label="Active member"')]
})

const PLAN_OPTIONS = [
    ['Monthly', 'monthly'],
    ['Quarterly', 'quarterly'],
    ['Yearly', 'yearly']
]

const radioGroup = define(VqRadioGroup, 'VqRadioGroup', 'VRadioGroup', VRadioGroup, {
    description: 'Radio group bound to form state by name, built on VRadioGroup. Put `v-radio` components in it, each with its `value`.',
    controls: [
        text('name', 'name', 'billing'),
        text('label', 'label', 'Billing'),
        text('hint', 'hint'),
        bool('persistentHint', 'persistent-hint'),
        bool('inline', 'inline'),
        bool('disabled', 'disabled'),
        bool('readonly', 'readonly'),
        select('color', 'color', COLORS),
        select('density', 'density', DENSITIES),
        ruleControl(['required'])
    ],
    presets: [
        { label: 'Default' },
        { label: 'Inline', config: { inline: true } },
        { label: 'Disabled', config: { disabled: true } },
        { label: 'Error', fieldError: 'Choose how to bill.' },
        { label: 'Required', config: { rule: 'required' } }
    ],
    events: [
        { name: 'update:modelValue', type: 'value', description: 'Another radio was picked.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus moved into or out of the group.' }
    ],
    slots: [
        ...INPUT_SLOTS,
        { name: 'default', description: 'The `v-radio` components.' },
        { name: 'label', scope: '{ label, props }', description: 'Replaces the group label.' }
    ],
    slotExamples: [marker('label', 'Custom label'), marker('details', 'Custom details row')],
    defaultContent: () => PLAN_OPTIONS.map(([label, value]) => h(VRadio, { label, value })),
    sample: () => 'yearly',
    code: fieldCode(
        'VqRadioGroup',
        QNX,
        undefined,
        undefined,
        undefined,
        PLAN_OPTIONS.map(([label, value]) => `<v-radio label="${label}" value="${value}" />`)
    ),
    examples: [
        {
            title: 'Inside a server-backed form',
            description: 'The group reads and writes form state by `name`; each `v-radio` gives its `value`.',
            code: `<VqForm id="member" action="members" @success="onSaved">
  <VqRadioGroup name="billing" label="Billing" inline>
    <v-radio label="Monthly" value="monthly" />
    <v-radio label="Yearly" value="yearly" />
  </VqRadioGroup>
  <VqSubmitBtn />
</VqForm>`
        }
    ]
})

const numberInput = define(VqNumberInput, 'VqNumberInput', 'VNumberInput', VNumberInput, {
    description: 'Number input bound to form state by name, built on VNumberInput. Stores a number, or `null` once cleared.',
    controls: [
        ...inputControls('sessions', 'Sessions per week', false),
        num('min', 'min', 0),
        num('max', 'max', 14),
        num('step', 'step', 1),
        select('controlVariant', 'control-variant', ['', 'default', 'stacked', 'split', 'hidden']),
        ruleControl(['required'])
    ],
    presets: statePresets([
        { label: 'Split buttons', config: { controlVariant: 'split' } },
        { label: 'Decimals', config: { name: 'weight', label: 'Weight (kg)', min: 30, max: 200, step: 0.5 } }
    ]),
    events: [...modelEvents, clearEvent],
    slots: [
        ...INPUT_SLOTS,
        ...FIELD_SLOTS,
        { name: 'increment', scope: '{ props }', description: 'Replaces the + button.' },
        { name: 'decrement', scope: '{ props }', description: 'Replaces the − button.' }
    ],
    slotExamples: [marker('prepend-inner', '#'), marker('append-inner', 'per week'), marker('details', 'Custom details row')],
    notes: ['A typed number outside `min` and `max` becomes the nearest limit when the user leaves the field. The buttons stop at the limits.'],
    sample: () => 3,
    examples: [insideForm('VqNumberInput', 'name="sessions" label="Sessions per week" :min="0" :max="14"')]
})

const sliderControls = (name: string, label: string, max: number): ControlDef[] => [
    text('name', 'name', name),
    text('label', 'label', label),
    num('min', 'min', 0),
    num('max', 'max', max),
    num('step', 'step', 1),
    select('thumbLabel', 'thumb-label', ['', 'always', 'hover']),
    select('showTicks', 'show-ticks', ['', 'always']),
    text('hint', 'hint'),
    bool('persistentHint', 'persistent-hint'),
    bool('disabled', 'disabled'),
    bool('readonly', 'readonly'),
    select('color', 'color', COLORS),
    ruleControl(['required'])
]

const sliderPresets: Preset[] = [
    { label: 'Default' },
    { label: 'Thumb label', config: { thumbLabel: 'always' } },
    { label: 'Steps', config: { step: 10, showTicks: 'always' } },
    { label: 'Disabled', config: { disabled: true } },
    { label: 'Error', fieldError: 'Pick another value.' }
]

const sliderSlots: SlotDoc[] = [
    ...INPUT_SLOTS,
    { name: 'label', scope: '{ label, props }', description: 'Replaces the label.' },
    { name: 'thumb-label', scope: '{ modelValue }', description: 'Renders the value over the thumb.' },
    { name: 'tick-label', scope: '{ tick, index }', description: 'Renders a tick label.' }
]

const slider = define(VqSlider, 'VqSlider', 'VSlider', VSlider, {
    description: 'Slider bound to form state by name, built on VSlider. Starts at `min` when the form has no value, so an untouched slider is submitted as shown.',
    controls: sliderControls('intensity', 'Intensity', 100),
    presets: sliderPresets,
    events: [
        { name: 'update:modelValue', type: 'number', description: 'Value changed.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' },
        { name: 'start', type: 'number', description: 'Dragging started.' },
        { name: 'end', type: 'number', description: 'Dragging ended.' }
    ],
    slots: sliderSlots,
    slotExamples: [marker('prepend', 'Low'), marker('append', 'High'), marker('details', 'Custom details row')],
    sample: () => 70,
    examples: [insideForm('VqSlider', 'name="intensity" label="Intensity" thumb-label')]
})

const rangeSlider = define(VqRangeSlider, 'VqRangeSlider', 'VRangeSlider', VRangeSlider, {
    description: 'Range slider bound to form state by name, built on VRangeSlider. Stores `[start, end]`, and starts at `[min, max]` when the form has no value.',
    controls: [...sliderControls('price', 'Price range', 500), bool('strict', 'strict')],
    presets: sliderPresets,
    events: [
        { name: 'update:modelValue', type: '[number, number]', description: 'Either end moved.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' },
        { name: 'start', type: '[number, number]', description: 'Dragging started.' },
        { name: 'end', type: '[number, number]', description: 'Dragging ended.' }
    ],
    slots: sliderSlots,
    slotExamples: [marker('prepend', 'Min'), marker('append', 'Max'), marker('details', 'Custom details row')],
    notes: ['In a VqTableFilter the range is sent as `price[0]` and `price[1]`. An untouched range is sent as the full `[min, max]`.'],
    sample: () => [100, 300],
    examples: [
        insideForm('VqRangeSlider', 'name="price" label="Price" :max="500" thumb-label'),
        {
            title: 'As a table filter',
            description: 'Moving either end reloads the paired table.',
            code: `<VqTableFilter id="products">
  <VqRangeSlider name="price" label="Price" :max="500" />
</VqTableFilter>
<VqDataTable id="products" action="products" :headers="headers" />`
        }
    ]
})

const pickerControls = (name: string, label: string): ControlDef[] => [
    text('name', 'name', name),
    text('label', 'label', label),
    select('variant', 'variant', VARIANTS),
    select('density', 'density', DENSITIES),
    bool('clearable', 'clearable'),
    bool('disabled', 'disabled'),
    bool('readonly', 'readonly')
]

const pickerPresets = (extra: Preset[] = []): Preset[] => [
    { label: 'Default' },
    { label: 'Disabled', config: { disabled: true } },
    { label: 'Read-only', config: { readonly: true } },
    { label: 'Error', fieldError: 'Pick a valid value.' },
    { label: 'Required', config: { rule: 'required' } },
    ...extra
]

// VDateInput and VTimeInput hide the actions by default, VColorInput shows them.
const ACTIONS_NOTE = 'A picked value is stored at once. With `:hide-actions="false"`, the picker shows OK and Cancel, and the value changes on OK.'
const CANCEL_EVENT = { name: 'cancel', type: '', description: 'Cancel pressed, with `:hide-actions="false"`.' }

const datePicker = define(VqDatePicker, 'VqDatePicker', 'VDateInput', VDateInput, {
    description: 'Vuetify\'s VDateInput bound to form state: a text field that takes a typed date or opens a date picker, and stores `YYYY-MM-DD`.',
    propDocs: {
        multiple: 'Pick several dates (`true`), a range (`"range"`) or up to that many dates. The value is then an array.',
        dateOnly: 'Stores `YYYY-MM-DD` strings (the default). `false` stores a `Date` at local midnight, which JSON sends as the previous day east of Greenwich.'
    },
    controls: [
        ...pickerControls('joined_on', 'Joined on'),
        select('multiple', 'multiple', ['', 'range']),
        text('min', 'min', '', 'For example 2026-01-01'),
        text('max', 'max'),
        text('displayFormat', 'display-format', '', 'For example keyboardDate'),
        select('color', 'color', COLORS),
        bool('hideActions', 'hide-actions', true),
        bool('showAdjacentMonths', 'show-adjacent-months', true),
        ruleControl(['required'])
    ],
    presets: pickerPresets([
        { label: 'Range', config: { multiple: 'range' } },
        { label: 'Outlined, with actions', config: { variant: 'outlined', hideActions: false } }
    ]),
    events: [
        { name: 'update:modelValue', type: 'string | string[] | null', description: 'Date picked, typed or cleared, as the form stores it.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' },
        { name: 'save', type: 'Date | Date[]', description: 'A date was picked, or OK pressed.' },
        CANCEL_EVENT
    ],
    slots: [...INPUT_SLOTS, ...FIELD_SLOTS],
    slotExamples: [marker('prepend', 'Before'), marker('details', 'Custom details row')],
    notes: ['The field shows the date in the format of Vuetify\'s locale and accepts a typed date. The stored value is a `YYYY-MM-DD` string in every time zone; an initial value can also be a `Date` or a UTC-midnight timestamp such as Laravel\'s.', ACTIONS_NOTE],
    sample: () => '2026-11-03',
    examples: [insideForm('VqDatePicker', 'name="joined_on" label="Joined on" min="2026-01-01"')]
})

const timePicker = define(VqTimePicker, 'VqTimePicker', 'VTimeInput', VTimeInput, {
    description: 'Vuetify\'s VTimeInput bound to form state: a text field that takes a typed time or opens a time picker, and stores `HH:mm`.',
    controls: [
        ...pickerControls('opens_at', 'Opens at'),
        select('format', 'format', ['', 'ampm', '24hr']),
        bool('useSeconds', 'use-seconds'),
        text('min', 'min', '', 'For example 09:00'),
        text('max', 'max'),
        bool('hideActions', 'hide-actions', true),
        ruleControl(['required'])
    ],
    presets: pickerPresets([
        { label: '24-hour', config: { format: '24hr' } },
        { label: 'With seconds', config: { useSeconds: true } }
    ]),
    events: [
        { name: 'update:modelValue', type: 'string | null', description: 'Time picked, typed or cleared. The form stores it as `HH:mm`.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' },
        { name: 'save', type: 'string', description: 'A time was picked, or OK pressed.' },
        CANCEL_EVENT
    ],
    slots: [...INPUT_SLOTS, ...FIELD_SLOTS],
    slotExamples: [marker('prepend', 'Before'), marker('details', 'Custom details row')],
    notes: ['The field shows the time in the format of Vuetify\'s locale, whatever is stored. `format="24hr"` shows a 24-hour time. `:picker-props="{ variant: \'dial\' }"` shows the clock on desktop too.', ACTIONS_NOTE],
    sample: () => '14:30',
    examples: [insideForm('VqTimePicker', 'name="opens_at" label="Opens at" format="24hr"')]
})

const colorPicker = define(VqColorPicker, 'VqColorPicker', 'VColorInput', VColorInput, {
    description: 'Vuetify\'s VColorInput bound to form state: a text field that opens a color picker, and stores the color string.',
    controls: [
        ...pickerControls('brand_color', 'Brand color'),
        select('mode', 'mode', ['', 'rgb', 'rgba', 'hsl', 'hsla', 'hex', 'hexa']),
        bool('hideActions', 'hide-actions'),
        bool('hideCanvas', 'hide-canvas'),
        bool('hideSliders', 'hide-sliders'),
        bool('showSwatches', 'show-swatches'),
        ruleControl(['required'])
    ],
    presets: pickerPresets([
        { label: 'Swatches only', config: { showSwatches: true, hideCanvas: true, hideSliders: true } },
        { label: 'No actions', config: { hideActions: true } }
    ]),
    events: [
        { name: 'update:modelValue', type: 'string', description: 'Color changed.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' }
    ],
    slots: [...INPUT_SLOTS, ...FIELD_SLOTS],
    slotExamples: [marker('prepend', 'Before'), marker('details', 'Custom details row')],
    notes: ['The picker shows OK and Cancel by default, and the value changes on OK. `hide-actions` removes them, so every change is stored straight away.'],
    sample: () => '#3F51B5',
    examples: [insideForm('VqColorPicker', 'name="brand_color" label="Brand color" show-swatches')]
})

const otpInput = define(VqOtpInput, 'VqOtpInput', 'VOtpInput', VOtpInput, {
    description: 'One-time password boxes bound to form state by name. Starts empty, and shows its error in a message row below the boxes.',
    controls: [
        text('name', 'name', 'otp'),
        num('length', 'length', 6),
        select('type', 'type', ['', 'number', 'text', 'password']),
        text('divider', 'divider'),
        select('variant', 'variant', VARIANTS),
        select('color', 'color', COLORS),
        bool('disabled', 'disabled'),
        bool('loading', 'loading'),
        bool('autofocus', 'autofocus'),
        ruleControl(['required'])
    ],
    presets: [
        { label: 'Default' },
        { label: 'Disabled', config: { disabled: true } },
        { label: 'Loading', config: { loading: true } },
        { label: 'Error', fieldError: 'That code is not valid.' },
        { label: '4 digits', config: { length: 4 } },
        { label: 'Masked', config: { type: 'password' } },
        { label: 'Divider', config: { divider: '-', length: 4 } }
    ],
    events: [
        { name: 'update:modelValue', type: 'string', description: 'Digits changed.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' },
        { name: 'finish', type: 'string', description: 'Every box is filled.' }
    ],
    slots: [
        { name: 'default', description: 'Rendered after the boxes.' },
        { name: 'divider', scope: '{ index }', description: 'Rendered between boxes.' },
        { name: 'loader', description: 'Replaces the loading indicator.' }
    ],
    slotExamples: [marker('default', 'Code sent to your phone'), marker('divider', '·')],
    notes: ['A number from the server, such as `1234`, shows in the boxes. `hide-details` removes the message row.'],
    sample: () => '123456',
    examples: [insideForm('VqOtpInput', 'name="otp" :length="6"')]
})

const fileInput = define(VqFileInput, 'VqFileInput', 'VFileInput', VFileInput, {
    description: 'File picker bound to form state. Single file by default, stored and submitted at `name` like every other field.',
    propDocs: { name: 'Key of the file in the form values. Set `name="photo[file]"` to submit it under that key.' },
    controls: [
        ...inputControls('photo', 'Member photo').filter((control) => control.key !== 'readonly'),
        { ...text('accept', 'accept', '', 'For example image/*'), nativeAttr: true },
        bool('multiple', 'multiple'),
        bool('chips', 'chips'),
        bool('showSize', 'show-size'),
        select('counter', 'counter', ['', '3']),
        ruleControl(['required'])
    ],
    presets: [
        { label: 'Default' },
        { label: 'Disabled', config: { disabled: true } },
        { label: 'Loading', config: { loading: true } },
        { label: 'Error', fieldError: 'File type is not allowed.' },
        { label: 'Images only', config: { accept: 'image/*', showSize: true } },
        { label: 'Multiple', config: { multiple: true, chips: true } }
    ],
    events: [
        { name: 'update:modelValue', type: 'File | File[]', description: 'Selection changed.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' },
        clearEvent
    ],
    slots: [
        ...INPUT_SLOTS,
        ...FIELD_SLOTS,
        { name: 'selection', scope: '{ fileNames, totalBytes, totalBytesReadable }', description: 'Renders the chosen files.' },
        { name: 'counter', description: 'Replaces the file counter.' }
    ],
    slotExamples: [
        { name: 'selection', content: 'Selected files', template: '{{ fileNames.join(", ") }}' },
        marker('prepend', 'Before'),
        marker('details', 'Custom details row')
    ],
    notes: ['Combine it with `form-data` on VqForm when the endpoint expects multipart uploads.'],
    sample: () => new File(['sample'], 'sample.txt', { type: 'text/plain' }),
    code: fieldCode('VqFileInput', QNX),
    examples: [
        {
            title: 'Multipart upload',
            description: '`form-data` sends the form as multipart/form-data.',
            code: `<VqForm id="photo" action="members/photo" form-data>
  <VqFileInput name="photo" label="Photo" accept="image/*" />
  <VqSubmitBtn />
</VqForm>`
        }
    ]
})

const fileUpload = define(VqFileUpload, 'VqFileUpload', 'VFileUpload', VFileUpload, {
    description: 'Drag-and-drop upload area bound to form state by name, built on VFileUpload.',
    controls: [
        text('name', 'name', 'documents'),
        text('title', 'title', 'Drop documents here'),
        text('subtitle', 'subtitle'),
        text('browseText', 'browse-text'),
        text('dividerText', 'divider-text'),
        select('density', 'density', DENSITIES),
        select('color', 'color', COLORS),
        bool('multiple', 'multiple'),
        bool('clearable', 'clearable'),
        bool('showSize', 'show-size'),
        bool('disabled', 'disabled'),
        ruleControl(['required'])
    ],
    presets: [
        { label: 'Default' },
        { label: 'Disabled', config: { disabled: true } },
        { label: 'Compact', config: { density: 'compact' } },
        { label: 'Multiple', config: { multiple: true, clearable: true, showSize: true } },
        { label: 'Error', fieldError: 'At least one document is needed.' }
    ],
    events: [
        { name: 'update:modelValue', type: 'File | File[]', description: 'Files added or removed. An array with `multiple`.' },
        { name: 'update:focused', type: 'boolean', description: 'Focus gained or lost.' },
        { name: 'rejected', type: 'File[]', description: 'Files that `filter-by-type` refused.' }
    ],
    slots: [
        ...INPUT_SLOTS,
        { name: 'browse', scope: '{ props }', description: 'Replaces the browse button.' },
        { name: 'icon', description: 'Replaces the upload icon.' },
        { name: 'title', description: 'Replaces the title.' },
        { name: 'divider', description: 'Replaces the "or" divider.' },
        { name: 'input', scope: '{ inputNode }', description: 'Replaces the native input.' },
        { name: 'item', scope: '{ file, props }', description: 'Renders one selected file.' },
        { name: 'single', scope: '{ file, props }', description: 'With `inset-file-list`, renders the file when not `multiple`.' }
    ],
    slotExamples: [marker('title', 'Custom upload title'), marker('icon', '⬆'), marker('divider', 'then')],
    sample: () => new File(['sample'], 'sample.pdf', { type: 'application/pdf' }),
    examples: [insideForm('VqFileUpload', 'name="documents" title="Drop documents here" multiple')]
})

const textEditor: PlaygroundEntry = {
    name: 'VqTextEditor',
    exportName: 'VqTextEditor',
    importPath: QNX_INTEGRATIONS,
    kind: 'component',
    category: 'Integrations',
    description: 'TinyMCE rich text editor bound to form state by name. It loads the TinyMCE script from the app at runtime.',
    demo: 'field',
    component: VqTextEditor,
    propDocs: {
        ...FIELD_DOCS,
        tinymceScriptSrc: 'URL of the TinyMCE script. Set it for every editor in Vuetify\'s defaults: `VqTextEditor: { tinymceScriptSrc }`.',
        height: 'Editor height: a number of pixels, or a CSS length such as `50vh`.',
        isDark: 'Uses the dark TinyMCE skin and content styles. Defaults to the current Vuetify theme, and the editor reloads when the theme changes.',
        label: 'Label above the editor, rendered with VLabel. Also names the editing area for screen readers.',
        placeholder: 'Shown while the editor is empty.',
        init: 'Extra TinyMCE options merged over the defaults, typed as `VqTextEditorInit`.'
    },
    controls: [
        text('name', 'name', 'description'),
        text('label', 'label', 'Description'),
        { ...text('placeholder', 'placeholder', 'Write something…'), remount: true },
        { ...num('height', 'height', 250), remount: true },
        bool('isDark', 'is-dark', false, true),
        ruleControl(['required'])
    ],
    presets: [
        { label: 'Default' },
        { label: 'Tall', config: { height: 420 } },
        { label: 'Dark', config: { isDark: true } },
        { label: 'Error', fieldError: 'The description is required.' }
    ],
    events: [{ name: 'update:modelValue', type: 'string', description: 'The HTML changed, from typing or from the form.' }],
    slots: [],
    notes: [
        'The form stores the HTML, as the panel under the preview shows. The error shows in Vuetify\'s message row, and the editor follows `disabled` and `readonly` on the form.',
        'TinyMCE is not bundled. The script loads from `tinymce-script-src`, and the editor stays blank if that URL fails. This sample loads it from the cdnjs CDN, set in `src/plugins/vuetify.ts`, so the preview needs network access.'
    ],
    sample: () => '<p>Welcome to the <strong>gym</strong>.</p>',
    code: fieldCode('VqTextEditor', QNX_INTEGRATIONS),
    examples: [insideForm('VqTextEditor', 'name="description" :height="320"')]
}

export const fieldEntries = [
    textField,
    textarea,
    select_,
    combobox,
    autocomplete,
    checkbox,
    switch_,
    radioGroup,
    numberInput,
    slider,
    rangeSlider,
    datePicker,
    timePicker,
    colorPicker,
    otpInput,
    fileInput,
    fileUpload,
    textEditor
]
